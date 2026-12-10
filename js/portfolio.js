const menu = document.querySelector('#hovedmenu');
const menuToggle = document.querySelector('.navbar-toggler');

menu.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.classList.contains('show')) {
    bootstrap.Collapse.getOrCreateInstance(menu, { toggle: false }).hide();
    menuToggle.focus();
  }
});

menu.addEventListener('hide.bs.collapse', () => {
  if (menu.contains(document.activeElement)) menuToggle.focus();
});

document.querySelectorAll('.project__gallery .carousel').forEach((gallery) => {
  const carousel = bootstrap.Carousel.getOrCreateInstance(gallery);
  const status = gallery.querySelector('[data-gallery-status]');
  const total = gallery.querySelectorAll('.carousel-item').length;
  gallery.addEventListener('slid.bs.carousel', (event) => {
    status.textContent = `Billede ${event.to + 1} af ${total}`;
  });
  if (gallery.dataset.desktopSlide && window.matchMedia('(min-width: 992px)').matches) {
    carousel.to(Number(gallery.dataset.desktopSlide));
  }
});

const featured = document.querySelector('#udvalgte-galleri');
if (featured) {
  const cards = [...featured.children];
  const indicators = [...document.querySelectorAll('[data-featured]')];

  indicators.forEach((button, index) => {
    button.addEventListener('click', () => {
      const offset = cards[index].getBoundingClientRect().left - featured.getBoundingClientRect().left;
      featured.scrollTo({ left: featured.scrollLeft + offset });
    });
  });

  featured.addEventListener('scroll', () => {
    const start = featured.getBoundingClientRect().left;
    const active = cards.reduce((nearest, card, index) => {
      const distance = Math.abs(card.getBoundingClientRect().left - start);
      return distance < nearest.distance ? { index, distance } : nearest;
    }, { index: 0, distance: Infinity });

    indicators.forEach((button, index) => {
      if (index === active.index) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
    });
  }, { passive: true });
}

const contactForm = document.querySelector('#kontaktformular');
contactForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(contactForm);
  const subject = encodeURIComponent(data.get('subject').trim());
  const message = data.get('body').trim().replace(/\r?\n/g, '\r\n');
  const body = encodeURIComponent(`${message}\r\n\r\n${data.get('navn').trim()}\r\n${data.get('email').trim()}`);
  window.location.href = `${contactForm.getAttribute('action')}?subject=${subject}&body=${body}`;
});
