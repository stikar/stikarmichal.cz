export const select = (selector, root = document) => root.querySelector(selector);

export const selectAll = (selector, root = document) => [...root.querySelectorAll(selector)];

export const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));

export const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export const hasFinePointer = () => matchMedia('(hover: hover) and (pointer: fine)').matches;

export const wrapWords = (node, createWord) => {
  const fragment = document.createDocumentFragment();

  node.textContent.split(/([ \n\t]+)/).forEach((part) => {
    if (!part) return;

    if (/^[ \n\t]+$/.test(part)) {
      fragment.append(' ');
      return;
    }

    fragment.append(createWord(part));
  });

  node.replaceWith(fragment);
};
