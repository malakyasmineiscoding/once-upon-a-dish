# Once Upon a Dish — Storybook Recipes & 360° Kitchen

<p align="left">
  <img src="https://img.shields.io/badge/Domain-Interactive%20Web%20Game-191a2b?style=flat-square&labelColor=0c0d1d&color=f2ca50" alt="Domain" />
  <img src="https://img.shields.io/badge/Stack-HTML%20%7C%20CSS%20%7C%20JS%20%7C%20A--Frame-191a2b?style=flat-square&labelColor=0c0d1d&color=aacebf" alt="Stack" />
  <img src="https://img.shields.io/badge/Languages-EN%20%7C%20FR%20%7C%20AR-191a2b?style=flat-square&labelColor=0c0d1d&color=ffb7c5" alt="Languages" />
</p>

## Overview

**Once Upon a Dish** pairs a full storybook recipe book (`#worlds`, `#recipes`, `#recipe/:id`, `#saved`, `#about`) with an accessible, 5-stage **360° interactive WebGL cooking game** (`#kitchen` / `#kitchen/:world`) featuring **Tiana** (Disney), **Sophie** (Ghibli), and **Ice Bear** (Cartoon Network).

Built with static HTML, CSS, vanilla JavaScript, and A-Frame CDN — no backend, no build step, and no login required.

## Key Features

### Pages & Hash Routes
- **`#worlds`** — Home page with the storybook castle, dynamic world backdrop painting that bleeds out on selection, Spell buttons, and 3 World cards (*Disney*, *Ghibli*, *Cartoon Network*).
- **`#recipes` / `#recipes/:world`** — Recipe Book featuring **14 recipes & photos** (including *The Baker's Basket of Bread* from *Cinderella II*), story-scene chips, allergen badges (keeping optional fillings separate from base allergens), and live `⇄ Adapted for your preferences (N)` indicators.
- **`#recipe/:id`** — Recipe detail page with a **"The scene in the story"** card, automatic dietary adaptation banner, interactive ingredient checklist with `Replaces: <original>` tags, opt-in Halal & diet notes, guided **Start cooking** modal (with Read aloud), and a **Try it in the 360° kitchen** link.
- **`#kitchen` / `#kitchen/:world`** — Full-bleed **3D 360° Interactive Kitchen**:
  - True spherical **A-Frame `<a-sky>` WebGL** (`fov="68"`), drag inertia, magnifier zoom (`1×–3×`, mouse wheel, pinch, `+`/`−`/`0` keys), edge arrows, **Show me** camera helper, and smooth 2D fallback if WebGL is unavailable.
  - 5 numbered shimmer-ring hotspots per kitchen with tooltips, keyboard navigation, sparkle bursts, and clickable tray steps.
  - Interactive **mini-games** (showcase: Disney · Tiana's Beignets — pour flour, crack egg, stir in circles, roll & cut, grown-up safety check, flip when golden, dust with sugar) with button/keyboard alternatives and **Do it for me** support.
  - **5 close-up cooking action screens** for Disney *Beignets* (`assets/images/steps/disney-step-1..5.jpg`).
- **`#saved`** — Saved recipes grouped by world or sorted by most recent / quickest, with an undo toast on removal.
- **`#about`** — About page with the layered wand illustration and helper chips (*Tiana*, *Sophie*, *Ice Bear*).

### Immersion, Voice & Polish
- **Character voice instructions** — pre-generated neural MP3 lines in **English, French, and Arabic** (`assets/audio/<world>/<lang>/`), with Web Speech fallback for dynamic swaps.
- **Magic wand cursor** — custom illustrated spear/heart wands (`assets/cursors/`) with sparkle trails and click bursts (automatically disabled in High-Contrast mode, Reduced Motion, or on touch devices).
- **Mobile web app & PWA** — responsive app shell under `720px` (`css/mobile.css`) with bottom tab bar, bottom sheets, `manifest.webmanifest`, and **Add to Home Screen** icons in `assets/app/`.

### Shared Controls (Persisted in `localStorage`)
- **Language switcher (`AR / FR / EN`)** with full Arabic **RTL** mirroring.
- **Allergies & diets drawer** (`Nuts`, `Dairy`, `Eggs`, `Gluten`, `Vegetarian`, `Vegan`, `Halal`) with **Select all / Unselect all**, live ingredient adaptation, and a *"Always double-check ingredients with a grown-up."* reminder.
- **Accessibility drawer** — text size (`Normal` / `Large` / `Extra large`), `Lexend` dyslexia-friendly spacing, high-contrast mode, color-blind-safe Okabe-Ito palette, reduced motion, auto read-aloud, focus trapping, route-change announcements, and **Magnify the 360° kitchen** (2× default zoom).

## Project Structure

```text
once-upon-a-dish/
├── index.html
├── manifest.webmanifest
├── netlify.toml
├── css/
│   ├── styles.css                   # Design system, 360° themes, RTL & A11y
│   └── mobile.css                   # Responsive <=720px app-shell layout
├── js/
│   ├── scene.js                     # A-Frame 3D controller, zoom, inertia & 2D fallback
│   ├── minigames.js                 # Interactive cooking mini-games
│   ├── site.js                      # Worlds, Recipes, adaptation & About views
│   └── app.js                       # Router, EN/FR/AR + Allergy + A11y state & step flow
├── data/
│   ├── kitchen-data.json            # Dishes, hotspots (u,v), swaps & mini-games
│   ├── kitchen-data-fallback.js     # Offline copy for file:// launch
│   ├── panoramas-inline.js          # Base64 equirectangular panoramas for CORS-free WebGL
│   ├── catalog-data.json            # All 14 recipes + story scene notes
│   ├── catalog-data-fallback.js     # Offline copy for file:// launch
│   └── voice-manifest.js            # EN/FR/AR voice line index
└── assets/
    ├── app/                         # PWA icons & apple-touch-icon
    ├── audio/                       # Neural MP3 voiceovers (<world>/<lang>/)
    ├── characters/                  # Helper portraits
    ├── cursors/                     # Custom magic wand cursors
    ├── figma/                       # Storybook SVGs & UI badges
    ├── recipe-photos/               # Recipe .webp photography
    ├── worlds/                      # World backdrop paintings
    └── images/                      # Panoramas, items, step screens & medallions
```

## Quick Start

### Option 1: Double-click (`file://`)
Double-click `index.html`. Offline fallback scripts (`data/*-fallback.js` and `data/panoramas-inline.js`) load automatically with zero CORS errors.

### Option 2: Local HTTP server (recommended for phone preview)
```bash
python -m http.server 8765
```
Then open `http://127.0.0.1:8765/`.

### Useful Preview Query Params
- `?demoPrefs=dairy,gluten,halal` — Pre-apply dietary/allergy preferences on any route
- `?skipIntro=1` — Jump straight into the 360° kitchen without the intro overlay
- `?demoStep=2` — Pre-fill completed items up to Step `N` (`1..5`)
- `?demoStep=2&demoAction=1` — Open the close-up cooking action screen for Step `N`
- `?menu=open` or `?drawer=allergies` — Open the menu or Allergies & diets drawer
- `?state=complete` — Show the Dish Complete celebration overlay

## Tech Stack

`HTML5` · `CSS3` · `Vanilla JavaScript` · `A-Frame (WebGL)` · `PWA` · `Web Speech API`

## Author

**Malak Yasmine Mezigheche** · [GitHub](https://github.com/malakyasmineiscoding) · [Portfolio](https://malakyasmineiscoding.github.io/) · `malak.yasmine.mezigheche@ensia.edu.dz`
