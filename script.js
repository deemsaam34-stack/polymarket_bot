(() => {
  'use strict';

  const progress = document.getElementById('progress');
  const toggle = document.getElementById('lang-toggle');
  const body = document.body;
  const root = document.documentElement;

  // Scroll progress bar (rAF-throttled)
  let ticking = false;
  const updateProgress = () => {
    const height = root.scrollHeight - root.clientHeight;
    const pct = height > 0 ? (root.scrollTop / height) * 100 : 0;
    progress.style.width = pct + '%';
    ticking = false;
  };
  const onScroll = () => {
    if (!ticking) {
      requestAnimationFrame(updateProgress);
      ticking = true;
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  updateProgress();

  // Language toggle: swap body class, update <html lang>
  toggle.addEventListener('click', () => {
    const isEn = body.classList.contains('lang-en');
    body.classList.toggle('lang-en', !isEn);
    body.classList.toggle('lang-ru', isEn);
    root.lang = isEn ? 'ru' : 'en';
  });
})();
