/* ============================================================
   GlobalKart — Scroll Animations (IntersectionObserver)
   ============================================================ */

(function () {
  'use strict';

  /* ── Scroll Reveal ── */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  function initReveal() {
    document.querySelectorAll(
      '.reveal, .reveal-left, .reveal-right, .reveal-scale, .stagger-children'
    ).forEach(el => {
      if (!el.dataset.observed) {
        el.dataset.observed = 'true';
        revealObserver.observe(el);
      }
    });
  }
  window.gkInitReveal = initReveal;

  /* ── Counter Animation ── */
  function animateCounter(el) {
    const target = parseFloat(el.dataset.target || el.textContent.replace(/[^0-9.]/g, ''));
    const suffix = el.dataset.suffix || '';
    const prefix = el.dataset.prefix || '';
    const duration = parseInt(el.dataset.duration || '2000');
    const isFloat = el.dataset.float === 'true';
    const start = performance.now();

    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      const current = target * eased;
      el.textContent = prefix + (isFloat ? current.toFixed(1) : Math.round(current).toLocaleString()) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  }

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  function initCounters() {
    document.querySelectorAll('[data-counter]').forEach(el => counterObserver.observe(el));
  }

  /* ── Bar chart animation trigger ── */
  const barObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.bar').forEach(bar => {
          bar.style.animationPlayState = 'running';
        });
        barObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  function initBars() {
    document.querySelectorAll('.bar-chart').forEach(chart => {
      chart.querySelectorAll('.bar').forEach(bar => {
        bar.style.animationPlayState = 'paused';
      });
      barObserver.observe(chart);
    });
  }

  /* ── Parallax subtle effect on hero ── */
  function initParallax() {
    const hero = document.querySelector('.hero-parallax');
    if (!hero) return;
    window.addEventListener('scroll', () => {
      const offset = window.scrollY * 0.3;
      hero.style.transform = `translateY(${offset}px)`;
    }, { passive: true });
  }

  /* ── Horizontal scroll carousel dot indicators ── */
  function initCarouselDots() {
    document.querySelectorAll('[data-carousel]').forEach(carousel => {
      const id = carousel.dataset.carousel;
      const dots = document.querySelectorAll(`[data-carousel-dots="${id}"] .dot`);
      if (!dots.length) return;

      carousel.addEventListener('scroll', () => {
        const pct = carousel.scrollLeft / (carousel.scrollWidth - carousel.clientWidth);
        const idx = Math.round(pct * (dots.length - 1));
        dots.forEach((d, i) => d.classList.toggle('active', i === idx));
      }, { passive: true });
    });
  }

  /* ── Lightbox for product gallery ── */
  window.gkInitLightbox = function () {
    const overlay = document.querySelector('.lightbox-overlay');
    const img = overlay?.querySelector('.lightbox-img');
    const close = overlay?.querySelector('.lightbox-close');

    if (!overlay || !img) return;

    document.querySelectorAll('.gallery-main img').forEach(thumb => {
      thumb.style.cursor = 'zoom-in';
      thumb.addEventListener('click', () => {
        img.src = thumb.src;
        overlay.classList.add('open');
        document.body.style.overflow = 'hidden';
      });
    });

    function closeBox() {
      overlay.classList.remove('open');
      document.body.style.overflow = '';
    }

    if (close) close.addEventListener('click', closeBox);
    overlay.addEventListener('click', (e) => { if (e.target === overlay) closeBox(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeBox(); });
  };

  /* ── Page enter animation ── */
  function initPageEnter() {
    document.body.classList.add('page-enter');
  }

  /* ── Init all ── */
  function init() {
    initReveal();
    initCounters();
    initBars();
    initParallax();
    initCarouselDots();
    initPageEnter();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
