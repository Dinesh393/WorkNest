/* Visual effects only: no data or API logic. */
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const head = document.querySelector('.site-header');
  addEventListener('scroll', () => head?.classList.toggle('is-scrolled', scrollY > 8), { passive: true });
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(list => list.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in'); io.unobserve(e.target);
      setTimeout(() => e.target.classList.remove('reveal', 'in'), 900);
    }), { threshold: 0.08 });
    document.querySelectorAll('.home-section__heading, .process-steps > *, .home-role__inner, .dashboard-stat, .dashboard-section__header')
      .forEach(el => { el.classList.add('reveal'); io.observe(el); });
  }
  addEventListener('pointermove', e => {
    const card = e.target.closest?.('.dashboard-stat, .auth-panel, .projects-list > *, .talent-directory-results > *, .freelancer-active-projects > *, .process-steps > *');
    if (card) {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    }
    const hero = document.querySelector('.workspace-preview');
    if (hero) {
      hero.style.setProperty('--ry', `${(e.clientX / innerWidth - 0.5) * 9}deg`);
      hero.style.setProperty('--rx', `${(0.5 - e.clientY / innerHeight) * 7}deg`);
    }
  }, { passive: true });
  document.querySelectorAll('.dashboard-stat__value').forEach(v =>
    new MutationObserver(() => { v.classList.remove('pop'); void v.offsetWidth; v.classList.add('pop'); })
      .observe(v, { childList: true, characterData: true, subtree: true }));
})();
