// @ts-check
import { mkdir, writeFile, readFile, cp } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { arcadeIntro } from '../website/cloud-plugin/arcade-intro.mjs';
import { content, identity } from '../website/cloud-plugin/content.mjs';
/** @type {(value: string) => string} */
const esc = value =>
  value.replace(/[&<>"']/g, c => /** @type {Record<string, string>} */ ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
/** A section's text, escaped; `[words](https://…)` becomes a link (2026-11-01: the Claude page links its install dialog and the policies). @param {string} value */
export const prose = value => esc(value).replace(/\[([^\]]+)\]\((https:\/\/[^\s)]+)\)/g, '<a href="$2">$1</a>');
/** The plugin's landing page (2026-12-01 정리): start buttons first, the fight clip beside the three steps, the game launcher as cards,
 * the long explanations folded. Every sentence still comes from `arcade-intro.mjs`. @param {'en'|'ko'} language */
function arcadeGallery(language) {
  const ko = language === 'ko';
  const copy = arcadeIntro[language];
  const pictures = [
    [
      '01-pick.png',
      ko ? '키보드 하나로 둘이 즐기는 Basketball Stars와 Tag 추천 카드' : 'Basketball Stars and Tag recommended for two players sharing a keyboard',
    ],
    ['02-play.png', ko ? 'ChatGPT 안에서 실행 중인 Legendary Forge' : 'Playing Legendary Forge inside ChatGPT'],
  ];
  const claude = `./claude${ko ? '.ko' : ''}.html`;
  return `<section class="arcade-gallery"><div class="landing-hero"><h1>${esc(copy.title)}</h1><p class="intro">${esc(copy.lead)}</p>
    <div class="landing-actions"><a class="button" href="https://chatgpt.com/plugins/plugin_asdk_app_6adc695de1bc8191a604b42bbaa178af">${esc(copy.start)}</a><a class="button button-quiet" href="${claude}">${ko ? 'Claude에서 쓰기' : 'Use it in Claude'}</a></div>
    <p class="landing-note"><strong>${esc(copy.cost)}</strong> ${esc(copy.costDetail)}</p></div>
    <div class="landing-make"><div class="arcade-guide"><p class="landing-prompt">${esc(copy.fighterTitle)}</p><ol class="landing-steps">${copy.fighterSteps.map(([label, detail]) => `<li><strong>${esc(label)}</strong><p>${esc(detail)}</p></li>`).join('')}</ol></div>
    <figure class="fight-clip"><video controls playsinline preload="metadata" poster="./fight-preview.jpg" aria-label="${esc(copy.clip)}"><source src="./fight.mp4" type="video/mp4"></video><figcaption>${esc(copy.clip)} <a href="./fight.mp4">${ko ? '영상 열기' : 'Open video'}</a></figcaption></figure></div>
    <div class="landing-arcade"><h2>${esc(copy.arcadeTitle)}</h2><p>${esc(copy.arcadeLead)}</p><div class="arcade-shots">${pictures
      .map(([file, alt]) => `<a href="./arcade/${file}"><img src="./arcade/${file}" width="1600" height="900" alt="${alt}" loading="lazy" decoding="async"></a>`)
      .join('')}</div>
    <p class="arcade-setup">${esc(copy.setup)}</p>
    <h3>${esc(copy.promptsTitle)}</h3><ul class="landing-cards">${copy.prompts.map(([label, prompt, result]) => `<li><strong>${esc(label)}</strong><blockquote>${esc(prompt)}</blockquote><p>${esc(result)}</p></li>`).join('')}</ul>
    <h3>${esc(copy.originalsTitle)}</h3><ul class="landing-cards landing-originals">${copy.originals.map(([name, action]) => `<li><strong>${esc(name)}</strong><p>${esc(action)}</p></li>`).join('')}</ul>
    <div class="landing-more"><details><summary>${esc(copy.exampleTitle)}</summary><p>${esc(copy.example)}</p></details>
    <details><summary>${ko ? '채팅에서 게임은 어떻게 열리나요?' : 'How do games open from the chat?'}</summary><p>${esc(copy.launch)}</p></details>
    <details><summary>${esc(copy.evidenceTitle)}</summary><p>${esc(copy.evidence)}</p><a href="https://poki.com/en/popular">${esc(copy.chart)}</a></details></div></div></section>`;
}

/** @param {string} siteRoot */
export async function buildCloudPluginSite(siteRoot) {
  const dir = join(siteRoot, 'cloud-plugin');
  await mkdir(dir, { recursive: true });
  /** @type {('index' | 'privacy' | 'terms' | 'support' | 'claude')[]} */
  const keys = ['index', 'privacy', 'terms', 'support', 'claude'];
  for (const language of /** @type {(keyof typeof content)[]} */ (['en', 'ko']))
    for (const key of keys) {
      const p = content[language][key],
        suffix = language === 'ko' ? '.ko' : '',
        file = key + suffix + '.html';
      const html = `<!doctype html><html lang="${language}"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="referrer" content="no-referrer"><title>${esc(key === 'index' ? arcadeIntro[language].title : p.title)} · ODDBOUT</title><link rel="canonical" href="https://oddbout.com/cloud-plugin/${file}"><link rel="stylesheet" href="./style.css"><header><a class="brand" href="./index${suffix}.html"><img src="/art/ui/oddbout-logo.webp" alt="ODDBOUT Fight Club" width="188" height="38"></a><nav><a href="https://oddbout.com/">ODDBOUT</a>${keys.map((k, i) => `<a href="./${k + suffix}.html" ${k === key ? 'aria-current="page"' : ''}>${content[language].nav[i]}</a>`).join('')}<a href="./${key + (language === 'ko' ? '' : '.ko')}.html" lang="${language === 'ko' ? 'en' : 'ko'}">${language === 'ko' ? 'EN' : 'KR'}</a></nav></header><main>${key === 'index' ? arcadeGallery(language) : ''}<div class="hero${key === 'index' ? ' connector-hero' : ''}"><p class="eyebrow">ODDBOUT CONNECTOR</p><${key === 'index' ? 'h2' : 'h1'}>${esc(p.title)}</${key === 'index' ? 'h2' : 'h1'}><p class="intro">${esc(p.intro)}</p>${key === 'index' ? '' : `<p class="meta">${identity.publisher} · ${identity.effective[key]}</p>`}</div><article${key === 'index' ? ' class="connector-cards"' : ''}>${p.sections.map(([title, text], i) => `<section><span class="section-number">${String(i + 1).padStart(2, '0')}</span><div><h2>${esc(title)}</h2><p>${prose(text)}</p></div></section>`).join('')}</article></main>${key === 'index' ? '' : `<footer><p>ODDBOUT · ${identity.publisher}</p><a href="mailto:${identity.support}">${identity.support}</a></footer>`}</html>`;
      await writeFile(join(dir, file), html);
    }
  const shared = await readFile(new URL('../website/ai-fighter-creator/style.css', import.meta.url), 'utf8');
  await writeFile(
    join(dir, 'style.css'),
    shared +
      '\n@font-face{font-family:Pretendard;src:url(/fonts/Pretendard-Regular.woff2);font-weight:400;font-display:swap}@font-face{font-family:Pretendard;src:url(/fonts/Pretendard-Bold.woff2);font-weight:700;font-display:swap}:root{font-family:Pretendard,Arial,sans-serif}article{max-width:800px;margin:45px 0 70px}header nav{flex-wrap:wrap}.arcade-gallery{padding:20px 0 32px;border-bottom:1px solid var(--line)}.arcade-gallery h1{font-size:clamp(28px,4.5vw,52px);margin-bottom:12px}.fight-clip{max-width:850px;margin:28px 0 44px}.fight-clip video{display:block;width:100%;border-radius:12px}.fight-clip figcaption{margin-top:8px}.arcade-guide ol{padding-left:24px}.arcade-guide li p{margin:4px 0 16px}.arcade-guide{max-width:78ch}.arcade-guide section{margin-top:36px}.arcade-guide h2{margin-bottom:12px}.arcade-guide blockquote{margin:6px 0;padding:10px 16px;border-left:3px solid var(--accent);background:#eee9de}.arcade-guide dt{font-weight:700}.arcade-guide dd{margin:2px 0 14px}.arcade-setup{margin-top:12px;color:#44565a}.arcade-shots{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin:18px 0}.arcade-shots img{display:block;width:100%;height:auto;border-radius:12px}@media(max-width:700px){.arcade-shots{grid-template-columns:1fr;gap:10px}}.landing-hero{padding:8px 0 28px}.landing-hero h1{max-width:20ch}.landing-actions{display:flex;flex-wrap:wrap;gap:10px;margin:4px 0 18px}.landing-actions .button{padding:14px 22px;font-size:15px;font-weight:700}.button-quiet{background:transparent;color:#172c31;box-shadow:inset 0 0 0 1px #172c31}.landing-note{max-width:78ch;padding:12px 16px;border-radius:8px;background:#eee9de;font-size:14px;line-height:1.6;color:#44565a}.landing-make{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:clamp(20px,4vw,48px);align-items:start;padding:32px 0;border-top:1px solid var(--line)}.landing-make .fight-clip{margin:0}.landing-prompt{font-size:20px;font-weight:700;line-height:1.4;margin-bottom:16px}.landing-steps{counter-reset:step;list-style:none;padding:0;margin:0;display:grid;gap:14px}.landing-steps li{counter-increment:step;display:grid;grid-template-columns:32px minmax(0,1fr);column-gap:12px}.landing-steps li::before{content:counter(step);grid-row:span 2;display:grid;place-items:center;width:32px;height:32px;border-radius:50%;background:#172c31;color:#fff;font-weight:700;font-size:14px}.landing-steps li p{margin:2px 0 0;color:#44565a;font-size:15px}.landing-arcade{padding:32px 0 8px;border-top:1px solid var(--line)}.landing-arcade h3{margin:28px 0 12px;font-size:18px}.landing-cards{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}.landing-cards li{padding:16px 18px;border:1px solid var(--line);border-radius:10px;background:#fbf9f4}.landing-cards blockquote{margin:8px 0;padding:0 0 0 10px;border-left:3px solid var(--accent);font-size:15px}.landing-cards p{margin:6px 0 0;font-size:14px;color:#44565a}.landing-more{max-width:78ch;margin-top:24px;display:grid;gap:8px}.landing-more details{border:1px solid var(--line);border-radius:10px;padding:12px 16px;background:#fbf9f4}.landing-more summary{cursor:pointer;font-weight:700}.landing-more details p{margin:10px 0 6px;color:#44565a}.connector-hero{padding:40px 0 20px}.connector-hero h2{font-size:clamp(24px,3vw,34px);margin-bottom:10px}.connector-cards{max-width:none;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin:24px 0 70px}.connector-cards section{margin:0;padding:18px;border:1px solid var(--line);border-radius:10px;background:#fbf9f4}.connector-cards section:last-child{grid-column:1/-1}.connector-cards h2{font-size:18px;margin-bottom:8px}.connector-cards p{font-size:15px;color:#44565a}@media(max-width:800px){.landing-make,.landing-cards,.connector-cards{grid-template-columns:1fr}.landing-make .fight-clip{order:-1}}',
  );
  await cp(new URL('../website/cloud-plugin/arcade/', import.meta.url), join(dir, 'arcade'), { recursive: true });
  await cp(new URL('../docs/media/oddbout-gameplay.mp4', import.meta.url), join(dir, 'fight.mp4'));
  await cp(new URL('../website/cloud-plugin/fight-preview.jpg', import.meta.url), join(dir, 'fight-preview.jpg'));
  // Review links must survive full game releases, which replace the public tree.
  await cp(new URL('../website/cloud-plugin/review-20261024/', import.meta.url), join(dir, 'review-20261024'), { recursive: true });
  await cp(new URL('../website/cloud-plugin/review-20261025/', import.meta.url), join(dir, 'review-20261025'), { recursive: true });
  await cp(new URL('../website/cloud-plugin/review-1.0.4/', import.meta.url), join(dir, 'review-1.0.4'), { recursive: true });
}
if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  if (!process.argv[2]) throw new Error('Supply the existing site root');
  await buildCloudPluginSite(resolve(process.argv[2]));
}
