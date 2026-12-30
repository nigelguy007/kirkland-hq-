const header = document.querySelector('.header');
const menu = header.querySelector('.menu');
const nav = header.querySelector('nav');
const mobile = window.matchMedia('(max-width: 875px)');

function setMenu(open) {
  header.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

menu.addEventListener('click', () => setMenu(!header.classList.contains('open')));
document.addEventListener('click', (event) => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && header.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
header.addEventListener('focusout', (event) => {
  if (!header.contains(event.relatedTarget)) setMenu(false);
});
mobile.addEventListener('change', () => setMenu(false));

// Place the menu just after its toggle in the keyboard order on narrow screens.
function arrangeMenu() {
  if (mobile.matches) menu.after(nav);
  else header.querySelector('.brand').after(nav);
}
mobile.addEventListener('change', arrangeMenu);
arrangeMenu();

document.querySelector('[data-year]').textContent = new Date().getFullYear();

const gallery = document.querySelector('.gallery-controls');
if (gallery) {
  const photos = Array.from(document.querySelectorAll('.slides img'));
  const descriptions = ['London terraced houses', 'A living room with a bay window', 'A small block of flats'];
  let active = 0;
  function changePhoto(step) {
    photos[active].classList.remove('current');
    active = (active + step + photos.length) % photos.length;
    photos[active].classList.add('current');
    gallery.querySelector('[data-current]').textContent = String(active + 1).padStart(2, '0');
    gallery.style.setProperty('--slide', (active * 100) + '%');
    gallery.querySelector('[data-description]').textContent =
      'Photo ' + (active + 1) + ' of ' + photos.length + ', ' + descriptions[active];
  }

  gallery.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', () => changePhoto(Number(button.dataset.step)));
  });
  gallery.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') changePhoto(1);
    if (event.key === 'ArrowLeft') changePhoto(-1);
  });
  let start;
  const hero = document.querySelector('.hero');
  hero.addEventListener('touchstart', (event) => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  }, { passive: true });
  hero.addEventListener('touchend', (event) => {
    if (!start) return;
    const dx = event.changedTouches[0].clientX - start.clientX;
    const dy = event.changedTouches[0].clientY - start.clientY;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 2) changePhoto(dx < 0 ? 1 : -1);
    start = null;
  });
  gallery.hidden = false;
}

const form = document.querySelector('#enquiry');
if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const fields = new FormData(form);
    const body = [fields.get('message').trim(), '', fields.get('name').trim(), fields.get('email')].join('\r\n');
    const subject = 'Property enquiry | Saluja Aye Developments';
    window.location.href = form.action + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    form.querySelector('[role="status"]').textContent =
      'Send the draft in your email app. If it didn’t open, email nigelguy@saluja5.com or call 07956 447 164.';
  });
}
