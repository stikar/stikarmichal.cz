import { addScene } from './scroll-scenes.js';
import { clamp, select } from './utils.js';

const ENTER_DISTANCE = 0.85;

export const initQuote = () => {
  const quote = select('[data-module="quote"]');

  addScene(quote, (rect, viewportHeight) => {
    const progress = clamp((viewportHeight - rect.top) / (viewportHeight * ENTER_DISTANCE));

    quote.style.setProperty('--progress', progress.toFixed(4));
  });
};
