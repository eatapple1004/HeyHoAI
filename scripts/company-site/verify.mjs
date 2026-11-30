// 도피아 홈페이지 로컬 검증 — 정적 서버를 잠깐 띄워 실제 브라우저로 확인하고 종료합니다.
//   node scripts/company-site/verify.mjs [스크린샷 폴더]
// 필요: Chrome + playwright-core (artifacts/jp-demo/scripts/node_modules 또는 PLAYWRIGHT_REQUIRE_FROM)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../../public/company');
const from = process.env.PLAYWRIGHT_REQUIRE_FROM || path.resolve(HERE, '../../artifacts/jp-demo/scripts/package.json');
const { chromium } = createRequire(from)('playwright-core');
const SHOTS = process.argv[2];
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });

const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.jpg': 'image/jpeg', '.png': 'image/png', '.mp4': 'video/mp4' };
const server = http.createServer((req, res) => {
  let f = path.join(ROOT, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (f.endsWith('/')) f += 'index.html';
  if (!f.startsWith(ROOT) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); }
  const st = fs.statSync(f), type = MIME[path.extname(f)] || 'application/octet-stream';
  const range = req.headers.range && /bytes=(\d+)-(\d*)/.exec(req.headers.range);
  if (range) { // 영상 탐색용
    const a = +range[1], b = range[2] ? +range[2] : st.size - 1;
    res.writeHead(206, { 'content-type': type, 'content-range': `bytes ${a}-${b}/${st.size}`, 'accept-ranges': 'bytes', 'content-length': b - a + 1 });
    return fs.createReadStream(f, { start: a, end: b }).pipe(res);
  }
  res.writeHead(200, { 'content-type': type, 'content-length': st.size, 'accept-ranges': 'bytes' });
  fs.createReadStream(f).pipe(res);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const BASE = `http://127.0.0.1:${server.address().port}/`;

const browser = await chromium.launch({ channel: 'chrome', headless: true });
const fails = [];
const ok = (cond, msg) => { console.log(`${cond ? '✓' : '✗'} ${msg}`); if (!cond) fails.push(msg); };
const wait = ms => new Promise(r => setTimeout(r, ms));
const base = ['index.html', 'projects.html', 'about.html', ...fs.readdirSync(path.join(ROOT, 'p')).map(f => `p/${f}`)];
const PAGES = [...base, ...base.map(u => `v2/${u}`), ...base.map(u => `v3/${u}`), 'versions.html'];

async function checkPage(page, url, tag) {
  const errs = [];
  page.on('pageerror', e => errs.push(String(e)));
  page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  const bad = [];
  page.on('response', r => { if (r.status() >= 400 && r.url().startsWith(BASE)) bad.push(`${r.status()} ${r.url().slice(BASE.length)}`); });
  await page.goto(BASE + url, { waitUntil: 'networkidle' });
  // 지연 로딩 이미지를 모두 불러오도록 끝까지 스크롤
  await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo({ top: y, behavior: 'instant' }); await new Promise(r => setTimeout(r, 80)); } window.scrollTo({ top: 0, behavior: 'instant' }); });
  await page.waitForLoadState('networkidle');
  await page.waitForFunction(() => [...document.images].every(i => i.complete), null, { timeout: 20000 }).catch(() => {});
  await wait(400);
  const r = await page.evaluate(() => ({
    overflow: document.documentElement.scrollWidth - window.innerWidth,
    broken: [...document.images].filter(i => i.naturalWidth === 0 && i.getClientRects().length > 0).map(i => i.getAttribute('src')),
    h1: document.querySelectorAll('h1').length,
    links: [...document.querySelectorAll('a[href]')].map(a => a.getAttribute('href')),
  }));
  ok(r.overflow <= 0, `${tag} ${url}: 가로 넘침 없음 (${r.overflow}px)`);
  ok(r.broken.length === 0, `${tag} ${url}: 깨진 이미지 없음 ${r.broken.join(' ')}`);
  ok(r.h1 === 1, `${tag} ${url}: h1 1개`);
  ok(bad.length === 0, `${tag} ${url}: 404 없음 ${bad.join(' ')}`);
  ok(errs.length === 0, `${tag} ${url}: 콘솔 오류 없음 ${errs.join(' | ').slice(0, 200)}`);
  return r.links;
}

// 1) 모든 페이지 · PC/모바일
const allLinks = new Set();
for (const [tag, vp] of [['PC', { width: 1440, height: 900 }], ['모바일', { width: 375, height: 812 }]]) {
  for (const u of PAGES) {
    const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: tag === 'PC' ? 1 : 2, isMobile: tag !== 'PC', hasTouch: tag !== 'PC' });
    const page = await ctx.newPage();
    (await checkPage(page, u, tag)).forEach(l => allLinks.add(JSON.stringify([u, l])));
    if (SHOTS) await page.screenshot({ path: `${SHOTS}/${tag === 'PC' ? 'd' : 'm'}_${u.replace(/\W+/g, '_')}.png`, fullPage: true });
    await ctx.close();
  }
}

// 2) 내부 링크가 모두 열리는지
const linkCtx = await browser.newContext();
const lp = await linkCtx.newPage();
let ext = [];
for (const s of allLinks) {
  const [from, href] = JSON.parse(s);
  if (/^(mailto:|https?:)/.test(href)) { ext.push(href); continue; }
  const target = new URL(href, BASE + from);
  const res = await lp.request.get(target.href.split('#')[0]);
  const okHash = !target.hash || (await (async () => { await lp.goto(target.href.split('#')[0]); return lp.locator(target.hash).count(); })()) > 0;
  ok(res.ok() && okHash, `링크 ${from} → ${href}`);
}
ok(ext.every(h => h.startsWith('mailto:support@doppia.ai') || h === 'https://doppia.ai' || h.startsWith('https://jaenovahonors.com/') || h.startsWith('https://dev.doppia.ai/house3d/') || h === 'https://dev.doppia.ai/inu/album/' || h.startsWith('https://cdn.jsdelivr.net') || h === 'http://www.usasiajournal.com/5849193/' || h === 'http://www.usasiajournal.com/5881596/'), `외부 링크는 확인된 주소뿐: ${[...new Set(ext)].join(', ')}`);
await linkCtx.close();

// 3) 방문자 경로: 홈 → 프로젝트 보기 → 재노바 상세 → 결과물 → 문의
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage();
  await p.goto(BASE + 'index.html');
  await p.getByRole('link', { name: '프로젝트 보기', exact: true }).click();
  await wait(900);
  ok(await p.locator('#projects').evaluate(el => el.getBoundingClientRect().top < 200), '프로젝트 보기 → 대표 프로젝트로 이동');
  await p.locator('#jaenova').getByRole('link', { name: /작업 자세히 보기/ }).click();
  await p.waitForLoadState('networkidle');
  ok(p.url().endsWith('p/jaenova.html'), '재노바 카드 → 상세 페이지');
  ok(await p.getByRole('heading', { name: '실제 결과물' }).isVisible(), '상세: 실제 결과물 보임');
  ok(await p.getByRole('heading', { name: '의뢰와 기획 배경' }).isVisible() && await p.getByRole('heading', { name: '도피아가 한 일' }).isVisible(), '상세: 배경 → 한 일 → 결과물 순서');
  await p.getByRole('navigation', { name: '주 메뉴' }).getByRole('link', { name: '문의' }).click();
  await p.waitForLoadState('networkidle'); await wait(900);
  const mail = await p.locator('#contact a.btn').getAttribute('href');
  ok(mail.startsWith('mailto:support@doppia.ai'), `문의 → 메일 버튼 (${mail})`);
  await ctx.close();
}

// 4) 모바일 메뉴
{
  const ctx = await browser.newContext({ viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
  const p = await ctx.newPage();
  await p.goto(BASE + 'p/uri-clinic.html');
  const btn = p.locator('[data-menu-btn]');
  ok(!(await p.getByRole('navigation', { name: '주 메뉴' }).getByRole('link', { name: '서비스' }).isVisible()), '모바일: 메뉴 처음엔 닫힘');
  await btn.tap();
  await wait(300);
  ok(await btn.getAttribute('aria-expanded') === 'true' && await p.getByRole('navigation', { name: '주 메뉴' }).getByRole('link', { name: '서비스' }).isVisible(), '모바일: 메뉴 열림');
  if (SHOTS) await p.screenshot({ path: `${SHOTS}/m_menu_open.png` });
  await p.keyboard.press('Escape'); await wait(300);
  ok(await btn.getAttribute('aria-expanded') === 'false', '모바일: Esc 로 닫힘');
  await btn.tap(); await wait(300);
  await p.getByRole('navigation', { name: '주 메뉴' }).getByRole('link', { name: '서비스' }).tap();
  await p.waitForLoadState('networkidle'); await wait(900);
  ok(p.url().endsWith('index.html#services'), '모바일: 메뉴 → 서비스 이동');
  await btn.tap(); await wait(300);
  await p.getByRole('navigation', { name: '주 메뉴' }).getByRole('link', { name: '도피아 소개' }).tap();
  await p.waitForURL('**/about.html').catch(() => {});
  await p.waitForLoadState('networkidle');
  ok(p.url().endsWith('about.html') && await p.getByRole('heading', { name: '판매자의 불편에서 시작했습니다' }).isVisible(), '모바일: 메뉴 → 도피아 소개 (탄생 배경 보임)');
  await p.goto(BASE + 'index.html');
  // 모바일 홈: 프로젝트명이 이미지보다 먼저
  const order = await p.evaluate(() => [...document.querySelectorAll('.pj')].every(a => { const h = a.querySelector('h3').getBoundingClientRect().top, m = a.querySelector('.pj-media').getBoundingClientRect().top; return h < m; }));
  ok(order, '모바일: 대표 프로젝트마다 이름·설명이 이미지보다 먼저');
  await ctx.close();
}

// 5) 영상 재생
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage();
  for (const [u, sel] of [['p/uri-clinic.html', '#demo3d video'], ['v3/p/uri-clinic.html', '#demo3d video'], ['index.html', '#mimi-pharm video'], ['p/mimi-pharm.html', '.reel video']]) {
    await p.goto(BASE + u);
    await p.locator(sel).first().scrollIntoViewIfNeeded();
    await wait(2500);
    const st = await p.locator(sel).first().evaluate(v => ({ t: v.currentTime, paused: v.paused, w: v.videoWidth, err: v.error && v.error.code }));
    ok(st.w > 0 && st.t > 0.3 && !st.err, `영상 재생 ${u} ${sel} (t=${st.t.toFixed(1)}s, ${st.w}px)`);
  }
  await ctx.close();
}

// 6) 첫 화면 결과물 슬라이더
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage();
  await p.goto(BASE + 'index.html');
  const active = () => p.locator('[data-slide].is-active').getAttribute('id');
  ok(await active() === 'hs-0', '슬라이더: 첫 장 = 재노바 아너스');
  await p.locator('[data-tab="2"]').click(); await wait(800);
  ok(await active() === 'hs-2' && await p.locator('#hs-2 figcaption b').isVisible(), '슬라이더: 탭으로 3번째(미미팜) 이동, 프로젝트명 보임');
  await p.locator('[data-pause]').click(); await wait(6800);
  ok(await active() === 'hs-2', '슬라이더: 멈춤 버튼 누르면 넘어가지 않음');
  await p.locator('[data-pause]').click(); await wait(6800);
  ok(await active() === 'hs-3', '슬라이더: 다시 시작하면 6초 뒤 다음 장');
  await p.locator('[data-tab="0"]').click(); await p.keyboard.press('ArrowRight'); await wait(300);
  ok(await active() === 'hs-1', '슬라이더: 화살표 키로 이동');
  await ctx.close();
}

// 7) V3: 들은 이야기 → 결과물
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage();
  await p.goto(BASE + 'v3/index.html');
  await wait(2500);
  const t = await p.locator('#hs-0 [data-type]').textContent();
  const full = await p.locator('#hs-0 .bm-text .sr').textContent();
  ok(t === full && full.length > 10, `V3: 첫 장 이야기 타이핑 완료 (${t.length}/${full.length}자)`);
  await p.locator('[data-tab="1"]').click(); await wait(2500);
  ok(await p.locator('#hs-1 [data-type]').textContent() === await p.locator('#hs-1 .bm-text .sr').textContent(), 'V3: 다른 장으로 바꾸면 그 이야기가 타이핑됨');
  ok(await p.locator('.pj-brief').count() === 4 && await p.locator('.svc-ask').count() === 4, 'V3: 프로젝트 이야기 4개 · 서비스 "이런 이야기라면" 4개');
  await ctx.close();
}

// 8) 우리의원 — 평면 번호를 누르면 그 방의 시안
for (const vp of [{ width: 1440, height: 900 }, { width: 375, height: 812 }]) {
  const ctx = await browser.newContext({ viewport: vp, hasTouch: vp.width < 500 });
  const p = await ctx.newPage();
  await p.goto(BASE + 'p/uri-clinic.html', { waitUntil: 'networkidle' });
  const tag = vp.width < 500 ? '모바일' : 'PC';
  ok(await p.locator('#room-2f-0').isVisible() && !(await p.locator('#room-2f-1').isVisible()), `우리의원 ${tag}: 처음엔 2층 1번(입구·접수)만 보임`);
  await p.locator('.fp-pin[data-pin="3f-3"]').scrollIntoViewIfNeeded();
  await p.locator('.fp-pin[data-pin="3f-3"]').click();
  await wait(500);
  const cap = await p.locator('#room-3f-3 figcaption b').textContent();
  ok(await p.locator('#room-3f-3').isVisible() && !(await p.locator('#room-3f-0').isVisible()) && cap.includes('침실'), `우리의원 ${tag}: 3층 4번 핀 → 침실 시안 (${cap.trim()})`);
  await p.locator('.fp-chip[data-pin="2f-4"]').click(); await wait(400);
  ok((await p.locator('#room-2f-4 figcaption b').textContent()).includes('처치') && await p.locator('.fp-pin[data-pin="2f-4"]').getAttribute('aria-pressed') === 'true', `우리의원 ${tag}: 방 이름 버튼 → 처치·주사실, 평면 번호도 함께 선택`);
  await ctx.close();
}

// 9) 아틀리에하우스 → 우리의원 안의 3D 구간
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage();
  const r = await p.request.get(BASE + 'p/atelier-house.html');
  ok(r.status() === 404, '아틀리에하우스 별도 상세 페이지 없음');
  await p.goto(BASE + 'index.html');
  ok(await p.locator('#atelier-house').count() === 0, '홈에 아틀리에하우스 별도 프로젝트 없음');
  await p.locator('#uri-clinic').getByRole('link', { name: /직접 걸어 보는 3D 데모/ }).click();
  await p.waitForURL('**/p/uri-clinic.html#demo3d'); await wait(900);
  ok(await p.locator('#demo3d').evaluate(el => Math.abs(el.getBoundingClientRect().top) < 160), '홈 우리의원 카드 → 상세의 3D 구간으로 바로 이동');
  ok((await p.locator('.demo3d-note').textContent()).includes('우리의원이 아닌'), '3D 구간: 우리의원과 별개의 가상 주택임을 밝힘');
  await ctx.close();
}

await browser.close();
server.close();
console.log(fails.length ? `\n실패 ${fails.length}건` : '\n모든 검사 통과');
process.exit(fails.length ? 1 : 0);
