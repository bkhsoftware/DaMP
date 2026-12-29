// The planner itself. No DOM in here, so it can be tested with `node --test`.
import { FOODS, NUTRIENTS, FETCHED } from '../data/foods.js';
import { DISHES } from '../data/dishes.js';
import { WORDS } from '../data/words.js';

export { FOODS, NUTRIENTS, DISHES, FETCHED };
export const DAYS = 7;
const N = Object.fromEntries(NUTRIENTS.map((k, i) => [k, i]));

/* ---------- Needs: Nordic Nutrition Recommendations 2023, tables 1 and 7-10 ---------- */
export const AGES = ['18-24', '25-50', '51-70', '71-74', '75+'];
export const ACTIVITY = ['low', 'medium', 'high'];
const REF = {
  f: { kg: [64.2, 64.1, 62.5, 60.6, 60.6], mj: [[8.3, 9.4, 10.6], [8.0, 9.0, 10.2], [7.2, 8.3, 9.3], [7.1, 8.2, 9.2], [7.1, 8.2, 9.2]],
    vitA: [700, 700, 700, 650, 650], b6: 1.6, vitC: 95, vitE: [10, 10, 9, 9, 9], calcium: [1000, 950, 950, 950, 950], iron: [15, 15, 8, 7, 7], zinc: [9.7, 9.7, 9.5, 9.3, 9.3], magnesium: 300, selenium: 75 },
  m: { kg: [75.2, 74.8, 73.0, 70.6, 70.6], mj: [[10.4, 11.8, 13.2], [9.9, 11.3, 12.7], [9.0, 10.3, 11.6], [8.8, 10.1, 11.3], [8.8, 10.1, 11.3]],
    vitA: [800, 800, 800, 750, 750], b6: [1.8, 1.8, 1.8, 1.7, 1.7], vitC: 110, vitE: 11, calcium: [1000, 950, 950, 950, 950], iron: 9, zinc: [12.7, 12.7, 12.4, 12.1, 12.1], magnesium: 350, selenium: [90, 90, 90, 85, 85] },
};
const pick = (v, i) => Array.isArray(v) ? v[i] : v;

/** Daily targets for one adult. `floor` is what to reach, `limit` what to stay under. */
export function needs(s) {
  const r = REF[s.sex], a = AGES.indexOf(s.age);
  const mj = pick(r.mj, a)[ACTIVITY.indexOf(s.activity)] * s.appetite;
  const kcal = mj * 239;
  const floor = {
    protein: Math.max(0.83 * r.kg[a], (a > 2 ? 0.15 : 0.10) * kcal / 4), fibre: 3 * mj, pufa: 0.05 * kcal / 9, n3: 0.01 * kcal / 9,
    vitA: pick(r.vitA, a), vitD: a === 4 ? 20 : 10, vitE: pick(r.vitE, a), vitC: r.vitC,
    b1: 0.1 * mj, b2: 1.6, b3: 1.6 * mj, b6: pick(r.b6, a), folate: 330, b12: 4,
    calcium: pick(r.calcium, a), iron: pick(r.iron, a), zinc: pick(r.zinc, a), magnesium: r.magnesium, potassium: 3500, iodine: 150, selenium: pick(r.selenium, a),
  };
  return { kcal, floor, limit: { sodium: 2300, satE: 10, freeSugarE: 10 } };
}

/* ---------- Who can eat what ---------- */
export const ALLERGENS = ['gluten', 'milk', 'egg', 'fish', 'shellfish', 'nuts', 'peanut', 'soy', 'sesame', 'celery', 'mustard', 'sulphites'];
export const DIETS = ['everything', 'pescetarian', 'vegetarian', 'vegan'];
const NOT_VEGAN = new Set(['honey', 'bread_gf']);

export function allowed(id, s) {
  const f = FOODS[id];
  if (s.avoid.includes(id) || f.allergens.some(a => s.allergens.includes(a))) return false;
  if (s.diet === 'everything') return true;
  if (f.group === 'poultry' || f.group === 'red') return false;
  if (s.diet === 'pescetarian') return true;
  if (f.group === 'fish') return false;
  if (s.diet === 'vegetarian') return true;
  return !(f.group === 'dairy' || f.group === 'egg' || NOT_VEGAN.has(id));
}

/** Tried in order when a food isn't allowed. The number is grams of the new food per gram of the old. */
export const SWAPS = {
  roll: ['bread', 'bread_gf', 'crisp_gf'], tortilla: ['tortilla_gf'], couscous: ['quinoa'], cashews: ['sunflower', 'pumpkinseed'], tinnedlentils: ['whitebeans'], rocket: ['lettuce'],
  milk: ['soydrink', 'oatdrink', 'peadrink'], soydrink: ['oatdrink', 'peadrink', 'milk'], yoghurt: ['soyyog'], quark: ['soyyog'], cremefraiche: ['soyyog'], cottage: ['hummus'],
  oats: ['oats_gf'], pasta: ['pasta_gf'], bread: ['bread_gf', 'crisp_gf'], crisp: ['crisp_gf'], bulgur: ['quinoa', 'buckwheat'], barley: ['buckwheat', 'quinoa'], flour: ['starch'],
  soysauce: ['tamari', ['salt', .13]], almonds: ['sunflower', 'pumpkinseed'], walnuts: ['pumpkinseed', 'sunflower'], hazelnuts: ['sunflower', 'pumpkinseed'],
  peanutbutter: ['tahini', 'sunflower'], edamame: ['peas'], stock: [['salt', .4]], curry: ['cumin'], spinach: ['kale'], kale: ['spinach'], raspberries: ['strawberries'], blueberries: ['raspberries'], lingon: ['raspberries'],
};

const RECIPES = DISHES.map(d => ({ ...d, items: d.what.split(',').map(t => {
  const m = t.trim().match(/^(\w+) ([\d.]+)([!?*]*)$/);
  if (!m || !FOODS[m[1]]) throw Error(`${d.id}: can't read "${t.trim()}"`);
  return { id: m[1], g: +m[2], raw: m[3].includes('!'), optional: m[3].includes('?'), fixed: m[3].includes('*') };
}) }));

/**
 * Fills in a recipe text (the notation is explained in data/dishes.js).
 * `now` maps each original food to what is used instead: itself, another food, or null if left out.
 */
export function render(text, now, lang) {
  let i = 0;
  const read = stop => {
    let out = '';
    while (i < text.length && !stop.includes(text[i])) {
      if (text[i] !== '{') { out += text[i++]; continue; }
      const m = /^\{(\?=?)?(\w+)(!)?:/.exec(text.slice(i));
      if (!m) throw Error(`Can't read "${text}"`);
      const [all, test, id, definite] = m, used = now[id];
      if (used === undefined) throw Error(`"${text}" mentions ${id}, which isn't in the dish`);
      i += all.length;
      const yes = read('|}'), no = text[i] === '|' ? (i++, read('}')) : '';
      i++;
      if (test) out += (test === '?=' ? used !== null : used === id) ? yes : no;
      else if (used === id) out += yes;
      else if (used) { const w = WORDS[used]?.[lang]; if (!w) throw Error(`data/words.js has no ${lang} word for ${used}`); out += Array.isArray(w) ? w[definite ? 1 : 0] : w; }
    }
    return out;
  };
  return read('').replace(/(^|[.!?] )(\p{Ll})/gu, (_, a, b) => a + b.toUpperCase());
}
const say = (dish, now) => ({ sv: render(dish.sv, now, 'sv'), en: render(dish.en, now, 'en'), stepsSv: dish.stepsSv.map(x => render(x, now, 'sv')), stepsEn: dish.stepsEn.map(x => render(x, now, 'en')) });

/** The dish as this person can eat it, with its name and steps to match, or null. */
export function adapt(dish, s) {
  const items = new Map(), changes = [], now = {};
  for (const it of dish.items) {
    let id = it.id, g = it.g;
    if (!allowed(id, s)) {
      const swap = it.fixed ? null : (SWAPS[id] ?? []).map(x => Array.isArray(x) ? x : [x, 1]).find(([x]) => allowed(x, s));
      if (swap) { id = swap[0]; g *= swap[1]; changes.push([it.id, id]); }
      else if (it.optional) { changes.push([it.id, null]); now[it.id] = null; continue; }
      else return null;
    }
    now[it.id] = id;
    const old = items.get(id);
    items.set(id, { id, g: g + (old?.g ?? 0), raw: it.raw && (old?.raw ?? true) });
  }
  return { ...dish, ...say(dish, now), items: [...items.values()], changes };
}
/** Dish names as written, for lists that aren't tied to one person's restrictions. */
export const NAMES = Object.fromEntries(RECIPES.map(d => { const now = Object.fromEntries(d.items.map(i => [i.id, i.id])); return [d.id, { sv: render(d.sv, now, 'sv'), en: render(d.en, now, 'en') }]; }));

/* ---------- Adding up a portion ---------- */
// Share left after ordinary home cooking. Rounded, cautious values.
const KEPT = { vitC: .6, folate: .7, b1: .8, b6: .85, b3: .9, b12: .9, b2: .95, vitA: .95, vitE: .95, potassium: .95, iodine: .8 };
const EXTRA = ['plantsG', 'fish', 'fatty', 'red', 'nuts', 'legumes', 'climate', 'price', 'offSeason'];
export const X = { ...Object.fromEntries(EXTRA.map((k, i) => [k, NUTRIENTS.length + i])), wholegrain: N.wholegrain, freeSugar: N.freeSugar };
const LEN = NUTRIENTS.length + EXTRA.length;

export function foodVector(id, g, raw, month) {
  const f = FOODS[id], v = new Float64Array(LEN), q = g / 100;
  for (let i = 0; i < NUTRIENTS.length; i++) v[i] = f.n[i] * q * (raw ? 1 : KEPT[NUTRIENTS[i]] ?? 1);
  if (f.group === 'veg' || f.group === 'fruit') v[X.plantsG] = g;
  if (f.group === 'fish') { v[X.fish] = g; if (f.fatty) v[X.fatty] = g; }
  if (f.group === 'red') v[X.red] = g;
  if (f.group === 'nut') v[X.nuts] = g;
  if (f.group === 'legume') v[X.legumes] = g;
  const bought = g / f.edible / 1000;
  v[X.climate] = bought * f.climate; v[X.price] = bought * f.price;
  if (f.season && !f.season.includes(month)) v[X.offSeason] = g;
  return v;
}

/** Things most kitchens have, or that last for months once bought. */
export const STAPLES = new Set(['salt', 'curry', 'cumin', 'paprika', 'cinnamon', 'oregano', 'canola', 'olive', 'sesameoil', 'soysauce', 'tamari', 'stock', 'mustard', 'honey', 'flour', 'starch', 'tompaste', 'capers']);
const PROTEIN = ['fish', 'red', 'poultry', 'egg', 'legume'];
function option(dish, month) {
  const v = new Float64Array(LEN);
  for (const it of dish.items) { const w = foodVector(it.id, it.g, it.raw, month); for (let i = 0; i < LEN; i++) v[i] += w[i]; }
  const plants = dish.items.map(i => i.id).filter(id => ['veg', 'fruit', 'legume', 'grain', 'nut', 'seed', 'potato'].includes(FOODS[id].group));
  const main = PROTEIN.find(p => dish.items.some(i => FOODS[i.id].group === p && i.g > 40)) ?? 'veg';
  const buys = dish.items.map(i => i.id).filter(id => !STAPLES.has(id));
  return { dish, v, plants, main, buys, plantIdx: plants.map(id => INDEX[id]), buyIdx: buys.map(id => INDEX[id]) };
}

/* ---------- The week ---------- */
export const DEFAULTS = { sex: 'f', age: '25-50', activity: 'medium', appetite: 1, people: 1, diet: 'everything', allergens: [], avoid: [], leftovers: true, cook: [1, 3, 6], suppD: false, suppB12: false };
export const VALUES = { climate: 1, cost: 1, time: 1, season: 1, shop: 2 };

export function optionsFor(s, month, bans = []) {
  const out = { b: [], l: [], d: [], s: [] };
  for (const d of dishesFor(s, bans)) out[d.slot].push(option(d, month));
  return out;
}
export const dishesFor = (s, bans = []) => RECIPES.filter(r => !bans.includes(r.id)).map(r => adapt(r, s)).filter(Boolean);

/**
 * Which meals the week holds. `first` is the weekday it starts on, 0 for Monday.
 * On evenings without cooking, dinner comes from the quick dishes (pool `l`).
 * A leftover lunch follows the cooked dinner before it and is not chosen by itself.
 */
export function slotsFor(s, first = 0) {
  const cooks = day => s.cook.includes((first + day) % 7);
  const snacks = needs(s).kcal > 2500 ? 2 : 1, slots = [];
  for (let day = 0; day < DAYS; day++) {
    slots.push({ key: `b${day}`, day, type: 'b', pool: 'b' });
    slots.push({ key: `l${day}`, day, type: 'l', pool: 'l', from: s.leftovers && day > 0 && cooks(day - 1) ? `d${day - 1}` : null });
    slots.push({ key: `d${day}`, day, type: 'd', pool: cooks(day) ? 'd' : 'l' });
    for (let i = 0; i < snacks; i++) slots.push({ key: `s${day}${i ? 'x' : ''}`, day, type: 's', pool: 's' });
  }
  return slots;
}

const over = x => x > 0 ? x : 0;
// Counting different foods happens for every week tried, so it uses stamps instead of building sets.
const INDEX = Object.fromEntries(Object.keys(FOODS).map((k, i) => [k, i])), seenPlant = new Int32Array(400), seenBuy = new Int32Array(400), seenDish = new Int32Array(400), dishStamp = new Int32Array(400);
const DISH = Object.fromEntries(DISHES.map((d, i) => [d.id, i]));
let stamp = 0;
/** Where the energy comes from, as shares that add up to 1. Fibre gives 2 kcal per gram. */
export function energySplit(total) {
  const carb = total[N.carb] * 4 + total[N.fibre] * 2, fat = total[N.fat] * 9, protein = total[N.protein] * 4, sum = carb + fat + protein;
  return { carb: carb / sum, fat: fat / sum, protein: protein / sum, pufa: total[N.pufa] * 9 / sum };
}
/** Recommended ranges for adults, NNR 2023. */
export const RANGE = { carb: [.45, .60], fat: [.25, .40], protein: [.10, .20], pufa: [.05, .10] };

/**
 * How far a week is from each nutritional goal, as shares of that goal: .05 is 5% short, or 5% over a limit.
 * Zero means that every goal is met.
 */
function gaps(total, days, need, s) {
  const out = {};
  for (const k in need.floor) {
    if ((k === 'vitD' && s.suppD) || (k === 'b12' && s.suppB12)) continue;
    out[k] = over(1 - total[N[k]] / DAYS / need.floor[k]);
  }
  const kcal = total[0];
  out.sodium = over(total[N.sodium] / DAYS / need.limit.sodium - 1);
  out.satE = over(total[N.sat] * 900 / kcal / need.limit.satE - 1);
  out.freeSugarE = over(total[X.freeSugar] * 400 / kcal / need.limit.freeSugarE - 1);
  const split = energySplit(total);
  for (const k in RANGE) out[`${k}E`] = over(1 - split[k] / RANGE[k][0]) + over(split[k] / RANGE[k][1] - 1);
  // Nordic food-based guidelines
  out.veg = over(1 - total[X.plantsG] / DAYS / 500);
  out.wholegrain = over(1 - total[X.wholegrain] / DAYS / 90);
  out.red = over(total[X.red] / 350 - 1);
  if (s.nutsOk) out.nuts = over(1 - total[X.nuts] / DAYS / 20);
  if (s.fishOk) out.fish = over(1 - total[X.fish] / 300) + over(1 - total[X.fatty] / 200);
  out.energy = days.reduce((a, d) => a + Math.abs(d.scale - d.want), 0) / DAYS;
  return out;
}

/**
 * Two separate scores, lower is better. `need` adds up the nutritional gaps. `wish` holds values, taste
 * and variety. They are never traded against each other: see planWeek.
 */
function judge(total, days, need, s, values, loves, picked) {
  const g = gaps(total, days, need, s);
  let lack = 0;
  for (const k in g) lack += g[k];
  // Values, 0-3 each. One unit is a difference people would notice in a week: 2 kg CO2e,
  // 40 kr, 25 minutes, 500 g out of season or 6 things to buy.
  const w = k => [0, .5, 1.3, 3][values[k]];
  let val = w('climate') * total[X.climate] / 2 + w('cost') * total[X.price] / 40;
  val += w('season') * total[X.offSeason] / 500;
  let minutes = 0, taste = 0;
  // Wanting a short shopping list means accepting the same breakfast more often.
  const again = 1 - .28 * values.shop;
  let plants = 0, buys = 0;
  stamp++;
  let lastMain = null;
  for (const { type, pool, opt } of picked) {
    minutes += opt.dish.min;
    if (loves.includes(opt.dish.id)) taste -= .35;
    const at = DISH[opt.dish.id];
    if (dishStamp[at] !== stamp) { dishStamp[at] = stamp; seenDish[at] = 0; }
    const n = ++seenDish[at];
    if (pool === 'd') { if (n > 1) taste += 2.5; }
    else if (pool === 'l') { if (n > 1) taste += (n > 2 ? 3 : 1) * (.4 + .6 * again); }
    else if (n > 2) taste += .5 * (n - 2) * again;
    if (type === 'd') { if (opt.main === lastMain) taste += .3; lastMain = opt.main; }
    if (n > 1) continue;
    for (const p of opt.plantIdx) if (seenPlant[p] !== stamp) { seenPlant[p] = stamp; plants++; }
    for (const p of opt.buyIdx) if (seenBuy[p] !== stamp) { seenBuy[p] = stamp; buys++; }
  }
  val += w('time') * minutes / 25 + (w('shop') / 6 + .02) * buys;
  if (s.fishOk) taste += 2 * over(total[X.fish] / 450 - 1);
  return { need: lack, wish: val + taste - .02 * plants };
}

function rng(seed) { let a = seed >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

class Week {
  constructor(ctx, picks) { this.ctx = ctx; this.picks = picks; this.days = Array.from({ length: DAYS }, () => ({ v: new Float64Array(LEN), scale: 1, want: 1 })); for (let d = 0; d < DAYS; d++) this.day(d); }
  opt(slot) { return this.picks[slot.from ?? slot.key]; }
  /** A leftover lunch is as large as the dinner it came from. The other meals that day fill the rest. */
  day(from) {
    for (let d = from; d < DAYS; d++) {
      const { v } = this.days[d], rest = this.ctx.byDay[d].find(x => x.from);
      if (d > from && !rest) return;
      v.fill(0);
      for (const slot of this.ctx.byDay[d]) if (!slot.from) { const o = this.opt(slot).v; for (let i = 0; i < LEN; i++) v[i] += o[i]; }
      const day = this.days[d]; day.rest = rest ? this.opt(rest).v : null; day.restScale = rest ? this.days[d - 1].scale : 0;
      day.want = (this.ctx.need.kcal - (rest ? day.rest[0] * day.restScale : 0)) / v[0];
      day.scale = Math.min(1.7, Math.max(.7, day.want));
    }
  }
  total() {
    const t = new Float64Array(LEN);
    for (const { v, scale, rest, restScale } of this.days) for (let i = 0; i < LEN; i++) t[i] += v[i] * scale + (rest ? rest[i] * restScale : 0);
    return t;
  }
  score() { const c = this.ctx; return judge(this.total(), this.days, c.need, c.s, c.values, c.loves, c.chosen.map(sl => ({ type: sl.type, pool: sl.pool, opt: this.picks[sl.key] }))); }
  set(slot, o) { this.picks[slot.key] = o; this.day(slot.day); }
}

export function context({ settings, values, loves = [], bans = [], month = new Date().getMonth() + 1, first = 0 }) {
  const s = { ...DEFAULTS, ...settings }, need = needs(s), opts = optionsFor(s, month, bans), slots = slotsFor(s, first);
  s.fishOk = ['salmon', 'herring', 'mackerel', 'cod', 'sardines', 'tuna'].some(f => allowed(f, s));
  s.nutsOk = ['almonds', 'walnuts', 'hazelnuts', 'peanutbutter'].some(f => allowed(f, s));
  return { s, need, opts, slots, values: { ...VALUES, ...values }, loves, month, chosen: slots.filter(x => !x.from), byDay: Array.from({ length: DAYS }, (_, d) => slots.filter(x => x.day === d)) };
}

const MET = 1e-6;
/**
 * Finds a week by simulated annealing, in two steps:
 *   1. Come as close to the nutritional goals as these dishes allow.
 *   2. Suit the person's values and taste, but only among weeks that are no worse than that.
 * So if every goal can be met, no preference can undo it. If some can't (vitamin D is a common case),
 * the second step may give up at most a tenth of the remaining gap plus one percentage point.
 * `keep` maps slot keys to dish ids that must stay.
 */
export function planWeek(input) {
  const c = context(input), keep = input.keep ?? {}, rand = rng(input.seed ?? 1);
  for (const x of c.chosen) if (!c.opts[x.pool].length) return { error: x.type, ctx: c };
  const any = a => a[rand() * a.length | 0], picks = {}, free = [];
  for (const slot of c.chosen) {
    const held = keep[slot.key] && c.opts[slot.pool].find(o => o.dish.id === keep[slot.key]);
    picks[slot.key] = held || any(c.opts[slot.pool]);
    if (!held) free.push(slot);
  }
  const w = new Week(c, picks), mates = Object.fromEntries(['b', 'l', 'd', 's'].map(k => [k, free.filter(x => x.pool === k)]));
  const steps = input.steps ?? 36000;
  let best = { ...w.score(), picks: { ...picks } }, limit = 0;
  const search = (n, hot, cost, better) => {
    let cur = cost(w.score());
    for (let i = 0; i < n && free.length; i++) {
      const slot = any(free), old = picks[slot.key];
      let undo;
      if (rand() < .25) { // trade places with another meal of the same kind
        const other = any(mates[slot.pool]), o2 = picks[other.key];
        w.set(slot, o2); w.set(other, old); undo = () => { w.set(slot, old); w.set(other, o2); };
      } else { w.set(slot, any(c.opts[slot.pool])); undo = () => w.set(slot, old); }
      const found = w.score(), next = cost(found);
      if (better(found)) best = { ...found, picks: { ...picks } };
      if (next <= cur || rand() < Math.exp((cur - next) / (hot * Math.pow(.02, i / n)))) cur = next; else undo();
    }
  };
  search(steps * .35, 4, x => 60 * x.need + .5 * x.wish, x => x.need < best.need - MET || (x.need <= best.need + MET && x.wish < best.wish));
  limit = best.need <= MET ? MET : best.need * 1.1 + .01;
  for (const slot of free) w.set(slot, best.picks[slot.key]);
  search(steps * .65, 2.5, x => x.wish + (x.need > limit ? 1 + 60 * (x.need - limit) : 0), x => x.need <= limit && x.wish < best.wish);
  return summary(new Week(c, best.picks));
}

/** Rebuilds a saved week. Meals no longer possible are reported so the caller can refill them. */
export function restore(input, ids) {
  const c = context(input), picks = {}, missing = [];
  for (const slot of c.chosen) { const o = c.opts[slot.pool].find(x => x.dish.id === ids[slot.key]); if (o) picks[slot.key] = o; else missing.push(slot.key); }
  return missing.length ? { missing } : summary(new Week(c, picks));
}

function summary(week) {
  const { ctx } = week, total = week.total(), plants = new Set();
  const meals = ctx.slots.map(slot => { const o = week.opt(slot); o.plants.forEach(p => plants.add(p)); return { ...slot, dish: o.dish, scale: week.days[slot.from ? slot.day - 1 : slot.day].scale }; });
  const day = k => total[k] / DAYS;
  return {
    ctx, week, meals, total, score: week.score(), gaps: gaps(total, week.days, ctx.need, ctx.s),
    ids: Object.fromEntries(ctx.chosen.map(x => [x.key, week.picks[x.key].dish.id])),
    stats: { kcal: day(0), climate: total[X.climate], price: total[X.price], minutes: ctx.chosen.reduce((a, x) => a + week.picks[x.key].dish.min, 0), offSeason: day(X.offSeason), plants: plants.size, buys: new Set(ctx.chosen.flatMap(x => week.picks[x.key].buys)).size,
      nutrients: NUTRIENTS.filter(k => ctx.need.floor[k]).map(k => ({ key: k, got: day(N[k]), need: ctx.need.floor[k], share: day(N[k]) / ctx.need.floor[k] })),
      sodium: day(N.sodium), satE: total[N.sat] * 900 / total[0], freeSugarE: total[X.freeSugar] * 400 / total[0], split: energySplit(total),
      veg: day(X.plantsG), wholegrain: day(X.wholegrain), nuts: day(X.nuts), fish: total[X.fish], fatty: total[X.fatty], red: total[X.red], legumes: total[X.legumes] },
  };
}

/**
 * Other dishes for one meal. Those that keep the week's nutrition as good as it is come first, best liked first.
 * For the rest, `drops` lists the goals that would suffer, worst first, as [goal, share reached].
 */
export function alternatives(plan, key) {
  const { ctx, week } = plan, slot = ctx.chosen.find(x => x.key === key), now = week.picks[key], limit = plan.score.need + .01;
  const list = ctx.opts[slot.pool].filter(o => o !== now).map(o => {
    week.set(slot, o);
    const { need, wish } = week.score(), g = gaps(week.total(), week.days, ctx.need, ctx.s);
    return { dish: o.dish, need, wish, fits: need <= limit, drops: Object.keys(g).filter(k => g[k] > plan.gaps[k] + .005).sort((a, b) => g[b] - g[a]).map(k => [k, 1 - g[k]]) };
  });
  week.set(slot, now);
  return list.sort((a, b) => b.fits - a.fits || (a.fits ? a.wish - b.wish : a.need - b.need));
}

/** Which foods give the most of one nutrient over the week. */
export function sources(plan, nutrient, top = 4) {
  const sum = new Map(), i = N[nutrient]; let all = 0;
  for (const m of plan.meals) for (const it of m.dish.items) { const x = foodVector(it.id, it.g, it.raw, plan.ctx.month)[i] * m.scale; all += x; sum.set(it.id, (sum.get(it.id) ?? 0) + x); }
  return [...sum].sort((a, b) => b[1] - a[1]).slice(0, top).map(([id, x]) => ({ id, share: x / all }));
}

/** Everything to buy, in grams as sold (peel and core included). */
export function shopping(plan) {
  const list = new Map();
  for (const m of plan.meals) for (const it of m.dish.items) {
    const e = list.get(it.id) ?? { id: it.id, g: 0, dishes: new Set() };
    e.g += it.g * m.scale * plan.ctx.s.people; e.dishes.add(m.dish.id); list.set(it.id, e);
  }
  return [...list.values()].map(e => ({ ...e, bought: e.g / FOODS[e.id].edible, dishes: [...e.dishes] }));
}
