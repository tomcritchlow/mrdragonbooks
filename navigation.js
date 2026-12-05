const siteNav = document.querySelector('.site-nav');
const menuToggle = siteNav.querySelector('.menu-toggle');

function closeMenu() {
  menuToggle.setAttribute('aria-expanded', 'false');
}

menuToggle.addEventListener('click', () => {
  const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!expanded));
});

siteNav.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menuToggle.focus();
  }
});

document.addEventListener('click', event => {
  if (!siteNav.contains(event.target) || event.target.closest('a')) closeMenu();
});

window.matchMedia('(max-width: 52rem)').addEventListener('change', closeMenu);
menuToggle.hidden = false;
