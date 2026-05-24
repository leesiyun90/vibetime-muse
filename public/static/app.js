// ============================================================
// VibeTime · Muse — Slide Deck Controller v3
// (모바일: JS 컨트롤 페이지 플립 — CSS scroll-snap 완전 미사용)
// ============================================================

(function () {
  // Skip controller in print mode
  if (document.documentElement.classList.contains('print-mode')) {
    return;
  }

  const slides = Array.from(document.querySelectorAll('.slide'));
  const total = slides.length;
  const prevBtn = document.getElementById('navPrev');
  const nextBtn = document.getElementById('navNext');
  const dotsWrap = document.getElementById('dots');
  const progressFill = document.getElementById('progressFill');
  const slideCurrent = document.getElementById('slideCurrent');
  const slideTotal = document.getElementById('slideTotal');
  const hint = document.getElementById('hint');

  // 모바일 여부 — CSS 미디어 쿼리와 동일 기준
  // (≤768px 또는 ≤900px + 터치 디바이스 — 갤럭시 폴드 펼친 상태 820px도 모바일로)
  const mql = window.matchMedia('(max-width: 768px), (max-width: 900px) and (hover: none) and (pointer: coarse)');
  let isMobile = mql.matches;

  let current = 0;
  let isAnimating = false;
  const TRANSITION_MS = 420; // CSS transition (0.4s) + 약간의 여유

  // Init counter
  slideTotal.textContent = String(total).padStart(2, '0');

  // Build dots
  slides.forEach((_, i) => {
    const b = document.createElement('button');
    b.setAttribute('aria-label', `슬라이드 ${i + 1}`);
    b.addEventListener('click', () => goTo(i));
    dotsWrap.appendChild(b);
  });
  const dots = Array.from(dotsWrap.querySelectorAll('button'));

  // Cap diagram: remember original widths and animate on activation
  const capFills = document.querySelectorAll('.cap-fill');
  const originalCapWidths = Array.from(capFills).map(f => f.style.width || getComputedStyle(f).width);
  capFills.forEach(f => { f.style.width = '0%'; });

  function animateCapsIfNeeded() {
    const capSlide = document.querySelector('.slide.active .cap-diagram');
    if (!capSlide) return;
    capFills.forEach((f, i) => {
      setTimeout(() => { f.style.width = originalCapWidths[i]; }, 200 + i * 120);
    });
  }

  // Numbers counter animation
  const numberValues = document.querySelectorAll('.num-value');
  const numberOriginals = Array.from(numberValues).map(n => n.innerHTML);
  let numbersAnimated = false;

  function animateNumbersIfNeeded() {
    if (numbersAnimated) return;
    const inSlide = document.querySelector('.slide.active .numbers-grid');
    if (!inSlide) return;
    numbersAnimated = true;
    numberValues.forEach((n, idx) => {
      const html = numberOriginals[idx];
      const match = html.match(/^(\d+)/);
      if (!match) return;
      const target = parseInt(match[1], 10);
      const suffix = html.slice(match[1].length);
      let cur = 0;
      const duration = 1100;
      const start = performance.now();
      function step(ts) {
        const p = Math.min(1, (ts - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        cur = Math.round(target * eased);
        n.innerHTML = cur + suffix;
        if (p < 1) requestAnimationFrame(step);
        else n.innerHTML = html;
      }
      setTimeout(() => requestAnimationFrame(step), 150 + idx * 80);
    });
  }

  function triggerSlideAnimations() {
    capFills.forEach(f => { f.style.width = '0%'; });
    animateCapsIfNeeded();
    animateNumbersIfNeeded();
  }

  // ==========================================================
  // 공통 카운터/도트/진행바 업데이트
  // ==========================================================
  function updateChrome(idx) {
    dots.forEach((d, i) => d.classList.toggle('active', i === idx));
    if (slideCurrent) slideCurrent.textContent = String(idx + 1).padStart(2, '0');
    if (progressFill) progressFill.style.width = `${((idx + 1) / total) * 100}%`;
    if (prevBtn) prevBtn.disabled = idx === 0;
    if (nextBtn) nextBtn.disabled = idx === total - 1;
  }

  // ==========================================================
  // 데스크탑 PPT 모드 render — current 기준으로 active/prev 토글
  // ==========================================================
  function renderDesktop() {
    slides.forEach((slide, i) => {
      slide.classList.remove('active', 'prev', 'exit-up', 'exit-down');
      if (i === current) slide.classList.add('active');
      else if (i < current) slide.classList.add('prev');
    });
    updateChrome(current);
    triggerSlideAnimations();
  }

  // ==========================================================
  // 모바일 페이지 플립 render
  //   - 모든 슬라이드에서 active 제거
  //   - current만 active
  //   - 이전 슬라이드는 (방향에 따라) exit-up / exit-down으로 페이드 아웃
  // ==========================================================
  function renderMobile(direction) {
    slides.forEach((slide, i) => {
      slide.classList.remove('active', 'exit-up', 'exit-down', 'in-view');
      if (i === current) {
        slide.classList.add('active');
        // 새 슬라이드는 내부 스크롤을 위로 리셋
        slide.scrollTop = 0;
        // in-view 부여로 reveal 애니메이션 트리거
        requestAnimationFrame(() => slide.classList.add('in-view'));
      } else if (direction === 'next' && i === current - 1) {
        slide.classList.add('exit-up');
      } else if (direction === 'prev' && i === current + 1) {
        slide.classList.add('exit-down');
      }
    });
    updateChrome(current);
    triggerSlideAnimations();
  }

  function render(direction) {
    if (isMobile) renderMobile(direction);
    else renderDesktop();
  }

  // ==========================================================
  // 슬라이드 이동 — 한 번에 한 칸만, 애니메이션 끝나기 전엔 락
  // ==========================================================
  function goTo(idx) {
    if (idx < 0 || idx >= total) return;
    if (isAnimating) return;
    if (idx === current) return;

    const direction = idx > current ? 'next' : 'prev';
    isAnimating = true;
    current = idx;

    render(direction);

    setTimeout(() => { isAnimating = false; }, TRANSITION_MS);
  }

  function next() { goTo(current + 1); }
  function prev() { goTo(current - 1); }

  // ==========================================================
  // 모바일: 현재 슬라이드 내부 스크롤이 boundary에 있는지 검사
  // ==========================================================
  function isAtTop(el) {
    return el.scrollTop <= 0;
  }
  function isAtBottom(el) {
    return el.scrollTop + el.clientHeight >= el.scrollHeight - 1;
  }

  // ==========================================================
  // 초기화
  // ==========================================================
  function init() {
    if (isMobile) {
      // 모바일: 모든 슬라이드 클래스 정리, 첫 슬라이드만 active
      slides.forEach((s, i) => {
        s.classList.remove('active', 'prev', 'exit-up', 'exit-down', 'in-view');
        if (i === 0) {
          s.classList.add('active');
          requestAnimationFrame(() => s.classList.add('in-view'));
        }
        s.scrollTop = 0;
      });
      updateChrome(0);
      triggerSlideAnimations();
    } else {
      slides.forEach(s => {
        s.classList.remove('exit-up', 'exit-down', 'in-view');
      });
      renderDesktop();
    }
  }
  init();

  // ==========================================================
  // 미디어쿼리 변화 감지 — 리사이즈/회전 시 모드 전환
  // ==========================================================
  function onMqlChange(e) {
    isMobile = e.matches;
    current = 0;
    isAnimating = false;
    slides.forEach(s => {
      s.classList.remove('active', 'prev', 'exit-up', 'exit-down', 'in-view');
      s.scrollTop = 0;
    });
    capFills.forEach(f => { f.style.width = '0%'; });
    numbersAnimated = false;
    numberValues.forEach((n, idx) => { n.innerHTML = numberOriginals[idx]; });
    window.scrollTo({ top: 0, behavior: 'auto' });
    init();
  }
  if (mql.addEventListener) mql.addEventListener('change', onMqlChange);
  else mql.addListener(onMqlChange);

  // ==========================================================
  // Nav 버튼
  // ==========================================================
  if (prevBtn) prevBtn.addEventListener('click', () => prev());
  if (nextBtn) nextBtn.addEventListener('click', () => next());

  // ==========================================================
  // Keyboard
  // ==========================================================
  document.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ' ||
        (isMobile && e.key === 'ArrowDown')) {
      e.preventDefault(); next();
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp' ||
               (isMobile && e.key === 'ArrowUp')) {
      e.preventDefault(); prev();
    } else if (e.key === 'Home') {
      e.preventDefault(); goTo(0);
    } else if (e.key === 'End') {
      e.preventDefault(); goTo(total - 1);
    }
  });

  // ==========================================================
  // Wheel — 데스크탑 & 모바일(트랙패드/마우스) 공통
  //   모바일에서도 마우스 휠로 페이지 플립 가능하게.
  //   슬라이드 내부 스크롤이 boundary에 있을 때만 페이지 이동.
  // ==========================================================
  let wheelLocked = false;
  document.addEventListener('wheel', (e) => {
    if (e.target.closest('.faq-list')) return;

    // 모바일: 현재 active 슬라이드 내부 스크롤 boundary 체크
    if (isMobile) {
      const active = slides[current];
      if (!active) return;
      const canScroll = active.scrollHeight > active.clientHeight + 1;
      if (canScroll) {
        if (e.deltaY > 0 && !isAtBottom(active)) return;   // 아직 아래로 스크롤 여지 있음
        if (e.deltaY < 0 && !isAtTop(active)) return;       // 아직 위로 스크롤 여지 있음
      }
    } else {
      // 데스크탑: text-half 내부 스크롤 처리
      if (e.target.closest('.text-half')) {
        const el = e.target.closest('.text-half');
        const canScroll = el.scrollHeight > el.clientHeight;
        if (canScroll) {
          const atTop = el.scrollTop <= 0;
          const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 1;
          if (!(atTop && e.deltaY < 0) && !(atBottom && e.deltaY > 0)) return;
        }
      }
    }

    if (wheelLocked) return;
    if (Math.abs(e.deltaY) < 20) return;
    wheelLocked = true;
    if (e.deltaY > 0) next(); else prev();
    setTimeout(() => { wheelLocked = false; }, TRANSITION_MS + 400);
  }, { passive: true });

  // ==========================================================
  // Touch swipe — 모바일 세로 페이지 플립 / 데스크탑(태블릿) 가로 플립
  //   모바일: 슬라이드 내부 스크롤 끝에서만 다음/이전 슬라이드로.
  //   "한 번 swipe = 한 칸" — isAnimating 락으로 보장.
  // ==========================================================
  let touchStartX = 0;
  let touchStartY = 0;
  let touchStartT = 0;
  let touchStartScroll = 0;
  let touchTracking = false;

  document.addEventListener('touchstart', (e) => {
    if (e.touches.length > 1) { touchTracking = false; return; }
    // FAQ details 내부 터치는 무시
    if (e.target.closest('.faq-list')) { touchTracking = false; return; }

    const t = e.touches[0];
    touchStartX = t.clientX;
    touchStartY = t.clientY;
    touchStartT = Date.now();
    touchTracking = true;

    if (isMobile) {
      const active = slides[current];
      touchStartScroll = active ? active.scrollTop : 0;
    }
  }, { passive: true });

  document.addEventListener('touchend', (e) => {
    if (!touchTracking) return;
    touchTracking = false;
    if (isAnimating) return;

    const t = e.changedTouches[0];
    const dx = t.clientX - touchStartX;
    const dy = t.clientY - touchStartY;
    const dt = Date.now() - touchStartT;

    // 너무 천천히 움직였거나 너무 짧으면 무시
    if (dt > 800) return;

    if (isMobile) {
      // 모바일: 세로 swipe가 우세할 때만 페이지 플립
      if (Math.abs(dy) < 40) return;                // 최소 거리
      if (Math.abs(dx) > Math.abs(dy)) return;      // 가로 우세면 무시

      const active = slides[current];
      if (!active) return;

      // 슬라이드 내부 스크롤이 있는 경우, 끝에 닿아야 페이지 이동.
      // 추가로, touchstart 당시의 위치도 boundary였어야 함.
      // (= 사용자가 이미 끝에 와서 swipe한 경우만 다음 페이지로)
      const canScroll = active.scrollHeight > active.clientHeight + 1;

      if (dy < 0) {
        // 위로 swipe → 다음 슬라이드
        if (canScroll) {
          // 시작 시점에 바닥에 있었어야 함
          const wasAtBottom = touchStartScroll + active.clientHeight >= active.scrollHeight - 2;
          const nowAtBottom = isAtBottom(active);
          if (!wasAtBottom || !nowAtBottom) return;
        }
        next();
      } else {
        // 아래로 swipe → 이전 슬라이드
        if (canScroll) {
          const wasAtTop = touchStartScroll <= 0;
          const nowAtTop = isAtTop(active);
          if (!wasAtTop || !nowAtTop) return;
        }
        prev();
      }
    } else {
      // 데스크탑(태블릿 가로 등): 가로 swipe
      if (Math.abs(dx) < 50) return;
      if (Math.abs(dy) > Math.abs(dx)) return;
      if (dx < 0) next(); else prev();
    }
  }, { passive: true });

  // Hint fade
  let hinted = false;
  function hideHint() {
    if (hinted) return;
    hinted = true;
    if (hint) hint.classList.add('fade');
  }
  ['keydown', 'click', 'touchstart', 'wheel'].forEach(ev => {
    document.addEventListener(ev, hideHint, { once: true, passive: true });
  });
  setTimeout(hideHint, 6000);

  // Prevent FAQ details from triggering navigation clicks
  document.querySelectorAll('.faq-list details').forEach(d => {
    d.addEventListener('click', e => e.stopPropagation());
  });
})();
