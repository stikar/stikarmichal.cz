import { openLightbox } from './lightbox.js';
import { prefersReducedMotion, select, selectAll } from './utils.js';

const DRAG_THRESHOLD = 6;

const scrollBehavior = () => (prefersReducedMotion() ? 'auto' : 'smooth');

const enableArrows = (track, prev, next) => {
  const update = () => {
    const max = track.scrollWidth - track.clientWidth;

    prev.disabled = track.scrollLeft <= 1;
    next.disabled = track.scrollLeft >= max - 1;
  };

  const step = (direction) => {
    track.scrollBy({ left: direction * track.clientWidth * 0.75, behavior: scrollBehavior() });
  };

  prev.addEventListener('click', () => step(-1));
  next.addEventListener('click', () => step(1));
  track.addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  update();
};

const enableMouseDrag = (track) => {
  let startX = 0;
  let startScroll = 0;
  let pointerId = null;
  let dragged = false;

  track.addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;

    pointerId = event.pointerId;
    startX = event.clientX;
    startScroll = track.scrollLeft;
    dragged = false;
  });

  track.addEventListener('pointermove', (event) => {
    if (event.pointerId !== pointerId) return;

    const distance = event.clientX - startX;

    if (!dragged && Math.abs(distance) < DRAG_THRESHOLD) return;

    if (!dragged) {
      dragged = true;
      track.classList.add('is-dragging');
      track.setPointerCapture(pointerId);
    }

    track.scrollLeft = startScroll - distance;
  });

  const release = (event) => {
    if (event.pointerId !== pointerId) return;

    pointerId = null;
    track.classList.remove('is-dragging');
  };

  track.addEventListener('pointerup', release);
  track.addEventListener('pointercancel', release);

  track.addEventListener('click', (event) => {
    if (!dragged) return;

    dragged = false;
    event.preventDefault();
    event.stopImmediatePropagation();
  }, true);
};

export const initGallery = () => {
  const gallery = select('[data-module="gallery"]');
  const track = gallery && select('[data-gallery-track]', gallery);

  if (!track) return;

  const links = selectAll('[data-gallery-link]', track);
  const images = links.map((link) => select('img', link));

  const revealItem = (index) => {
    const item = links[index].parentElement;
    const start = parseFloat(getComputedStyle(track).paddingLeft);

    track.scrollTo({ left: item.offsetLeft - start, behavior: 'auto' });
  };

  links.forEach((link, index) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      openLightbox(images, index, { onClose: revealItem });
    });
  });

  enableArrows(track, select('[data-gallery-prev]', gallery), select('[data-gallery-next]', gallery));
  enableMouseDrag(track);
};
