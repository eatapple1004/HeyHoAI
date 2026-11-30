// 도피아 공식 홈페이지 정적 빌드
//   node scripts/company-site/build.mjs
// content.mjs 를 읽어 public/company/ 아래 HTML 을 만들고, 빠진 미디어·잘못된 참조를 검사합니다.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { site, hero, about, contact, services, projects, facts, process } from './content.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../../public/company');
const MEDIA = path.join(ROOT, 'assets/media');
// 디자인 버전 — 같은 content.mjs 로 두 벌을 만듭니다.
//   v1 = 밝은 포트폴리오 (public/company/)
//   jaenova = 재노바 아너스 V1 참고 다크 프리미엄 (public/company/v2/)
const THEMES = [
  { id: 'v1', name: 'V1 · 브라이트 포트폴리오', dir: '', ap: '' },
  { id: 'jaenova', name: 'V2 · 다크 프리미엄 (재노바 아너스 참고)', dir: 'v2', ap: '../' },
  { id: 'doppia', name: 'V3 · 도피아 오리지널 (들은 이야기 → 결과물)', dir: 'v3', ap: '../' },
];
let OUT = ROOT, AP = '', THEME = THEMES[0];
const VER = Date.now().toString(36);
const problems = [];

const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const bySlug = Object.fromEntries(projects.map(p => [p.slug, p]));
const featured = projects.filter(p => p.featured).sort((a, b) => a.order - b.order);
const others = projects.filter(p => !p.featured);

function media(rel) {
  if (!fs.existsSync(path.join(MEDIA, rel))) problems.push(`미디어 없음: ${rel}`);
  return `${AP}assets/media/${rel}`;
}
const projHref = p => (p.detail ? `p/${p.slug}.html` : `projects.html#${p.slug}`);

// ---------- 조각 ----------
const img = (m, pre, cls = '', eager = false) =>
  `<img class="${cls}" src="${pre}${media(m.src)}" width="${m.w}" height="${m.h}" alt="${esc(m.alt || '')}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
const browser = (inner, cls = '') =>
  `<div class="frame-browser ${cls}"><div class="fb-bar" aria-hidden="true"><i></i><i></i><i></i></div><div class="fb-view">${inner}</div></div>`;
const phone = (inner, cls = '') => `<div class="frame-phone ${cls}"><div class="fp-view">${inner}</div></div>`;
const video = (v, pre, label) =>
  `<video class="vid" src="${pre}${media(v.src)}" poster="${pre}${media(v.poster)}" width="${v.w}" height="${v.h}" muted loop playsinline controls preload="none" data-autoplay aria-label="${esc(label || '영상')}"></video>`;
const figR = (inner, caption) => fig(inner, caption);
const fig = (inner, caption) => `<figure class="blk" data-reveal>${inner}${caption ? `<figcaption>${esc(caption)}</figcaption>` : ''}</figure>`;

function duo(desktopHtml, mobile, pre, eager = false) {
  return `<div class="duo">${browser(desktopHtml, 'duo-d')}${phone(img(mobile, pre, '', eager), 'duo-m')}</div>`;
}

function compareGrid(p, pre) {
  const c = p.compare;
  const src = `<figure class="cmp-src">${img(c.source, pre)}<figcaption><b>${esc(c.source.label)}</b><span>${esc(c.source.note)}</span></figcaption></figure>`;
  const items = c.items.map(it => {
    let m;
    if (it.video) m = `<div class="cmp-media is-video">${video(it.video, pre, it.purpose + ' 영상')}</div>`;
    else if (it.extra) m = `<div class="cmp-media is-two">${img(it, pre)}${img(it.extra, pre)}</div>`;
    else m = `<div class="cmp-media">${img(it, pre)}</div>`;
    return `<figure class="cmp-item">${m}<figcaption><b>${esc(it.purpose)}</b><span>${esc(it.note)}</span></figcaption></figure>`;
  }).join('');
  return `<div class="cmp"><div class="cmp-left">${src}<div class="cmp-arrow" aria-hidden="true">→</div></div><div class="cmp-right">${items}</div></div>`;
}

const phones = (p, pre) =>
  `<div class="phones" role="list">${p.phones.map(m => `<figure class="phones-item" role="listitem">${phone(img(m, pre))}<figcaption>${esc(m.label)}</figcaption></figure>`).join('')}</div>`;

function floors(p, pre = '') {
  const fl = p.floors.map(f => f.image
    ? `<div class="floor floor-img">${img(f.image, pre)}<span class="floor-tag"><b>${esc(f.floor)}</b>${esc(f.name)}</span></div>`
    : `<div class="floor"><span class="floor-no">${esc(f.floor)}</span><span class="floor-name">${esc(f.name)}</span></div>`).join('');
  const dv = p.deliverables.map(d => `<li>${esc(d)}</li>`).join('');
  return `<div class="space"><div class="building" aria-label="한 건물, 두 개의 층">${fl}<div class="ground" aria-hidden="true"></div></div><div class="space-dv"><p class="dv-title">층마다 따로 준비한 결과물</p><ul class="dv">${dv}</ul></div></div>`;
}

// 세로 영상 묶음 (미미팜)
const reels = (p, pre, max = 99) => `<div class="reels" role="list">${p.reels.slice(0, max).map(v => `<figure class="reel" role="listitem">${phone(video(v, pre, v.alt))}<figcaption>${esc(v.label)}</figcaption></figure>`).join('')}</div>`;
const docs = (p, pre) => `<div class="docs">${p.docs.map(d => `<figure class="doc">${browser(img(d, pre))}<figcaption><b>${esc(d.title)}</b><span>${esc(d.note)}</span></figcaption></figure>`).join('')}</div>`;

// 층별 평면도 + 방 번호 → 그 방의 시안 (평면의 어느 공간인지 짝지어 보기)
function floorPlans(p, pre) {
  return p.floorPlans.map(f => {
    const pins = f.rooms.map((r, i) => `<button type="button" class="fp-pin${i === 0 ? ' is-active' : ''}" style="left:${r.x}%;top:${r.y}%" data-pin="${f.id}-${i}" aria-controls="room-${f.id}-${i}" aria-pressed="${i === 0}"><span aria-hidden="true">${i + 1}</span><span class="sr">${esc(r.name)} 시안 보기</span></button>`).join('');
    const chips = f.rooms.map((r, i) => `<li><button type="button" class="fp-chip${i === 0 ? ' is-active' : ''}" data-pin="${f.id}-${i}" aria-controls="room-${f.id}-${i}" aria-pressed="${i === 0}"><span class="fp-no" aria-hidden="true">${i + 1}</span>${esc(r.name)}</button></li>`).join('');
    const rooms = f.rooms.map((r, i) => `<figure class="fp-room${i === 0 ? ' is-active' : ''}" id="room-${f.id}-${i}" data-room="${f.id}-${i}">
        <div class="fp-imgs${r.images.length > 1 ? ' has-more' : ''}">${r.images.map(m => img(m, pre)).join('')}</div>
        <figcaption><b><span class="fp-no" aria-hidden="true">${i + 1}</span>${esc(f.floor)} · ${esc(r.name)}</b><span>${esc(r.text)}</span></figcaption>
      </figure>`).join('');
    return `<section class="fp" data-fp aria-labelledby="fp-${f.id}">
    <div class="fp-head"><p class="fp-floor">${esc(f.floor)}</p><div><h3 id="fp-${f.id}">${esc(f.name)}</h3><p>${esc(f.body)}</p></div></div>
    <div class="fp-grid">
      <div class="fp-side">
        <div class="fp-plan">${img(f.plan, pre)}${pins}</div>
        <p class="fp-hint">평면의 번호나 아래 방 이름을 누르면 그 공간의 시안이 보입니다.</p>
        <ul class="fp-chips">${chips}</ul>
      </div>
      <div class="fp-rooms" aria-live="polite">${rooms}</div>
    </div>
  </section>`;
  }).join('');
}

function projectLinks(p, pre, { more = true } = {}) {
  const out = [];
  if (more && p.detail) out.push(`<a class="link-more" href="${pre}p/${p.slug}.html">작업 자세히 보기 <span aria-hidden="true">→</span></a>`);
  if (more && p.detail && p.extraLink) out.push(`<a class="link-more link-sub" href="${pre}p/${p.slug}.html#${p.extraLink.hash}">${esc(p.extraLink.label)} <span aria-hidden="true">→</span></a>`);
  if (p.links?.demo) out.push(`<a class="btn btn-line" href="${esc(p.links.demo)}" target="_blank" rel="noopener">3D 공간 둘러보기 <span aria-hidden="true">↗</span></a>`);
  if (p.links?.live) out.push(`<a class="btn btn-line" href="${esc(p.links.live)}" target="_blank" rel="noopener">사이트 방문 <span aria-hidden="true">↗</span></a>`);
  return out.length ? `<div class="pj-links">${out.join('')}</div>` : '';
}

function featuredMedia(p, pre) {
  switch (p.layout) {
    case 'web': return duo(img(p.cover.desktop, pre), p.cover.mobile, pre) + (p.cover.caption ? `<p class="media-note">${esc(p.cover.caption)}</p>` : '');
    case 'interactive': return duo(video(p.cover.video, pre, p.cover.video.label), p.cover.mobile, pre) + `<p class="media-note">${esc(p.cover.video.label)}</p>`;
    case 'space': return floors(p, pre);
    case 'compare': return compareGrid(p, pre);
    case 'album': return phones(p, pre);
    case 'reels': return reels(p, pre, 4);
  }
  problems.push(`알 수 없는 layout: ${p.slug}`);
  return '';
}

// ---------- 공통 틀 ----------
function page({ title, desc, pre, body, active }) {
  const nav = site.nav.map(n => `<a href="${pre}${n.href}"${active === n.label ? ' aria-current="page"' : ''}>${esc(n.label)}</a>`).join('');
  const c = site.company;
  return `<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc || site.description)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc || site.description)}">
<meta property="og:image" content="${pre}${AP}assets/media/jaenova/home-desktop.jpg">
<link rel="icon" type="image/png" href="${pre}${AP}assets/media/brand/logo-mark.png">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wght@600;700;800;900&display=swap">
<script>document.documentElement.classList.add('js')</script>
<link rel="stylesheet" href="${pre}${AP}assets/css/site.css?v=${VER}">${THEME.id === 'jaenova' ? `\n<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Inter:wght@400;500;600&family=Noto+Sans+KR:wght@400;500;700&family=Noto+Serif+KR:wght@500;600;700&display=swap">\n<link rel="stylesheet" href="${pre}${AP}assets/css/theme-jaenova.css?v=${VER}">` : ''}${THEME.id === 'doppia' ? `\n<link rel="stylesheet" href="${pre}${AP}assets/css/theme-doppia.css?v=${VER}">` : ''}
<script src="${pre}${AP}assets/js/site.js?v=${VER}" defer></script>
</head>
<body class="theme-${THEME.id}">
<a class="skip" href="#main">본문으로 바로가기</a>
<header class="hd" data-hd>
  <div class="wrap hd-in">
    <a class="logo" href="${pre}index.html" aria-label="도피아 홈"><img src="${pre}${AP}assets/media/brand/logo-mark.png" width="28" height="28" alt=""><span>DOPPIA</span></a>
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="gnb" data-menu-btn><span class="sr">메뉴 열기</span><i></i><i></i></button>
    <nav class="gnb" id="gnb" aria-label="주 메뉴" data-menu>${nav}</nav>
  </div>
</header>
<main id="main">
${body}
</main>
<footer class="ft">
  <div class="wrap ft-in">
    <div class="ft-brand"><span class="logo-txt">DOPPIA</span><a href="mailto:${site.contactEmail}">${site.contactEmail}</a></div>
    <p class="ft-biz">${esc(c.name)} · 대표 ${esc(c.ceo)} · 사업자등록번호 ${esc(c.bizNo)}<br>${esc(c.address)}</p>
    <p class="ft-ver">검토용 · ${esc(THEME.name)} · <a href="${pre}${AP}versions.html">디자인 버전 비교</a></p>
  </div>
</footer>
<a class="mbar" href="${mailto()}" data-mbar>프로젝트 문의하기 <span aria-hidden="true">→</span></a>
</body>
</html>
`;
}

const mailto = () => `mailto:${site.contactEmail}?subject=${encodeURIComponent(site.contactSubject)}`;
const contactBand = pre => `
<section class="sec contact" id="contact" aria-labelledby="contact-t">
  <span class="bgword bgword-dark" aria-hidden="true">CONTACT</span>
  <div class="wrap contact-in" data-reveal>
    <h2 id="contact-t">${esc(contact.title)}</h2>
    <p>${esc(contact.body)}</p>
    <div class="contact-act"><a class="btn btn-solid" href="${mailto()}">${esc(contact.button)}</a><span class="contact-mail">${site.contactEmail}</span></div>
  </div>
</section>`;

// ---------- 홈 ----------
const secHead = ({ no, en, title, lead, id, tag = 'h2' }) =>
  `<div class="sec-head" data-reveal><p class="kicker"><span class="k-no">${no}</span><span class="k-line" aria-hidden="true"></span>${esc(en)}</p><${tag} id="${id}">${title}</${tag}>${lead ? `<p class="sec-lead">${esc(lead)}</p>` : ''}</div>`;

function slideMedia(sl, pre, eager) {
  if (sl.kind === 'duo') return duo(img(sl.desktop, pre, '', eager), sl.mobile, pre, eager);
  if (sl.kind === 'strip') return `<div class="hs-strip">${sl.images.map(m => `<figure>${img(m, pre, '', eager)}<figcaption>${esc(m.tag)}</figcaption></figure>`).join('')}</div>`;
  if (sl.kind === 'floors') return `<div class="hs-floors">${[...sl.images].reverse().map(m => `<figure>${img(m, pre, '', eager)}<figcaption>${esc(m.tag)}</figcaption></figure>`).join('')}</div>`;
  if (sl.kind === 'phones') return `<div class="hs-phones">${sl.images.map(m => phone(img(m, pre, '', eager))).join('')}</div>`;
  problems.push(`알 수 없는 slide kind: ${sl.kind}`);
  return '';
}

function home() {
  const pre = '';
  const slides = hero.slides.map((sl, i) => {
    const p = bySlug[sl.project];
    if (!p) problems.push(`슬라이드 프로젝트 없음: ${sl.project}`);
    return `<figure class="hs-slide${i === 0 ? ' is-active' : ''}" id="hs-${i}" role="tabpanel" aria-label="${esc(sl.label)}" data-slide${i ? ' aria-hidden="true"' : ''}>
        ${THEME.id === 'doppia' && p.brief
          ? `<div class="bm"><div class="bm-in"><p class="bm-label">들은 이야기</p><p class="bm-text"><span class="sr">${esc(p.brief)}</span><span aria-hidden="true" data-type>${esc(p.brief)}</span></p></div><span class="bm-arrow" aria-hidden="true"><i></i></span><div class="bm-out"><p class="bm-label">도피아가 만든 것</p><a class="hs-media" href="${projHref(p)}"${i ? ' tabindex="-1"' : ''}>${slideMedia(sl, pre, i === 0)}</a></div></div>`
          : `<a class="hs-media" href="${projHref(p)}"${i ? ' tabindex="-1"' : ''}>${slideMedia(sl, pre, i === 0)}</a>`}
        <figcaption class="hero-cap"><b>${esc(sl.label)}</b><span>${esc(sl.caption)}</span></figcaption>
      </figure>`;
  }).join('');
  const tabs = hero.slides.map((sl, i) => `<button type="button" role="tab" class="hs-tab" aria-selected="${i === 0}" aria-controls="hs-${i}" data-tab="${i}"><span class="hs-tab-no">${String(i + 1).padStart(2, '0')}</span><span class="hs-tab-t">${esc(sl.tab)}</span><i class="hs-bar" aria-hidden="true"><i></i></i></button>`).join('');
  const heroHtml = `
<section class="hero" aria-labelledby="hero-t">
  <div class="hero-grid" aria-hidden="true"></div>
  <div class="wrap hero-in">
    <div class="hero-txt">
      <p class="kicker hero-kicker"><span class="k-line" aria-hidden="true"></span>${THEME.id === 'doppia' ? 'From words to work' : 'Doppia · 도피아'}</p>
      <h1 id="hero-t">${hero.title.replace(/<br>(.*)$/, '<br><span class="l2">$1</span>')}</h1>
      <p class="hero-lead">${esc(hero.lead)}</p>
      <a class="btn btn-solid" href="${hero.cta.href}">${esc(hero.cta.label)} <span aria-hidden="true">↓</span></a>
    </div>
    <div class="hs" data-slider aria-roledescription="carousel" aria-label="대표 결과물">
      <div class="hs-stage">${slides}</div>
      <div class="hs-ctrl">
        <div class="hs-tabs" role="tablist" aria-label="결과물 고르기">${tabs}</div>
        <button type="button" class="hs-pause" data-pause aria-label="자동 넘김 멈추기"><span aria-hidden="true"></span></button>
      </div>
    </div>
  </div>
</section>`;

  const feat = featured.map((p, i) => `
  <article class="pj pj-${p.layout}" id="${p.slug}" aria-labelledby="pj-${p.slug}">
    <div class="pj-head" data-reveal>
      <span class="pj-bigno" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
      ${THEME.id === 'doppia' && p.brief ? `<p class="pj-brief"><span>시작은 이 이야기였습니다</span>${esc(p.brief)}</p>` : ''}
      <p class="pj-meta">${esc(p.type)}</p>
      <p class="pj-client">${esc(p.client)}</p>
      <h3 id="pj-${p.slug}">${esc(p.title)}</h3>
      <p class="pj-sum">${esc(p.summary)}</p>
      ${projectLinks(p, pre)}
    </div>
    <div class="pj-media" data-reveal>${featuredMedia(p, pre)}</div>
  </article>`).join('');

  const otherRows = others.map(p => `<li id="${p.slug}" data-reveal><p class="row-client">${esc(p.client)}</p><p class="row-title">${esc(p.title)} <span class="row-type">${esc(p.type)}</span></p><p class="row-sum">${esc(p.summary)}</p></li>`).join('');

  const factHtml = facts.map(f => {
    const inner = `<p class="fact-v"><b data-count="${f.count}">${f.count}</b><span>${esc(f.unit)}</span></p><p class="fact-l">${esc(f.label)}</p><p class="fact-n">${esc(f.note)}</p>`;
    if (f.project && !bySlug[f.project]) problems.push(`숫자 띠 프로젝트 없음: ${f.project}`);
    return f.project ? `<a class="fact" href="${projHref(bySlug[f.project])}${f.hash ? '#' + f.hash : ''}" data-reveal>${inner}</a>` : `<div class="fact" data-reveal>${inner}</div>`;
  }).join('');

  const svc = services.map((s, i) => {
    const cases = s.cases.map(c => {
      const slug = typeof c === 'string' ? c : c.slug;
      const p = bySlug[slug];
      if (!p) { problems.push(`서비스 ${s.id} 의 사례 없음: ${slug}`); return ''; }
      const href = typeof c === 'string' || !c.hash ? projHref(p) : `p/${p.slug}.html#${c.hash}`;
      return `<a href="${href}">${esc(p.client)} <span>${esc(c.title || p.title)}</span></a>`;
    }).join('');
    return `<article class="svc" data-reveal>${THEME.id === 'doppia' && s.ask ? `<p class="svc-ask"><span>이런 이야기라면</span>${esc(s.ask)}</p>` : ''}<p class="svc-no">${String(i + 1).padStart(2, '0')}</p><h3>${esc(s.title)}</h3><p>${esc(s.body)}</p><div class="svc-cases"><p class="svc-cases-t">관련 사례</p>${cases}</div></article>`;
  }).join('');

  const steps = process.steps.map((st, i) => `<li data-reveal><span class="ps-dot">${String(i + 1).padStart(2, '0')}</span><p class="ps-en">${esc(st.en)}</p><h3>${esc(st.title)}</h3><p class="ps-b">${esc(st.body)}</p></li>`).join('');

  const body = `${heroHtml}
<section class="sec sec-proj" id="projects" aria-labelledby="projects-t">
  <span class="bgword" aria-hidden="true">PROJECTS</span>
  <div class="wrap">
    ${secHead({ no: '01', en: 'Projects', title: '대표 프로젝트', lead: '말로 설명하던 사업과 공간을, 직접 보고 써 볼 수 있는 결과물로 만든 작업들입니다.', id: 'projects-t' })}
    <div class="pj-list">${feat}</div>
    <div class="others">
      <h3 class="others-t" data-reveal>그 밖의 작업</h3>
      <ul class="rows">${otherRows}</ul>
      <a class="link-more" href="projects.html">전체 프로젝트 보기 <span aria-hidden="true">→</span></a>
    </div>
  </div>
</section>
<section class="facts" aria-label="숫자로 보는 작업">
  <div class="wrap facts-in">${factHtml}</div>
</section>
<section class="sec sec-tint" id="services" aria-labelledby="services-t">
  <span class="bgword" aria-hidden="true">SERVICES</span>
  <div class="wrap">
    ${secHead({ no: '02', en: 'Services', title: '맡길 수 있는 일', lead: THEME.id === 'doppia' ? '하시려는 이야기와 가장 가까운 칸을 찾아보세요. 같은 이야기로 만든 실제 사례가 붙어 있습니다.' : '모든 서비스는 실제 사례와 이어져 있습니다. 비슷한 프로젝트부터 살펴보세요.', id: 'services-t' })}
    <div class="svc-grid">${svc}</div>
  </div>
</section>
<section class="sec sec-dark" id="process" aria-labelledby="process-t">
  <div class="wrap">
    ${secHead({ no: '03', en: 'Process', title: esc(process.title), lead: process.lead, id: 'process-t' })}
    <ol class="ps">${steps}</ol>
  </div>
</section>
<section class="sec" id="about" aria-labelledby="about-t">
  <span class="bgword" aria-hidden="true">ABOUT</span>
  <div class="wrap about-in">
    ${secHead({ no: '04', en: 'About', title: esc(about.title), id: 'about-t' })}
    <p class="about-body" data-reveal>${esc(about.body)}</p>
    <a class="link-more about-more" href="about.html">${esc(about.more)} <span aria-hidden="true">→</span></a>
  </div>
</section>
${contactBand(pre)}`;
  return page({ title: site.title, pre, body });
}

// ---------- 전체 프로젝트 ----------
function thumb(p, pre) {
  switch (p.layout) {
    case 'web': return browser(img(p.cover.desktop, pre));
    case 'interactive': return browser(img({ src: p.cover.video.poster, w: p.cover.video.w, h: p.cover.video.h, alt: p.cover.video.label }, pre));
    case 'compare': return `<div class="th-strip">${[p.compare.source, ...p.compare.items.map(i => i.video ? { src: i.video.poster, w: i.video.w, h: i.video.h, alt: i.purpose } : i)].map(m => `<span>${img(m, pre)}</span>`).join('')}</div>`;
    case 'album': return `<div class="th-phones">${p.phones.slice(0, 3).map(m => phone(img(m, pre))).join('')}</div>`;
    case 'space': return floors(p, pre);
    case 'reels': return `<div class="th-phones th-reels">${p.reels.slice(0, 3).map(v => phone(img({ src: v.poster, w: v.w, h: v.h, alt: v.alt }, pre))).join('')}</div>`;
  }
  return '';
}

function projectsPage() {
  const pre = '';
  const cards = featured.map(p => `
  <article class="card" id="${p.slug}" data-reveal>
    <a class="card-media" href="${projHref(p)}" ${p.detail ? '' : 'tabindex="-1" aria-hidden="true"'}>${thumb(p, pre)}${p.detail ? '<span class="card-go" aria-hidden="true">자세히 보기 →</span>' : ''}</a>
    <p class="pj-meta">${esc(p.type)}</p>
    <h2 class="card-t"><span class="pj-client">${esc(p.client)}</span>${esc(p.title)}</h2>
    <p class="pj-sum">${esc(p.summary)}</p>
    ${projectLinks(p, pre)}
  </article>`).join('');
  const rows = others.map(p => `<li id="${p.slug}"><p class="row-client">${esc(p.client)}</p><p class="row-title">${esc(p.title)} <span class="row-type">${esc(p.type)}</span></p><p class="row-sum">${esc(p.summary)}</p></li>`).join('');
  const body = `
<section class="sec page-top">
  <div class="wrap">
    <div class="sec-head" data-reveal><p class="kicker"><span class="k-line" aria-hidden="true"></span>Projects</p><h1>프로젝트</h1><p class="sec-lead">웹사이트, 3D 데모, 공간 시안, 영상, 앨범까지 — 실제로 만든 결과물입니다. 제안과 시연 단계의 작업은 제목에 함께 적었습니다.</p></div>
    <div class="cards">${cards}</div>
    <div class="others"><h2 class="others-t">그 밖의 작업</h2><ul class="rows">${rows}</ul></div>
  </div>
</section>
${contactBand(pre)}`;
  return page({ title: `프로젝트 — ${site.nameKo}`, pre, body, active: '프로젝트' });
}

// ---------- 도피아 소개 ----------
function aboutPage() {
  const pre = '';
  const a = about.page;
  const secs = a.sections.map((s, i) => `
  <section class="ab-sec" aria-labelledby="ab-${i}" data-reveal>
    <div class="ab-side"><p class="kicker">${esc(s.kicker)}</p><h2 id="ab-${i}">${esc(s.title)}</h2></div>
    <div class="ab-body">${s.paras.map(t => `<p>${esc(t)}</p>`).join('')}</div>
  </section>`).join('');
  const pr = a.principles.items.map((it, i) => `<li data-reveal><p class="step-no">${String(i + 1).padStart(2, '0')}</p><h3>${esc(it.title)}</h3><p>${esc(it.body)}</p></li>`).join('');
  const rows = a.company.rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${typeof v === 'string' ? esc(v) : `<a href="${esc(v.href)}"${v.href.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${esc(v.text)}</a>`}</dd></div>`).join('');
  const body = `
<section class="sec page-top ab-head page-dark">
  <span class="bgword bgword-dark" aria-hidden="true">DOPPIA</span>
  <div class="wrap" data-reveal>
    <p class="kicker"><span class="k-line" aria-hidden="true"></span>About</p>
    <h1>${a.title}</h1>
    <p class="dt-sum">${esc(a.lead)}</p>
  </div>
</section>
<div class="wrap ab-list">${secs}</div>
<section class="sec sec-tint" aria-labelledby="pr-t">
  <div class="wrap">
    <div class="sec-head"><h2 id="pr-t">${esc(a.principles.title)}</h2></div>
    <ol class="principles">${pr}</ol>
  </div>
</section>
<section class="sec" aria-labelledby="co-t">
  <div class="wrap ab-co">
    <h2 id="co-t">${esc(a.company.title)}</h2>
    <dl class="co-table">${rows}</dl>
    <a class="link-more" href="projects.html">도피아가 만든 프로젝트 보기 <span aria-hidden="true">→</span></a>
  </div>
</section>
${contactBand(pre)}`;
  return page({ title: `도피아 소개 — ${site.nameKo}`, desc: a.lead, pre, body, active: '도피아 소개' });
}

// ---------- 상세 ----------
function detailPage(p, idx) {
  const pre = '../';
  const d = p.detail;
  const blocks = d.blocks.filter(b => !b.themes || b.themes.includes(THEME.id)).map(b => {
    switch (b.type) {
      case 'pair': return figR(duo(img(b.desktop, pre), b.mobile, pre), b.caption);
      case 'browser': return fig(browser(img(b, pre)), b.caption);
      case 'video': return fig(browser(video(b, pre, b.caption)), b.caption);
      case 'compare': return fig(compareGrid(p, pre), '같은 원본, 쓰임새별 결과');
      case 'phones': return fig(phones(p, pre), '휴대폰에서 넘겨 보는 디지털 앨범 화면');
      case 'reels': return fig(reels(p, pre), '파티 촬영분으로 만든 세로 홍보 영상 — 소리 없이 자동 재생되고, 누르면 소리와 함께 볼 수 있습니다');
      case 'docs': return fig(docs(p, pre), '오픈 90일 SNS 기획서 4권');
      case 'floorplans': return `<div class="fps" data-reveal>${floorPlans(p, pre)}</div>`;
      case 'demo3d': return `<section class="demo3d" id="demo3d" aria-labelledby="demo3d-t">
        <div class="demo3d-head" data-reveal><p class="kicker"><span class="k-line" aria-hidden="true"></span>${esc(b.kicker)}</p><h3 id="demo3d-t">${esc(b.title)}</h3><p>${esc(b.body)}</p><p class="demo3d-note">${esc(b.disclaimer)}</p>
        ${b.urls?.length ? `<div class="pj-links">${b.urls.map((u, k) => `<a class="btn ${k ? 'btn-line' : 'btn-solid'}" href="${esc(u.url)}" target="_blank" rel="noopener">${esc(u.label)} <span aria-hidden="true">↗</span></a>${u.note ? `<span class="demo3d-sub">${esc(u.note)}</span>` : ''}`).join('')}</div>` : ''}</div>
        ${fig(browser(video(b.video, pre, b.video.caption)), b.video.caption)}
        ${fig(duo(img(b.pair.desktop, pre), b.pair.mobile, pre), b.pair.caption)}
      </section>`;
      case 'note': return `<p class="note">${esc(b.text)}</p>`;
      case 'press': return `<section class="press" aria-labelledby="press-t" data-reveal>
        <h3 id="press-t">언론 보도</h3><p class="press-lead">캠페인 기간에 실린 미미팜 기사입니다. 제목을 누르면 원문으로 이동합니다.</p>
        <ul>${p.press.map(a => `<li><a href="${esc(a.url)}" target="_blank" rel="noopener"><span class="pr-meta">${esc(a.outlet)} · <time datetime="${esc(a.date)}">${esc(a.date.replace(/-/g, '.'))}</time> · ${esc(a.lang)}</span><span class="pr-title" lang="en">${esc(a.title)}</span><span class="pr-sum">${esc(a.summary)}</span><span class="pr-go">기사 원문 보기 <span aria-hidden="true">↗</span></span></a></li>`).join('')}</ul>
      </section>`;
    }
    problems.push(`알 수 없는 block: ${p.slug}/${b.type}`);
    return '';
  }).join('\n');
  const svc = p.services.map(id => services.find(s => s.id === id)).filter(Boolean)
    .map(s => `<a href="${pre}index.html#services">${esc(s.title)}</a>`).join('');
  const withDetail = featured.filter(x => x.detail);
  const next = withDetail[(withDetail.indexOf(p) + 1) % withDetail.length];
  const body = `
<article class="detail">
  <header class="sec page-top dt-head page-dark">
    <span class="bgword bgword-dark" aria-hidden="true">${String(featured.indexOf(p) + 1).padStart(2, '0')}</span>
    <div class="wrap" data-reveal>
      <p class="crumb"><a href="${pre}projects.html">프로젝트</a> <span aria-hidden="true">/</span> ${esc(p.client)}</p>
      <p class="pj-meta">${esc(p.type)}</p>
      <h1>${esc(p.title)}</h1>
      <p class="dt-sum">${esc(p.summary)}</p>
      ${THEME.id === 'doppia' && p.brief ? `<p class="dt-brief"><span>시작은 이 이야기였습니다</span>${esc(p.brief)}</p>` : ''}
      ${projectLinks(p, pre, { more: false })}
      ${p.urls?.length ? `<div class="pj-links dt-urlbtns">${p.urls.map((u, k) => `<a class="btn ${k ? 'btn-line' : 'btn-solid'}" href="${esc(u.url)}" target="_blank" rel="noopener">${esc(u.label)} <span aria-hidden="true">↗</span></a>`).join('')}</div>` : ''}
    </div>
  </header>
  <section class="sec dt-story" aria-label="작업 과정">
    <div class="wrap dt-cols">
      <div class="dt-step" data-reveal><p class="step-no">01</p><h2>의뢰와 기획 배경</h2><p>${esc(d.background)}</p></div>
      <div class="dt-step" data-reveal><p class="step-no">02</p><h2>도피아가 한 일</h2><ul class="did">${d.did.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
    </div>
  </section>
  <section class="sec dt-result" aria-labelledby="result-t">
    <div class="wrap">
      <p class="step-no">03</p><h2 id="result-t">실제 결과물</h2>
      <div class="blocks">${blocks}</div>
      ${p.urls?.length ? `<div class="dt-urls" data-reveal><h3>실제 주소</h3><ul>${p.urls.map(u => `<li><a href="${esc(u.url)}" target="_blank" rel="noopener"><span class="u-label">${esc(u.label)}</span><span class="u-url">${esc(u.url.replace(/^https?:\/\//, ''))}</span>${u.note ? `<span class="u-note">${esc(u.note)}</span>` : ''}<span class="u-go" aria-hidden="true">↗</span></a></li>`).join('')}</ul></div>` : ''}
      ${svc ? `<p class="dt-svc">관련 서비스 ${svc}</p>` : ''}
    </div>
  </section>
  <nav class="wrap dt-next" aria-label="다음 프로젝트"><a href="${pre}p/${next.slug}.html"><span class="dt-next-txt"><span>다음 프로젝트</span><b>${esc(next.client)} · ${esc(next.title)}</b></span><span class="dt-next-th">${thumb(next, pre)}</span></a></nav>
</article>
${contactBand(pre)}`;
  return page({ title: `${p.title} — ${p.client} | ${site.nameKo}`, desc: p.summary, pre, body, active: '프로젝트' });
}

// ---------- 디자인 버전 비교 (재노바·한성 versions.html 방식) ----------
function versionsPage() {
  const rows = [
    ['출발점', '실제 결과물이 주인공인 포트폴리오', '재노바 아너스 V1 디자인 시스템', '도피아가 하는 일 자체 — 들은 이야기가 결과물이 되는 과정'],
    ['첫 화면', '결과물 슬라이더', '결과물 슬라이더 (금색)', '고객 이야기 한 줄이 타이핑되면 그 이야기로 만든 결과물이 나타남'],
    ['바탕 · 색', '오프화이트 · 도피아 보라', '차콜·네이비 · 샴페인 골드', '도피아 앱의 검정 · 보라 → 핑크 그라데이션'],
    ['서체', 'Pretendard 고딕', 'Cormorant · Noto Serif KR 세리프', 'Pretendard 굵은 고딕 · 그라데이션 강조'],
    ['형태', '둥근 모서리', '각진 사각형', '로고의 깎인 면을 옮긴 모서리 잘린 프레임·버튼'],
    ['서비스', '서비스 → 관련 사례', '서비스 → 관련 사례', '이런 이야기라면 → 이런 결과물 → 실제 사례'],
  ];
  const card = (t, href, thumb) => `<a class="ver-card" href="${href}"><img src="assets/media/versions/${thumb}" width="1440" height="900" alt="${esc(t.name)} 첫 화면" loading="lazy"><span class="ver-name">${esc(t.name)}</span><span class="ver-go">열어 보기 →</span></a>`;
  ['v1.jpg', 'v2.jpg', 'v3.jpg'].forEach(f => media('versions/' + f));
  const body = `
<section class="sec page-top">
  <div class="wrap">
    <div class="sec-head"><p class="kicker"><span class="k-line" aria-hidden="true"></span>Versions</p><h1>디자인 버전 비교</h1><p class="sec-lead">같은 내용을 세 가지 디자인으로 만들었습니다. 정하신 버전을 최종본으로 씁니다.</p></div>
    <div class="ver-grid">${card(THEMES[0], 'index.html', 'v1.jpg')}${card(THEMES[1], 'v2/index.html', 'v2.jpg')}${card(THEMES[2], 'v3/index.html', 'v3.jpg')}</div>
    <table class="ver-table"><thead><tr><th scope="col">구분</th><th scope="col">V1</th><th scope="col">V2</th><th scope="col">V3</th></tr></thead><tbody>${rows.map(([k, ...v]) => `<tr><th scope="row">${esc(k)}</th>${v.map(x => `<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody><tfoot><tr><td colspan="4">세 버전 모두 내용·프로젝트·페이지 구성은 같습니다 (content.mjs 하나).</td></tr></tfoot></table>
  </div>
</section>`;
  return page({ title: `디자인 버전 비교 — ${site.nameKo}`, pre: '', body });
}

// ---------- 쓰기 ----------
const slugs = new Set();
for (const p of projects) {
  if (slugs.has(p.slug)) problems.push(`slug 중복: ${p.slug}`);
  slugs.add(p.slug);
  for (const s of p.services) if (!services.find(x => x.id === s)) problems.push(`${p.slug}: 없는 서비스 ${s}`);
}
const written = [];
for (const t of THEMES) {
  THEME = t; AP = t.ap; OUT = path.join(ROOT, t.dir);
  fs.mkdirSync(path.join(OUT, 'p'), { recursive: true });
  for (const f of fs.readdirSync(path.join(OUT, 'p'))) if (f.endsWith('.html')) fs.unlinkSync(path.join(OUT, 'p', f));
  const write = (rel, html) => { fs.writeFileSync(path.join(OUT, rel), html); written.push(path.join(t.dir, rel)); };
  write('index.html', home());
  write('projects.html', projectsPage());
  write('about.html', aboutPage());
  featured.filter(p => p.detail).forEach((p, i) => write(`p/${p.slug}.html`, detailPage(p, i)));
}
THEME = THEMES[0]; AP = ''; OUT = ROOT;
fs.writeFileSync(path.join(ROOT, 'versions.html'), versionsPage()); written.push('versions.html');

console.log(`만든 페이지 ${written.length}개: ${written.join(', ')}`);
if (problems.length) { console.error('문제:\n - ' + [...new Set(problems)].join('\n - ')); process.exit(1); }
console.log('검사 통과: 미디어·참조 이상 없음');
