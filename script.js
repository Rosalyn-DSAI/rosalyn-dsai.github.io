// Responsive navigation and accessible client-side filtering.
const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navlinks');
function closeMenu() {
  nav?.classList.remove('open');
  menu?.setAttribute('aria-expanded', 'false');
  menu?.setAttribute('aria-label', 'Open navigation');
}
if (menu && nav) {
  menu.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(isOpen));
    menu.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      closeMenu(); menu.focus();
    }
  });
}
const filters = [...document.querySelectorAll('.filter')];
const cards = [...document.querySelectorAll('.project-card')];
const status = document.querySelector('#filter-status');
filters.forEach(button => button.addEventListener('click', () => {
  const selected = button.dataset.filter;
  filters.forEach(filter => {
    const active = filter === button;
    filter.classList.toggle('active', active);
    filter.setAttribute('aria-pressed', String(active));
  });
  let shown = 0;
  cards.forEach(card => {
    const visible = selected === 'all' || card.dataset.category === selected;
    card.hidden = !visible;
    if (visible) shown++;
  });
  if (status) status.textContent = shown + ' project' + (shown === 1 ? '' : 's') + ' shown.';
}));
