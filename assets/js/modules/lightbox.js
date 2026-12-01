import { prefersReducedMotion } from './utils.js';

let lightbox = null;

const createButton = (className, label, text) => {
  const button = document.createElement('button');

  button.type = 'button';
  button.className = className;
  button.setAttribute('aria-label', label);
  button.textContent = text;

  return button;
};

const createSlide = (image) => {
  const slide = document.createElement('figure');
  const copy = document.createElement('img');

  slide.className = 'lightbox__slide';
  copy.className = 'lightbox__image';
  copy.src = image.currentSrc || image.src;
  copy.srcset = image.srcset;
  copy.sizes = '100vw';
  copy.alt = image.alt;
  copy.width = image.width;
  copy.height = image.height;
  copy.loading = 'lazy';
  copy.decoding = 'async';
  copy.draggable = false;
  slide.append(copy);

  return slide;
};

const createLightbox = () => {
  const dialog = document.createElement('dialog');
  const track = document.createElement('div');
  const counter = document.createElement('p');
  const close = createButton('lightbox__close', 'Zavřít', '×');
  const prev = createButton('lightbox__arrow lightbox__arrow--prev', 'Předchozí fotka', '←');
  const next = createButton('lightbox__arrow lightbox__arrow--next', 'Další fotka', '→');

  dialog.className = 'lightbox';
  dialog.setAttribute('aria-label', 'Fotky');
  track.className = 'lightbox__track';
  counter.className = 'lightbox__counter';
  counter.setAttribute('aria-live', 'polite');
  dialog.append(track, counter, close, prev, next);
  document.body.append(dialog);

  const state = { index: 0, total: 0, onClose: null, opener: null };

  const currentIndex = () => Math.round(track.scrollLeft / track.clientWidth);

  const update = () => {
    state.index = Math.min(state.total - 1, Math.max(0, currentIndex()));
    counter.textContent = `${state.index + 1} / ${state.total}`;
    prev.disabled = state.index === 0;
    next.disabled = state.index === state.total - 1;
  };

  const go = (direction) => {
    const target = Math.min(state.total - 1, Math.max(0, state.index + direction));

    track.scrollTo({
      left: target * track.clientWidth,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  };

  track.addEventListener('scroll', update, { passive: true });
  prev.addEventListener('click', () => go(-1));
  next.addEventListener('click', () => go(1));
  close.addEventListener('click', () => dialog.close());

  track.addEventListener('click', (event) => {
    if (!event.target.closest('.lightbox__image')) dialog.close();
  });

  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') go(-1);
    if (event.key === 'ArrowRight') go(1);
  });

  dialog.addEventListener('close', () => {
    state.onClose?.(state.index);
    state.opener?.focus({ preventScroll: true });
  });

  return {
    open(images, index, { onClose } = {}) {
      track.replaceChildren(...images.map(createSlide));
      state.total = images.length;
      state.onClose = onClose;
      state.opener = document.activeElement;
      dialog.showModal();
      track.scrollLeft = index * track.clientWidth;
      update();
      close.focus({ preventScroll: true });
    },
  };
};

export const openLightbox = (images, index, options) => {
  lightbox ??= createLightbox();
  lightbox.open(images, index, options);
};
