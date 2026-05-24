// ============================================================
// VibeTime · Muse — Slide Deck Controller v2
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

  // 모바일 여부 — CSS 미디어 쿼리와 동일 기준 (768px)
  const mql = window.matchMedia('(max-width: 768px)');
  let isMobile = mql.matches;

  let current = 0;
  let isAnimating = false;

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
      // small delay to let slide transition finish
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
      // extract leading number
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

  // ==========================================================
  // 데스크탑 PPT 모드 render
  // ==========================================================
  function renderDesktop() {
    slides.forEach((slide, i) => {
      slide.classList.remove('active', 'prev');
      if (i === current) slide.classList.add('active');
      else if (i < current) slide.classList.add('prev');
    });
    dots.forEach((d, i) => d.classList.toggle('active', i === current));

    slideCurrent.textContent = String(current + 1).padStart(2, '0');
    progressFill.style.width = `${((current + 1) / total) * 100}%`;

    if (prevBtn) prevBtn.disabled = current === 0;
    if (nextBtn) nextBtn.disabled = current === total - 1;

    // Reset cap widths when leaving
    capFills.forEach(f => { f.style.width = '0%'; });
    animateCapsIfNeeded();
    animateNumbersIfNeeded();
  }

  // ==========================================================
  // 모바일 long-form 모드 render — IntersectionObserver 기반
  // ==========================================================
  function renderMobileCounter(idx) {
    current = idx;
    dots.forEach((d, i) => d.classList.toggle('active', i === idx));
    if (slideCurrent) slideCurrent.textContent = String(idx + 1).padStart(2, '0');
    if (progressFill) progressFill.style.width = `${((idx + 1) / total) * 100}%`;
  }

  function render() {
    if (isMobile) {
      renderMobileCounter(current);
    } else {
      renderDesktop();
    }
  }

  function goTo(idx) {
    if (idx < 0 || idx >= total) return;
    if (isMobile) {
      // 모바일: scroller(.deck) 안에서 해당 슬라이드로 스크롤
      const target = slides[idx];
      const deck = document.getElementById('deck');
      if (!target || !deck) return;
      const top = target.offsetTop;
      deck.scrollTo({ top, behavior: 'smooth' });
    } else {
      if (isAnimating) return;
      if (idx === current) return;
      isAnimating = true;
      current = idx;
      renderDesktop();
      setTimeout(() => { isAnimating = false; }, 700);
    }
  }

  function next() { goTo(current + 1); }
  function prev() { goTo(current - 1); }

  // ==========================================================
  // IntersectionObserver — 모바일에서 현재 보이는 슬라이드 추적
  // ==========================================================
  let observer = null;
  function setupObserver() {
    if (observer) { observer.disconnect(); observer = null; }
    if (!isMobile) return;

    const deck = document.getElementById('deck');

    observer = new IntersectionObserver((entries) => {
      // 화면 중앙에 가장 가까운 슬라이드를 active로
      let best = null;
      let bestRatio = 0;
      entries.forEach(entry => {
        if (entry.isIntersecting && entry.intersectionRatio > bestRatio) {
          bestRatio = entry.intersectionRatio;
          best = entry.target;
        }
        // in-view 클래스 부여 (애니메이션 한 번)
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
        }
      });
      if (best) {
        const idx = slides.indexOf(best);
        if (idx !== -1 && idx !== current) {
          renderMobileCounter(idx);
        }
        // cap / number 애니메이션 트리거
        if (best.querySelector('.cap-diagram')) {
          capFills.forEach((f, i) => {
            setTimeout(() => { f.style.width = originalCapWidths[i]; }, 150 + i * 100);
          });
        }
        if (best.querySelector('.numbers-grid')) {
          animateNumbersIfNeeded();
        }
      }
    }, {
      // root를 .deck(실제 scroller)으로 지정
      root: deck,
      // 화면의 중앙 절반에 들어오면 active로
      rootMargin: '-25% 0px -25% 0px',
      threshold: [0, 0.25, 0.5, 0.75, 1],
    });

    slides.forEach(s => observer.observe(s));
  }

  // ==========================================================
  // 모바일: 긴 슬라이드(viewport보다 큰) 내부에 가상 snap anchor를 삽입.
  //   슬라이드 시작점 + viewport·viewport·viewport... 간격으로 anchor 배치.
  //   이렇게 하면 mandatory snap이 긴 슬라이드 안에서도 페이지 단위로 동작.
  //   예) 1880px 슬라이드 + viewport 844px:
  //       anchor 위치: 0(슬라이드 시작 자체) → 844 → 1688 (= 슬라이드 내부에 2개 anchor)
  // ==========================================================
  function clearSnapAnchors() {
    document.querySelectorAll('.snap-anchor').forEach(a => a.remove());
  }
  function buildSnapAnchors() {
    clearSnapAnchors();
    if (!isMobile) return;
    const vh = window.innerHeight;
    if (vh < 100) return;
    slides.forEach(slide => {
      // 슬라이드의 position이 relative여야 anchor가 안에 absolute로 배치됨
      const cs = getComputedStyle(slide);
      if (cs.position === 'static') slide.style.position = 'relative';
      const h = slide.getBoundingClientRect().height;
      if (h <= vh + 4) return; // 화면에 맞으면 슬라이드 자체가 anchor라 추가 불필요

      // viewport 단위로 anchor 삽입.
      // 마지막 anchor는 슬라이드 끝-viewport 위치로 보정해서
      // "마지막 페이지가 화면을 꽉 채우면서" 멈추도록 한다.
      let y = vh;
      while (y + 50 < h) {
        // 남은 영역이 1픽셀이라도 있으면 anchor를 넣되,
        // 마지막 anchor는 (h - vh) 위치로 클램프해서 깔끔하게 끝 페이지 정렬
        const remaining = h - y;
        const top = remaining < vh ? (h - vh) : y;
        const anchor = document.createElement('div');
        anchor.className = 'snap-anchor';
        anchor.style.top = Math.max(0, top) + 'px';
        slide.appendChild(anchor);
        if (remaining < vh) break; // 마지막 페이지 처리 끝
        y += vh;
      }
    });
  }
  function updateSnapFit() { buildSnapAnchors(); }

  // ==========================================================
  // 초기화
  // ==========================================================
  function init() {
    if (isMobile) {
      // 모바일: cap-fill는 IO가 트리거할 때까지 0%로 둠
      renderMobileCounter(0);
      // 폰트/이미지 로딩 후 높이가 바뀔 수 있으므로 두 번 측정
      updateSnapFit();
      setTimeout(updateSnapFit, 200);
      setTimeout(updateSnapFit, 800);
      // 폰트 로딩 완료 시 재측정
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(updateSnapFit);
      }
      // 이미지 로딩 완료 시 재측정
      document.querySelectorAll('img').forEach(img => {
        if (!img.complete) img.addEventListener('load', updateSnapFit, { once: true });
      });
      setupObserver();
    } else {
      slides.forEach(s => s.classList.remove('snap-fit'));
      renderDesktop();
    }
  }
  init();

  // 리사이즈 시 snap-fit 재계산
  let resizeT;
  window.addEventListener('resize', () => {
    clearTimeout(resizeT);
    resizeT = setTimeout(updateSnapFit, 150);
  });

  // ==========================================================
  // 미디어쿼리 변화 감지 — 리사이즈/회전 시 모드 전환
  // ==========================================================
  function onMqlChange(e) {
    isMobile = e.matches;
    // 상태 초기화
    current = 0;
    slides.forEach(s => s.classList.remove('active', 'prev', 'in-view'));
    capFills.forEach(f => { f.style.width = '0%'; });
    numbersAnimated = false;
    // 캡쳐된 number 원본을 복원
    numberValues.forEach((n, idx) => { n.innerHTML = numberOriginals[idx]; });

    if (isMobile) {
      const deck = document.getElementById('deck');
      if (deck) deck.scrollTo({ top: 0, behavior: 'auto' });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    init();
  }
  if (mql.addEventListener) mql.addEventListener('change', onMqlChange);
  else mql.addListener(onMqlChange); // Safari 호환

  // ==========================================================
  // dots 클릭은 양쪽 모드 모두 동작 (goTo가 분기 처리)
  // ==========================================================
  // 이미 dots 빌드 시 goTo(i) 연결됨

  // ==========================================================
  // 데스크탑 전용 핸들러 (모바일에선 미동작)
  // ==========================================================
  if (prevBtn) prevBtn.addEventListener('click', () => { if (!isMobile) prev(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { if (!isMobile) next(); });

  // Keyboard — 데스크탑 전용
  document.addEventListener('keydown', (e) => {
    if (isMobile) return;
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
      e.preventDefault(); next();
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      e.preventDefault(); prev();
    } else if (e.key === 'Home') {
      e.preventDefault(); goTo(0);
    } else if (e.key === 'End') {
      e.preventDefault(); goTo(total - 1);
    }
  });

  // Wheel — 데스크탑 전용
  let wheelLocked = false;
  document.addEventListener('wheel', (e) => {
    if (isMobile) return; // 모바일에선 네이티브 스크롤
    if (e.target.closest('.faq-list')) return;
    if (e.target.closest('.text-half')) {
      const el = e.target.closest('.text-half');
      const canScroll = el.scrollHeight > el.clientHeight;
      if (canScroll) {
        const atTop = el.scrollTop <= 0;
        const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 1;
        if (!(atTop && e.deltaY < 0) && !(atBottom && e.deltaY > 0)) return;
      }
    }
    if (wheelLocked) return;
    if (Math.abs(e.deltaY) < 20) return;
    wheelLocked = true;
    if (e.deltaY > 0) next(); else prev();
    setTimeout(() => { wheelLocked = false; }, 900);
  }, { passive: true });

  // Touch swipe — 데스크탑 모드(태블릿 가로 등)에서만 좌우 스와이프
  let touchStartX = 0;
  let touchStartY = 0;
  let touchStartT = 0;

  document.addEventListener('touchstart', (e) => {
    if (isMobile) return; // 모바일에선 네이티브 세로 스크롤만
    const t = e.touches[0];
    touchStartX = t.clientX;
    touchStartY = t.clientY;
    touchStartT = Date.now();
  }, { passive: true });

  document.addEventListener('touchend', (e) => {
    if (isMobile) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touchStartX;
    const dy = t.clientY - touchStartY;
    const dt = Date.now() - touchStartT;
    if (dt > 800) return;
    if (Math.abs(dx) < 50) return;
    if (Math.abs(dy) > Math.abs(dx)) return;
    if (dx < 0) next(); else prev();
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
