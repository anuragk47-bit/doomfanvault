const button = document.getElementById('playTrailer');
button.addEventListener('click', () => {
  const player = document.createElement('iframe');
  player.title = 'Avengers: Doomsday – official Marvel India trailer';
  player.src = 'https://www.youtube-nocookie.com/embed/NEB6j0-ZYDQ?autoplay=1&rel=0';
  player.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share';
  player.referrerPolicy = 'strict-origin-when-cross-origin';
  player.allowFullscreen = true;
  button.replaceWith(player);
  player.focus();
});

(() => {
  const hero = document.querySelector('.hero');
  if (!hero || !window.matchMedia) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const phone = window.matchMedia('(max-width: 600px)');
  let queued = false;
  function paint() {
    queued = false;
    if (reduced.matches) {
      hero.classList.remove('parallax-ready');
      hero.style.removeProperty('--doom-y');
      return;
    }
    const depth = phone.matches ? 0.11 : 0.18;
    const cap = phone.matches ? 34 : 72;
    const offset = Math.round(Math.min(cap, Math.max(0, -hero.getBoundingClientRect().top * depth)));
    hero.style.setProperty('--doom-y', offset + 'px');
    hero.classList.add('parallax-ready');
  }
  function queue() {
    if (!queued) {
      queued = true;
      window.requestAnimationFrame(paint);
    }
  }
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue, { passive: true });
  reduced.addEventListener?.('change', queue);
  phone.addEventListener?.('change', queue);
  paint();
})();
