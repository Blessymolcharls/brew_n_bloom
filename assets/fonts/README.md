# Fonts Directory

Brew & Bloom uses a zero-external-dependency pixel-styled & readable typography stack defined in `css/main.css` so the game loads cleanly offline and on GitHub Pages without external CDN failures:

- **Pixel Headings**: `'Courier New', 'Lucida Console', ui-monospace, monospace` styled with uppercase tracking, bold weight, and crisp 2px espresso pixel drop-shadows.
- **Readable UI / Supporting Text**: `'Trebuchet MS', 'Segoe UI', system-ui, -apple-system, sans-serif`.

If you wish to bundle local `.woff2` files (such as SIL-OFL licensed `Silkscreen`, `Press Start 2P`, or `Nunito`) in future phases, place them in this directory and register `@font-face` rules in `css/main.css`.
