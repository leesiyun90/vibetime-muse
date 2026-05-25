// VibeTime · Muse — Mobile (long-form page)
// 거의 native HTML/CSS만 사용. 최소한의 인터랙션만.

(function () {
  // cap diagram 애니메이션 — IntersectionObserver
  const capFills = document.querySelectorAll('.m-cap-fill');
  const targets = Array.from(capFills).map(el => el.getAttribute('data-w') || el.style.width || '100%');
  capFills.forEach(el => { el.style.width = '0%'; });

  const cap = document.querySelector('.m-cap');
  if (cap && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          capFills.forEach((el, i) => {
            setTimeout(() => { el.style.width = targets[i]; }, 100 + i * 140);
          });
          io.disconnect();
        }
      });
    }, { threshold: 0.3 });
    io.observe(cap);
  } else {
    // 폴백: 그냥 즉시 채움
    capFills.forEach((el, i) => { el.style.width = targets[i]; });
  }

  // Numbers count-up
  const nums = document.querySelectorAll('.m-number-val[data-target]');
  if (nums.length && 'IntersectionObserver' in window) {
    const numsBox = document.querySelector('.m-numbers');
    if (numsBox) {
      let played = false;
      const io2 = new IntersectionObserver((entries) => {
        if (played) return;
        entries.forEach(e => {
          if (e.isIntersecting) {
            played = true;
            nums.forEach((el, idx) => {
              const target = parseInt(el.getAttribute('data-target'), 10);
              const suffix = el.getAttribute('data-suffix') || '';
              const dur = 1100;
              const start = performance.now();
              function step(ts) {
                const p = Math.min(1, (ts - start) / dur);
                const eased = 1 - Math.pow(1 - p, 3);
                const cur = Math.round(target * eased);
                el.innerHTML = cur + (suffix ? '<span>' + suffix + '</span>' : '');
                if (p < 1) requestAnimationFrame(step);
              }
              setTimeout(() => requestAnimationFrame(step), 100 + idx * 80);
            });
            io2.disconnect();
          }
        });
      }, { threshold: 0.3 });
      io2.observe(numsBox);
    }
  }
})();
