// Disclosure-pattern menu for screens below 1024px: one button with
// aria-expanded toggles the nav. While it is open the rest of the page is
// inert, so Tab stays inside the menu, and Escape closes it.
const toggle = document.querySelector<HTMLButtonElement>('.menu-toggle');
const header = toggle?.closest<HTMLElement>('.site-header');
const desktop = window.matchMedia('(min-width: 64em)');
const background = document.querySelectorAll<HTMLElement>('.hero__title, main, .site-footer');

function setOpen(open: boolean): void {
  if (!toggle || !header) return;
  toggle.setAttribute('aria-expanded', String(open));
  header.classList.toggle('is-open', open);
  background.forEach((el) => (el.inert = open));
}

if (toggle && header) {
  toggle.hidden = false;

  toggle.addEventListener('click', () => {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && header.classList.contains('is-open')) {
      setOpen(false);
      toggle.focus();
    }
  });

  // Widening to desktop hides the button, so never leave the menu open there
  desktop.addEventListener('change', (event) => {
    if (event.matches) setOpen(false);
  });
}
