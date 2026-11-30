import { addScene } from './scroll-scenes.js';
import { clamp, select, selectAll } from './utils.js';

export const initProjects = () => {
  const section = select('[data-module="projects"]');
  const [first, second] = section ? selectAll('[data-project]', section) : [];

  if (!second) return;

  addScene(second, (rect, viewportHeight) => {
    const stickyTop = parseFloat(getComputedStyle(first).top) || 0;
    const progress = clamp((viewportHeight - rect.top) / (viewportHeight - stickyTop));

    first.style.setProperty('--shrink', progress.toFixed(4));
  });
};
