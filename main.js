(() => {
  const root = document.documentElement;

  /* Barra di navigazione: bordo dopo lo scroll */
  const nav = document.querySelector('.nav');
  const onScroll = () => nav && nav.classList.toggle('is-scrolled', window.scrollY > 4);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Comparsa degli elementi allo scroll */
  const items = document.querySelectorAll('.rv');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window && !reduce && items.length) {
    root.classList.add('rv-ready');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach((el) => {
      // Gli elementi già visibili al caricamento compaiono subito.
      if (el.getBoundingClientRect().top < window.innerHeight * 0.9) el.classList.add('in');
      io.observe(el);
    });
  }
})();
