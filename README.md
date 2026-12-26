# Once Upon a Dish — Website + Interactive 360° Kitchen

This prototype preserves the **full Figma Make "Once Upon a Dish" website design** (`#worlds`, `#recipes`, `#recipe/:id`, `#about`) and replaces the 360° Kitchen page (`#kitchen` / `#kitchen/:world`) with a working, accessible, 5-stage **360° interactive cooking game** featuring **Tiana** (Disney), **Sophie** (Ghibli), and **Ice Bear** (Cartoon Network).

Static HTML, CSS, vanilla JavaScript + A-Frame CDN. No backend, no build step, no login.

## How to Run

### Option 1: Double-click (`file://`)
Double-click `index.html`. Offline fallback scripts (`data/*-fallback.js` and `data/panoramas-inline.js`) load automatically so every page and **true 3D A-Frame `<a-sky>` WebGL** panorama run cleanly with zero CORS errors (falling back smoothly to a 2D equirectangular pan view only if WebGL or A-Frame is unavailable).

### Option 2: Simple local server
```bash
python -m http.server 8765
```
Then open `http://127.0.0.1:8765/` in your browser.

---

## Pages (Hash Routes)

- **`#worlds`** — Home page with the Figma Make storybook castle, Spell buttons, and 3 World cards (*Disney*, *Ghibli*, *Cartoon Network*).
- **`#recipes` / `#recipes/:world`** — Recipe Book with all **14 recipes & photos** (each with a 🎬 chip naming the scene it comes from), allergen badges (keeping optional fillings out of base allergens, e.g. *Haku's Onigiri*), and live `⇄ Adapted for your preferences (N)` badges when allergies or diets are selected.
- **`#recipe/:id`** — Recipe detail page with:
  - Automatic persistent-preference adaptation banner (*Adapted for your saved preferences*) with **Edit preferences** button
  - Interactive ingredient checklist showing adapted alternatives with **`Replaces: <original>`** tags and inline step notes (`⇄ Using your alternative:`)
  - Opt-in **Halal** & diet badges/notes (never shown automatically when unchecked)
  - Guided `Start cooking` modal (with Read aloud + inline preference swaps) and a **Try it in the 360° kitchen** button
- **`#kitchen` / `#kitchen/:world`** — Full-bleed **3D 360° Interactive Kitchen**:
  - 3 panoramic kitchens (*Disney: Beignets / Tiana*, *Ghibli: Eggs & Bacon / Sophie*, *Cartoon Network: Bacon Pancakes / Ice Bear*)
  - True spherical **A-Frame `<a-sky>` WebGL** (`fov="68"`), drag inertia, smooth mouse-wheel zoom (`48°–82°`), arrow buttons, and keyboard Arrow keys; fading `"Drag to look around"` hint
  - 5 world-projected shimmer-ring hotspots per kitchen (`min-width: 56px`, tooltips, keyboard `Tab` auto-pan only, `Enter`/`Space`, sparkle burst)
  - **5 close-up storybook cooking action screens** for Disney *Beignets* (`assets/images/steps/disney-step-1..5.jpg`) triggered when clicking the active hotspot, advancing cleanly `Step 1 → 2 → 3 → 4 → 5 → Dish Complete` (Ghibli & Cartoon Network gracefully use their dish origin illustration until custom step art is added)
  - Compact floating ingredient tray pill with faded SVG silhouettes, collapsible storybook helper portrait (`neutral`, `happy`, `thinking`), Read aloud (`Reading...` state), gentle wrong-order feedback, **Hint** button, **Need help?** popup, grown-up safety banner, and 2-column **Where This Dish Comes From** card
- **`#about`** — About page with the layered Figma Make wand illustration and kitchen helper chips (*Tiana*, *Sophie*, *Ice Bear*).

- **`#saved`** — Saved recipes (every ♥ from any world), grouped by world or sorted by most recent / quickest, with an undo toast when you remove one.
- **Recipe detail** now has a **"The scene in the story"** card: film/episode, where in the story, what happens, and what to look for.

## Magic wand cursor and new Cinderella recipe

- **Magic wand cursor:** custom illustrated wands (`assets/cursors/`): a golden crystal spear wand by default and a pink heart crystal wand over anything clickable. The tip is the click point, sparkles trail behind it and burst when you click. While dragging the 360° view or a mini-game, the cursor changes to a grabbing hand so the action stays clear. Turn it off in **Accessibility → Magic wand cursor with sparkles**. High-contrast mode switches back to the normal system cursor, Reduce motion stops the sparkles, and touch screens never show them.
- **Character voice instructions:** Tiana (Disney), Sophie (Ghibli), and Ice Bear (Cartoon Network) speak cooking instructions in English, French, and Arabic using pre-generated neural MP3 clips in `assets/audio/<world>/<lang>/` (drop in your own `.mp3` recordings anytime to replace a line), with character-tuned Web Speech fallback for dynamic swaps and recipe book steps. Toggle voice anytime from the 360° kitchen top bar, intro overlay, or **Accessibility**.
- **The Baker's Basket of Bread** (Disney): soft, slashed oval loaves inspired by the village baker that Anastasia falls for in *Cinderella II: Dreams Come True* (2002), in the segment "An Uncommon Romance". The recipe image `assets/recipe-photos/baker-bread.webp` matches the photographic royal-blue-and-gold plating of the other Disney recipe cards.
- **Select all / Unselect all:** both buttons sit at the top of the Allergies and Accessibility panels. Each greys out when it has nothing to do, and screen readers announce the result.

## Mobile web app

On a phone (screens up to 720px wide) the same site turns into an app-style layout; there is no separate app. The phone styles live in `css/mobile.css`.

- **App shell:** a compact top bar, plus a bottom tab bar with Worlds, Recipes, a raised 360° Kitchen button in the middle, Saved (with a count badge) and About. The footer and floating food doodles are hidden.
- **Full-screen kitchen:** the 360° view fills the screen between the bars. The step card spans the width, Hint and Help become round icon buttons, and the tray docks along the bottom. Tiana starts as a small portrait you can tap to open.
- **Bottom sheets:** the menu, dialogs, the allergy and accessibility drawers, and the kitchen cards (intro, mini-games, "You made it!") slide up from the bottom. Their main buttons stay pinned at the bottom of the sheet.
- **Touch-friendly lists:** recipe cards become full-width rows you tap anywhere on. Filter chips scroll sideways.
- **Install it:** `manifest.webmanifest`, the Apple meta tags and the icons in `assets/app/` let people use **Add to Home Screen**. The app then opens full-screen with its own icon. The menu has an **Add to Home Screen** button that shows the browser's install prompt, or step-by-step instructions on iPhone.
- **Phone details:** handles screen notches and the home-bar area, turns off the tap highlight and double-tap zoom, works with Arabic right-to-left, and keeps all the accessibility modes.

To try it on a phone on the same Wi-Fi, run `python -m http.server 8765` and open `http://<your-computer's-IP>:8765/`. Installing to the Home Screen needs HTTPS on most phones, so use a hosted copy for that (any static host works).

## What's new in v2

- **World backdrop:** the chosen world's painting is the page background on every page. Picking a world makes the new painting bleed out from where you clicked, then settle in behind the content. The old liquid wipe is gone.
- **360° kitchen guidance (all worlds):** a quest card says which step you're on and which way to turn. Arrows on the screen edge point to the next item, and **Show me** turns the camera to it. Hotspots are numbered, and the current one is always labelled. The tray is a clickable step list. Tapping an item out of order explains which step it belongs to.
- **Mini-games (showcase: Disney · Tiana's Beignets):** pour flour to the line, crack the egg, stir the dough in circles, roll it out and cut squares, then a grown-up check, flip each beignet when it turns golden, and dust it with sugar. Every gesture has a button or keyboard alternative, plus a **Do it for me** option. Data: `miniGame` on items in `kitchen-data.json`; code: `js/minigames.js`.
- **Zoom / magnifier in the 360° kitchen:** on-screen zoom buttons (1×–3×), `+` / `−` / `0` keys, pinch on touch screens and the mouse wheel. Dragging slows down when zoomed in, rings grow with the zoom, the quest card knows what is actually on screen (including "look up / look down"), and the zoom level is remembered.
- **Accessibility:** focus is trapped in open dialogs and overlays, focus moves to the page heading on route change with a screen-reader announcement, the old menu/tab ARIA roles are fixed, touch targets are at least 44px, and reduced motion is respected everywhere.
- The Pixar recipe (Ratatouille) was removed from the Disney world.

## Useful Preview Query Params

- `?demoPrefs=dairy,gluten,halal` — Pre-apply dietary/allergy preferences on any route for testing
- `?skipIntro=1` — Jump straight into the 360° kitchen without the intro overlay
- `?demoStep=2` — Pre-fill completed items up to Step N (`1..5`)
- `?demoStep=2&demoAction=1` — Open the close-up cooking action screen for Step N immediately
- `?menu=open` or `?drawer=allergies` — Open the unified top-corner menu or Allergies & diets drawer
- `?state=complete` — Show the Dish Complete celebration overlay

## Folder Structure

```text
once-upon-a-dish-360/
├── index.html
├── README.md
├── css/
│   └── styles.css                   # Design system, Figma Make pages, 360° themes, RTL & A11y
├── js/
│   ├── scene.js                     # True 3D A-Frame controller, wheel zoom, inertia, projector & fallback
│   ├── site.js                      # Worlds, Recipes, automatic preference adaptation & About pages
│   └── app.js                       # Router, shared EN/FR/AR + Allergy + A11y state & 360° step flow
├── data/
│   ├── kitchen-data.json            # Single editable file for 360° dishes, hotspots (u,v), swaps & step screens
│   ├── kitchen-data-fallback.js     # Offline copy for double-clicking index.html
│   ├── panoramas-inline.js          # Base64 equirectangular panoramas for CORS-free file:// WebGL
│   ├── catalog-data.json            # All 14 recipes (+ `story` scene notes per recipe)
│   └── catalog-data-fallback.js     # Offline copy for double-clicking index.html
└── assets/
    ├── figma/                       # Authentic Figma Make SVGs (castle, wand, Spell buttons, badges)
    ├── characters/                  # tiana.jpg, sophie.jpg
    ├── recipe-photos/               # Recipe .webp photos
    └── images/
        ├── kitchen-{disney,ghibli,cartoon}.jpg
        ├── origin-{disney,ghibli,cartoon}.jpg
        ├── items/                   # Custom ingredient SVG icons & faded tray silhouettes
        ├── steps/                   # disney-step-{1..5}.jpg close-up cooking action illustrations
        └── helpers/                 # Ornate medallion SVGs (tiana, sophie, icebear, dishes)
```

## Shared Controls (Persist in `localStorage`)

- **Language switcher (`AR / FR / EN`)** — full Arabic **RTL** mirroring across every page.
- **Allergies & diets drawer** (`Nuts`, `Dairy`, `Eggs`, `Gluten`, `Vegetarian`, `Vegan`, `Halal`) — **immediately adapts** matching ingredients across every recipe page, the `Start cooking` modal, recipe cards, and 360° kitchen hotspots/action screens. Always reminds users: *"Always double-check ingredients with a grown-up."*
- **Accessibility drawer (`Accessibility`)** — text size (`Normal` / `Large` / `Extra large`), dyslexia-friendly spacing (`Lexend`), high-contrast mode, color-blind-safe Okabe-Ito palette, reduced motion, auto read-aloud default, and **Magnify the 360° kitchen** (starts at 2× zoom with bigger rings and labels).
