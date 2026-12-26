# Brew & Bloom — Game Design Document

## 1. Concept & Tone
**Brew & Bloom** is a gentle, cottagecore café simulation game set inside a warm timber-and-cream corner café on a rainy afternoon. Players take orders from neighborhood regulars, select drinks and freshly baked pastries from the kitchen, keep guests happy, and gradually expand their café.

## 2. Visual & Aesthetic Pillars
- **Palette**:
  - Cream (`#F5E6D3`) — interior walls, parchment cards, menu plaques
  - Sage Green (`#A8B5A2`) — indoor foliage, matcha bowls, positive indicators
  - Dusty Rose (`#D6A4A4`) — frosting, cozy accents, low-patience warning
  - Coffee Brown (`#946B4E`) — counters, shelving, wooden frames
  - Espresso (`#3D3028`) — crisp pixel outlines, typography, deep HUD shadows
  - Warm Gold (`#E8C078`) — Edison lamp glow, coins, active selections
- **Atmosphere**: Falling rain outside windows, rising steam from coffee mugs and the espresso machine, softly pulsing pendant lamps, and gentle pixel idle animations.

## 3. Core Interface Layout
1. **Main Menu**: Full-screen animated backdrop with title plaque, primary actions (`New Game`, `Continue`, `How to Play`, `Settings`), sound toggle, and version badge.
2. **Top HUD**: Current Day, Remaining Time, Coin Balance, Customer Satisfaction meter, Sound Toggle, and Pause button.
3. **Central 2D Café Scene**:
   - Customer entrance (`OPEN` door) & waiting bench
   - Rainy window, chalkboard specials, wooden shelf
   - Behind-counter espresso station, barista, and pastry display cabinet
   - Service counter with 3 customer positions, order bubbles, and patience bars
   - Daily objectives card
4. **Kitchen Bar**: Six selectable items with prices:
   - Coffee (`10 coins`)
   - Matcha (`15 coins`)
   - Croissant (`20 coins`)
   - Cupcake (`15 coins`)
   - Cheesecake (`25 coins`)
   - Cookies (`10 coins`)

## 4. Technical Architecture
- **State Store (`js/gameState.js`)**: Centralized observable state separated from DOM manipulation.
- **UI Renderer (`js/ui.js`)**: Declarative DOM rendering driven by state snapshots.
- **Storage (`js/storage.js`)**: Safe `localStorage` persistence for user preferences and future save slots.
- **Audio (`js/audio.js`)**: Local `.wav` SFX & ambient loop manager respecting browser autoplay rules and mute state.
