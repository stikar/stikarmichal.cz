import { addScene, pinnedProgress } from './scroll-scenes.js';
import { clamp, hasFinePointer, select } from './utils.js';

const INTRO_END = 0.38;
const ABOUT_START = 0.42;
const ABOUT_LENGTH = 0.3;

export const initHero = () => {
  const hero = select('[data-module="hero"]');

  if (!hero) return;

  addScene(hero, (rect, viewportHeight) => {
    const progress = pinnedProgress(rect, viewportHeight);

    hero.style.setProperty('--progress', progress.toFixed(4));
    hero.style.setProperty('--intro-out', clamp(progress / INTRO_END).toFixed(4));
    hero.style.setProperty('--about-in', clamp((progress - ABOUT_START) / ABOUT_LENGTH).toFixed(4));
  });

  if (!hasFinePointer()) return;

  hero.addEventListener(
    'pointermove',
    ({ clientX, clientY }) => {
      hero.style.setProperty('--pointer-x', ((clientX / innerWidth) * 2 - 1).toFixed(3));
      hero.style.setProperty('--pointer-y', ((clientY / innerHeight) * 2 - 1).toFixed(3));
    },
    { passive: true },
  );
};
