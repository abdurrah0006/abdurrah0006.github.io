/*
  word-highlight - one statement's words turn from grey to ink, word by word, as the statement crosses
  the middle of the screen. Scrubbed to the scrollbar (it runs back when the visitor scrolls up); a
  <strong> word turns to the accent instead of the ink. For the one statement a page stands on, 12 to
  40 words, on its own ground or beside one picture.

    <section class="section" data-moment="word-highlight">
      <div class="container"><p class="mo-wh__text">Give tasks to <strong>Relay</strong> like a teammate …</p></div>
    </section>

  opts: from 0.85 (the statement's top at this share of the screen's height turns the first word),
        to 0.45 (its bottom at this share turns the last).
  Reduced motion, no script: the whole statement in ink. It runs on a phone too (one paragraph's
  colours, no layout, no pin).
*/
export const phone = true;
export default function (root, opts, lib) {
  const text = root.matches('p, h2, h3, blockquote') ? root : (root.querySelector('.mo-wh__text') || [...root.querySelectorAll('p, h2, h3, blockquote')].find(p => !p.matches('.t-label, .t-small, .muted')));
  if (!text) return {};
  root.classList.add('mo-wh');
  const words = lib.split(text, 'words').map(i => i.parentElement);
  if (lib.reduced()) { words.forEach(w => w.classList.add('is-on')); root.classList.add('is-done'); return {}; }
  const from = opts.from ?? 0.85, to = opts.to ?? 0.45;
  let highlighted = 0;
  let start = 0;
  let distance = 1;
  let endOfPage = 0;
  let frame = 0;
  let active = true;

  const step = () => {
    frame = 0;
    const y = window.scrollY;
    const progress = lib.clamp((y - start) / distance);
    const next = y >= endOfPage - 2 ? words.length : Math.round(progress * words.length);
    for (let index = Math.min(highlighted, next); index < Math.max(highlighted, next); index += 1) {
      words[index].classList.toggle('is-on', index < next);
    }
    highlighted = next;
  };

  const request = () => {
    if (!frame) frame = requestAnimationFrame(step);
  };

  // Scroll only reads scrollY. Measuring after layout changes avoids forcing
  // layout in the same frame as the point cloud follows the scroll.
  const measure = () => {
    if (!active) return;
    const rect = text.getBoundingClientRect();
    const height = window.innerHeight;
    start = rect.top + window.scrollY - height * from;
    distance = Math.max(1, height * (from - to) + rect.height);
    endOfPage = document.documentElement.scrollHeight - height;
    request();
  };

  const resize = new ResizeObserver(measure);
  resize.observe(text);
  resize.observe(document.body);
  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', measure, { passive: true });
  document.fonts?.ready.then(measure);
  measure();

  return {
    destroy() {
      active = false;
      resize.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', request);
      window.removeEventListener('resize', measure);
    },
  };
}
