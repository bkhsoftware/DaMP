# DaMP: diet and meal planner

A week of food that starts from what a body needs, then lets your values choose: climate, cost, cooking time, season and a short shopping list. You choose which evenings to cook. The other dinners are rolls, wraps and salads. In Swedish and English.

It is a static page. There is no server, account, tracking or build step, and it works offline after the first visit. What you enter stays in your browser.

## Put it on GitHub Pages

1. Place these files at the top level of a branch.
2. In the repository, open Settings, then Pages. Choose "Deploy from a branch", your branch and `/ (root)`.

To try it locally: `npm start`, then open http://localhost:8000. To run the tests: `npm test` (Node 22 or later).

When you change files, raise `VERSION` in `sw.js` so that returning visitors get a clean offline copy.

## How it plans

The planner (`js/model.js`) works in two steps, both by simulated annealing. First it finds the week that comes closest to the nutritional goals. Then it suits the person's values and taste, but only among weeks that are no worse than that, so a preference can never undo a goal that can be met. A week takes about a quarter of a second on a laptop.

## Change it

- **Dishes:** `data/dishes.js`. Copy a block and edit it. Foods that can be swapped are written in braces, so that names and steps follow the ingredients. The notation is explained at the top of the file.
- **Words for foods that stand in for others:** `data/words.js`.
- **Ingredients, allergens, prices, climate figures and seasons:** `tools/foods.txt`, then `npm run foods`. It downloads the latest values from Livsmedelsverket and rebuilds `data/foods.js`.

## Where the numbers come from

- **Needs:** Nordic Nutrition Recommendations 2023.
- **Nutrients:** Livsmedelsverket (the Swedish Food Agency), Livsmedelsdatabasen, CC BY 4.0. Keep that credit if you publish a copy. Five seasonings come from USDA SR28 (public domain), and pea drink uses typical label values.
- **Climate:** RISE Öppna listan v1.7 (2020) for foods marked `R`. Foods marked `E` are estimates.
- **Prices and seasons:** hand-made estimates for Sweden. Please improve them.

The tests run on every push (`.github/workflows/test.yml`). They read every recipe under every pair of restrictions, in both languages, and fail if a food that was swapped or left out is still mentioned.

DaMP is for healthy adults. It is not made for children, pregnancy, breastfeeding or illness, and it doesn't plan for weight loss.

## Licence

DaMP: see `LICENSE`. The typeface, Familjen Grotesk, is under the SIL Open Font License (`fonts/OFL.txt`).
