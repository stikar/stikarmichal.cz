import { clamp, prefersReducedMotion, selectAll, wrapWords } from './utils.js';

const VISIBLE_CLASS = 'is-visible';
const COUNT_DURATION = 1500;
const numberFormat = new Intl.NumberFormat('cs-CZ');

const splitWords = (element) => {
  let index = 0;

  const createWord = (text) => {
    const word = document.createElement('span');
    const inner = document.createElement('span');

    word.className = 'reveal-text__word';
    inner.className = 'reveal-text__inner';
    inner.textContent = text;
    inner.style.setProperty('--index', index++);
    word.append(inner);

    return word;
  };

  const walk = (parent) => {
    [...parent.childNodes].forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) wrapWords(child, createWord);
      else if (child.nodeType === Node.ELEMENT_NODE) walk(child);
    });
  };

  walk(element);
};

const splitLetters = (element) => {
  const letters = [...element.textContent];

  element.textContent = '';
  letters.forEach((character, index) => {
    const letter = document.createElement('span');

    letter.className = 'contact__letter';
    letter.textContent = character;
    letter.style.setProperty('--index', index);
    element.append(letter);
  });
};

const countUp = (element) => {
  if (prefersReducedMotion()) return;

  const target = Number(element.dataset.count);
  const startedAt = performance.now();

  const tick = (now) => {
    const progress = clamp((now - startedAt) / COUNT_DURATION);
    const eased = 1 - (1 - progress) ** 4;

    element.textContent = numberFormat.format(Math.round(target * eased));
    if (progress < 1) requestAnimationFrame(tick);
  };

  requestAnimationFrame(tick);
};

export const initReveal = () => {
  const textElements = selectAll('[data-reveal-text]');
  const letterElements = selectAll('[data-reveal-letters]');
  const counters = selectAll('[data-count]');

  textElements.forEach(splitWords);
  letterElements.forEach(splitLetters);

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;

        target.classList.add(VISIBLE_CLASS);
        if (target.dataset.count) countUp(target);
        observer.unobserve(target);
      });
    },
    { threshold: 0.25, rootMargin: '0px 0px -8% 0px' },
  );

  [...textElements, ...letterElements, ...counters, ...selectAll('[data-reveal]')].forEach((element) =>
    observer.observe(element),
  );
};
