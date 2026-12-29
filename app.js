/* 8-Zip landing page interactions: theme toggle, scroll reveal, gallery filter/lightbox, copy button. */
(function () {
  'use strict';

  var root = document.documentElement;
  var THEME_KEY = '8zip-theme';

  // ---------- Theme toggle ----------
  var toggle = document.getElementById('theme-toggle');
  var media = window.matchMedia('(prefers-color-scheme: dark)');

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (toggle) toggle.checked = theme === 'dark';
  }

  function currentTheme() {
    return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  applyTheme(currentTheme());

  if (toggle) {
    toggle.addEventListener('change', function () {
      var next = toggle.checked ? 'dark' : 'light';
      applyTheme(next);
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch (e) {}
    });
  }

  if (media && typeof media.addEventListener === 'function') {
    media.addEventListener('change', function (ev) {
      var stored = null;
      try {
        stored = localStorage.getItem(THEME_KEY);
      } catch (e) {}
      if (!stored) applyTheme(ev.matches ? 'dark' : 'light');
    });
  }

  // ---------- Navbar shadow on scroll ----------
  var nav = document.getElementById('site-nav');
  function onScroll() {
    if (!nav) return;
    if (window.scrollY > 8) nav.classList.add('shadow-md', 'shadow-base-content/5');
    else nav.classList.remove('shadow-md', 'shadow-base-content/5');
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---------- Close mobile dropdown after choosing a link ----------
  document.querySelectorAll('.dropdown a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function () {
      if (document.activeElement && typeof document.activeElement.blur === 'function') {
        document.activeElement.blur();
      }
    });
  });

  // ---------- Scroll reveal ----------
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
    revealEls.forEach(function (el) {
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  // ---------- Screenshot gallery filter ----------
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[data-filter]'));
  var shots = Array.prototype.slice.call(document.querySelectorAll('.shot-card'));

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var filter = tab.getAttribute('data-filter');
      tabs.forEach(function (t) {
        var active = t === tab;
        t.classList.toggle('tab-active', active);
        t.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      shots.forEach(function (shot) {
        var show = filter === 'all' || shot.getAttribute('data-cat') === filter;
        shot.classList.toggle('shot-hidden', !show);
        if (show) shot.classList.add('is-visible');
      });
    });
  });

  // ---------- Screenshot lightbox ----------
  var modal = document.getElementById('shot-modal');
  var modalImg = document.getElementById('shot-modal-img');
  var modalTitle = document.getElementById('shot-modal-title');
  var modalCaption = document.getElementById('shot-modal-caption');

  shots.forEach(function (shot) {
    shot.addEventListener('click', function () {
      if (!modal || typeof modal.showModal !== 'function') return;
      var src = shot.getAttribute('data-src');
      modalImg.src = src;
      modalImg.alt = shot.getAttribute('data-title') || '';
      modalTitle.textContent = shot.getAttribute('data-title') || '';
      modalCaption.textContent = shot.getAttribute('data-caption') || '';
      modal.showModal();
    });
  });

  if (modal) {
    modal.addEventListener('click', function (ev) {
      // Close when clicking the backdrop itself (the dialog element, not its content).
      if (ev.target === modal) modal.close();
    });
  }

  // ---------- Copy SHA-256 ----------
  var copyBtn = document.getElementById('copy-sha');
  var copyLabel = document.getElementById('copy-sha-label');

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (e) {}
    document.body.removeChild(ta);
    return ok;
  }

  if (copyBtn && copyLabel) {
    copyBtn.addEventListener('click', function () {
      var sha = copyBtn.getAttribute('data-sha') || '';
      function done(ok) {
        var original = '複製';
        copyLabel.textContent = ok ? '已複製 ✓' : '請手動選取';
        window.setTimeout(function () {
          copyLabel.textContent = original;
        }, 1800);
      }
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(sha).then(
          function () {
            done(true);
          },
          function () {
            done(fallbackCopy(sha));
          }
        );
      } else {
        done(fallbackCopy(sha));
      }
    });
  }
})();
