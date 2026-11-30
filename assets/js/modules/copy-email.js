import { selectAll } from './utils.js';

const COPIED_CLASS = 'is-copied';
const COPIED_LABEL = 'Zkopírováno';
const RESET_DELAY = 1800;

export const initCopyEmail = () => {
  selectAll('[data-copy]').forEach((button) => {
    const defaultLabel = button.textContent;

    button.addEventListener('click', async () => {
      const email = button.dataset.copy;

      try {
        await navigator.clipboard.writeText(email);
      } catch {
        location.href = `mailto:${email}`;
        return;
      }

      button.textContent = COPIED_LABEL;
      button.classList.add(COPIED_CLASS);

      setTimeout(() => {
        button.textContent = defaultLabel;
        button.classList.remove(COPIED_CLASS);
      }, RESET_DELAY);
    });
  });
};
