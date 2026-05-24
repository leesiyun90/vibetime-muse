// ============================================================
// VibeTime · Muse — Slide Deck Controller v2
// ============================================================

(function () {
  // Skip controller in print mode
  if (document.documentElement.classList.contains('print-mode')) {
    // Just set cap bars to their original widths immediately
    document.querySelectorAll('.cap-fill').forEach(f => {
      const w = f.getAttribute('style') || '';
      // already inline; nothing to do
    });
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

  function render() {
    slides.forEach((slide, i) => {
      slide.classList.remove('active', 'prev');
      if (i === current) slide.classList.add('active');
      else if (i < current) slide.classList.add('prev');
    });
    dots.forEach((d, i) => d.classList.toggle('active', i === current));

    slideCurrent.textContent = String(current + 1).padStart(2, '0');
    progressFill.style.width = `${((current + 1) / total) * 100}%`;

    prevBtn.disabled = current === 0;
    nextBtn.disabled = current === total - 1;

    // Reset cap widths when leaving
    capFills.forEach(f => { f.style.width = '0%'; });
    animateCapsIfNeeded();
    animateNumbersIfNeeded();
  }

  function goTo(idx) {
    if (isAnimating) return;
    if (idx < 0 || idx >= total) return;
    if (idx === current) return;
    isAnimating = true;
    current = idx;
    render();
    setTimeout(() => { isAnimating = false; }, 700);
  }

  function next() { goTo(current + 1); }
  function prev() { goTo(current - 1); }

  // Initial render
  render();

  // Click handlers
  prevBtn.addEventListener('click', prev);
  nextBtn.addEventListener('click', next);

  // Keyboard
  document.addEventListener('keydown', (e) => {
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

  // Wheel (throttled)
  let wheelLocked = false;
  document.addEventListener('wheel', (e) => {
    // Allow scrolling inside FAQ or scrollable content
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

  // Touch swipe
  let touchStartX = 0;
  let touchStartY = 0;
  let touchStartT = 0;

  document.addEventListener('touchstart', (e) => {
    const t = e.touches[0];
    touchStartX = t.clientX;
    touchStartY = t.clientY;
    touchStartT = Date.now();
  }, { passive: true });

  document.addEventListener('touchend', (e) => {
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
