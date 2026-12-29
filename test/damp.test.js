import test from 'node:test';
import assert from 'node:assert/strict';
import { FOODS, DISHES, NUTRIENTS, ALLERGENS, DEFAULTS, AGES, ACTIVITY, needs, allowed, adapt, optionsFor, planWeek, restore, alternatives, shopping } from '../js/model.js';
import { setLang, t, amount } from '../js/i18n.js';
import { plate } from '../js/plate.js';

const week = (settings = {}, more = {}) => planWeek({ settings, values: {}, seed: 5, month: 12, ...more });
const short = p => p.stats.nutrients.filter(n => n.share < .95).map(n => n.key);

test('every dish is complete in both languages and can be drawn', () => {
  for (const d of DISHES) { assert.ok(d.sv && d.en, d.id); assert.equal(d.stepsSv.length, d.stepsEn.length, d.id); assert.ok('blds'.includes(d.slot)); assert.doesNotMatch(plate(adapt({ ...d, items: optionsFor(DEFAULTS, 12)[d.slot].find(o => o.dish.id === d.id).dish.items }, DEFAULTS)), /NaN|undefined/, d.id); }
  assert.equal(new Set(DISHES.map(d => d.id)).size, DISHES.length);
});
test('foods have a full nutrient row and energy that matches their macronutrients', () => {
  for (const [id, f] of Object.entries(FOODS)) {
    assert.equal(f.n.length, NUTRIENTS.length, id); assert.ok(f.allergens.every(a => ALLERGENS.includes(a)), id); assert.ok(f.edible > .3 && f.edible <= 1, id);
    const [kcal, p, fat, , , c, fib] = f.n, sum = 4 * p + 9 * fat + 4 * c + 2 * fib;
    if (kcal > 100) assert.ok(Math.abs(sum / kcal - 1) < .25, `${id}: ${kcal} against ${sum.toFixed(0)}`);
  }
});
test('no allergen, avoided food or excluded animal food ever reaches a plate', () => {
  const people = [...ALLERGENS.map(a => ({ allergens: [a] })), ...['pescetarian', 'vegetarian', 'vegan'].map(diet => ({ diet })), { avoid: ['milk', 'onion'] }, { diet: 'vegan', allergens: ['gluten', 'soy', 'nuts', 'peanut'] }];
  for (const x of people) {
    const s = { ...DEFAULTS, ...x };
    for (const o of Object.values(optionsFor(s, 6)).flat()) for (const i of o.dish.items) {
      assert.ok(allowed(i.id, s), `${o.dish.id}: ${i.id}`); assert.ok(!FOODS[i.id].allergens.some(a => s.allergens.includes(a)));
      const g = FOODS[i.id].group;
      if (s.diet === 'vegan') assert.ok(!['fish', 'red', 'poultry', 'egg', 'dairy'].includes(g) && i.id !== 'honey');
      if (s.diet === 'vegetarian') assert.ok(!['fish', 'red', 'poultry'].includes(g));
    }
    assert.ok(!week(x).error, JSON.stringify(x));
  }
});
test('the week covers every nutrient for each age, sex and activity', () => {
  for (const sex of ['f', 'm']) for (const age of AGES) for (const activity of ACTIVITY) {
    const p = week({ sex, age, activity }), miss = short(p).filter(k => !(k === 'vitD'));
    assert.deepEqual(miss, [], `${sex} ${age} ${activity}`);
    assert.ok(Math.abs(p.stats.kcal / needs({ ...DEFAULTS, sex, age, activity }).kcal - 1) < .02);
    assert.ok(p.stats.satE < 10 && p.stats.freeSugarE < 10 && p.stats.red <= 420);
  }
});
test('each value moves the week its own way without costing nutrition', () => {
  const off = { climate: 0, cost: 0, time: 0, season: 0, shop: 0 }, mean = (v, k) => [1, 2, 3, 4].reduce((a, seed) => { const p = week({}, { values: { ...off, ...v }, seed }); assert.deepEqual(short(p), []); return a + p.stats[k]; }, 0);
  for (const [v, k] of [['climate', 'climate'], ['cost', 'price'], ['time', 'minutes'], ['season', 'offSeason'], ['shop', 'buys']]) assert.ok(mean({ [v]: 3 }, k) < mean({}, k) * .95, v);
});
test('kept meals stay, saved weeks come back, swaps are reversible', () => {
  const p = week(), q = week({}, { seed: 9, keep: { d2: p.ids.d2, b0: p.ids.b0 } });
  assert.equal(q.ids.d2, p.ids.d2); assert.equal(q.ids.b0, p.ids.b0);
  const r = restore({ settings: {}, values: {}, month: 12 }, p.ids); assert.ok(Math.abs(r.score - p.score) < 1e-9);
  const before = p.week.score(); alternatives(p, 'd3'); assert.ok(Math.abs(p.week.score() - before) < 1e-9);
  const cooked = p.meals.find(m => m.from); assert.equal(cooked.dish.id, p.ids[cooked.from]);
});
test('dinner is only cooked on chosen evenings, and even a week without cooking is nourishing', () => {
  const easy = DISHES.filter(d => d.slot === 'l').map(d => d.id); assert.ok(DISHES.every(d => d.slot !== 'l' || d.min <= 15));
  for (const cook of [[], [6], [1, 3, 6]]) for (const first of [0, 1, 5]) {
    const p = week({ cook }, { first }); assert.deepEqual(short(p), []);
    for (const m of p.meals.filter(m => m.type === 'd')) assert.equal(easy.includes(m.dish.id), !cook.includes((first + m.day) % 7), m.key);
  }
});
test('the shopping list adds up to what is eaten', () => {
  const p = week({ people: 3 }), oats = p.meals.reduce((a, m) => a + (m.dish.items.find(i => i.id === 'oats')?.g ?? 0) * m.scale * 3, 0);
  assert.ok(Math.abs((shopping(p).find(i => i.id === 'oats')?.g ?? 0) - oats) < 1e-6);
});
test('both languages have the same texts, and amounts read naturally', () => {
  setLang('en'); const en = t; setLang('sv'); const keys = o => Object.entries(o).flatMap(([k, v]) => v && typeof v === 'object' && !Array.isArray(v) ? keys(v).map(x => `${k}.${x}`) : [k]).sort();
  assert.deepEqual(keys(t), keys(en));
  assert.equal(amount(FOODS.salt, 1.2), '1 krm'); assert.equal(amount(FOODS.egg, 110), '2 st (110 g)');
  for (const l of ['sv', 'en']) { setLang(l); for (const [id, f] of Object.entries(FOODS)) for (const g of [.5, 1, 4, 12, 55, 300]) assert.match(amount(f, g), /^(\d|½|¼|¾)(?!.*(NaN|undefined))/, `${id} ${g}`); }
  assert.equal(FOODS.salmon.edible, 1);
  setLang('en'); assert.equal(amount(FOODS.salt, 1.2), '¼ tsp'); assert.equal(amount(FOODS.canola, 26), '2 tbsp'); assert.equal(amount(FOODS.egg, 110), '2 (110 g)');
});
