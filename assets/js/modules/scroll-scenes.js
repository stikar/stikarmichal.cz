import { clamp } from './utils.js';

const scenes = [];
let frameRequested = false;

const update = () => {
  frameRequested = false;
  const viewportHeight = innerHeight;

  scenes.forEach(({ element, render }) => {
    const rect = element.getBoundingClientRect();
    const isNearViewport = rect.bottom >= -viewportHeight && rect.top <= viewportHeight * 2;

    if (isNearViewport) render(rect, viewportHeight);
  });
};

const requestUpdate = () => {
  if (frameRequested) return;

  frameRequested = true;
  requestAnimationFrame(update);
};

export const pinnedProgress = (rect, viewportHeight) =>
  clamp(-rect.top / Math.max(1, rect.height - viewportHeight));

export const passingProgress = (rect, viewportHeight) =>
  clamp((viewportHeight - rect.top) / (viewportHeight + rect.height));

export const addScene = (element, render) => {
  if (element) scenes.push({ element, render });
};

export const startScenes = () => {
  addEventListener('scroll', requestUpdate, { passive: true });
  addEventListener('resize', requestUpdate);
  addEventListener('load', requestUpdate);
  update();
};
