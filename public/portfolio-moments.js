import { mount } from './assets/moments/moments.js';
window.addEventListener('portfolio:mount-moment', event => {
  const root = event.detail;
  if (!root?.isConnected) return;
  mount(root).then((animation) => {
    if (!root.isConnected) animation?.destroy?.();
  }).catch(() => root.classList.add('mo-safe'));
});
window.dispatchEvent(new Event('portfolio:moments-ready'));
