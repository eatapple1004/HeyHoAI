// 모바일 메뉴 · 머리글 · 결과물 슬라이더 · 스크롤 등장 · 숫자 올라가기 · 영상 자동 재생 · 모바일 하단 문의 바
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasIO = 'IntersectionObserver' in window;

  // 모바일 메뉴
  const btn = document.querySelector('[data-menu-btn]');
  const menu = document.querySelector('[data-menu]');
  const label = btn && btn.querySelector('.sr');
  const setOpen = open => {
    if (!btn || !menu) return;
    btn.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('is-open', open);
    if (label) label.textContent = open ? '메뉴 닫기' : '메뉴 열기';
  };
  if (btn && menu) {
    btn.addEventListener('click', () => setOpen(btn.getAttribute('aria-expanded') !== 'true'));
    menu.addEventListener('click', e => { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });
    window.matchMedia('(min-width: 901px)').addEventListener('change', e => { if (e.matches) setOpen(false); });
  }

  // 머리글 아래 선
  const hd = document.querySelector('[data-hd]');
  const onScroll = () => hd && hd.classList.toggle('is-scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // V3: 들은 이야기를 한 글자씩
  function typeIn(el) {
    const full = el.dataset.full || (el.dataset.full = el.textContent);
    clearInterval(el._t);
    let n = 0;
    el.textContent = '';
    el.classList.add('is-typing');
    el._t = setInterval(() => {
      n += 1;
      el.textContent = full.slice(0, n);
      if (n >= full.length) { clearInterval(el._t); el.classList.remove('is-typing'); }
    }, 32);
  }

  // 결과물 슬라이더 — 6초마다 넘김, 멈춤 버튼, 탭·화살표 키
  const slider = document.querySelector('[data-slider]');
  if (slider) {
    const slides = [...slider.querySelectorAll('[data-slide]')];
    const tabs = [...slider.querySelectorAll('[data-tab]')];
    const pauseBtn = slider.querySelector('[data-pause]');
    const DUR = 6000;
    let cur = 0, timer = null, playing = !reduce;
    const schedule = () => { clearTimeout(timer); if (playing && !document.hidden) timer = setTimeout(() => go(cur + 1), DUR); };
    function go(n, focus) {
      cur = (n + slides.length) % slides.length;
      slides.forEach((s, k) => {
        const on = k === cur;
        s.classList.toggle('is-active', on);
        s.setAttribute('aria-hidden', String(!on));
        s.querySelectorAll('a').forEach(a => (on ? a.removeAttribute('tabindex') : a.setAttribute('tabindex', '-1')));
      });
      tabs.forEach((t, k) => {
        t.setAttribute('aria-selected', String(k === cur));
        t.tabIndex = k === cur ? 0 : -1;
        t.classList.remove('is-run');
        if (k === cur && playing) { void t.offsetWidth; t.classList.add('is-run'); }
      });
      if (focus) tabs[cur].focus();
      const tp = slides[cur].querySelector('[data-type]');
      if (tp && !reduce) typeIn(tp);
      schedule();
    }
    const setPlaying = on => {
      playing = on;
      pauseBtn.classList.toggle('is-paused', !on);
      pauseBtn.setAttribute('aria-label', on ? '자동 넘김 멈추기' : '자동 넘김 다시 시작');
      go(cur);
    };
    tabs.forEach((t, k) => t.addEventListener('click', () => go(k)));
    slider.querySelector('[role="tablist"]').addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(cur + 1, true); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur - 1, true); }
    });
    pauseBtn.addEventListener('click', () => setPlaying(!playing));
    document.addEventListener('visibilitychange', schedule);
    setPlaying(playing);
  }

  // 우리의원 평면도 — 번호·방 이름을 누르면 그 방의 시안
  document.querySelectorAll('[data-fp]').forEach(fp => {
    fp.addEventListener('click', e => {
      const b = e.target.closest('[data-pin]');
      if (!b) return;
      const id = b.dataset.pin;
      fp.querySelectorAll('[data-pin]').forEach(x => { const on = x.dataset.pin === id; x.classList.toggle('is-active', on); x.setAttribute('aria-pressed', String(on)); });
      fp.querySelectorAll('[data-room]').forEach(r => r.classList.toggle('is-active', r.dataset.room === id));
    });
  });

  // 스크롤 등장 — 같은 줄의 형제는 조금씩 늦게
  const reveals = [...document.querySelectorAll('[data-reveal]')];
  reveals.forEach(el => {
    const sibs = [...el.parentElement.children].filter(c => c.hasAttribute('data-reveal'));
    const i = sibs.indexOf(el);
    if (i > 0) el.style.setProperty('--d', `${Math.min(i, 4) * 0.08}s`);
  });
  if (reduce || !hasIO) reveals.forEach(el => el.classList.add('is-in'));
  else {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    reveals.forEach(el => io.observe(el));
  }

  // 숫자 0부터 올라가기
  const counters = document.querySelectorAll('[data-count]');
  if (!reduce && hasIO) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      const el = e.target, to = +el.dataset.count, t0 = performance.now(), dur = 1200;
      const tick = now => { const k = Math.min(1, (now - t0) / dur); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(tick); };
      el.textContent = '0';
      requestAnimationFrame(tick);
    }), { threshold: 0.6 });
    counters.forEach(c => io.observe(c));
  }

  // 화면에 보일 때만 영상 자동 재생 (소리 없음)
  const vids = document.querySelectorAll('video[data-autoplay]');
  if (!reduce && hasIO) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(({ target: v, isIntersecting }) => {
        if (isIntersecting) { v.preload = 'auto'; const p = v.play(); if (p) p.catch(() => {}); }
        else if (!v.paused) v.pause();
      });
    }, { threshold: 0.5 });
    vids.forEach(v => io.observe(v));
  }

  // 모바일 하단 문의 바 — 첫 화면과 문의 영역이 보일 때는 숨김
  const bar = document.querySelector('[data-mbar]');
  if (bar && hasIO) {
    const watch = [document.querySelector('.hero'), document.getElementById('contact')].filter(Boolean);
    const seen = new Map();
    const io = new IntersectionObserver(es => {
      es.forEach(e => seen.set(e.target, e.isIntersecting));
      bar.classList.toggle('is-hidden', [...seen.values()].some(Boolean));
    }, { threshold: 0.05 });
    watch.forEach(el => io.observe(el));
  }
})();
