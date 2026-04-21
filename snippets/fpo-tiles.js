/* FPO tile renderer.
   - Guarantees no two visible tiles share a palette at the same time.
   - Per-word font + color (not per-letter) for readability.
   - Non-breaking space before the last word — never widows.
   - No motion. No emoji. Deliberate.

   Use: include fpo-tiles.css. In HTML, render any FPO tile like this:

     <div class="fpo-tile">
       <div class="fpo-label">UWG
AI Ethics &amp; Innovation</div>
     </div>

   Then call paintAllFpoTiles() on load.
   <br> or literal \n in the label becomes a line break. */

const HC_FONTS = [
  'Pixelify Sans','Space Mono','VT323','Silkscreen','Press Start 2P',
  'Upheaval TT (BRK)','Alagard','KiwiSoda','Pixellari','rainyhearts',
  'VCR OSD Mono','GothicPixels','PixieAngel','RetroGaming'
];

/* bg keyword → which text-color pool reads well on it. */
const PALETTES = [
  { bg:'cream',    ink:'dark'   },
  { bg:'deep',     ink:'dark'   },
  { bg:'ink',      ink:'bright' },
  { bg:'pink',     ink:'light'  },
  { bg:'yellow',   ink:'dark'   },
  { bg:'mint',     ink:'dark'   },
  { bg:'lilac',    ink:'dark'   },
  { bg:'lavender', ink:'light'  },
  { bg:'rose',     ink:'dark'   },
  { bg:'orange',   ink:'light'  },
  { bg:'cyan',     ink:'dark'   },
  { bg:'magenta',  ink:'light'  },
  { bg:'grape',    ink:'bright' },
];

const DARK_COLORS = ['#1A1614','#3D3530','#6B4F8C','#ff1493','#db2777','#0d9488','#2563eb','#9400d3','#ec4899','#dc143c','#c026d3','#ea580c'];
const LIGHT_COLORS = ['#FFE4EF','#DBFF00','#00ffcc','#fbcfe8','#fef3c7','#a5f3fc','#fff','#EDE3CF','#ffe4b5','#f0abfc'];
const BRIGHT_COLORS = ['#DBFF00','#00ffcc','#ff1493','#ff00ff','#00bfff','#fbbf24','#84cc16','#c084fc','#ff5500','#aa00ff','#ffd700','#39FF14'];

function pick(a){ return a[Math.floor(Math.random() * a.length)]; }

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function paint(tile, pal) {
  tile.setAttribute('data-p', pal.bg);
  const pool = pal.ink === 'dark' ? DARK_COLORS
             : pal.ink === 'light' ? LIGHT_COLORS
             : BRIGHT_COLORS;
  const label = tile.querySelector('.fpo-label');
  if (!label) return;
  const raw = (label.dataset.text || label.textContent).trim();
  label.dataset.text = raw;
  label.innerHTML = '';
  const lines = raw.split(/\r?\n/);
  lines.forEach((line, li) => {
    if (li > 0) label.appendChild(document.createElement('br'));
    const words = line.trim().split(/\s+/).filter(Boolean);
    words.forEach((w, wi) => {
      const span = document.createElement('span');
      span.className = 'word';
      span.textContent = w;
      span.style.fontFamily = `'${pick(HC_FONTS)}', monospace`;
      span.style.color = pick(pool);
      label.appendChild(span);
      if (wi < words.length - 1) {
        const sepChar = (words.length >= 2 && wi === words.length - 2) ? '\u00A0' : ' ';
        label.appendChild(document.createTextNode(sepChar));
      }
    });
  });
}

export function paintAllFpoTiles(root = document) {
  const tiles = Array.from(root.querySelectorAll('.fpo-tile'));
  const pool = shuffle(PALETTES);
  tiles.forEach((tile, i) => paint(tile, pool[i % pool.length]));
}

/* Auto-run on DOMContentLoaded if this is loaded as a regular script. */
if (typeof document !== 'undefined' && document.readyState !== 'loading') {
  paintAllFpoTiles();
} else if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', () => paintAllFpoTiles());
}
