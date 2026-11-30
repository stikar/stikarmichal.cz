import { selectAll } from './utils.js';

const EMBED_URL = 'https://www.youtube-nocookie.com/embed/';
const ALLOWED_FEATURES = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';

export const initVideo = () => {
  selectAll('[data-video]').forEach((button) => {
    button.addEventListener('click', () => {
      const player = document.createElement('div');
      const frame = document.createElement('iframe');

      player.className = 'video__player';
      frame.className = 'video__frame';
      frame.src = `${EMBED_URL}${button.dataset.video}?autoplay=1&rel=0`;
      frame.title = button.dataset.videoTitle;
      frame.allow = ALLOWED_FEATURES;
      frame.allowFullscreen = true;

      player.append(frame);
      button.replaceWith(player);
    });
  });
};
