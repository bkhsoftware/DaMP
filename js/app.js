import { FOODS, NUTRIENTS, AGES, ACTIVITY, ALLERGENS, DIETS, DEFAULTS, VALUES, NAMES, STAPLES, RANGE, needs, allowed, planWeek, restore, alternatives, sources, shopping, foodVector } from './model.js';
import { plate } from './plate.js';
import { aboutView } from './about.js';
import { t, lang, setLang, name, num, date, list, cap, amount } from './i18n.js';

const $ = s => document.querySelector(s), main = $('#main'), sheet = $('#meal');
const KEY = 'damp.v1', VIEWS = ['week', 'shopping', 'nutrition', 'you'], REPO = 'https://github.com/bkhsoftware/DaMP';
const today = () => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); };
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const parse = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };

/* ---------- State ---------- */
const fresh = () => ({ lang: navigator.language?.startsWith('sv') ? 'sv' : 'en', settings: { ...DEFAULTS }, values: { ...VALUES }, seed: 1 + Math.random() * 1e6 | 0, start: iso(today()), ids: null, keep: {}, loves: [], bans: [], got: {}, energy: true, welcomed: false });
let S = load(), plan, base, baseFor, undoState;
function load() {
  try { const o = JSON.parse(localStorage.getItem(KEY)); if (o?.settings) return { ...fresh(), ...o, settings: { ...DEFAULTS, ...o.settings }, values: { ...VALUES, ...o.values }, got: Array.isArray(o.got) ? Object.fromEntries(o.got.map(id => [id, null])) : o.got ?? {} }; } catch { /* storage blocked or damaged: start fresh */ }
  return fresh();
}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* still works, just isn't remembered */ } };
const input = () => ({ settings: S.settings, values: S.values, loves: S.loves, bans: S.bans, month: parse(S.start).getMonth() + 1, first: (parse(S.start).getDay() + 6) % 7 });

/** Plans again. Kept meals stay; with `ids`, that exact week is rebuilt if it still can be. */
function replan(ids) {
  let p = ids && restore(input(), ids);
  if (p?.missing) p = planWeek({ ...input(), seed: S.seed, steps: 9000, keep: { ...ids, ...S.keep } });
  plan = p || planWeek({ ...input(), seed: S.seed, keep: S.keep });
  if (!plan.error) S.ids = plan.ids;
  // The yardstick for the sliders: the same person, planned on nutrition alone.
  const same = JSON.stringify([S.settings, S.loves, S.bans, S.seed, S.start]);
  if (same !== baseFor) { const b = planWeek({ ...input(), values: { climate: 0, cost: 0, time: 0, season: 0, shop: 0 }, seed: S.seed }); base = b.error ? null : b.stats; baseFor = same; }
  // Lists saved by older versions only remembered that a food was ticked: take that as today's amount.
  if (!plan.error) { const need = Object.fromEntries(shopping(plan).map(i => [i.id, i.g])); for (const id in S.got) S.got[id] ??= need[id] ?? 0; }
  save();
}
const snap = () => { undoState = JSON.stringify(S); };
function undo() { if (!undoState) return; S = JSON.parse(undoState); undoState = null; replan(S.ids); render(); toast(); }

/* ---------- Small pieces ---------- */
const ICON = { lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>' };
let toastTimer;
function toast(msg, canUndo) {
  clearTimeout(toastTimer);
  const box = $('#toast'); box.innerHTML = msg ? `<div>${msg}${canUndo ? `<button data-do="undo">${t.undo}</button>` : ''}</div>` : '';
  if (sheet.open) sheet.append(box); else document.body.append(box);
  if (msg) toastTimer = setTimeout(() => { box.innerHTML = ''; }, 7000);
}
const plain = id => name(FOODS[id]).replace(/,.*$/, '');
const clock = m => t.hours(Math.floor(m / 60), m % 60);
const dayDate = d => { const x = parse(S.start); x.setDate(x.getDate() + d); return x; };

/* ---------- Week ---------- */
const wide = matchMedia('(min-width:981px)'); let weighOpen = false; // on phones the sliders fold away so the food comes first
wide.addEventListener('change', () => render());
document.addEventListener('toggle', e => { if (e.target.closest?.('.weigh')) weighOpen = e.target.open; }, true);
function weekView() {
  if (plan.error) return `<div class="head"><h1>${t.errTitle}</h1><p class="lead">${t.err(t[plan.error])}</p><p><a class="btn" style="display:inline-block;text-decoration:none" href="#you">${t.toYou}</a></p></div>`;
  const st = plan.stats, short = shortList(), apart = apartList();
  const effects = { climate: [t.eClimate(num(st.climate, 1)), st.climate, base?.climate], cost: [t.eCost(num(Math.round(st.price / 10) * 10)), st.price, base?.price], time: [t.eTime(clock(st.minutes)), st.minutes, base?.minutes], season: [t.eSeason(num(Math.round(st.offSeason / 10) * 10)), st.offSeason, base?.offSeason], shop: [t.eShop(num(st.buys)), st.buys, base?.buys] };
  const diff = (a, b) => { if (!b) return ''; const p = Math.round((a / b - 1) * 100); return p ? ` (${p > 0 ? '+' : '−'}${Math.abs(p)}%)` : ''; };
  const snacks = plan.meals.filter(m => m.day === 0 && m.type === 's').length;
  return `<div class="week">
  <div class="head"><h1>${t.weekTitle(date(parse(S.start), { weekday: 'long', day: 'numeric', month: 'long' }))}</h1><p class="lead">${t.lead(num(st.plants), [short.length ? t.someShort(list(short.map(low))) : apart.length ? '' : t.allMet(st.nutrients.length), apart.length ? t.apart(list(apart.map(low))) : ''].filter(Boolean).join(' '))}</p></div>
  ${S.welcomed ? '' : `<div class="setup"><p><strong>${t.setup}</strong></p><button class="btn" data-do="setup">${t.setupBtn}</button><button class="quiet" data-do="welcomed">${t.setupClose}</button></div>`}
  <section class="weigh" aria-labelledby="mh"><button class="btn" data-do="new" id="new">${t.newWeek}</button><details ${wide.matches || weighOpen ? 'open' : ''}><summary><h2 id="mh">${t.matters}</h2></summary><div class="sliders"><p class="soft">${t.mattersHelp}</p>
    ${Object.keys(VALUES).map(k => `<div class="row"><label for="v-${k}">${t[k]} <span>${t.levels[S.values[k]]}</span></label><input type="range" id="v-${k}" min="0" max="3" step="1" value="${S.values[k]}" data-value="${k}" style="--p:${S.values[k] / 3 * 100}%" aria-valuetext="${t.levels[S.values[k]]}"><small class="soft">${effects[k][0]}${diff(effects[k][1], effects[k][2])}</small></div>`).join('')}
    <small class="soft">${t.vs} ${t.kept}</small></div></details></section>
  <div class="days" style="--n:${3 + snacks}">${Array.from({ length: 7 }, (_, d) => `<section class="day"><h2>${cap(date(dayDate(d), { weekday: 'long' }))}<small>${date(dayDate(d), { day: 'numeric', month: 'short' })}${iso(dayDate(d)) === iso(today()) ? `, ${t.today}` : ''}</small></h2><div class="meals">${plan.meals.filter(m => m.day === d).map(mealButton).join('')}</div></section>`).join('')}</div></div>`;
}
const mealButton = m => `<button class="meal${m.from ? ' rest' : ''}" data-meal="${m.key}">${plate(m.dish)}<span>${m.from ? `<small>${t[m.type]}</small><b>${t.leftover}</b><small>${m.dish[lang]}</small>` : `<small>${t[m.type]}${m.dish.min > 5 ? `, ${t.min(m.dish.min)}` : ''}</small><b>${m.dish[lang]}</b>`}</span>${!m.from && S.keep[m.key] ? `<span class="mark" role="img" aria-label="${t.keeping}">${ICON.lock}</span>` : ''}</button>`;
const low = k => t.n[k].replace(/^[A-ZÅÄÖ](?=[a-zåäö])/, c => c.toLowerCase());
// Reached means 100%, give or take rounding. Supplements never count as food.
const separate = k => (k === 'vitD' && S.settings.suppD) || (k === 'b12' && S.settings.suppB12), isShort = n => n.share < .995;
const shortList = () => plan.stats.nutrients.filter(n => isShort(n) && !separate(n.key)).map(n => n.key);
const apartList = () => plan.stats.nutrients.filter(n => isShort(n) && separate(n.key)).map(n => n.key);

/* ---------- One meal ---------- */
let openKey;
function openMeal(key) {
  const m = plan.meals.find(x => x.key === key); openKey = m.from ?? m.key;
  const meal = plan.meals.find(x => x.key === openKey), d = meal.dish, rest = plan.meals.find(x => x.from === openKey);
  const factor = (meal.scale + (rest?.scale ?? 0)) * S.settings.people, portions = S.settings.people * (rest ? 2 : 1);
  const need = needs(S.settings).floor, one = Object.fromEntries(NUTRIENTS.map(k => [k, 0]));
  for (const it of d.items) { const v = foodVector(it.id, it.g, it.raw, plan.ctx.month); NUTRIENTS.forEach((k, i) => one[k] += v[i] * meal.scale); }
  const best = Object.keys(need).map(k => [k, one[k] / need[k]]).sort((a, b) => b[1] - a[1]).slice(0, 5);
  const alts = alternatives(plan, openKey).slice(0, 6), steps = lang === 'sv' ? d.stepsSv : d.stepsEn;
  const btn = (act, on, a, b) => `<button class="quiet" data-do="${act}" aria-pressed="${on}">${on ? b : a}</button>`;
  sheet.innerHTML = `<div class="sheet"><button class="quiet x" data-do="close">${t.close}</button>
  <div class="side">${plate(d)}${btn('keep', !!S.keep[openKey], t.keep, t.keeping)}${btn('love', S.loves.includes(d.id), t.love, t.loving)}<button class="quiet" data-do="ban">${t.ban}</button></div>
  <div class="body"><div class="text"><h1 id="mt">${d[lang]}</h1><p class="soft">${t[meal.type]}, ${t.min(d.min)}</p></div>
    <section><h2>${t.amounts(portions)}</h2>${rest ? `<p>${t.double}</p>` : ''}
      <ul class="ing">${[...d.items].sort((a, b) => b.g - a.g).map(i => `<li><i style="background:${FOODS[i.id].color}"></i>${name(FOODS[i.id])}<span>${amount(FOODS[i.id], i.g * factor)}</span></li>`).join('')}</ul>
      ${d.changes.length ? `<p class="note">${d.changes.map(([a, b]) => t.swapped(plain(a), b && plain(b))).join('. ')}.</p>` : ''}</section>
    ${steps.length ? `<section><h2>${t.how}</h2><ol class="steps">${steps.map(s => `<li>${s}</li>`).join('')}</ol></section>` : ''}
    <section><h2>${t.gives}</h2><div>${best.map(([k, x]) => bar(t.n[k], `${num(x * 100)}%`, x, 1)).join('')}</div></section>
    <section><h2>${t.change}</h2><div class="alts">${alts.map(a => `<button data-swap="${a.dish.id}">${plate(a.dish)}<span><b>${a.dish[lang]}</b><small class="soft">${verdict(a)}, ${t.min(a.dish.min)}</small></span></button>`).join('')}</div></section>
  </div></div>`;
  sheet.setAttribute('aria-labelledby', 'mt');
  if (!sheet.open) sheet.showModal(); sheet.scrollTop = 0;
}
const verdict = a => { if (a.fits) return t.best; if (a.need <= plan.score.need + .04) return t.near; const [k, x] = a.drops[0]; return t.n[k] ? t.drop(t.n[k], Math.floor(x * 100)) : t.worse[k]; };
/** `line` is where the target sits; the bar runs to twice the target. */
const bar = (label, value, share, line, note = '', low = false) => `<div class="nut"><div>${label}<span>${value}</span></div><div class="track${low ? ' low' : ''}"><i style="width:${Math.min(100, share * 50)}%"></i>${line ? '<u style="left:50%"></u>' : ''}</div>${note ? `<small class="soft">${note}</small>` : ''}</div>`;

/* ---------- Shopping ---------- */
const HOME = STAPLES;
const ORDER = ['veg', 'bread', 'fridge', 'fish', 'meat', 'frozen', 'dry', 'home'];
const buys = () => { const by = {}; for (const i of shopping(plan)) (by[HOME.has(i.id) ? 'home' : FOODS[i.id].aisle] ??= []).push(i); return ORDER.filter(a => by[a]).map(a => [a, by[a].sort((x, y) => name(FOODS[x.id]).localeCompare(name(FOODS[y.id]), lang))]); };
const buyName = id => id === 'lemon' ? (lang === 'sv' ? 'Citron' : 'Lemons') : name(FOODS[id]);
// A tick remembers how much was bought. If the plan now needs clearly more, only the difference comes back.
const bought = i => S.got[i.id] !== undefined && i.g <= S.got[i.id] * 1.1;
const extra = i => { const had = S.got[i.id]; if (!had || bought(i)) return null; const share = 1 - had / i.g; return { ...i, g: i.g * share, bought: i.bought * share }; };
function buyAmount(i) {
  const f = FOODS[i.id], [u, w] = f.unit ?? [];
  if (i.id === 'lemon') return `${Math.ceil(i.g / 45 - .2)} ${t.u.st[0]}`.trim();
  if (i.id === 'garlic') { const n = Math.ceil(i.g / w - .2) || 1; return `${n} ${t.u.klyfta[n > 1 ? 1 : 0]}`; }
  if (u === 'st' && f.group !== 'potato') return `${Math.ceil(i.g / w - .2)} ${t.u.st[0]}`.trim();
  if (u === 'burk') return `${Math.ceil(i.g / w - .15)} ${t.u.burk[i.g / w > 1.15 ? 1 : 0]}`;
  if (f.group === 'dairyalt' || i.id === 'milk') return `${num(Math.max(.5, Math.ceil(i.g / 1030 * 2) / 2), 1)} l`;
  if (HOME.has(i.id)) return amount(f, i.g);
  const g = i.bought; return g >= 950 ? `${num(Math.ceil(g / 100) / 10, 1)} kg` : `${num(Math.max(10, Math.ceil(g / (g < 60 ? 5 : 10)) * (g < 60 ? 5 : 10)))} g`;
}
function shoppingView() {
  if (plan.error) return weekView();
  const all = buys(), left = all.filter(([a]) => a !== 'home').flatMap(x => x[1]).filter(i => !bought(i)).length;
  return `<h1>${t.shopTitle(S.settings.people)}</h1><p class="lead">${t.shopLead(num(Math.round(plan.stats.price * S.settings.people / 10) * 10))}</p>
  <div class="bar"><button class="btn" data-do="copy">${t.copy}</button><button class="quiet" data-do="clear">${t.clear}</button><span id="left">${left ? t.left(left) : t.allDone}</span></div>
  <div class="aisles">${all.map(([a, items]) => `<section><h2>${t.aisle[a]}</h2>${items.map(i => `<label><input type="checkbox" id="g-${i.id}" data-got="${i.id}" ${bought(i) ? 'checked' : ''}><span>${buyName(i.id)}</span><span>${extra(i) ? t.more(buyAmount(extra(i))) : buyAmount(i)}</span></label>`).join('')}</section>`).join('')}</div>`;
}

/* ---------- Nutrition ---------- */
const UNIT = { protein: ['g', 0], fibre: ['g', 0], pufa: ['g', 0], vitA: ['µg', 0], vitD: ['µg', 1], vitE: ['mg', 0], vitC: ['mg', 0], b1: ['mg', 1], b2: ['mg', 1], b3: ['mg', 0], b6: ['mg', 1], folate: ['µg', 0], b12: ['µg', 1], calcium: ['mg', 0], iron: ['mg', 0], zinc: ['mg', 0], magnesium: ['mg', 0], potassium: ['mg', 0], iodine: ['µg', 0], selenium: ['µg', 0], n3: ['g', 1] };
function energyBlock(st) {
  const about = x => num(Math.round(x / 50) * 50), need = plan.ctx.need.kcal, pct = x => Math.round(x * 100), keys = ['carb', 'fat', 'protein'];
  // Whole percentages that add up to 100: the largest share takes the rounding.
  const share = Object.fromEntries(keys.map(k => [k, pct(st.split[k])])); share[keys.reduce((a, k) => st.split[k] > st.split[a] ? k : a)] += 100 - keys.reduce((a, k) => a + share[k], 0);
  return `<section class="energy"><h2>${t.energyTitle}</h2><p>${about(st.kcal) === about(need) ? t.energyIs(about(need)) : t.energyDiffers(about(st.kcal), about(need))}</p><p class="soft">${t.energyNote}</p>
  <h3>${t.energyFrom}</h3><div class="split" aria-hidden="true">${keys.map(k => `<i class="${k}" style="width:${share[k]}%"></i>`).join('')}</div>
  <ul>${keys.map(k => `<li><i class="${k}"></i><b>${t.split[k]} ${share[k]}%</b><small class="soft">${t.advised(...RANGE[k].map(pct))}</small></li>`).join('')}</ul>
  <button class="quiet" data-do="energy">${t.hideEnergy}</button></section>`;
}
function nutritionView() {
  if (plan.error) return weekView();
  const st = plan.stats, ns = [...st.nutrients].sort((a, b) => a.share - b.share), short = shortList(), s = S.settings, animal = s.diet !== 'vegan';
  const lc = id => name(FOODS[id]).toLowerCase().replace(/,.*$/, '');
  const row = (k, got, target, text, atLeast) => bar(t[k], text, got / target, 1, '', atLeast ? got < target * .95 : got > target * 1.02);
  const apart = apartList(), reached = ns.filter(n => !isShort(n)).length;
  const bars = keys => ns.filter(n => keys(n.key)).map(n => { const [u, d] = UNIT[n.key]; return bar(t.n[n.key], `${num(n.got, d)} / ${num(n.need, d)} ${u}, ${num(n.share * 100)}%`, n.share, 1, t.mostly(list(sources(plan, n.key, 3).map(x => lc(x.id)))), isShort(n)); }).join('');
  return `<h1>${reached < ns.length ? t.nutTitleSome(reached, ns.length) : t.nutTitleAll(ns.length)}</h1><p class="lead">${t.nutLead} <a href="#about">${t.method}</a></p>
  ${S.energy ? energyBlock(st) : ''}<div class="cols"><div class="stack">
    ${short.length ? `<section><h2>${t.below}</h2>${bars(k => short.includes(k))}</section>` : ''}
    ${apart.length ? `<section><h2>${t.apartTitle}</h2><p class="soft">${t.apartHelp}</p>${bars(k => apart.includes(k))}</section>` : ''}
    <section><h2>${t.reached}</h2>${bars(k => !short.includes(k) && !apart.includes(k))}</section></div>
  <div class="stack">
    ${(short.some(k => ['iodine', 'selenium', 'vitD'].includes(k)) || (!animal && !s.suppB12) || short.includes('iron')) ? `<div class="note text">${short.includes('vitD') ? `<p>${t.tipD}</p>` : ''}${!animal && !s.suppB12 ? `<p>${t.tipB12}</p>` : ''}${short.includes('iodine') || short.includes('selenium') ? `<p>${t.tipIodine}</p>` : ''}${short.includes('iron') ? `<p>${t.tipIron}</p>` : ''}</div>` : ''}
    <section><h2>${t.pattern}</h2>
      ${row('veg', st.veg, 500, `${num(st.veg)} g ${t.perDay}, ${t.atLeast(500)}`, true)}${row('wholegrain', st.wholegrain, 90, `${num(st.wholegrain)} g ${t.perDay}, ${t.atLeast(90)}`, true)}
      ${plan.ctx.s.nutsOk ? row('nuts', st.nuts, 20, `${num(st.nuts)} g ${t.perDay}, ${t.atLeast(20)}`, true) : ''}${plan.ctx.s.fishOk ? row('fish', st.fish, 300, `${num(st.fish)} g ${t.perWeek}, ${t.atLeast(300)}`, true) : ''}
      ${s.diet === 'everything' ? row('red', st.red, 350, `${num(st.red)} g ${t.perWeek}, ${t.upTo(350)}`, false) : ''}</section>
    <section><h2>${t.limits}</h2>${row('salt', st.sodium, 2300, `${num(st.sodium * 2.5 / 1000, 1)} g, ${t.upTo(num(5.75, 2))}`, false)}${row('satE', st.satE, 10, `${num(st.satE)}% ${t.ofEnergy}, ${t.upTo(10)}`, false)}${row('freeSugarE', st.freeSugarE, 10, `${num(st.freeSugarE)}% ${t.ofEnergy}, ${t.upTo(10)}`, false)}</section>
    <section class="text"><h2>${t.notAssessed}</h2><p>${t.notAssessedText}</p></section>
    <section class="text"><h2>${t.notCounted}</h2><p>${t.notCountedText}</p><p>${t.notCounted2}</p></section>
  </div></div>`;
}

/* ---------- You ---------- */
function youView() {
  const s = S.settings;
  const radios = (key, opts, label) => `<div class="chips" role="radiogroup">${opts.map(o => `<label><input type="radio" name="${key}" id="${key}-${o}" value="${o}" ${String(s[key]) === String(o) ? 'checked' : ''}><span>${label(o)}</span></label>`).join('')}</div>`;
  const free = Object.keys(FOODS).filter(id => !s.avoid.includes(id) && allowed(id, s) && id !== 'salt').sort((a, b) => name(FOODS[a]).localeCompare(name(FOODS[b]), lang));
  const dishes = (ids, act) => `<div class="chips">${ids.map(id => NAMES[id] && `<button data-${act}="${id}" title="${t.restore}">${NAMES[id][lang]} ×</button>`).filter(Boolean).join('')}</div>`;
  return `<h1>${t.youTitle}</h1><p class="lead">${t.youLead}</p><form class="form" id="form">
  <fieldset><legend>${t.sex}</legend>${radios('sex', ['f', 'm'], o => t.sexes[o])}</fieldset>
  <fieldset><legend>${t.age}</legend>${radios('age', AGES, o => o.replace('-', '–'))}</fieldset>
  <fieldset><legend>${t.activity}</legend>${radios('activity', ACTIVITY, o => t.activities[o])}</fieldset>
  <fieldset><legend>${t.appetite}</legend>${radios('appetite', [0.9, 1, 1.1, 1.25], o => t.appetites[o])}<p class="soft">${S.energy ? t.energy(num(Math.round(needs(s).kcal / 50) * 50)) : t.energyPlain}</p></fieldset>
  <fieldset class="wide"><legend>${t.cook}</legend><div class="chips">${[0, 1, 2, 3, 4, 5, 6].map(d => `<label><input type="checkbox" name="cook" id="cook-${d}" value="${d}" ${s.cook.includes(d) ? 'checked' : ''}><span>${cap(date(new Date(2024, 0, d + 1), { weekday: 'long' }))}</span></label>`).join('')}</div><p class="soft">${t.cookHelp}</p></fieldset>
  <fieldset><legend>${t.people}</legend><div class="step"><button type="button" data-people="-1" aria-label="−1">−</button><output id="people">${s.people}</output><button type="button" data-people="1" aria-label="+1">+</button></div><p class="soft">${t.peopleHelp}</p></fieldset>
  <fieldset><legend>${t.leftover.split(' ')[0]}</legend><label class="switch"><input type="checkbox" name="leftovers" id="leftovers" ${s.leftovers ? 'checked' : ''}>${t.leftovers}</label></fieldset>
  <fieldset class="wide"><legend>${t.diet}</legend>${radios('diet', DIETS, o => t.diets[o])}</fieldset>
  <fieldset class="wide"><legend>${t.allergens}</legend><div class="chips">${ALLERGENS.map(a => `<label><input type="checkbox" name="allergens" id="al-${a}" value="${a}" ${s.allergens.includes(a) ? 'checked' : ''}><span>${t.al[a]}</span></label>`).join('')}</div><p class="soft">${t.allergenHelp}</p></fieldset>
  <fieldset><legend>${t.avoid}</legend><select id="avoid" aria-label="${t.avoidAdd}"><option value="">${t.avoidAdd}</option>${free.map(id => `<option value="${id}">${name(FOODS[id])}</option>`).join('')}</select><div class="chips">${s.avoid.filter(id => FOODS[id]).map(id => `<button type="button" data-unavoid="${id}" title="${t.restore}">${name(FOODS[id])} ×</button>`).join('')}</div></fieldset>
  <fieldset><legend>${t.supp}</legend><label class="switch"><input type="checkbox" name="suppD" id="suppD" ${s.suppD ? 'checked' : ''}>${t.suppD}</label><label class="switch"><input type="checkbox" name="suppB12" id="suppB12" ${s.suppB12 ? 'checked' : ''}>${t.suppB12}</label></fieldset>
  <fieldset><legend>${t.display}</legend><label class="switch"><input type="checkbox" id="energy" ${S.energy ? 'checked' : ''}>${t.showEnergy}</label></fieldset>
  ${S.loves.length ? `<fieldset class="wide"><legend>${t.loved}</legend>${dishes(S.loves, 'unlove').replaceAll('<button', '<button type="button"')}</fieldset>` : ''}
  ${S.bans.length ? `<fieldset class="wide"><legend>${t.hidden}</legend>${dishes(S.bans, 'unban').replaceAll('<button', '<button type="button"')}</fieldset>` : ''}
  <div class="wide note text"><h2>${t.notFor}</h2><p>${t.notForText}</p></div>
  <div class="wide"><button type="button" class="quiet" data-do="reset">${t.reset}</button></div></form>`;
}

/* ---------- Drawing and events ---------- */
const view = () => { const h = location.hash.slice(1); return VIEWS.includes(h) || h === 'about' ? h : 'week'; };
function render() {
  setLang(S.lang); document.documentElement.lang = lang; document.body.dataset.view = view();
  $('#skip').textContent = t.skip; $('#lang').textContent = t.other; $('#lang').lang = lang === 'sv' ? 'en' : 'sv';
  $('#nav').innerHTML = VIEWS.map(v => `<a href="#${v}" ${v === view() ? 'aria-current="page"' : ''}>${t[v]}</a>`).join('');
  const focus = document.activeElement?.id;
  main.innerHTML = { week: weekView, shopping: shoppingView, nutrition: nutritionView, you: youView, about: () => aboutView(lang, REPO) }[view()]();
  $('#foot').innerHTML = `<a href="#about" ${view() === 'about' ? 'aria-current="page"' : ''}>${t.about}</a><a href="${REPO}">${t.code}</a>`;
  if (focus && focus !== 'main') document.getElementById(focus)?.focus({ preventScroll: true });
}
const DO = {
  undo, close: () => sheet.close(),
  setup: () => { S.welcomed = true; save(); location.hash = 'you'; }, welcomed: () => { S.welcomed = true; save(); render(); },
  new: () => { snap(); S.seed = 1 + Math.random() * 1e6 | 0; S.start = iso(today()); S.got = {}; replan(); render(); toast(t.madeWeek, true); },
  keep: () => { if (S.keep[openKey]) delete S.keep[openKey]; else S.keep[openKey] = plan.ids[openKey]; save(); render(); openMeal(openKey); sheet.querySelector('[data-do=keep]').focus(); },
  love: () => { const id = plan.ids[openKey]; S.loves = S.loves.includes(id) ? S.loves.filter(x => x !== id) : [...S.loves, id]; replan(S.ids); render(); openMeal(openKey); sheet.querySelector('[data-do=love]').focus(); },
  ban: () => { snap(); const d = { id: plan.ids[openKey], ...NAMES[plan.ids[openKey]] }; S.bans.push(d.id); S.loves = S.loves.filter(x => x !== d.id); for (const k in S.keep) if (S.keep[k] === d.id) delete S.keep[k]; replan(S.ids); sheet.close(); render(); toast(t.banned(d[lang]), true); },
  copy: async () => { const text = buys().map(([a, items]) => `${t.aisle[a]}\n${items.filter(i => !bought(i)).map(i => `- ${buyName(i.id)}, ${buyAmount(extra(i) ?? i)}`).join('\n')}`).join('\n\n'); try { await navigator.clipboard.writeText(text); toast(t.copied); } catch { toast(t.copyFail); } },
  energy: () => { S.energy = false; save(); render(); toast(t.energyHidden); },
  clear: () => { S.got = {}; save(); render(); },
  reset: b => { if (b.dataset.sure) { try { localStorage.removeItem(KEY); } catch { /* nothing stored */ } const l = S.lang; S = fresh(); S.lang = l; replan(); location.hash = 'week'; render(); } else { b.dataset.sure = 1; b.textContent = t.resetAsk; } },
};
document.addEventListener('click', e => {
  if (e.target === sheet) return sheet.close();
  const b = e.target.closest('button'); if (!b) return;
  const d = b.dataset;
  if (d.do) DO[d.do](b);
  else if (d.meal) openMeal(d.meal);
  else if (d.swap) { snap(); S.ids = { ...plan.ids, [openKey]: d.swap }; if (S.keep[openKey]) S.keep[openKey] = d.swap; replan(S.ids); sheet.close(); render(); toast(t.swappedTo(plan.meals.find(m => m.dish.id === d.swap).dish[lang]), true); }
  else if (d.people) { S.settings.people = Math.min(12, Math.max(1, S.settings.people + +d.people)); $('#people').textContent = S.settings.people; replan(S.ids); }
  else if (d.unavoid) { S.settings.avoid = S.settings.avoid.filter(x => x !== d.unavoid); replan(S.ids); render(); }
  else if (d.unban) { S.bans = S.bans.filter(x => x !== d.unban); replan(S.ids); render(); }
  else if (d.unlove) { S.loves = S.loves.filter(x => x !== d.unlove); replan(S.ids); render(); }
  else if (b.id === 'lang') { S.lang = lang === 'sv' ? 'en' : 'sv'; save(); render(); }
});
document.addEventListener('input', e => { const k = e.target.dataset.value; if (k) { e.target.style.setProperty('--p', `${e.target.value / 3 * 100}%`); e.target.previousElementSibling.lastElementChild.textContent = t.levels[e.target.value]; } });
document.addEventListener('change', e => {
  const x = e.target, s = S.settings;
  if (x.dataset.value) { S.values[x.dataset.value] = +x.value; replan(); return render(); }
  if (x.dataset.got) { const id = x.dataset.got; if (x.checked) S.got[id] = shopping(plan).find(i => i.id === id).g; else delete S.got[id]; save(); return render(); }
  if (x.id === 'energy') { S.energy = x.checked; save(); return render(); }
  if (x.id === 'avoid') { if (x.value) s.avoid.push(x.value); }
  else if (x.name === 'allergens') s.allergens = [...document.querySelectorAll('[name=allergens]:checked')].map(i => i.value);
  else if (x.name === 'cook') s.cook = [...document.querySelectorAll('[name=cook]:checked')].map(i => +i.value);
  else if (x.type === 'checkbox') s[x.name] = x.checked;
  else if (x.type === 'radio') s[x.name] = x.name === 'appetite' ? +x.value : x.value;
  else return;
  S.welcomed = true; S.keep = Object.fromEntries(Object.entries(S.keep).filter(([k]) => plan.ids?.[k])); replan(); render();
});
document.addEventListener('submit', e => e.preventDefault());
sheet.addEventListener('close', () => { document.body.append($('#toast')); document.querySelector(`[data-meal="${openKey}"]`)?.focus({ preventScroll: true }); });
addEventListener('hashchange', () => { if (sheet.open) sheet.close(); render(); scrollTo(0, 0); main.focus({ preventScroll: true }); });

setLang(S.lang); replan(S.ids); render();
if ('serviceWorker' in navigator && isSecureContext) navigator.serviceWorker.register('sw.js').catch(() => {});
