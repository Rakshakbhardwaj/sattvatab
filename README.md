# SattvaTab

A lightweight, zero-dependency, TV-style Chrome New Tab extension (Manifest V3) built with plain HTML, CSS, and vanilla JavaScript. It pairs independent **Work** and **Chill** workspaces with free-drag resizable widgets, per-mode video/parallax wallpapers, and quick Gmail/Drive access.

## Features

- **Work & Chill Modes (`localStorage`)**: Switch between separate layouts, app docks, and settings from the top-left pill switcher.
- **Custom Wallpapers & 3D Parallax**: Supports built-in animated canvas scenes, looping local `.mp4`/`.webm` video wallpapers stored offline in IndexedDB (separate per mode), external media URLs, and adjustable parallax/dimming.
- **Adaptive Clock & Smart Search**: Minimal top clock in Work mode and a centered horizon-layered clock in Chill mode (12/24h, scale, opacity), paired with `@gmail`, `@yt`, `@gh`, `@drive`, and `@netflix` shortcuts.
- **Free-Layout, Resizable Widgets**: Drag widgets anywhere on the canvas (optional 20px grid snap), resize from the corner, or open the inspector for `2×2`, `2×4`, `4×2`, and `4×4` presets and `Glass` / `Dark` / `Clear` surfaces.
- **Built-In & Web Widgets**: To-Do checklists, sticky notes (light, yellow, sage green), 2×2 app folders, world clocks, mini calendar, contribution heatmap, multi-account Gmail/Drive cards, Keep Watching media strip, and URL/HTML embeds.
- **Floating App Dock**: Auto-infers titles and favicons on URL paste, supports drag-to-reorder, and includes right-click edit/delete.
- **Dark / Light Chrome Toggle**: Quick header toggle (`☾`) to switch top/dock chrome styling.

## Project Structure

```text
SattvaTab/
├── manifest.json
├── newtab.html
├── styles.css
├── app.js
└── icons/
    ├── icon16.png
    ├── icon48.png
    └── icon128.png