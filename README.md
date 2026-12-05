# ClassWiz CW-inspired Scientific Calculator

A responsive, physical-style scientific calculator web project built with HTML, CSS and vanilla JavaScript. It runs locally and can be deployed to GitHub Pages.

## Run
Open `index.html` in a modern browser. No build tools or dependencies are required. The Google Font is optional; the system falls back to standard fonts when offline.

## GitHub Pages
1. Create a repository named `fx991cw-calculator`.
2. Upload `index.html`, `style.css`, `calculator.js`, and this README to the repository root.
3. Open **Settings → Pages**.
4. Choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
5. Open the published Pages URL after deployment finishes.

## Implemented in this first version
- Physical-style calculator shell and responsive keypad
- Natural expression entry and scientific functions: sin, cos, tan, inverse trig, hyperbolic, log, ln, square root, powers, factorial, percentage, constants π and e
- DEG / RAD / GRAD angle modes
- Ans and independent M memory
- Calculation history, number formats and thousands separator
- Complex magnitude/argument helper
- Base-N converter
- Statistics summary (count, mean, population standard deviation, min, max)
- Function table generator
- Quadratic equation solver
- Ratio simplifier
- Binomial probability
- Keyboard support and light/dark page theme

## Roadmap / limitations
This is an original, evolving implementation inspired by the physical ClassWiz-style workflow. It is **not** a full replacement for every feature of the Casio fx-991CW and does not claim feature parity with all 540+ advertised functions. Matrix, vector, inequality, spreadsheet, and several advanced equation/distribution workflows are planned for later versions. The current parser uses JavaScript floating-point arithmetic, not the calculator's exact internal numerical engine.

Independent educational project. Not affiliated with or endorsed by Casio. Casio and ClassWiz are trademarks of their respective owner.
