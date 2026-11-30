import { addScene } from './scroll-scenes.js';
import { clamp, select, selectAll, wrapWords } from './utils.js';

const LIT_CLASS = 'is-lit';

const createWord = (text) => {
  const word = document.createElement('span');

  word.className = 'statement__word';
  word.textContent = text;

  return word;
};

export const initStatement = () => {
  const section = select('[data-module="statement"]');
  const text = section && select('[data-statement-text]', section);

  if (!text) return;

  [...text.childNodes]
    .filter((node) => node.nodeType === Node.TEXT_NODE)
    .forEach((node) => wrapWords(node, createWord));

  const units = selectAll('.statement__word, .statement__pill', text);

  addScene(section, (rect, viewportHeight) => {
    const progress = clamp((viewportHeight * 0.45 - rect.top) / Math.max(1, rect.height - viewportHeight * 0.75));
    const litCount = Math.round(progress * (units.length + 1));

    units.forEach((unit, index) => unit.classList.toggle(LIT_CLASS, index < litCount));
  });
};
