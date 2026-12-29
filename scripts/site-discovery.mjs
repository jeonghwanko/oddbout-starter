// @ts-check
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { cleanPageUrl } from './clean-urls.mjs';

export const discoveryFiles = ['robots.txt', 'sitemap.xml', 'llms.txt'];

// Pages the sitemap never lists by name: the operator page, the legacy league URL and the not-found page (the game's copy has no noindex).
const unlistedPages = new Set(['admin.html', 'league.html', '404.html']);

/** Every HTML file under root, site-relative with forward slashes, `index.html` first and the rest sorted.
 * @param {string} root */
export async function publishedHtmlPages(root) {
  const pages = (await readdir(root, { recursive: true })).map(path => String(path).replaceAll('\\', '/')).filter(path => path.endsWith('.html'));
  return pages.sort((a, b) => (a === 'index.html' ? -1 : b === 'index.html' ? 1 : a < b ? -1 : a > b ? 1 : 0));
}

/** @param {string} tag @param {string} name */
function attribute(tag, name) {
  const match = tag.match(new RegExp(`\\s${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s"'>]+))`, 'i'));
  return match ? (match[1] ?? match[2] ?? match[3] ?? '') : undefined;
}

/** The page's own search markup. Comments are ignored: a commented-out tag is not the page's instruction.
 * @param {string} html */
export function readSearchMarkup(html) {
  const live = html.replace(/<!--[\s\S]*?-->/g, '');
  const metas = [...live.matchAll(/<meta\b[^>]*>/gi)].map(match => match[0]);
  const noindex = metas.some(tag => /^(?:robots|googlebot)$/i.test(attribute(tag, 'name') ?? '') && /\bnoindex\b/i.test(attribute(tag, 'content') ?? ''));
  const canonicalTag = [...live.matchAll(/<link\b[^>]*>/gi)].map(match => match[0]).find(tag => /(?:^|\s)canonical(?:\s|$)/i.test(attribute(tag, 'rel') ?? ''));
  const modifiedTag = metas.find(tag => attribute(tag, 'property') === 'article:modified_time');
  const modified = modifiedTag && attribute(modifiedTag, 'content')?.trim();
  const date = /^(\d{4}-\d{2}-\d{2})(?:T(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d))?$/.exec(modified ?? '')?.[1];
  const calendarDate = date ? new Date(date) : undefined;
  return {
    noindex,
    canonical: canonicalTag ? attribute(canonicalTag, 'href') || undefined : undefined,
    modified: calendarDate && Number.isFinite(calendarDate.getTime()) && calendarDate.toISOString().slice(0, 10) === date ? date : undefined,
  };
}

// Derive the sitemap from the final public HTML, preserving each page's canonical URL. The builder passes every published page
// (publishedHtmlPages): apart from unlistedPages, a page is left out only by its own markup — noindex, or a canonical on one of
// `otherHosts`, the hosts that own a copy published here (the games' own domains). A canonical on any other host is a mistake to review.
// Each of `required` must end up listed; a stray noindex or canonical on one of them stops the build.
/** @param {string} root @param {string} siteUrl @param {string[]} pages
 * @param {{ otherHosts?: string[], required?: string[] }} [options] */
export async function writeSiteDiscovery(root, siteUrl, pages, { otherHosts = [], required = [] } = {}) {
  const base = new URL('.', siteUrl);
  if (base.protocol !== 'https:') throw new Error('Search discovery requires the HTTPS public site');
  const owners = new Set(otherHosts.map(host => new URL(host).origin));
  /** @type {Map<string, string | undefined>} */
  const urls = new Map();
  /** @type {Set<string>} */
  const listed = new Set();
  for (const page of pages) {
    if (!page.endsWith('.html') || unlistedPages.has(page)) continue;
    const { noindex, canonical, modified } = readSearchMarkup(await readFile(join(root, page), 'utf8'));
    if (noindex) continue;
    const url = new URL(cleanPageUrl(canonical ?? (page === 'index.html' ? './' : page), base.href));
    if (url.origin !== base.origin && owners.has(url.origin) && !url.search && !url.hash) continue;
    if (url.origin !== base.origin || !url.pathname.startsWith(base.pathname) || url.search || url.hash) {
      throw new Error('Review the canonical URL for ' + page);
    }
    // A canonical alias cannot supply or overwrite the real page's modification date.
    const isCanonicalPage = url.href === cleanPageUrl(page, base.href);
    if (isCanonicalPage || !urls.has(url.href)) urls.set(url.href, isCanonicalPage ? modified : undefined);
    listed.add(page);
  }
  const missing = required.filter(page => !listed.has(page));
  if (missing.length) throw new Error('The sitemap must list ' + missing.join(', ') + ': check its noindex and canonical');
  /** @type {(text: string) => string} */
  const escape = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&apos;');
  const xml =
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    [...urls].map(([url, date]) => '  <url><loc>' + escape(url) + '</loc>' + (date ? '<lastmod>' + date + '</lastmod>' : '') + '</url>').join('\n') +
    '\n</urlset>\n';
  await writeFile(join(root, 'sitemap.xml'), xml);
  await writeFile(join(root, 'robots.txt'), 'User-agent: *\nAllow: /\n\nSitemap: ' + new URL('sitemap.xml', base).href + '\n');
  const llmsTxt = [
    '# ODDBOUT (oddbout.com)',
    '',
    '> Browser games, AI Fighter arena, and creator tools by ODDBOUT (sub-brand of Overtimeworks).',
    '',
    '## Core Surfaces',
    `- Portal Home (KR / EN / JP): ${base.href} | ${new URL('home/en/', base).href} | ${new URL('home/ja/', base).href}`,
    `- Content & Games Directory: ${new URL('content/', base).href}`,
    `- Merge Games Hub: ${new URL('merge-games/', base).href}`,
    `- Creator Tools: ${new URL('tools/', base).href}`,
    `- Fight Club (EN / KR / JP): ${new URL('fight-club/', base).href} | ${new URL('fight-club/ko/', base).href} | ${new URL('fight-club/ja/', base).href}`,
    '',
    '## Flagship Games & Tools',
    '- Merge Mimi (뭐지아이템, formerly Legendary Forge): https://forge.oddbout.com/ | https://forge.oddbout.com/app | https://forge.oddbout.com/llms.txt',
    '- Super Jelly: Pudding Escape: https://pudding.oddbout.com/ | https://pudding.oddbout.com/llms.txt',
    '- Mimi Seed SDK & Release MCP: https://mimi-seed.oddbout.com/',
    '',
    '## Parent Organization & Ecosystem',
    '- Parent Brand: Overtimeworks (https://overtimeworks.kr/ · https://overtimeworks.kr/llms.txt)',
    '- Engineering & Local AI Tech Hub: https://tech.overtimeworks.kr/ (https://tech.overtimeworks.kr/llms-full.txt)',
    '- WebGPU Games Hub (RATTLER · Tori): https://games.overtimeworks.kr/ (https://games.overtimeworks.kr/llms.txt)',
    '- Hardware R&D Lab (GeckoApartment): https://lab.overtimeworks.kr/ (https://lab.overtimeworks.kr/llms.txt)',
    `- Sitemap: ${new URL('sitemap.xml', base).href}`,
    '',
  ].join('\n');
  await writeFile(join(root, 'llms.txt'), llmsTxt);
  return [...urls.keys()];
}
