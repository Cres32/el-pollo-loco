# El Pollo Loco

A 2D platformer and action game built with vanilla JavaScript (HTML5 Canvas + OOP), where you guide **Pepe** through the level to face enemies and the **Endboss**.

## Key Features

* **Movement & Camera:** Horizontal movement for Pepe with camera tracking.
* **Entities & Animations:** `MovableObject`-based architecture with sprite caching (`imageCache`) and frame cycling (`playAnimation`).
* **Enemies & Boss:** Chickens (`Chicken`), clouds (`Cloud`), parallax/background layers (`BackgroundObject`), and the final boss (`Endboss`).
* **Input Handling:** Keyboard state management via `Keyboard`.

## Project Structure

* `index.html` — Entry point and script load order.
* `js/game.js` — Canvas, keyboard, and world initialization.
* `levels/level1.js` — First level setup (`Level`).
* `models/`
  * `world.class.js` — Canvas rendering (`draw`, `addToMap`, `flipImage`).
  * `movable-object.class.js` — Base class for coordinates, image loading, and animations.
  * `character.class.js` — Pepe's logic.
  * `chicken.class.js` — Base enemies.
  * `endboss.class.js` — Final boss.
  * `cloud.class.js` — Moving clouds.
  * `background-objects.class.js` — Background layers.
  * `keyboard.class.js` — Key states.
  * `level.class.js` — Level model.

## Running Locally

1. Clone or download the repository.
2. Start a local web server (required to avoid local Canvas/file restrictions in the browser):
   * VS Code: **Live Server**
   * Python: `python -m http.server`
3. Open the local URL shown by your server (e.g., `http://localhost:5500` or `http://localhost:8000`).

## Controls

* **Move & Jump:** Arrow keys (exact secondary bindings, such as throwing bottles, are still to be finalized).

## Current Status & Technical Notes

* Core rendering runs cleanly in the console with defensive guards in `World.addToMap` to prevent `drawImage` failures when a sprite is missing[cite: 1, 2].
* Remaining cleanup items: consolidate remaining `playAnimation` refinements, remove any leftover `console.log` in `keyboard.class.js`, and trim dev warnings as needed.