# Brew & Bloom

> *A little café, a lot of warmth.*

**Brew & Bloom** is a cozy, cottagecore pixel-art café management game built with pure HTML5, CSS3, and Vanilla ES6+ JavaScript. Designed to be lightweight, responsive, offline-safe, and ready for static hosting on GitHub Pages.

## Current Milestone: Phase 1 — Project Foundation & UI

Phase 1 establishes the visual world, modular architecture, original pixel-art SVG sprites, synthesized cozy audio, and core UI navigation:

- **Main Menu**: Full-screen animated rainy-day café backdrop with hanging lamps, rising coffee steam, sound toggle, version indicator (`v0.1.0 · Phase 1`), and navigation (`New Game`, `Continue`, `How to Play`, `Settings`).
- **2D Café Scene**: Layered pixel-art interior with customer entrance, waiting area, rainy window, chalkboard menu, wooden shelf, espresso station, pastry display cabinet, barista, service counter, and 3 customer positions with order bubbles and patience bars.
- **Kitchen & Food Selection**: Six selectable items (`Coffee`, `Matcha`, `Croissant`, `Cupcake`, `Cheesecake`, `Cookies`) with hover animations, selected states, click feedback, and keyboard shortcuts (`1`–`6`).
- **Reusable UI Components**: Top HUD, Daily Objectives panel, Pause Menu (`Esc`), Settings Modal (with `localStorage` persistence), Tutorial Modal, and End-of-Day Summary preview.

> **Scope Note**: Phase 1 intentionally excludes live order validation, customer spawning loops, countdown timers, economy updates, and upgrades (scheduled for Phase 2+).

## Project Structure

```text
brew_n_bloom/
├── index.html
├── README.md
├── .gitignore
├── assets/
│   ├── backgrounds/
│   ├── characters/
│   ├── food/
│   ├── furniture/
│   ├── ui/
│   ├── fonts/
│   └── audio/
│       ├── music/
│       └── sfx/
├── css/
│   ├── main.css
│   ├── menu.css
│   ├── game.css
│   ├── components.css
│   └── animations.css
├── js/
│   ├── main.js
│   ├── config.js
│   ├── gameState.js
│   ├── ui.js
│   ├── audio.js
│   └── storage.js
└── docs/
    ├── GAME_DESIGN.md
    ├── ROADMAP.md
    └── ASSET_CREDITS.md
```

## Running Locally

Because `js/main.js` uses native ES modules (`type="module"`), serve the directory over a local HTTP server (rather than `file://`):

```bash
python -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

## Keyboard Shortcuts

- `1`–`6`: Select kitchen food item (`Coffee` through `Cookies`)
- `Esc`: Pause / Resume or close the active modal
- `M`: Toggle master sound

## Documentation

- [Game Design Document](docs/GAME_DESIGN.md)
- [Development Roadmap](docs/ROADMAP.md)
- [Asset Credits](docs/ASSET_CREDITS.md)
