/* Slot-manifest loader for project pages.
   Each project page has <section data-sq-slot="Stills"> (etc.) and a hero-frame.
   A slot-manifest.json at /am-gallery/<slug>/slot-manifest.json decides:
     { hero: "filename.jpg",
       slots: {
         "Stills": ["a.jpg", "b.jpg"],
         "Storyboard": [...],
         ...
       } }
   This loader fills each slot with a masonry image grid and replaces the
   hero-pending placeholder with the hero image if one is set. */

(function () {
  const slug = document.body && document.body.dataset && document.body.dataset.projectSlug;
  if (!slug) return;

  fetch(`/am-gallery/${slug}/slot-manifest.json`)
    .then(r => r.ok ? r.json() : null)
    .then(manifest => {
      if (!manifest) return;

      /* Hero */
      const heroHolder = document.querySelector('.hero-frame .hero-pending');
      if (manifest.hero && heroHolder) {
        const img = document.createElement('img');
        img.src = `/am-gallery/${slug}/${encodeURIComponent(manifest.hero)}`;
        img.className = 'hero-img';
        img.loading = 'eager';
        img.alt = document.title;
        heroHolder.replaceWith(img);
      }

      /* Named slots */
      document.querySelectorAll('section[data-sq-slot]').forEach(sec => {
        const slotName = sec.getAttribute('data-sq-slot');
        const images = (manifest.slots && manifest.slots[slotName]) || [];
        if (images.length === 0) return;
        const placeholder = sec.querySelector('.placeholder-note');
        if (placeholder) placeholder.remove();
        const grid = document.createElement('div');
        grid.className = 'slot-gallery-grid';
        images.forEach(fn => {
          const wrap = document.createElement('div');
          wrap.className = 'slot-gallery-item';
          const img = document.createElement('img');
          img.src = `/am-gallery/${slug}/${encodeURIComponent(fn)}`;
          img.loading = 'lazy';
          img.alt = '';
          wrap.appendChild(img);
          grid.appendChild(wrap);
        });
        sec.appendChild(grid);
      });
    })
    .catch(() => { /* no manifest yet = leave placeholders */ });
})();
