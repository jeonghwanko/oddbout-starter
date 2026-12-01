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
const chatgpt = 'https://chatgpt.com/plugins/plugin_asdk_app_6adc695de1bc8191a604b42bbaa178af';
const repository = 'https://github.com/jeonghwanko/oddbout-starter';
/** The oddbout-starter intro on YouTube, one cut per page language (2026-12-01). */
const intro = { ko: 'aBLqqibVrOk', en: '970cpLpkuv4' };
/** Click-to-load: no YouTube code runs until the visitor presses play; without JavaScript the poster links to YouTube. */
const introPlayer = `<script>document.querySelectorAll('a[data-youtube]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+encodeURIComponent(a.dataset.youtube)+'?autoplay=1&rel=0';f.title=a.getAttribute('aria-label')||'YouTube';f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;a.replaceWith(f);f.focus()}))</script>`;
/** @param {'en'|'ko'} language */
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
  return `<section class="starter-hero"><div class="starter-copy"><h1>${esc(copy.title)}</h1><p class="intro">${esc(copy.lead)}</p>
    <p class="actions"><a class="button" href="${chatgpt}">${esc(copy.start)}</a><a class="button secondary" href="${repository}">${ko ? 'GitHub에서 키트 보기' : 'Get the kit on GitHub'}</a></p>
    <p class="cost"><strong>${esc(copy.cost)}</strong> ${esc(copy.costDetail)}</p></div>
    <figure class="fight-clip"><a class="video-play" href="https://www.youtube.com/watch?v=${intro[language]}" data-youtube="${intro[language]}" aria-label="${ko ? '소개 영상 재생 (48초, YouTube)' : 'Play the intro video (48 seconds, YouTube)'}"><img src="./intro-poster.${language}.webp" width="1280" height="720" fetchpriority="high" alt=""><span class="play" aria-hidden="true"><span class="play-label">${ko ? '소개 영상 · 48초' : 'Watch the intro · 48 s'}</span></span></a><figcaption>${esc(copy.clip)}</figcaption></figure></section>
    <section class="starts"><h2>${esc(copy.startsTitle)}</h2><ul>${copy.starts
      .map(
        ([name, text, label, href, command]) =>
          `<li><h3>${esc(name)}</h3><p>${esc(text)}</p>${command ? `<pre><code>${esc(command)}</code></pre>` : ''}<a href="${esc(href)}">${esc(label)} →</a></li>`,
      )
      .join('')}</ul></section>
    <section class="steps"><h2>${esc(copy.fighterTitle)}</h2><ol>${copy.fighterSteps.map(([label, detail], i) => `<li><span class="step-number">${i + 1}</span><h3>${esc(label)}</h3><p>${esc(detail)}</p></li>`).join('')}</ol></section>
    <section class="arcade"><h2>${esc(copy.arcadeTitle)}</h2><p class="lead">${esc(copy.arcadeLead)}</p><div class="arcade-shots">${pictures
      .map(([file, alt]) => `<a href="./arcade/${file}"><img src="./arcade/${file}" width="1600" height="900" loading="lazy" alt="${alt}"></a>`)
      .join('')}</div>
    <p class="arcade-setup">${esc(copy.setup)}</p>
    <div class="arcade-example"><h3>${esc(copy.exampleTitle)}</h3><p>${esc(copy.example)}</p></div>
    <h3>${esc(copy.promptsTitle)}</h3><ul class="prompt-cards">${copy.prompts
      .map(([label, prompt, result]) => `<li><h4>${esc(label)}</h4><blockquote>${esc(prompt)}</blockquote><p>${esc(result)}</p></li>`)
      .join('')}</ul>
    <h3>${esc(copy.originalsTitle)}</h3><ul class="originals">${copy.originals.map(([name, action]) => `<li><h4>${esc(name)}</h4><p>${esc(action)}</p></li>`).join('')}</ul><p>${esc(copy.launch)}</p>
    <details class="evidence"><summary>${esc(copy.evidenceTitle)}</summary><p>${esc(copy.evidence)}</p><a href="https://poki.com/en/popular">${esc(copy.chart)}</a></details></section>`;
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
        file = key + suffix + '.html',
        index = key === 'index',
        title = index ? arcadeIntro[language].title : p.title,
        description = index ? arcadeIntro[language].lead : p.intro,
        url = `https://oddbout.com/cloud-plugin/${file}`;
      const head = `<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="referrer" content="no-referrer"><title>${esc(title)} · ODDBOUT</title><meta name="description" content="${esc(description)}"><link rel="canonical" href="${url}"><link rel="alternate" hreflang="en" href="https://oddbout.com/cloud-plugin/${key}.html"><link rel="alternate" hreflang="ko" href="https://oddbout.com/cloud-plugin/${key}.ko.html"><meta property="og:type" content="website"><meta property="og:site_name" content="ODDBOUT"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${url}"><meta property="og:image" content="https://oddbout.com/cloud-plugin/fight-preview.jpg"><meta property="og:image:width" content="1280"><meta property="og:image:height" content="720"><meta name="twitter:card" content="summary_large_image"><link rel="icon" href="./icon.svg" type="image/svg+xml"><link rel="stylesheet" href="./style.css">`;
      // The brand is the oddbout-starter mark (docs/assets/icon.svg, 2026-12-01): oddbout.com lists this page under that name.
      const header = `<header><a class="brand" href="./index${suffix}.html"><img src="./icon.svg" width="36" height="36" alt=""><span>oddbout-starter<span class="brand-sub">BY ODDBOUT</span></span></a><nav><a href="https://oddbout.com/">ODDBOUT</a>${keys.map((k, i) => `<a href="./${k + suffix}.html" ${k === key ? 'aria-current="page"' : ''}>${content[language].nav[i]}</a>`).join('')}<a href="./${key + (language === 'ko' ? '' : '.ko')}.html" lang="${language === 'ko' ? 'en' : 'ko'}">${language === 'ko' ? 'EN' : 'KR'}</a></nav></header>`;
      const connector = `<div class="hero${index ? ' connector' : ''}"><${index ? 'h2' : 'h1'}>${esc(p.title)}</${index ? 'h2' : 'h1'}><p class="intro">${esc(p.intro)}</p><p class="meta">ODDBOUT CONNECTOR · ${identity.publisher} · ${identity.effective[key]}</p></div><article>${p.sections.map(([heading, text], i) => `<section><span class="section-number">${String(i + 1).padStart(2, '0')}</span><div><h2>${esc(heading)}</h2><p>${prose(text)}</p></div></section>`).join('')}</article>`;
      const footer = `<footer><p>oddbout-starter · ODDBOUT · ${identity.publisher}</p><p><a href="${repository}">GitHub</a> · <a href="mailto:${identity.support}">${identity.support}</a></p></footer>`;
      const html = `<!doctype html><html lang="${language}">${head}${header}<main>${index ? arcadeGallery(language) : ''}${connector}</main>${footer}${index ? introPlayer : ''}</html>`;
      await writeFile(join(dir, file), html);
    }
  const shared = await readFile(new URL('../website/ai-fighter-creator/style.css', import.meta.url), 'utf8');
  await writeFile(
    join(dir, 'style.css'),
    shared +
      '\n@font-face{font-family:Pretendard;src:url(/fonts/Pretendard-Regular.woff2);font-weight:400;font-display:swap}@font-face{font-family:Pretendard;src:url(/fonts/Pretendard-Bold.woff2);font-weight:700;font-display:swap}' +
      // oddbout-starter pages only: the mark's indigo is the accent; the shared creator stylesheet stays as it is.
      ':root{font-family:Pretendard,Arial,sans-serif;--accent:#4f46e5;--card:#fffdf8}a{color:#3f37c9}article{max-width:800px;margin:45px 0 70px}header nav{flex-wrap:wrap}.brand{letter-spacing:.01em;font-size:18px}.brand-sub{color:#5b6b6e}' +
      '.button{font-weight:700}.button.secondary{background:transparent;color:#172c31;box-shadow:inset 0 0 0 1.5px #172c31}.actions{display:flex;flex-wrap:wrap;gap:10px;margin:22px 0}' +
      '.starter-hero{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:44px;align-items:center;padding:36px 0 48px;border-bottom:1px solid var(--line)}.starter-hero h1{font-size:clamp(30px,4.2vw,50px);line-height:1.2;margin:0 0 16px;word-break:keep-all}.cost{font-size:14px;color:#44565a;margin:0}' +
      '.fight-clip{margin:0}.fight-clip figcaption{margin-top:10px;font-size:13px;color:#5b6b6e}' +
      // The intro video: a dimmed poster with a big centred play button and its label in a pill (as on mimi-seed.oddbout.com); the iframe takes the same box.
      '.video-play,.fight-clip iframe{position:relative;display:block;width:100%;aspect-ratio:16/9;height:auto;border:0;border-radius:14px;overflow:hidden;box-shadow:0 18px 40px rgba(23,44,49,.18);background:#0b0d1a}.video-play img{display:block;width:100%;height:100%;object-fit:cover;transition:transform .4s}.video-play:hover img{transform:scale(1.02)}' +
      '.video-play::after{content:"";position:absolute;inset:0;background:rgba(11,13,26,.25);transition:background .2s}.video-play:hover::after,.video-play:focus-visible::after{background:rgba(11,13,26,.4)}.video-play:focus-visible{outline:3px solid var(--accent);outline-offset:3px}' +
      '.play{position:absolute;inset:0;z-index:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;color:#fff;font-weight:700;font-size:15px}.play::before{content:"";width:clamp(64px,8vw,92px);aspect-ratio:1;border-radius:50%;background:var(--accent) url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 26 26%27%3E%3Cpath d=%27M10 7.5v11l9-5.5z%27 fill=%27%23fff%27/%3E%3C/svg%3E") center/100% no-repeat;box-shadow:0 0 0 6px rgba(255,255,255,.35),0 12px 28px -8px rgba(11,13,26,.7);transition:transform .2s,box-shadow .2s}.video-play:hover .play::before,.video-play:focus-visible .play::before{transform:scale(1.08);box-shadow:0 0 0 10px rgba(255,255,255,.45),0 14px 32px -8px rgba(11,13,26,.75)}.play-label{padding:7px 14px;border-radius:999px;background:rgba(11,13,26,.85)}' +
      'main>section{padding:48px 0;border-bottom:1px solid var(--line)}main>section h2{font-size:clamp(22px,2.6vw,30px);line-height:1.3;margin:0 0 20px;word-break:keep-all}main h3{margin:28px 0 12px}main h4{margin:0 0 6px;font-size:16px}' +
      '.starts ul,.steps ol,.prompt-cards,.originals{list-style:none;padding:0;margin:0;display:grid;gap:14px}.starts ul{grid-template-columns:repeat(4,minmax(0,1fr))}.steps ol,.prompt-cards,.originals{grid-template-columns:repeat(3,minmax(0,1fr))}' +
      '.starts li,.steps li,.prompt-cards li,.originals li{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:20px;display:flex;flex-direction:column}.starts li h3,.steps li h3{margin:0 0 8px;font-size:18px}.starts li p,.steps li p,.prompt-cards p,.originals p{margin:0;font-size:14.5px;color:#33474b}.starts li>a{margin-top:auto;padding-top:14px;font-weight:700;text-decoration:none}' +
      '.starts pre{margin:12px 0 0;background:#172c31;color:#f6f3eb;border-radius:8px;padding:10px 12px;overflow-x:auto;font-size:13px}.starts pre code{background:none;color:inherit;padding:0;font-size:inherit}.step-number{display:inline-grid;place-items:center;width:30px;height:30px;border-radius:50%;background:var(--accent);color:#fff;font-weight:700;font-size:14px;margin-bottom:12px}' +
      '.lead{max-width:72ch}.arcade-setup{color:#44565a}.arcade-example{max-width:78ch;border-left:3px solid var(--accent);padding:2px 0 2px 18px}.arcade-example h3{margin-top:0}.prompt-cards blockquote{margin:4px 0 10px;padding:10px 12px;border-radius:8px;background:#eeecf9;font-size:14.5px}' +
      '.evidence{margin-top:28px;max-width:78ch}.evidence summary{cursor:pointer;font-weight:700}.hero.connector{padding-top:52px}' +
      '.arcade-shots{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin:18px 0}.arcade-shots img{display:block;width:100%;height:auto;border-radius:12px}' +
      '@media(max-width:1000px){.starts ul{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:800px){.starter-hero{grid-template-columns:1fr;gap:28px;padding-top:20px}.steps ol,.prompt-cards,.originals{grid-template-columns:1fr}}@media(max-width:560px){.starts ul,.arcade-shots{grid-template-columns:1fr;gap:10px}.actions .button{flex:1 1 100%;text-align:center}}',
  );
  await cp(new URL('../docs/assets/icon.svg', import.meta.url), join(dir, 'icon.svg'));
  await cp(new URL('../website/cloud-plugin/arcade/', import.meta.url), join(dir, 'arcade'), { recursive: true });
  await cp(new URL('../docs/media/oddbout-gameplay.mp4', import.meta.url), join(dir, 'fight.mp4'));
  await cp(new URL('../website/cloud-plugin/fight-preview.jpg', import.meta.url), join(dir, 'fight-preview.jpg'));
  for (const language of ['ko', 'en'])
    await cp(new URL(`../website/cloud-plugin/intro-poster.${language}.webp`, import.meta.url), join(dir, `intro-poster.${language}.webp`));
  // Review links must survive full game releases, which replace the public tree.
  await cp(new URL('../website/cloud-plugin/review-20261024/', import.meta.url), join(dir, 'review-20261024'), { recursive: true });
  await cp(new URL('../website/cloud-plugin/review-20261025/', import.meta.url), join(dir, 'review-20261025'), { recursive: true });
  await cp(new URL('../website/cloud-plugin/review-1.0.4/', import.meta.url), join(dir, 'review-1.0.4'), { recursive: true });
}
if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  if (!process.argv[2]) throw new Error('Supply the existing site root');
  await buildCloudPluginSite(resolve(process.argv[2]));
}
