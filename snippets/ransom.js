/* Heartcode ransom-letter treatment.
   Two modes:
   - ransomifyPerLetter(el)  → each character gets its own font + color (max chaos)
   - ransomifyPerWord(el)    → each word gets one font + one color (cleaner, readable)
   Both pull from the same font + color vocabulary as the landing page.
*/

const HC_FONTS = [
  'Pixelify Sans', 'Space Mono', 'VT323', 'Silkscreen', 'Press Start 2P',
  'Upheaval TT (BRK)', 'Alagard', 'KiwiSoda', 'Pixellari', 'rainyhearts',
  'VCR OSD Mono', 'GothicPixels', 'PixieAngel', 'RetroGaming'
];

/* Color pools — pick the right one for the background you're on. */
const DARK_COLORS = [
  '#1A1614','#3D3530','#6B4F8C','#ff1493','#db2777','#0d9488',
  '#2563eb','#9400d3','#ec4899','#dc143c','#c026d3','#ea580c'
];
const LIGHT_COLORS = [
  '#FFE4EF','#DBFF00','#00ffcc','#fbcfe8','#fef3c7','#a5f3fc',
  '#fff','#EDE3CF','#ffe4b5','#f0abfc'
];
const BRIGHT_COLORS = [
  '#DBFF00','#00ffcc','#ff1493','#ff00ff','#00bfff','#fbbf24',
  '#84cc16','#c084fc','#ff5500','#aa00ff','#ffd700','#39FF14'
];

function pick(a){ return a[Math.floor(Math.random() * a.length)]; }
function rotate(){ return (Math.random() * 12 - 6).toFixed(2); }
function sizeScale() {
  const r = Math.random();
  if (r < 0.15) return 0.85 + Math.random() * 0.15;
  if (r < 0.85) return 0.95 + Math.random() * 0.15;
  return 1.08 + Math.random() * 0.2;
}

/* Per-letter ransom — the loud version. Each char: random font + color + tilt + size. */
export function ransomifyPerLetter(el, opts = {}) {
  const pool = opts.pool || DARK_COLORS;
  const text = (el.dataset.text || el.textContent).trim();
  el.dataset.text = text;
  el.innerHTML = '';
  for (const ch of text) {
    if (ch === '\n' || ch === '\r') { el.appendChild(document.createElement('br')); continue; }
    if (ch === ' ') { el.appendChild(document.createTextNode(' ')); continue; }
    const span = document.createElement('span');
    span.className = 'rc';
    span.textContent = ch;
    span.style.fontFamily = `'${pick(HC_FONTS)}', monospace`;
    span.style.color = pick(pool);
    span.style.transform = `rotate(${rotate()}deg) scale(${sizeScale().toFixed(2)})`;
    el.appendChild(span);
  }
}

/* Per-word ransom — cleaner, each word one font + one color. Preserves word-breaks with NBSP before the tail. */
export function ransomifyPerWord(el, opts = {}) {
  const pool = opts.pool || DARK_COLORS;
  const text = (el.dataset.text || el.textContent).trim();
  el.dataset.text = text;
  el.innerHTML = '';
  const lines = text.split(/\r?\n/);
  lines.forEach((line, li) => {
    if (li > 0) el.appendChild(document.createElement('br'));
    const words = line.trim().split(/\s+/).filter(Boolean);
    words.forEach((w, wi) => {
      const span = document.createElement('span');
      span.className = 'word';
      span.textContent = w;
      span.style.fontFamily = `'${pick(HC_FONTS)}', monospace`;
      span.style.color = pick(pool);
      el.appendChild(span);
      if (wi < words.length - 1) {
        /* NBSP between last two words → prevents one-word widow */
        const sepChar = (words.length >= 2 && wi === words.length - 2) ? '\u00A0' : ' ';
        el.appendChild(document.createTextNode(sepChar));
      }
    });
  });
}

/* Backwards-compat: matches the landing-page `ransomify(el, text, opts)` signature.
   Defaults to per-letter behavior. Pass `{ perWord: true }` to get the cleaner mode. */
export function ransomify(el, text, opts = {}) {
  if (text != null) el.textContent = text;
  if (opts.perWord) return ransomifyPerWord(el, opts);
  return ransomifyPerLetter(el, opts);
}
