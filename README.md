# DaMP: diet and meal planner

A week of food that starts from what a body needs, then lets your values choose: climate, cost, cooking time and season. In Swedish and English.

It is a static page. There is no server, account, tracking or build step, and it works offline after the first visit. What you enter stays in your browser.

## Put it on GitHub Pages

1. Place these files at the top level of a branch.
2. In the repository, open Settings, then Pages. Choose "Deploy from a branch", your branch and `/ (root)`.

To try it locally: `npm start`, then open http://localhost:8000. To run the tests: `npm test` (Node 22 or later).

When you change files, raise `VERSION` in `sw.js` so that returning visitors get a clean offline copy.

## How it plans

The planner (`js/model.js`) picks dishes by simulated annealing and scales each day's portions to the energy target. Nutrient shortfalls cost far more than anything else, so the value sliders only choose between weeks that are nutritionally good enough. A week takes about 0.2 seconds on a laptop.

## Change it

- **Dishes:** `data/dishes.js`. Copy a block and edit it. The tests catch misspelt ingredients and missing translations.
- **Ingredients, allergens, prices, climate figures and seasons:** `tools/foods.txt`, then rebuild `data/foods.js` with `tools/build-foods.mjs` (instructions at the top of that file).

## Where the numbers come from

- **Needs:** Nordic Nutrition Recommendations 2023.
- **Nutrients:** USDA National Nutrient Database for Standard Reference, release 28 (public domain). Fortified oat, pea and soy products use typical label values. Foods marked `proxy` borrow the values of a close relative.
- **Climate:** RISE Öppna listan v1.7 (2020) for foods marked `R`. Foods marked `E` are estimates.
- **Prices and seasons:** hand-made estimates for Sweden. Please improve them.

Iodine and selenium are not counted, because the American table doesn't describe Swedish food well there. Livsmedelsverket's open food database (CC BY 4.0) would be the natural replacement.

DaMP is for healthy adults. It is not made for children, pregnancy, breastfeeding or illness, and it doesn't plan for weight loss.

## Licence

DaMP: see `LICENSE`. The typeface, Familjen Grotesk, is under the SIL Open Font License (`fonts/OFL.txt`).
