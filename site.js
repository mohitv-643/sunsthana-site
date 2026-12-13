// Shared by every page: the header, the phone menu, the current-section marker and the fade-ins.
(() => {
  const top = document.querySelector('.top');
  const menu = document.getElementById('menu');
  const btn = document.querySelector('.menu-btn');
  const scrim = document.querySelector('.scrim');

  // Header: clear over the sun band, cream once the page has scrolled.
  const solid = () => top.classList.toggle('solid', scrollY > 24);
  addEventListener('scroll', solid, { passive: true });
  solid();

  // Back to top: straight up, without leaving a # in the address.
  document.querySelectorAll('.to-top').forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault();
    scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    document.querySelector('.brand')?.focus({ preventScroll: true });
  }));

  // Phone and tablet menu.
  function setMenu(open) {
    top.classList.toggle('open', open);
    menu.classList.toggle('open', open);
    scrim.classList.toggle('open', open);
    document.body.classList.toggle('locked', open);
    btn.setAttribute('aria-expanded', open);
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (open) menu.querySelector('a').focus();
  }
  btn.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  scrim.addEventListener('click', () => setMenu(false));
  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); btn.focus(); }
  });
  matchMedia('(min-width: 981px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });

  // On the homepage, mark the section on screen in both menus.
  const links = [...document.querySelectorAll('.links a, .menu nav a')];
  const here = (a) => a.pathname === location.pathname && a.hash;
  const sections = [...new Set(links.filter(here).map((a) => a.hash))].map((h) => document.querySelector(h)).filter(Boolean);
  if (sections.length) {
    const mark = () => {
      const y = innerHeight * 0.35;
      let id = '';
      for (const s of sections) if (s.getBoundingClientRect().top < y) id = '#' + s.id;
      // Past the last marked section (the parts below Features), mark nothing.
      const last = sections[sections.length - 1];
      if (id === '#' + last.id && last.getBoundingClientRect().bottom < y) id = '';
      links.forEach((a) => { if (here(a)) if (a.hash === id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
    };
    addEventListener('scroll', mark, { passive: true });
    mark();
  }

  // Fade sections in as they arrive.
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -6% 0px' });
  document.querySelectorAll('.reveal').forEach((el, i) => { el.style.transitionDelay = (i % 3) * 70 + 'ms'; io.observe(el); });
})();
