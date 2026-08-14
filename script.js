(function () {
  'use strict';

  // ===== Video URLs — paste your 9 TikTok links here (see TODO.md, section 1) =====
  const VIDEO_URLS = {
    1: 'https://www.tiktok.com/@om/video/7584130239119281430', // Monaco vs Marseille
    2: 'https://www.tiktok.com/@om/video/7597363457847037186', // Angers vs Marseille
    3: 'https://www.tiktok.com/@om/video/7599781787547487510', // Marseille vs Lens
    4: 'https://www.tiktok.com/@om/video/7612706425785142550', // Marseille vs Lyon
    5: 'https://www.tiktok.com/@om/video/7615997099875814659', // Toulouse vs Marseille
    6: 'https://www.tiktok.com/@om/video/7617802383485160726', // Marseille vs Auxerre
    7: 'https://www.tiktok.com/@om/video/7628304804690873622', // Marseille vs Metz
    8: 'https://www.tiktok.com/@om/video/7638688435435293955', // Le Havre vs Marseille
    9: 'https://www.tiktok.com/@om/video/7641300473160453408', // Marseille vs Rennes
  };

  function wireVideoLinks() {
    document.querySelectorAll('[data-video-id]').forEach((link) => {
      const url = VIDEO_URLS[link.dataset.videoId];
      const isPending = !url || url.indexOf('TODO_') === 0;
      if (isPending) {
        link.setAttribute('aria-disabled', 'true');
        link.addEventListener('click', (event) => event.preventDefault());
      } else {
        link.href = url;
      }
    });
  }

  function setupImageFallbacks() {
    document.querySelectorAll('.crest__img, .logo-mark__img').forEach((img) => {
      img.addEventListener('error', () => {
        const container = img.closest('.crest, .logo-mark');
        if (container) container.classList.add('is-broken');
      }, { once: true });
    });
  }

  function setupScrollReveal() {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    document.querySelectorAll('.reveal-group:not(.hero)').forEach((group) => {
      const items = Array.from(group.querySelectorAll('.reveal'));
      const isGrid = group.classList.contains('video-grid');
      items.forEach((el, i) => {
        const step = isGrid ? i % 3 : i;
        el.style.setProperty('--reveal-delay', `${Math.min(step, 6) * 80}ms`);
      });
    });

    if (reduceMotion || !('IntersectionObserver' in window)) {
      document.querySelectorAll('.reveal-group:not(.hero) .reveal').forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.reveal-group:not(.hero) .reveal').forEach((el) => io.observe(el));
  }

  // Hero reveal is gated separately from setupScrollReveal(): the hero sits
  // in the initial viewport, so a scroll IntersectionObserver would fire
  // almost immediately — before the display font has loaded on a cold
  // cache — and the animation would run against the fallback font. Instead
  // it waits on a set of readiness gates (currently just the display font)
  // plus a safety timeout, so it plays reliably every time.
  function setupHeroReveal() {
    const heroGroup = document.querySelector('.hero.reveal-group');
    if (!heroGroup) return;

    const items = Array.from(heroGroup.querySelectorAll('.reveal'));
    items.forEach((el, i) => {
      el.style.setProperty('--reveal-delay', `${Math.min(i, 6) * 80}ms`);
    });

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    let revealed = false;
    const reveal = () => {
      if (revealed) return;
      revealed = true;
      // Two nested rAFs guarantee the hidden state has been painted at
      // least once before .is-visible lands, even on a warm cache where
      // fonts.ready can resolve before the first paint — otherwise the
      // CSS transition has nothing to transition from and never runs.
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          items.forEach((el) => el.classList.add('is-visible'));
        });
      });
    };

    const gates = [];
    if (document.fonts && document.fonts.ready) {
      gates.push(document.fonts.ready);
    }
    // Future gates (e.g. a hero background image) can be pushed onto this
    // array without restructuring the reveal/timeout logic below.

    Promise.all(gates).then(reveal);
    window.setTimeout(reveal, 2000);
  }

  // Count-up animation for the OM block stats only (15.2M / 1.7M) — every
  // other number on the site (card view counts, 6.2M followers) stays static.
  function setupStatCounters() {
    const counters = document.querySelectorAll('.collabs__stat-number[data-count-to]');
    if (!counters.length) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function formatStat(value, decimals = 1) {
      return (value / 1000000).toFixed(decimals) + 'M';
    }

    // Mid-flight only: format to 2 decimals then drop one trailing zero (15.20 -> 15.2)
    // so frames that land on a round tenth already match the final 1-decimal display.
    function formatStatTrimmed(value) {
      const fixed = (value / 1000000).toFixed(2);
      return (fixed.endsWith('0') ? fixed.slice(0, -1) : fixed) + 'M';
    }

    if (reduceMotion || !('IntersectionObserver' in window)) {
      counters.forEach((el) => {
        el.textContent = formatStat(Number(el.dataset.countTo));
      });
      return;
    }

    function easeInOutQuint(t) {
      return t < 0.5 ? 16 * t * t * t * t * t : 1 - Math.pow(-2 * t + 2, 5) / 2;
    }

    function animate(el) {
      const target = Number(el.dataset.countTo);
      const duration = 1200;
      const start = performance.now();

      function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = easeInOutQuint(progress);
        el.textContent = progress < 1 ? formatStatTrimmed(target * eased) : formatStat(target);
        if (progress < 1) {
          requestAnimationFrame(tick);
        }
      }
      requestAnimationFrame(tick);
    }

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate(entry.target);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    counters.forEach((el) => {
      el.textContent = formatStat(0);
      io.observe(el);
    });
  }

  function setupContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const status = document.getElementById('form-status');
    const submitBtn = form.querySelector('.btn--submit');
    const submitLabel = submitBtn.querySelector('.btn__label');
    const fields = Array.from(form.querySelectorAll('[required]'));

    function messageFor(field) {
      if (field.validity.valueMissing) return 'This field is required.';
      if (field.validity.typeMismatch) return 'Please enter a valid email address.';
      return 'Please check this field.';
    }

    function validateField(field) {
      const errorEl = document.getElementById(field.id + '-error');
      const valid = field.checkValidity();
      field.setAttribute('aria-invalid', String(!valid));
      if (errorEl) errorEl.textContent = valid ? '' : messageFor(field);
      return valid;
    }

    fields.forEach((field) => {
      field.addEventListener('blur', () => validateField(field));
      field.addEventListener('input', () => {
        if (field.getAttribute('aria-invalid') === 'true') validateField(field);
      });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      const allValid = fields.map(validateField).every(Boolean);
      if (!allValid) {
        const firstInvalid = fields.find((f) => f.getAttribute('aria-invalid') === 'true');
        if (firstInvalid) firstInvalid.focus();
        status.textContent = 'Please correct the highlighted fields.';
        status.className = 'contact__form-status is-error';
        return;
      }

      submitBtn.disabled = true;
      if (submitLabel) submitLabel.textContent = 'Sending…';
      status.textContent = '';
      status.className = 'contact__form-status';

      fetch(form.getAttribute('action') || '/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(form)).toString(),
      })
        .then(function (response) {
          if (response.ok) {
            form.reset();
            status.textContent = "Thanks — your message has been sent. I'll reply soon.";
            status.className = 'contact__form-status is-success';
          } else {
            status.textContent = 'Something went wrong. Please try again or email me directly.';
            status.className = 'contact__form-status is-error';
          }
        })
        .catch(function () {
          status.textContent = 'Network error — please check your connection and try again, or email me directly.';
          status.className = 'contact__form-status is-error';
        })
        .finally(function () {
          submitBtn.disabled = false;
          if (submitLabel) submitLabel.textContent = 'Send';
        });
    });
  }

  document.documentElement.classList.add('js');
  wireVideoLinks();
  setupImageFallbacks();
  setupScrollReveal();
  setupHeroReveal();
  setupStatCounters();
  setupContactForm();
})();
