import { addScene, passingProgress } from './scroll-scenes.js';
import { select } from './utils.js';

export const initGallery = () => {
  const gallery = select('[data-module="gallery"]');
  const row = gallery && select('[data-gallery-row]', gallery);

  if (!row) return;

  addScene(gallery, (rect, viewportHeight) => {
    const overflow = Math.max(0, row.scrollWidth - gallery.clientWidth);
    const offset = passingProgress(rect, viewportHeight) * overflow;

    row.style.transform = `translate3d(${(-offset).toFixed(1)}px, 0, 0)`;
  });
};
