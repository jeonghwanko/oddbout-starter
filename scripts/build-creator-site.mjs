// @ts-check
import { cp, mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { resolve, join, relative, isAbsolute } from 'node:path';
import { pathToFileURL } from 'node:url';
import { homepageEntries } from './homepage-entry.mjs';
import { publishedHtmlPages, writeSiteDiscovery } from './site-discovery.mjs';
import { cleanSiteSeoUrls } from './clean-urls.mjs';
import { existsSync } from 'node:fs';
import { readUpdatesManifest } from './site-updates.mjs';
import { writeUpdatesAnalytics } from './site-updates-analytics.mjs';
import { publishEnvironmentProfiles } from '../mcp/environment-profiles.mjs';
import { buildPluginPolicySite, sitePrivacyNotice, policyFiles } from './build-plugin-policy-site.mjs';
import { buildBrowserFightingGame, browserFightingFiles } from './build-browser-fighting-game.mjs';
import { buildCloudConnect } from './build-cloud-connect.mjs';

import { youtubeChannelPlugin } from './site-social.mjs';
import { milestonePlugin } from './site-milestones.mjs';
import { googleAnalyticsPlugin } from './site-analytics.mjs';
import { PUBLIC_CREATOR_PAGE } from '../mcp/creator-handoff.mjs';
import { randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { adminWorkspaceEntry, fingerprint, buildRevision, assertSameRevision, siteEntries, siteEntriesIn, publicSiteText } from './hosting-lib.mjs';
import { CHATGPT_GAME_ENTRY, chatGptEmbedBuild } from './chatgpt-embed-site.mjs';

// Build the AI Fighter entries with explicit public settings, without loading source .env files.
const [sourceArg, outputArg] = process.argv.slice(2);
if (!sourceArg || !outputArg) throw new Error('Usage: node scripts/build-creator-site.mjs <kaito_web> <empty-output-directory>');
const source = resolve(sourceArg),
  output = resolve(outputArg);
const relativeOutput = relative(source, output);
if (!relativeOutput || (!isAbsolute(relativeOutput) && relativeOutput !== '..' && !relativeOutput.startsWith('..\\') && !relativeOutput.startsWith('../'))) {
  throw new Error('Output directory must be outside the source tree');
}
const hostingRoot = fileURLToPath(new URL('../', import.meta.url));
const revision = buildRevision(source, hostingRoot);
const builtAt = new Date().toISOString();
const config = JSON.parse(await readFile(new URL('../deploy/creator-site.json', import.meta.url), 'utf8'));
const chatgpt = chatGptEmbedBuild(config.chatgptEmbed);
const hasChatGptEntry = await readFile(join(source, CHATGPT_GAME_ENTRY)).then(
  () => true,
  () => false,
);
if (chatgpt.enabled && !hasChatGptEntry) throw new Error('The selected game source has no ChatGPT entry');
const buildEntries = [
  // A page the game moved under the Fight Club builds from its folder (hosting-lib movedSiteEntries).
  ...siteEntriesIn(page => existsSync(join(source, page))),
  ...(existsSync(join(source, adminWorkspaceEntry)) ? [adminWorkspaceEntry] : []),
  ...(hasChatGptEntry ? [CHATGPT_GAME_ENTRY] : []),
];
if (config.siteUrl !== PUBLIC_CREATOR_PAGE) throw new Error('Hosting URL must match the MCP homepage');
if (!config.publishableKey.startsWith('sb_publishable_')) throw new Error('A public publishable key is required');
await readFile(join(source, 'creator.html'));
await mkdir(output, { recursive: true });
if ((await readdir(output)).length) throw new Error('Output directory must be empty');
const { build } = await import(pathToFileURL(join(source, 'node_modules/vite/dist/node/index.js')).href);
const { creationContextPlugin } = await import(pathToFileURL(join(source, 'tools/ai-fighter/creation-context-plugin.mjs')).href);
// Per-match-up share previews: the game writes every shareable pair's page and card and links them. Older sources have no plugin and
// keep linking fighter.html, so a rollback still builds.
const boutShareModule = join(source, 'tools/ai-fighter/bout-share-pages.mjs');
const boutSharePages = (await readFile(boutShareModule).then(
  () => true,
  () => false,
))
  ? [(await import(pathToFileURL(boutShareModule).href)).boutSharePagesPlugin(new URL('.', config.gameUrl).href)]
  : [];
// The plugins that shape the game's shipped bundle (2026-10-30 — the sound registry's game copy, without its source and rights records).
// configFile: false keeps the game's vite.config.ts out, so the game lists them for both builds. Older sources have no list and build without.
const gamePluginsModule = join(source, 'tools/ai-fighter/site-build-plugins.mjs');
const gamePlugins = (await readFile(gamePluginsModule).then(
  () => true,
  () => false,
))
  ? (await import(pathToFileURL(gamePluginsModule).href)).siteBuildPlugins()
  : [];
const hasPortal = existsSync(join(source, 'tools/ai-fighter/portal-page.mjs'));
await build({
  configFile: false,
  root: source,
  envDir: false,
  base: config.base,
  plugins: [
    creationContextPlugin(),
    ...boutSharePages,
    ...gamePlugins,
    milestonePlugin(),
    youtubeChannelPlugin(config.youtubeChannelUrl),
    googleAnalyticsPlugin(config.analyticsMeasurementId, config.siteUrl, config.apiBase),
    {
      name: 'standalone-creator-origin',
      transformIndexHtml: {
        order: 'pre',
        /** @param {string} html @param {{ filename: string }} context */
        handler(html, context) {
          const text = publicSiteText(html, hasPortal);
          return context.filename.replaceAll('\\', '/').endsWith('/privacy.html') ? sitePrivacyNotice(text) : text;
        },
      },
      /** @param {string} code @param {string} id */
      transform(code, id) {
        code = publicSiteText(code, hasPortal);
        if (!id.replaceAll('\\', '/').endsWith('/src/platform/fighterCreator.ts')) return code;
        const old = 'export const PUBLIC_CREATOR_ORIGIN = "https://rupin.pryzm.gg";';
        if (!code.includes(old)) throw new Error('Creator origin source changed; review the standalone build');
        return code.replace(old, `export const PUBLIC_CREATOR_ORIGIN = ${JSON.stringify(new URL(config.siteUrl).origin)};`);
      },
    },
  ],
  define: {
    ...chatgpt.define,
    'import.meta.env.VITE_AI_FIGHTER_API_BASE': JSON.stringify(config.apiBase),
    'import.meta.env.VITE_AI_FIGHTER_PUBLISHABLE_KEY': JSON.stringify(config.publishableKey),
    'import.meta.env.VITE_AI_FIGHTER_GAME_URL': JSON.stringify(config.gameUrl),
  },
  build: {
    target: 'es2022',
    manifest: true,
    outDir: output,
    emptyOutDir: false,
    copyPublicDir: false,
    rolldownOptions: { input: Object.fromEntries(buildEntries.map(page => [page.replace('.html', ''), join(source, page)])) },
  },
});
// Keep original asset names, manifests and license notices, including lazily loaded character packs.
// The public tree is under Pages' 1 GB site limit and contains no environment or server files.
for (const entry of await readdir(join(source, 'public'))) {
  // Standalone ODDBOUT pages take precedence over the shared game's legacy notices.
  if (siteEntries.includes(entry) || entry === 'CNAME') continue;
  await cp(join(source, 'public', entry), join(output, entry), { recursive: true, force: false, errorOnExist: true });
}
await writeFile(join(output, '.nojekyll'), '');
if (hasChatGptEntry) {
  const existing = await readFile(join(output, '_headers'), 'utf8').catch(() => '');
  // Refuse competing rules rather than silently weakening a more restrictive CSP or producing duplicate directives.
  if (/embed\/chatgpt/.test(existing)) throw new Error('ChatGPT headers already have another owner');
  await writeFile(join(output, '_headers'), existing + '\n' + chatgpt.headers);
}
if (config.customDomain) await writeFile(join(output, 'CNAME'), config.customDomain + '\n');
// Policy files must exist before the artifact fingerprint is measured.
await buildPluginPolicySite(join(output, 'ai-fighter-creator'), { publish: true });
await buildBrowserFightingGame(output);
await buildCloudConnect(output);
await publishEnvironmentProfiles(output);
// Older runtime revisions supplied only the league entry. Newer revisions produce the portal and compatibility pages themselves.
const fightClub = existsSync(join(output, 'fight-club/index.html'));
if (hasPortal && !fightClub) throw new Error('Missing canonical Fight Club home in portal build');
if (!fightClub) {
  const homepage = await readFile(join(output, 'league.html'), 'utf8');
  for (const [path, html] of Object.entries(homepageEntries(homepage))) {
    await writeFile(join(output, path), html);
  }
}
// Super Jelly Merge, Ion Relay, Lumen Wells, Ripple Chamber, Silt Tray and Nacre Court are served under /games/<name>/ (relative-asset packages). Older game sources have no embed helper.
const embedMergeModule = join(source, 'tools/ai-fighter/embed-merge-game.mjs');
if (existsSync(embedMergeModule) && existsSync(join(output, 'games/merge/intro.html'))) {
  const { embedMergeGame } = await import(pathToFileURL(embedMergeModule).href);
  await embedMergeGame(output);
}
const embedIonRelayModule = join(source, 'tools/ai-fighter/embed-ion-relay-game.mjs');
if (existsSync(embedIonRelayModule) && existsSync(join(output, 'games/ion-relay/intro.html'))) {
  const { embedIonRelayGame } = await import(pathToFileURL(embedIonRelayModule).href);
  await embedIonRelayGame(output);
}
const embedLumenWellsModule = join(source, 'tools/ai-fighter/embed-lumen-wells-game.mjs');
if (existsSync(embedLumenWellsModule) && existsSync(join(output, 'games/lumen-wells/intro.html'))) {
  const { embedLumenWellsGame } = await import(pathToFileURL(embedLumenWellsModule).href);
  await embedLumenWellsGame(output);
}
const embedRippleChamberModule = join(source, 'tools/ai-fighter/embed-ripple-chamber-game.mjs');
if (existsSync(embedRippleChamberModule) && existsSync(join(output, 'games/ripple-chamber/intro.html'))) {
  const { embedRippleChamberGame } = await import(pathToFileURL(embedRippleChamberModule).href);
  await embedRippleChamberGame(output);
}
const embedSiltTrayModule = join(source, 'tools/ai-fighter/embed-silt-tray-game.mjs');
if (existsSync(embedSiltTrayModule) && existsSync(join(output, 'games/silt-tray/intro.html'))) {
  const { embedSiltTrayGame } = await import(pathToFileURL(embedSiltTrayModule).href);
  await embedSiltTrayGame(output);
}
const embedNacreCourtModule = join(source, 'tools/ai-fighter/embed-nacre-court-game.mjs');
if (existsSync(embedNacreCourtModule) && existsSync(join(output, 'games/nacre-court/intro.html'))) {
  const { embedNacreCourtGame } = await import(pathToFileURL(embedNacreCourtModule).href);
  await embedNacreCourtGame(output);
}
const embedAshlarDropModule = join(source, 'tools/ai-fighter/embed-ashlar-drop-game.mjs');
if (existsSync(embedAshlarDropModule) && existsSync(join(output, 'games/ashlar-drop/intro.html'))) {
  const { embedAshlarDropGame } = await import(pathToFileURL(embedAshlarDropModule).href);
  await embedAshlarDropGame(output);
}
const embedMicaScreenModule = join(source, 'tools/ai-fighter/embed-mica-screen-game.mjs');
if (existsSync(embedMicaScreenModule) && existsSync(join(output, 'games/mica-screen/intro.html'))) {
  const { embedMicaScreenGame } = await import(pathToFileURL(embedMicaScreenModule).href);
  await embedMicaScreenGame(output);
}

const embedFloeFieldModule = join(source, 'tools/ai-fighter/embed-floe-field-game.mjs');
if (existsSync(embedFloeFieldModule) && existsSync(join(output, 'games/floe-field/intro.html'))) {
  const { embedFloeFieldGame } = await import(pathToFileURL(embedFloeFieldModule).href);
  await embedFloeFieldGame(output);
}
const embedEmberRingModule = join(source, 'tools/ai-fighter/embed-ember-ring-game.mjs');
if (existsSync(embedEmberRingModule) && existsSync(join(output, 'games/ember-ring/intro.html'))) {
  const { embedEmberRingGame } = await import(pathToFileURL(embedEmberRingModule).href);
  await embedEmberRingGame(output);
}
const embedOchreRiseModule = join(source, 'tools/ai-fighter/embed-ochre-rise-game.mjs');
if (existsSync(embedOchreRiseModule) && existsSync(join(output, 'games/ochre-rise/intro.html'))) {
  const { embedOchreRiseGame } = await import(pathToFileURL(embedOchreRiseModule).href);
  await embedOchreRiseGame(output);
}
const embedShaleWarrenModule = join(source, 'tools/ai-fighter/embed-shale-warren-game.mjs');
if (existsSync(embedShaleWarrenModule) && existsSync(join(output, 'games/shale-warren/intro.html'))) {
  const { embedShaleWarrenGame } = await import(pathToFileURL(embedShaleWarrenModule).href);
  await embedShaleWarrenGame(output);
}

const embedFlintMileModule = join(source, 'tools/ai-fighter/embed-flint-mile-game.mjs');
if (existsSync(embedFlintMileModule) && existsSync(join(output, 'games/flint-mile/intro.html'))) {
  const { embedFlintMileGame } = await import(pathToFileURL(embedFlintMileModule).href);
  await embedFlintMileGame(output);
}

const embedLittleCityModule = join(source, 'tools/ai-fighter/embed-little-city-game.mjs');
// Little City is an unmodified copy whose game page names the original (littlecity.io) as canonical. That host owns the copy,
// so the sitemap leaves the page out instead of stopping the build (writeSiteDiscovery otherHosts).
/** @type {string[]} */
const copiedOriginHosts = [];
if (existsSync(embedLittleCityModule) && existsSync(join(output, 'games/little-city/intro.html'))) {
  const { embedLittleCityGame, LITTLE_CITY_ORIGINAL } = await import(pathToFileURL(embedLittleCityModule).href);
  await embedLittleCityGame(output);
  copiedOriginHosts.push(LITTLE_CITY_ORIGINAL);
}
const embedFluidSimModule = join(source, 'tools/ai-fighter/embed-fluid-sim-game.mjs');
// Fluid Simulation is a copy (analytics removed) whose game page names the original (paveldogreat.github.io) as canonical, like Little City.
if (existsSync(embedFluidSimModule) && existsSync(join(output, 'games/fluid-sim/intro.html'))) {
  const { embedFluidSimGame, FLUID_SIM_ORIGINAL } = await import(pathToFileURL(embedFluidSimModule).href);
  await embedFluidSimGame(output);
  copiedOriginHosts.push(FLUID_SIM_ORIGINAL);
}
const embedMoonRoverModule = join(source, 'tools/ai-fighter/embed-moon-rover-game.mjs');
// REGOLITH (moon-rover) is an unchanged copy whose game page names the original (winchxyz.github.io/moon-rover) as canonical, like Little City.
if (existsSync(embedMoonRoverModule) && existsSync(join(output, 'games/moon-rover/intro.html'))) {
  const { embedMoonRoverGame, MOON_ROVER_ORIGINAL } = await import(pathToFileURL(embedMoonRoverModule).href);
  await embedMoonRoverGame(output);
  copiedOriginHosts.push(MOON_ROVER_ORIGINAL);
}
const embedJungleTrailModule = join(source, 'tools/ai-fighter/embed-jungle-trail-game.mjs');
// Jungle Trail is a copy (three.js served locally) whose game page names the original (starknightt.github.io/jungle-trail) as canonical, like Little City.
if (existsSync(embedJungleTrailModule) && existsSync(join(output, 'games/jungle-trail/intro.html'))) {
  const { embedJungleTrailGame, JUNGLE_TRAIL_ORIGINAL } = await import(pathToFileURL(embedJungleTrailModule).href);
  await embedJungleTrailGame(output);
  copiedOriginHosts.push(JUNGLE_TRAIL_ORIGINAL);
}
const embedNaturalDisastersModule = join(source, 'tools/ai-fighter/embed-natural-disasters-game.mjs');
// ABYSSAL (natural-disasters) is a copy (three.js served locally) whose game page names the original (token-gremlin.github.io/natural-disasters) as canonical, like Little City.
if (existsSync(embedNaturalDisastersModule) && existsSync(join(output, 'games/natural-disasters/intro.html'))) {
  const { embedNaturalDisastersGame, NATURAL_DISASTERS_ORIGINAL } = await import(pathToFileURL(embedNaturalDisastersModule).href);
  await embedNaturalDisastersGame(output);
  copiedOriginHosts.push(NATURAL_DISASTERS_ORIGINAL);
}
const embedGoldenLineModule = join(source, 'tools/ai-fighter/embed-golden-line-game.mjs');
if (existsSync(embedGoldenLineModule) && existsSync(join(output, 'games/golden-line/intro.html'))) {
  const { embedGoldenLineGame, GOLDEN_LINE_ORIGINAL } = await import(pathToFileURL(embedGoldenLineModule).href);
  await embedGoldenLineGame(output);
  copiedOriginHosts.push(GOLDEN_LINE_ORIGINAL);
}
if (config.customDomain === 'oddbout.com') {
  const homePath = join(output, 'index.html');
  const homepage = await readFile(homePath, 'utf8');
  if (!homepage.includes('</head>')) throw new Error('Missing homepage head for Naver site verification');
  await writeFile(homePath, homepage.replace('</head>', '<meta name="naver-site-verification" content="b206bfe99e0b981ef4314af288e800acba1d5dbe">\n</head>'));
}
const updatesOutput = await readUpdatesManifest(output);
await writeUpdatesAnalytics(output, updatesOutput.pages, config.analyticsMeasurementId, config.siteUrl, config.apiBase);
// Pages serves clean URLs (/x.html redirects to /x), so canonical, hreflang and og:url must name the clean address before the sitemap reads them.
// Every published document (also the cloud plugin's and the game's own pages): a canonical anywhere names the final URL.
const publishedPages = await publishedHtmlPages(output);
await cleanSiteSeoUrls(output, publishedPages, config.siteUrl);
// The sitemap reads every published page too: a new page joins it by being built, and leaves it by its own noindex or by a canonical on
// a game's own domain (game-sites.json; older sources have none). The home, policy and updates pages must stay listed.
const gameSites = await readFile(join(source, 'src/platform/game-sites.json'), 'utf8').then(
  text => /** @type {Record<string, { origin: string }>} */ (JSON.parse(text)),
  () => ({}),
);
await writeSiteDiscovery(output, config.siteUrl, publishedPages, {
  otherHosts: [...Object.values(gameSites).map(site => site.origin), ...copiedOriginHosts],
  required: ['index.html', ...policyFiles.filter(file => file.endsWith('.html')), ...updatesOutput.pages],
});
// The game's public 404 belongs to another site and links to the domain root, which is not ours.
await writeFile(
  join(output, '404.html'),
  `<!doctype html>
<html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="referrer" content="no-referrer"><meta name="robots" content="noindex"><title>ODDBOUT · 페이지를 찾을 수 없습니다 · Page not found</title>
<style>html,body{height:100%;margin:0}body{display:grid;place-items:center;background:#14212d;color:#f5f2e9;font:16px/1.6 Arial,sans-serif;text-align:center}h1{font-size:28px;margin:0 0 12px}a{color:#e9f56a}</style>
<main><h1>페이지를 찾을 수 없습니다 · Page not found</h1>
<p><a href="${config.base}">ODDBOUT 홈으로 · Back to ODDBOUT</a></p></main></html>
`,
);
// Render the source site's directory on the public guides supplied by this hosting checkout.
const directoryModule = join(source, 'tools/ai-fighter/hosted-directory.mjs');
if (existsSync(directoryModule)) {
  const { applyHostedDirectory } = await import(pathToFileURL(directoryModule).href);
  await applyHostedDirectory(output, [
    ...policyFiles,
    ...browserFightingFiles,
    ...(await readdir(join(output, 'cloud-plugin'))).map(name => 'cloud-plugin/' + name),
    'connect.html',
    '404.html',
  ]);
}
const assets = await readdir(join(output, 'assets'));
const js = (await Promise.all(assets.filter(f => f.endsWith('.js')).map(f => readFile(join(output, 'assets', f), 'utf8')))).join('\n');
const css = (await Promise.all(assets.filter(f => f.endsWith('.css')).map(f => readFile(join(output, 'assets', f), 'utf8')))).join('\n');
for (const value of [config.apiBase, config.publishableKey, config.gameUrl]) {
  if (!js.includes(value)) throw new Error('Public configuration missing from build');
}
if (js.includes('rupin.pryzm.gg') || js.includes('findthem')) throw new Error('Old host dependency found in build');
// Every font a stylesheet loads must be in the output at the address it gives: the site's Pretendard slices are bundled (assets/), the
// game page's whole fonts stay under fonts/. A font inlined as a data URI has no file to check.
const fontUrls = [...css.matchAll(/url\(\s*['"]?([^'")]+\.woff2?)(?:[?#][^'")]*)?['"]?\s*\)/g)].map(match => match[1]);
if (!fontUrls.some(url => /Pretendard-Regular/.test(url)) || !fontUrls.some(url => /Pretendard-Bold/.test(url)))
  throw new Error('Site stylesheet does not load Pretendard');
for (const url of new Set(fontUrls)) {
  if (/^[a-z]+:/i.test(url)) throw new Error(`Font loaded from another origin: ${url}`);
  const path = url.startsWith(config.base) ? url.slice(config.base.length) : join('assets', url);
  await readFile(join(output, path)).catch(() => {
    throw new Error(`Incorrect deployed font URL: ${url}`);
  });
}
for (const font of ['Pretendard-Regular.woff2', 'Pretendard-Bold.woff2']) await readFile(join(output, 'fonts', font));
// Finalize the game-owned public media selection before sealing the artifact. Older game revisions keep their original public files.
const gameAssetsModule = join(source, 'tools/deploy/game-handoff-assets.mjs');
if (existsSync(gameAssetsModule)) {
  const { pruneGameHandoffAssets } = await import(pathToFileURL(gameAssetsModule).href);
  const omitted = await pruneGameHandoffAssets(output);
  console.log(`[build-creator-site] omitted ${omitted.length} standalone game media copies`);
}
assertSameRevision(revision, buildRevision(source, hostingRoot));
const release = {
  buildId: randomUUID(),
  siteUrl: config.siteUrl,
  builtAt,
  ...revision,
  dirty: false,
  ...(await fingerprint(output)),
};
await writeFile(join(output, 'deployment.json'), JSON.stringify(release, null, 2) + '\n');
console.log(JSON.stringify({ output, ...release, checks: 'public-config-and-font-paths-passed' }));
