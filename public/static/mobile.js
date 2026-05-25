// VibeTime · Muse — Mobile (long-form page)
// 거의 native HTML/CSS만 사용. 최소한의 인터랙션만.

(function () {
  // ============================================================
  // 상단바 sticky 토글 — 처음엔 일반 흐름, 스크롤 시작하면 sticky
  // (Samsung Internet / 폴드에서 항상 sticky면 상단 스크롤이 막히는 이슈 회피)
  // ============================================================
  const topbar = document.querySelector('.m-topbar');
  if (topbar) {
    let ticking = false;
    const updateTopbar = () => {
      const stuck = window.scrollY > 12;
      topbar.classList.toggle('m-topbar-stuck', stuck);
      ticking = false;
    };
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(updateTopbar);
        ticking = true;
      }
    }, { passive: true });
    updateTopbar();
  }

  // ============================================================
  // 섹션 reveal — 뷰포트에 들어오면 페이드인
  // 모든 .m-section, .m-hero, .m-cta에 자동으로 .m-reveal 부여
  // ============================================================
  const revealEls = document.querySelectorAll('.m-section, .m-hero, .m-cta, .m-footer');
  revealEls.forEach(el => el.classList.add('m-reveal'));

  // 첫 화면 hero는 즉시 보이게(스크롤 전에 이미 뷰포트에 있음)
  const heroEl = document.querySelector('.m-hero');
  if (heroEl) {
    requestAnimationFrame(() => heroEl.classList.add('m-in'));
  }

  if ('IntersectionObserver' in window) {
    const revealIO = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('m-in');
          revealIO.unobserve(e.target);
        }
      });
    }, {
      threshold: 0.12,
      // 화면 하단에서 살짝 일찍 트리거 — 사용자가 스크롤하면 자연스럽게 등장
      rootMargin: '0px 0px -8% 0px'
    });
    revealEls.forEach(el => {
      if (el !== heroEl) revealIO.observe(el);
    });
  } else {
    // IO 미지원: 그냥 다 보이게
    revealEls.forEach(el => el.classList.add('m-in'));
  }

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
