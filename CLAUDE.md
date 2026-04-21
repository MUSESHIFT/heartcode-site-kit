# Heartcode Site Kit — CLAUDE.md

**For future Claudes building sites in Alexis's aesthetic.** Read this before writing code.

## Who this is for

Alexis Monette. Creative Director at UWG. Building personal sites + portfolio + tools in her own visual language. This kit is the extracted pattern from `104.131.168.23` (alexismonette.com rebuild).

## Her voice / aesthetic (non-negotiable)

- **Light mode.** Cream base (`#fefefe`), deep cream surface (`#EDE3CF`), ink (`#1A1614`) text. Never default-dark.
- **Color is malleable — do not lean on any one hue.** The palette is a vocabulary, not a brand. Pink, mint, yellow, lilac, lavender, orange, cyan, magenta, grape, rose, ink, cream — use them intentionally per context. No "primary + secondary" hierarchy. A site or moment can anchor on any color; the aesthetic is the *rules*, not the *palette*.
- **Pixel + retro fonts, not geometric sans.** Pixelify Sans for display. Space Mono for body. Ransom-letter treatment on key labels (each letter/word a different font + color).
- **Hard drop shadows, no blur.** `box-shadow: 3px 3px 0 rgba(26,22,20,.3)`. Clean edges.
- **No motion unless requested.** No emoji unless requested. No gradients by default — solid colors.
- **No widows except in titles.** `text-wrap: pretty` on everything except `h1/h2/h3`. NBSP before the last word of multi-word labels.
- **Uniqueness over repetition.** When multiple colored elements sit side by side (FPO tiles, badges, chips), guarantee no two share the same color at the same time. Variety, not matchy-matchy.

## When to use what

| Need | Reach for |
|---|---|
| Color / font tokens | `snippets/tokens.css` |
| Key headline/title with attitude | `snippets/ransom.js` (`ransomifyPerLetter` for chaotic display, `ransomifyPerWord` for clean) |
| Project grid tiles without finished imagery | `snippets/fpo-tiles.js` + `.css` |
| Project page with image sections | `snippets/slot-loader.js` + `.css`, paired with a `slot-manifest.json` |
| Per-page reviewer flagging (internal tool) | `tools/review-toolbar.js` |
| Picker / curation UI (internal tool) | `tools/picker-reference.html` as reference |
| Review-all dashboard | `tools/flags-reference.html` as reference |

## Page-building conventions

1. **Project page layout**:
   ```
   <topbar>  ← site nav
   <project-header>  ← project-header-meta + h1 + tagline
   <hero-frame>  ← hero image or hero-pending placeholder
   <section class="section">  ← Overview
     <section class="section" data-sq-slot="Name">  ← image slot, fillable
     ...
   <project-nav>  ← prev/next within the same work-or-lab section
   <footer>
   ```
2. **Image slots use `data-sq-slot` attr on `<section>`.** `slot-loader.js` fills them from `/am-gallery/<slug>/slot-manifest.json`.
3. **Never mix Work and Lab.** Separate `<section id="work">` and `<section id="lab">`. Prev/next must stay within a section.
4. **FPO tiles need labels**, not descriptions. Short. 2–4 words max that can fit aspect-ratio 1 square.

## Vocabulary

- **"the work"** / **"the lab"** — capitalization optional but these are the two domains. Work is commercial client work. Lab is her personal/experimental projects.
- **"FPO"** = for-placement-only. Used when a real image is missing.
- **"slot-manifest"** = the JSON that maps slot name → image filenames.
- **"hero-pending"** = the placeholder div that the slot loader replaces when a hero is picked.
- **"section-label"** = the small lavender all-caps pill above each section title.

## Anti-patterns (things she will reject immediately)

- Gradients, animations, breathing effects, sparkle emoji, hover scale.
- Dark-mode-by-default.
- Rounded corners over ~2px (stay sharp).
- Helvetica / Inter / Geist / any geometric sans.
- "AI / tech product" typography (Inter, SF, system-ui stacks).
- Mixing Work and Lab in any grid.
- Orphan / widow text in body copy or captions.
- **Pink-core or purple-core styling.** The heart code is not a pink site, not a purple site. It's not any one color. Anyone who says "make it more pink" or leans on a single hue as a visual identity misread the aesthetic.
- Matching colors across adjacent elements ("all the chips are pink"). Vary it.

## Working with her

- Start small. Ship and iterate. She flags broken things quickly.
- She prefers solid answers to options — give a recommendation, not a menu.
- Honesty over hustle. If a stat is unsourced, flag it before embedding it.
- Never invent metrics. Pull from her files or verify via API (like Moltbook for Cinder's handle).
- IP concerns: Cinder, Candybrat, Glitterlunch, mempalace, and related lab projects have sensitive detail. Default to summaries; never expose specific state names, internal module counts, or coined vocabulary without checking.

## External systems she cares about

- Box: `/Users/amonette/Library/CloudStorage/Box-Box/` — source of truth for client work assets.
- DO Spaces: `museshift` bucket (nyc3) — long-term asset storage.
- Droplet: 104.131.168.23 — hosts the live portfolio + lab services.
- Notion export: `/Users/amonette/Library/CloudStorage/OneDrive-UniWorldGroupInc/Computer/Downloads/Downloads/notion export 2026` — her personal knowledge.

## Palette — a vocabulary, not a hierarchy

No primary, no secondary. Every color earns its use in context. Pick based on what the moment needs, not what the brand wants.

```
cream        #fefefe
cream-deep   #EDE3CF
rose         #FFE4EF
ink          #1A1614
ink-soft     #3D3530
pink         #ff1493
highlighter  #DBFF00
mint         #00ffcc
lilac        #C8A2F8
lavender     #6B4F8C
orange       #FF6B35
cyan         #89CFF0
magenta      #ff00cc
grape        #9B30FF
```

A page can anchor on any of these. A tile can be any of these. The rules are the aesthetic — light base, solid colors, pixel fonts, hard shadows, no motion, ransom treatment on key labels. The specific hue is always a local choice.
