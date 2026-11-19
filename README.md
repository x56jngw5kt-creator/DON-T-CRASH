# Urban Drive — 3D Open World Prototype

A browser-based third-person urban exploration and driving prototype built with Three.js. The project is designed for GitHub Pages.

## Current prototype
- Third-person camera with mouse/touch camera look
- Walk and run around a medium-sized procedural city
- Enter and drive a sports coupe; exit with `E`
- Day, sunset, and night lighting presets
- Male-only placeholder pedestrian; no alcohol venues and no music
- Responsive mobile touch controls

## Controls
- `W A S D`: move / drive
- `Shift`: run
- `E`: enter or exit the red car (stand close to it)
- `Space`: brake while driving
- Mouse: look around (click the game to capture the mouse; press Escape to release)
- Touch: drag on the scene to rotate the camera; on-screen buttons move and run

## Run locally
Because the project uses JavaScript modules, serve this folder from a local web server (for example, VS Code Live Server). Opening `index.html` directly as a file may block module loading.

## Publish on GitHub Pages
1. Create a new GitHub repository, e.g. `urban-drive-3d`.
2. Upload `index.html`, `style.css`, `game.js`, and `README.md` to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch **main** and folder **/(root)**, then Save.
6. Wait for GitHub Pages to publish the site and open the URL shown there.

Three.js is loaded from jsDelivr, so the published game needs an internet connection. This is an early playable foundation, not a GTA-scale finished game. Original detailed character, vehicle, environment assets, missions, traffic AI, and optimization are planned for later milestones.
