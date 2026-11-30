import { addScene, pinnedProgress } from './scroll-scenes.js';
import { clamp, select, selectAll } from './utils.js';

const SCAN_SPEED = 1.2;

export const initProcess = () => {
  const track = select('[data-module="process"]');

  if (!track) return;

  const pin = select('[data-process-pin]', track);
  const demo = select('[data-process-demo]', track);
  const steps = selectAll('[data-process-step]', track);
  const stops = selectAll('[data-process-stop]', track);
  const flaggedRows = selectAll('[data-flag-at]', track);
  const lastStep = steps.length - 1;
  let currentStep = -1;

  const showStep = (step) => {
    currentStep = step;
    pin.style.setProperty('--step', step);

    steps.forEach((element, index) => {
      element.classList.toggle('is-active', index === step);
      element.classList.toggle('is-past', index < step);
    });

    stops.forEach((stop, index) => stop.classList.toggle('is-reached', index <= step));

    steps.forEach((_, index) => {
      demo.classList.toggle(`is-step-${index}`, index === step);
      if (index > 0) demo.classList.toggle(`is-from-${index}`, step >= index);
    });
  };

  addScene(track, (rect, viewportHeight) => {
    const position = Math.min(steps.length - 0.001, pinnedProgress(rect, viewportHeight) * steps.length);
    const step = Math.floor(position);
    const scan = step > 0 ? 1 : clamp((position - step) * SCAN_SPEED);

    track.style.setProperty('--rail-progress', clamp(position / lastStep).toFixed(4));
    demo.style.setProperty('--scan', scan.toFixed(4));
    flaggedRows.forEach((row) => row.classList.toggle('is-flagged', scan >= Number(row.dataset.flagAt)));

    if (step !== currentStep) showStep(step);
  });

  stops.forEach((stop) => {
    stop.addEventListener('click', () => {
      const rect = track.getBoundingClientRect();
      const scrollable = rect.height - innerHeight;
      const target = (Number(stop.dataset.processStop) + 0.5) / steps.length;

      scrollTo({ top: scrollY + rect.top + scrollable * target });
    });
  });
};
