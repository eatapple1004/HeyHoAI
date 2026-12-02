// 도피아 홈페이지 소개 PDF — content.mjs(홈페이지와 같은 단일 소스)로 만든다.
//   1) 로컬 서버(V3)에서 실제 화면을 캡처  2) A4 가로 HTML 조립  3) Chrome으로 PDF 출력
// 사용: (public/company 를 8090 으로 띄운 상태에서)
//   node scripts/company-site/brochure.mjs [출력.pdf]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';
import { site, hero, about, services, projects, process as proc, contact } from './content.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(here, '../..');
const MEDIA = path.join(ROOT, 'public/company/assets/media');
const WORK = path.join(ROOT, 'artifacts/company-brochure');
const OUT = process.argv[2] || path.join(process.env.HOME, 'Downloads/도피아_홈페이지_소개서.pdf');
const BASE = process.env.SITE || 'http://localhost:8090/v3/';
const require = createRequire(path.join(ROOT, 'artifacts/jp-demo/scripts/node_modules/'));
const { chromium } = require('playwright-core');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

fs.mkdirSync(path.join(WORK, 'shots'), { recursive: true });
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const m = p => pathToFileURL(path.join(MEDIA, p)).href;
const shot = n => pathToFileURL(path.join(WORK, 'shots', n)).href;
const P = Object.fromEntries(projects.map(p => [p.slug, p]));

// ---------- 1. 실제 화면 캡처 ----------
const browser = await chromium.launch({ executablePath: CHROME });
async function cap(name, url, { w = 1440, h = 900, scrollTo = null } = {}) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 2, reducedMotion: 'reduce' });
  await page.goto(BASE + url, { waitUntil: 'networkidle' });
  await page.addStyleTag({ content: '[data-reveal]{opacity:1!important;transform:none!important} .mbar{display:none!important} .hs-progress{display:none!important}' });
  if (scrollTo) await page.locator(scrollTo).first().evaluate(el => window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 90));
  await page.waitForTimeout(900);
  await page.screenshot({ path: path.join(WORK, 'shots', name), type: 'jpeg', quality: 82 });
  await page.close();
}
await cap('home.jpg', 'index.html');
await cap('home-projects.jpg', 'index.html', { scrollTo: '#projects' });
await cap('projects.jpg', 'projects.html');
await cap('about.jpg', 'about.html');
await cap('detail.jpg', 'p/uri-clinic.html', { scrollTo: '.fps' });
await cap('m-home.jpg', 'index.html', { w: 390, h: 844 });
await cap('m-detail.jpg', 'p/mimi-pharm.html', { w: 390, h: 844, scrollTo: '.reels' });

// ---------- 2. HTML ----------
let pageNo = 0;
const TOTAL = 10;
const sheet = (cls, inner, { foot = true } = {}) => {
  pageNo++;
  return `<section class="pg ${cls}">${inner}${foot ? `<footer class="pf"><span class="pf-logo"><img src="${m('brand/logo-mark.png')}" alt="">Doppia</span><span>${String(pageNo).padStart(2, '0')} / ${String(TOTAL).padStart(2, '0')}</span></footer>` : ''}</section>`;
};
const head = (no, en, title, lead = '') => `<header class="hd"><p class="kk"><b>${no}</b>${esc(en)}</p><h2>${title}</h2>${lead ? `<p class="lead">${esc(lead)}</p>` : ''}</header>`;
const frame = (src, cls = '') => `<div class="frame ${cls}"><div class="bar"><i></i><i></i><i></i></div><img src="${src}" alt=""></div>`;
const phone = (src, cls = '') => `<div class="phone ${cls}"><img src="${src}" alt=""></div>`;
const did = p => `<ul class="did">${p.detail.did.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
const urlList = p => p.urls?.length ? `<p class="url">${p.urls.map(u => `<a href="${esc(u.url)}">${esc(u.url.replace(/^https?:\/\//, '').replace(/\/$/, ''))}</a>${u.note ? ` <span>(${esc(u.note)})</span>` : ''}`).join('<br>')}</p>` : '';
const pjHead = (p, n) => `<p class="kk"><b>${String(n).padStart(2, '0')}</b>${esc(p.type)}</p><p class="client">${esc(p.client)}</p><h2>${esc(p.title)}</h2>${p.brief ? `<p class="brief"><span>시작은 이 이야기였습니다</span>${esc(p.brief)}</p>` : ''}<p class="sum">${esc(p.summary)}</p>`;
const S = Object.fromEntries(services.map(s => [s.id, s]));
const svcCases = s => s.cases.map(c => typeof c === 'string' ? `${P[c].client} · ${P[c].title}` : `${P[c.slug].client} · ${c.title}`);

const pages = [];

// 1 표지
pages.push(sheet('cover', `
  <div class="cv-l">
    <p class="cv-brand"><img src="${m('brand/logo-mark.png')}" alt=""><span>Doppia</span> 도피아</p>
    <p class="kk">Homepage Introduction · 홈페이지 소개서</p>
    <h1>${hero.title.replace('<br>', '<br><em>')}</em></h1>
    <p class="lead">${esc(site.description)}</p>
    <ul class="cv-menu">${site.nav.map((n, i) => `<li><b>${String(i + 1).padStart(2, '0')}</b>${esc(n.label)}</li>`).join('')}</ul>
  </div>
  <div class="cv-r">${frame(shot('home.jpg'), 'cv-frame')}${phone(shot('m-home.jpg'), 'cv-phone')}</div>`, { foot: false }));

// 2 도피아는
const secs = about.page.sections;
pages.push(sheet('about', `
  ${head('01', 'About Doppia', '말로 설명하던 것을,<br>보고 써 볼 수 있게 만드는 팀', about.page.lead)}
  <div class="cols3">${secs.map(s => `<article><p class="kk2">${esc(s.kicker)}</p><h3>${esc(s.title)}</h3>${s.paras.map(t => `<p>${esc(t)}</p>`).join('')}</article>`).join('')}</div>`));

// 3 홈페이지 한눈에
pages.push(sheet('map', `
  ${head('02', 'Site Map', '홈페이지는 이렇게 구성됩니다', '메뉴 4개. 모든 서비스 설명이 실제 프로젝트 사례로 이어지고, 대표 프로젝트마다 상세 페이지가 있습니다.')}
  <div class="smap">
    <figure>${frame(shot('home-projects.jpg'))}<figcaption><b>홈</b>첫 화면 슬라이드 → 대표 프로젝트 4개(형식별 배치) → 서비스 → 일하는 순서 → 문의</figcaption></figure>
    <figure>${frame(shot('projects.jpg'))}<figcaption><b>프로젝트</b>대표 프로젝트와 그 밖의 작업을 한 곳에 모은 목록</figcaption></figure>
    <figure>${frame(shot('detail.jpg'))}<figcaption><b>프로젝트 상세</b>의뢰 배경 → 도피아가 한 일 → 실제 결과물(이미지·영상·구조도·실제 주소)</figcaption></figure>
    <figure>${frame(shot('about.jpg'))}<figcaption><b>도피아 소개</b>무엇을 하는지 · 왜 시작했는지 · 일하는 방식 · 회사 정보</figcaption></figure>
    <figure class="mob">${phone(shot('m-detail.jpg'))}<figcaption><b>모바일</b>모든 페이지가 휴대폰 화면에 맞춰 바뀝니다</figcaption></figure>
  </div>`));

// 4 서비스
pages.push(sheet('svc', `
  ${head('03', 'Services', '맡길 수 있는 일', '하시려는 이야기와 가장 가까운 칸을 찾아보세요. 같은 이야기로 만든 실제 사례가 붙어 있습니다.')}
  <div class="svcs">${services.map((s, i) => `<article><p class="ask"><span>이런 이야기라면</span>${esc(s.ask)}</p><p class="no">${String(i + 1).padStart(2, '0')}</p><h3>${esc(s.title)}</h3><p>${esc(s.body)}</p><p class="cases-t">관련 사례</p><ul>${svcCases(s).map(c => `<li>${esc(c)}</li>`).join('')}</ul></article>`).join('')}</div>`));

// 5 재노바
const j = P.jaenova;
pages.push(sheet('pj pj-web', `
  <div class="pj-txt">${pjHead(j, 1)}${did(j)}${urlList(j)}</div>
  <div class="pj-vis">${frame(m(j.cover.desktop.src), 'big')}${phone(m(j.cover.mobile.src), 'over')}</div>`));

// 6 우리의원
const u = P['uri-clinic'];
pages.push(sheet('pj pj-uri', `
  <div class="pj-txt">${pjHead(u, 2)}${did(u)}<p class="disc">디자인 검토용 공간계획 제안입니다. 시공 도면이 아닙니다.</p></div>
  <div class="uri-vis">
    <figure class="u-a"><img src="${m('uri/2f-reception.jpg')}" alt=""><figcaption>2F 우리의원 · 접수</figcaption></figure>
    <figure class="u-b"><img src="${m('uri/3f-living.jpg')}" alt=""><figcaption>3F 부부 레지던스 · 거실</figcaption></figure>
    <figure class="u-c"><img src="${m('uri/2f-lounge.jpg')}" alt=""><figcaption>2F 라운지</figcaption></figure>
    <figure class="u-d"><img src="${m('uri/plan-2f.png')}" alt="" class="plan"><figcaption>2F 층별 구조도</figcaption></figure>
  </div>`));

// 7 미미팜
const mi = P['mimi-pharm'];
pages.push(sheet('pj pj-mimi', `
  <div class="pj-txt">${pjHead(mi, 3)}${did(mi)}</div>
  <div class="mimi-vis">
    <div class="reels">${mi.reels.slice(0, 4).map(r => `<figure>${phone(m(r.poster))}<figcaption>${esc(r.label)}</figcaption></figure>`).join('')}</div>
    <div class="docs">${mi.docs.map(d => `<figure><img src="${m(d.src)}" alt=""><figcaption><b>${esc(d.title)}</b></figcaption></figure>`).join('')}</div>
    <div class="press"><p class="cases-t">언론 보도</p>${mi.press.map(a => `<a href="${esc(a.url)}"><span>${esc(a.outlet)} · ${esc(a.date.replace(/-/g, '.'))}</span>${esc(a.title)}</a>`).join('')}</div>
  </div>`));

// 8 인천대
const inu = P['inu-album'];
pages.push(sheet('pj pj-inu', `
  <div class="pj-txt">${pjHead(inu, 4)}${did(inu)}${urlList(inu)}<p class="disc">앨범 속 인물은 AI로 만든 가상 인물입니다.</p></div>
  <div class="inu-vis">${['album-top', 'album-letter', 'album-timeline', 'album-gallery'].map(n => phone(m(`inu/${n}.jpg`))).join('')}</div>`));

// 9 그 밖의 작업 + 일하는 순서
const others = projects.filter(p => !p.featured);
pages.push(sheet('more', `
  ${head('04', 'More Work · Process', '그 밖의 작업과 일하는 순서')}
  <div class="more-grid">
    <div class="others">${others.map(p => `<article><p class="kk2">${esc(p.type)}</p><h3>${esc(p.client)} · ${esc(p.title)}</h3><p>${esc(p.summary)}</p></article>`).join('')}</div>
    <div class="proc"><h3>${esc(proc.title)}</h3><p class="lead s">${esc(proc.lead)}</p><ol>${proc.steps.map((s, i) => `<li><b>${String(i + 1).padStart(2, '0')}</b><span class="en">${esc(s.en)}</span><strong>${esc(s.title)}</strong><em>${esc(s.body)}</em></li>`).join('')}</ol>
      <h3 class="pr-t">${esc(about.page.principles.title)}</h3><ul class="prin">${about.page.principles.items.map(x => `<li><strong>${esc(x.title)}</strong>${esc(x.body)}</li>`).join('')}</ul></div>
  </div>`));

// 10 문의
const co = site.company;
pages.push(sheet('end', `
  <div class="end-l">
    <p class="kk"><b>05</b>Contact</p>
    <h2>${esc(contact.title).replace('프로젝트', '<em>프로젝트</em>')}</h2>
    <p class="lead">${esc(contact.body)}</p>
    <p class="mail"><a href="mailto:${esc(site.contactEmail)}">${esc(site.contactEmail)}</a></p>
  </div>
  <div class="end-r">
    <table>${[['서비스명', '도피아 (Doppia)'], ['운영사', co.name], ['대표', co.ceo], ['사업자등록번호', co.bizNo], ['주소', co.address], ['AI 콘텐츠 도구', 'doppia.ai'], ['문의', site.contactEmail]].map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</table>
  </div>`));

if (pageNo !== TOTAL) throw new Error(`페이지 수 ${pageNo} ≠ ${TOTAL}`);

const css = fs.readFileSync(path.join(here, 'brochure.css'), 'utf8');
const html = `<!doctype html><html lang="ko"><head><meta charset="utf-8"><title>도피아 홈페이지 소개서</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wght@600;700;800;900&display=swap">
<style>${css}</style></head><body>${pages.join('\n')}</body></html>`;
const htmlPath = path.join(WORK, 'brochure.html');
fs.writeFileSync(htmlPath, html);

// ---------- 3. PDF ----------
const pg = await browser.newPage({ viewport: { width: 1123, height: 794 } });
await pg.goto(pathToFileURL(htmlPath).href, { waitUntil: 'networkidle' });
await pg.evaluate(() => document.fonts.ready);
// 넘침 검사: 각 페이지 안 요소가 페이지 밖으로 나가면 실패
const over = await pg.evaluate(() => [...document.querySelectorAll('.pg')].flatMap((s, i) => {
  const r = s.getBoundingClientRect();
  return [...s.querySelectorAll('*')].filter(e => { const b = e.getBoundingClientRect(); return b.width && (b.bottom > r.bottom + 1 || b.right > r.right + 1); }).slice(0, 3).map(e => `p${i + 1}: ${e.tagName}.${e.className} ${Math.round(e.getBoundingClientRect().bottom - r.bottom)}px`);
}));
const broken = await pg.evaluate(() => [...document.images].filter(i => !i.naturalWidth).map(i => i.src));
await pg.pdf({ path: OUT, width: '297mm', height: '210mm', printBackground: true, preferCSSPageSize: true });
for (let i = 0; i < TOTAL; i++) {
  await pg.evaluate(k => window.scrollTo(0, k * 794), i);
  await pg.screenshot({ path: path.join(WORK, `page-${String(i + 1).padStart(2, '0')}.png`), clip: { x: 0, y: i * 794, width: 1123, height: 794 }, fullPage: true });
}
await browser.close();
console.log(over.length ? `⚠ 넘침:\n${over.join('\n')}` : '넘침 없음');
console.log(broken.length ? `⚠ 깨진 이미지: ${broken.join(', ')}` : '이미지 이상 없음');
console.log(`PDF: ${OUT}\n미리보기: ${WORK}/page-*.png`);
