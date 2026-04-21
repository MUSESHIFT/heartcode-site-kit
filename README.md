# Heartcode Site Kit

Reusable design + code extracted from **alexismonette.com** (rebuild). Drop these files into any new site to inherit Alexis's aesthetic and working tools.

```
heartcode-site-kit/
  CLAUDE.md                       ← read first if you're Claude / an AI agent
  README.md                       ← you are here
  snippets/                       ← drop-in modules
    tokens.css                    ← color + font vars + base typography
    fpo-tiles.css + .js           ← placeholder tiles w/ ransom labels
    ransom.js                     ← per-letter or per-word ransom treatment
    slot-loader.js + slot-gallery.css  ← project-page image slot system
  tools/                          ← reference implementations
    review-toolbar.js             ← floating "flag this page" button — drop on any page
    picker-reference.html         ← full picker tool (how she curates slot assignments)
    flags-reference.html          ← full flags dashboard (how she tracks page fixes)
  starter/
    portfolio-page-example.html   ← live reference: portfolio grid w/ filter chips + FPO
    project-page-example.html     ← live reference: project page w/ slot sections
```

## To spin up a new site in this style

1. Copy `snippets/tokens.css` into your `<head>`.
2. Pick the fonts listed in `tokens.css` from `/fonts/` — you'll need them or Google Fonts equivalents.
3. Use the existing `starter/project-page-example.html` as your template.
4. Write your own content; leave the section structure intact.
5. When you need image-less tiles, use the FPO system (snippets/fpo-tiles.*).
6. Add `review-toolbar.js` to every page if you want page-level flagging during build.

## The slot-manifest pattern

For project pages with image sections, write a `slot-manifest.json` per project:

```json
{
  "hero": "some-image.jpg",
  "slots": {
    "Stills": ["img1.jpg", "img2.jpg"],
    "Storyboard": ["board-01.png"]
  },
  "notes": "optional free-form notes"
}
```

Host it at `/am-gallery/<slug>/slot-manifest.json` and include `slot-loader.js` on your project page. Sections with `<section data-sq-slot="Stills">` will get filled automatically.

## Non-negotiables

See `CLAUDE.md` for the full manifesto. Short version: light mode, pixel fonts, solid colors, hard shadows, no motion, no emoji, no widows except in titles, never mix Work and Lab.
