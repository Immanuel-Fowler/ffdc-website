{
  // Header shadow once the page scrolls
  const head = document.querySelector('.site-head');
  const onScroll = () => head.classList.toggle('scrolled', window.scrollY > 10);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu
  const menuBtn = document.getElementById('menuBtn');
  const drawer = document.getElementById('drawer');
  menuBtn.addEventListener('click', () => {
    const open = drawer.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  drawer.querySelectorAll('a,button').forEach(a => a.addEventListener('click', () => {
    drawer.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  }));

  // Highlight the nav link for the section in view.
  // The active section is the last one whose top has passed a line just under the header.
  // At the very bottom of the page the last section wins, since short end sections can't reach that line.
  // A click on a nav link sets that link at once and holds it while the page scrolls there.
  const links = [...document.querySelectorAll('.nav a[href^="#"]:not(.btn)')];
  const sections = links.map(a => document.getElementById(a.getAttribute('href').slice(1))).filter(Boolean);
  const setActive = id => links.forEach(a => {
    const on = a.getAttribute('href') === '#' + id;
    a.classList.toggle('on', on);
    if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
  });
  let holdUntil = 0, ticking = false;
  const spy = () => {
    ticking = false;
    if (Date.now() < holdUntil) return;
    const line = head.offsetHeight + Math.min(160, window.innerHeight * 0.25);
    let current = '';
    for (const sec of sections) if (sec.getBoundingClientRect().top <= line) current = sec.id;
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    if (atBottom && sections.length) current = sections[sections.length - 1].id;
    setActive(current);
  };
  const onSpyScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(spy); } };
  window.addEventListener('scroll', onSpyScroll, { passive: true });
  window.addEventListener('resize', onSpyScroll);
  document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', () => {
    const id = a.getAttribute('href').slice(1);
    if (!sections.some(sec => sec.id === id)) { holdUntil = 0; return; }
    setActive(id);
    holdUntil = Date.now() + 1200;
    clearTimeout(a._t);
    a._t = setTimeout(() => { holdUntil = 0; spy(); }, 1250);
  }));
  window.addEventListener('scrollend', () => { if (holdUntil) { holdUntil = 0; spy(); } });
  spy();

  // Program filter
  const buttons = document.querySelectorAll('.filters button');
  const cards = document.querySelectorAll('#cards .svc');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  let timer;
  buttons.forEach(b => b.addEventListener('click', () => {
    const f = b.dataset.f;
    buttons.forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    const show = c => f === 'all' || c.dataset.cat === f;
    clearTimeout(timer);
    if (calm.matches) { cards.forEach(c => { c.hidden = !show(c); }); return; }
    // Fade the visible cards out, then bring the matching ones in one after another
    cards.forEach(c => { c.classList.remove('in'); if (!c.hidden) c.classList.add('out'); });
    timer = setTimeout(() => {
      let i = 0;
      cards.forEach(c => {
        c.classList.remove('out');
        c.hidden = !show(c);
        if (!c.hidden) { c.style.animationDelay = (i++ * 70) + 'ms'; void c.offsetWidth; c.classList.add('in'); }
      });
    }, 170);
  }));

  // Test forms: check the email, show a note, send nothing
  document.querySelectorAll('form').forEach(form => form.addEventListener('submit', e => {
    e.preventDefault();
    const email = form.querySelector('input[type=email]');
    if (email && !email.checkValidity() || email && !email.value.trim()) { email.focus(); email.reportValidity?.(); return; }
    form.querySelector('.sent')?.classList.add('show');
    form.reset();
  }));

  // Donate pop-up: online giving is turned off for now
  const modal = document.getElementById('donateModal');
  const closeBtn = document.getElementById('donateClose');
  let opener = null;
  const closeModal = () => { modal.hidden = true; opener?.focus(); };
  document.querySelectorAll('[data-donate]').forEach(b => b.addEventListener('click', () => {
    opener = b; modal.hidden = false; closeBtn.focus();
  }));
  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  modal.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
    if (e.key === 'Tab') { e.preventDefault(); closeBtn.focus(); }
  });
}
