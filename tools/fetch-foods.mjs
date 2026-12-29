// Downloads the foods listed in tools/foods.txt from Livsmedelsverket's open API
// into tools/livsmedelsverket.json. Run it when the agency updates its database:
//   node tools/fetch-foods.mjs && node tools/build-foods.mjs && npm test
import { readFileSync, writeFileSync } from 'node:fs';
const here = new URL('.', import.meta.url), API = 'https://dataportal.livsmedelsverket.se/livsmedel/api/v1/livsmedel';
const ids = [...new Set(readFileSync(new URL('foods.txt', here), 'utf8').split('\n').filter(l => l.trim() && !l.startsWith('#')).map(l => l.split('|')[1]).filter(n => /^\d+$/.test(n)))];
const get = async url => { for (let i = 0; ; i++) { const r = await fetch(url); if (r.ok) return r.json(); if (i === 3) throw Error(`${r.status} ${url}`); await new Promise(f => setTimeout(f, 1000 * 2 ** i)); } };
const foods = {};
for (const id of ids) {
  const [food, values] = [await get(`${API}/${id}?sprak=1`), await get(`${API}/${id}/naringsvarden?sprak=1`)];
  foods[id] = { name: food.namn.trim(), version: food.version.slice(0, 10), type: food.livsmedelsTypId === 2 ? 'calculated' : 'analysed', values: Object.fromEntries(values.map(v => [v.euroFIRkod === 'ENERC' ? `ENERC_${v.enhet}` : v.euroFIRkod, v.varde])) };
}
writeFileSync(new URL('livsmedelsverket.json', here), `{\n "source": "Livsmedelsverket, Livsmedelsdatabasen, CC BY 4.0",\n "fetched": "${new Date().toISOString().slice(0, 10)}",\n "foods": {\n${Object.entries(foods).map(([k, v]) => `  "${k}": ${JSON.stringify(v)}`).join(',\n')}\n }\n}\n`);
console.log(ids.length, 'foods fetched');
