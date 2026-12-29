// Draws a meal as a flat plate in the manner of the DaMP logo: every wedge, disc and dot
// is an ingredient, sized by its weight and coloured like the food.
import { FOODS } from '../data/foods.js';
const P = (r, a) => `${(50 + r * Math.cos(a)).toFixed(1)} ${(50 + r * Math.sin(a)).toFixed(1)}`;
const hash = s => { let h = 7; for (const c of s) h = h * 31 + c.charCodeAt(0) | 0; return Math.abs(h); };

export function plate(dish) {
  const by = f => dish.items.map(i => ({ ...i, f: FOODS[i.id] })).filter(i => i.f.form === f).sort((a, b) => b.g - a.g);
  const bowl = dish.vessel === 'bowl', R = bowl ? 41 : 38, h = hash(dish.id);
  // Dry grains and pulses swell when cooked, so they get the room they take on the plate.
  const room = i => i.g * (['grain', 'legume'].includes(i.f.group) && i.g < 100 && !['bread', 'crisp', 'bread_gf', 'tofu', 'hummus'].includes(i.id) ? 2.5 : 1);
  const fields = by('field').sort((a, b) => room(b) - room(a)).slice(0, 6), sum = fields.reduce((a, i) => a + room(i), 0);
  let a = -Math.PI / 2 + (h % 4) * Math.PI / 2, out = '';
  for (const i of fields) {
    const b = a + Math.PI * 2 * room(i) / sum;
    out += fields.length === 1 ? `<circle cx="50" cy="50" r="${R}" fill="${i.f.color}"/>` : `<path d="M50 50L${P(R, a)}A${R} ${R} 0 ${b - a > Math.PI ? 1 : 0} 1 ${P(R, b)}Z" fill="${i.f.color}"/>`;
    a = b;
  }
  let k = h % 9;
  const next = far => { k++; // R2 sequence: evenly spread without visible spirals
    const u = (k * .7549) % 1, w = k * .5698 * 2 * Math.PI, r = far ? R * (.45 + .28 * u) : R * Math.sqrt(u) * .9; return [50 + r * Math.cos(w), 50 + r * Math.sin(w)].map(x => x.toFixed(1)); };
  const lone = !fields.length ? 1.45 : 1;
  for (const i of by('disc')) { const n = Math.min(5, Math.max(2, Math.round(i.g / 28))); for (let j = 0; j < n; j++) { const [x, y] = next(true); out += `<circle cx="${x}" cy="${y}" r="${7 * lone}" fill="${i.f.color}"/><circle cx="${x}" cy="${y}" r="${4.4 * lone}" fill="#fff" opacity=".28"/>`; } }
  for (const i of by('egg')) if (i.g > 30) { const n = Math.min(3, Math.round(i.g / 45)); for (let j = 0; j < n; j++) { const [x, y] = next(true); out += `<circle cx="${x}" cy="${y}" r="10.5" fill="#fffdf6"/><circle cx="${x}" cy="${y}" r="5" fill="${i.f.color}"/>`; } }
  for (const i of by('dot')) {
    const seed = i.f.group === 'seed', n = Math.min(22, Math.max(5, Math.round(seed ? i.g : i.g / 6))), r = (seed ? 1.5 : i.f.group === 'nut' ? 2.8 : 3) * (lone > 1 ? 1.2 : 1);
    for (let j = 0; j < n; j++) { const [x, y] = next(false); out += `<circle cx="${x}" cy="${y}" r="${r}" fill="${i.f.color}"/>`; }
  }
  for (const i of by('speck')) for (let j = 0; j < 7; j++) { const [x, y] = next(false); out += `<path d="M${x} ${y}q2.6 -2.6 5.2 0q-2.6 2.6 -5.2 0" fill="${i.f.color}"/>`; }
  return `<svg class="plate" viewBox="0 0 100 100" aria-hidden="true"><circle class="rim${bowl ? ' bowl' : ''}" cx="50" cy="50" r="48"/><circle class="well" cx="50" cy="50" r="${R}"/>${out}</svg>`;
}
