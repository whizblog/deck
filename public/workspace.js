import { read, save, download } from './device.js';
let timer;
const button = document.getElementById('deck-play');
function stop() {
  clearInterval(timer);
  timer = null;
  button.setAttribute('aria-pressed', 'false');
  button.textContent = 'Auto advance';
}
button.addEventListener('click', () => {
  if (timer) {
    stop();
    return;
  }
  button.setAttribute('aria-pressed', 'true');
  button.textContent = 'Pause auto advance';
  timer = setInterval(() => {
    const next = document.getElementById('slide-next');
    if (next.disabled) {
      stop();
      return;
    }
    next.click();
  }, 7000);
});
document.getElementById('deck-print').addEventListener('click', () => {
  stop();
  window.print();
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden) stop();
});
