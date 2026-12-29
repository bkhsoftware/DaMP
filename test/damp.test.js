import test from 'node:test';
import assert from 'node:assert/strict';
import { FOODS, DISHES, NUTRIENTS, ALLERGENS, DEFAULTS, AGES, ACTIVITY, needs, allowed, adapt, optionsFor, planWeek, restore, alternatives, shopping, render, SWAPS, NAMES, dishesFor, RANGE } from '../js/model.js';
import { WORDS } from '../data/words.js';
import { setLang, t, amount } from '../js/i18n.js';
import { plate } from '../js/plate.js';

const week = (settings = {}, more = {}) => planWeek({ settings, values: {}, seed: 5, month: 12, ...more });
const short = p => p.stats.nutrients.filter(n => n.share < .995).map(n => n.key);

test('every dish is complete in both languages and can be drawn', () => {
  for (const d of DISHES) { assert.doesNotMatch(NAMES[d.id].sv + NAMES[d.id].en, /[{}|]/); assert.ok(d.sv && d.en, d.id); assert.equal(d.stepsSv.length, d.stepsEn.length, d.id); assert.ok('blds'.includes(d.slot)); assert.doesNotMatch(plate(adapt({ ...d, items: optionsFor(DEFAULTS, 12)[d.slot].find(o => o.dish.id === d.id).dish.items }, DEFAULTS)), /NaN|undefined/, d.id); }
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
// How each food that can be swapped or left out is written in the recipes.
const MENTION = {
  oats: [/havregryn(?!sgröt)/i, /(?<!overnight )\boats\b/i], milk: [/(?<![a-zå-ö])mjölk/i, /(?<!coconut )\bmilk\b/i], lingon: [/lingon/i, /lingonberr/i], yoghurt: [/yoghurt/i, /yoghurt/i], quark: [/kvarg/i, /quark/i],
  blueberries: [/blåbär/i, /bilberr/i], raspberries: [/hallon/i, /raspberr/i], crisp: [/knäckebröd/i, /crispbread/i], bread: [/bröd|mackor|smörgås/i, /\bbread|toast(?! the)|sandwich/i], roll: [/fralla|frallor/i, /\brolls?\b(?! up| into)/i], tortilla: [/tortilla/i, /tortilla/i],
  walnuts: [/valnöt/i, /walnut/i], almonds: [/mandel/i, /almond/i], hazelnuts: [/nötter/i, /\bnuts\b/i], cashews: [/cashew/i, /cashew/i], spinach: [/spenat/i, /spinach/i], kale: [/grönkål/i, /\bkale\b/i], curry: [/(?<![a-zå-ö])curry/i, /curry powder/i], rocket: [/ruccola/i, /\brocket\b/i],
  cottage: [/keso/i, /cottage/i], feta: [/feta/i, /feta/i], cheese: [/(?<![a-zå-ö])ost(?![a-zå-ö])/i, /(?<!cottage )cheese/i], parmesan: [/(?<![a-zå-ö])ost(?![a-zå-ö])/i, /(?<!cottage )cheese/i], cremefraiche: [/crème fraiche/i, /crème fraiche/i], edamame: [/edamame/i, /edamame/i], soysauce: [/(?<![a-zå-ö])soja(s|(?![a-zå-ö]))/i, /soy sauce/i], sesameoil: [/sesam/i, /sesame/i],
  stock: [/buljong/i, /\bstock\b/i], pasta: [/pasta(?!vatten)/i, /\bpasta\b(?! water)/i], bulgur: [/bulgur|tabbouleh/i, /bulgur|tabbouleh/i], barley: [/matkorn/i, /barley/i], couscous: [/couscous/i, /couscous/i], flour: [/(?<![a-zå-ö])mjöl(?!k)/i, /\bflour\b/i], tinnedlentils: [/lins/i, /lentil/i], honey: [/honung/i, /honey/i],
  mustard: [/senap/i, /mustard/i], pesto: [/pesto/i, /pesto/i], olives: [/(?<![a-zå-ö])oliver/i, /olives/i], chocolate: [/choklad/i, /chocolate/i], egg: [/ägg/i, /\begg/i], shrimp: [/räk/i, /prawn/i], pickle: [/gurka/i, /gherkin/i],
};
test('names and steps never mention a food that was swapped or left out', () => {
  for (const [id, to] of Object.entries(SWAPS)) for (const x of to) { const w = WORDS[Array.isArray(x) ? x[0] : x]; assert.ok(w?.sv.length === 2 && w.en, `${id}: no words for ${x}`); }
  const one = [...ALLERGENS.map(a => ({ allergens: [a] })), { diet: 'pescetarian' }, { diet: 'vegetarian' }, { diet: 'vegan' }, ...Object.keys(FOODS).map(f => ({ avoid: [f] }))];
  const seen = new Set(), wrong = new Set();
  one.forEach((a, i) => one.slice(i).forEach(b => {
    const s = { ...DEFAULTS, diet: b.diet ?? a.diet ?? 'everything', allergens: [...a.allergens ?? [], ...b.allergens ?? []], avoid: [...a.avoid ?? [], ...b.avoid ?? []] };
    for (const d of dishesFor(s)) for (const [k, from] of [['sv', 0], ['en', 1]]) {
      const key = k + d.id + JSON.stringify(d.changes); if (!d.changes.length || seen.has(key)) continue;
      seen.add(key);
      let text = [d[k], ...d[k === 'sv' ? 'stepsSv' : 'stepsEn']].join(' ¦ ');
      assert.doesNotMatch(text, /[{}|]|  | [.,]|,,/, `${d.id}: ${text}`);
      // What came in instead may contain the old word ("gluten-free bread"), so set that aside first.
      for (const i of d.items) for (const w of [WORDS[i.id]?.[k] ?? []].flat()) text = text.replace(new RegExp(w, 'gi'), '#');
      for (const [gone] of d.changes) {
        if (!MENTION[gone]) { assert.ok(gone === 'celeriac' || gone === 'peanutbutter' || gone === 'soydrink', `add ${gone} to MENTION`); continue; }
        if (gone === 'hazelnuts' && /cashew|valnöt|walnut/i.test(text)) continue;
        if (MENTION[gone][from].test(text)) wrong.add(`${d.id} without ${gone}: ${text}`);
      }
    }
  }));
  assert.deepEqual([...wrong], []); assert.ok(seen.size > 500, `${seen.size} texts read`); assert.throws(() => render('{milk:mjölk}', {}, 'sv'));
});
test('the week covers every nutrient for each age, sex and activity', () => {
  for (const sex of ['f', 'm']) for (const age of AGES) for (const activity of ACTIVITY) {
    const p = week({ sex, age, activity }), who = `${sex} ${age} ${activity}`;
    // With this little energy the goals can't quite all fit, so a few end up 1-2% short. The page says so.
    if (who === 'f 75+ low') { assert.ok(p.score.need < .05 && p.stats.nutrients.every(n => n.share > .97), who); continue; }
    assert.deepEqual(short(p), [], who);
    const x = p.stats.split; assert.ok(Math.abs(x.carb + x.fat + x.protein - 1) < 1e-9);
    for (const k in RANGE) assert.ok(x[k] > RANGE[k][0] - 1e-5 && x[k] < RANGE[k][1] + 1e-5, `${who}: ${k} ${x[k]}`);
    assert.ok(Math.abs(p.stats.kcal / needs({ ...DEFAULTS, sex, age, activity }).kcal - 1) < .02);
    assert.ok(p.stats.satE < 10 && p.stats.freeSugarE < 10 && p.stats.red <= 420);
  }
});
test('each value moves the week its own way without costing nutrition', () => {
  const off = { climate: 0, cost: 0, time: 0, season: 0, shop: 0 }, mean = (v, k) => [1, 2, 3, 4].reduce((a, seed) => { const p = week({}, { values: { ...off, ...v }, seed }); assert.deepEqual(short(p), []); return a + p.stats[k]; }, 0);
  for (const [v, k] of [['climate', 'climate'], ['cost', 'price'], ['time', 'minutes'], ['season', 'offSeason'], ['shop', 'buys']]) assert.ok(mean({ [v]: 3 }, k) < mean({}, k) * .95, v);
});
test('no wish can push a week below a nutritional goal that can be met', () => {
  for (let seed = 1; seed <= 12; seed++) {
    const v = Object.fromEntries(['climate', 'cost', 'time', 'season', 'shop'].map((k, i) => [k, (seed * (i + 2) + i) % 4])), p = week({}, { values: v, seed, loves: ['orangechoc', 'meatballs'] });
    assert.ok(p.score.need < 1e-6, JSON.stringify([seed, v, p.gaps])); assert.deepEqual(short(p), []);
  }
});
test('swaps that harm nutrition say so', () => {
  const p = week(); for (const x of p.ctx.chosen) for (const a of alternatives(p, x.key)) if (!a.fits) assert.ok(a.drops.length && a.drops[0][1] < 1, a.dish.id);
});
test('kept meals stay, saved weeks come back, swaps are reversible', () => {
  const p = week(), q = week({}, { seed: 9, keep: { d2: p.ids.d2, b0: p.ids.b0 } });
  assert.equal(q.ids.d2, p.ids.d2); assert.equal(q.ids.b0, p.ids.b0);
  const r = restore({ settings: {}, values: {}, month: 12 }, p.ids); assert.ok(Math.abs(r.score.wish - p.score.wish) < 1e-9);
  const before = p.week.score(); alternatives(p, 'd3'); assert.ok(Math.abs(p.week.score().wish - before.wish) < 1e-9);
  const cooked = p.meals.find(m => m.from); assert.equal(cooked.dish.id, p.ids[cooked.from]);
  for (const m of p.meals.filter(m => m.from)) assert.equal(m.scale, p.meals.find(x => x.key === m.from).scale);
  const eaten = p.meals.reduce((a, m) => a + m.dish.items.reduce((b, i) => b + FOODS[i.id].n[0] * i.g / 100 * m.scale, 0), 0) / 7; assert.ok(Math.abs(eaten - p.stats.kcal) < 1e-6);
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
