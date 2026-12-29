// The About page: what DaMP is for, how it works, and what its numbers rest on.
import { FOODS, FETCHED, DISHES } from './model.js';
const SLV = 'https://www.livsmedelsverket.se/en/about-us/open-data/food-composition-data/', API = n => `https://dataportal.livsmedelsverket.se/livsmedel/api/v1/livsmedel/${n}/naringsvarden?sprak=`;
const NNR = 'https://pub.norden.org/nord2023-003/', RISE = 'https://ri.se/sv/media/906/download', USDA = 'https://fdc.nal.usda.gov/';
const a = (href, text) => `<a href="${href}">${text}</a>`, ul = items => `<ul>${items.map(x => `<li>${x}</li>`).join('')}</ul>`, sec = (h, ...body) => `<section><h2>${h}</h2>${body.join('')}</section>`, p = x => `<p>${x}</p>`;
const count = f => Object.values(FOODS).filter(f).length;

const TEXT = {
  en: repo => ({
    title: 'About DaMP',
    lead: 'DaMP, diet and meal planner, starts from what a body needs. After that, it lets you decide what matters.',
    parts: [
      [sec('What it is for', p('Deciding what to eat takes effort, and most tools make it a matter of counting calories. DaMP does the calculating so that you don\'t have to, and leaves the choices to you.'),
        ul(['Human needs come first.', 'Your values are weighed openly, and you see what each one changes.', 'You can swap, keep or refuse any meal. DaMP suggests, you decide.', 'It has no account, advertising or tracking, and it never plans for weight loss.'])),
      sec('How a week is made', ul([
        `Of ${DISHES.length} dishes, DaMP keeps those you can eat. It swaps or leaves out foods where that works, in the recipe steps too.`,
        'It then looks for a week that comes as close as possible to the recommended intakes, the limits for salt, sugar and saturated fat, the balance between carbohydrates, fat and protein, and the Nordic food guidelines.',
        'Only then do your sliders count. They choose among weeks that meet the goals equally well. If a goal can\'t be reached with the dishes that are left, DaMP gives almost no ground on it, and tells you how far the food gets.',
        'Portions are scaled so that each day gives the energy you need. A leftover lunch is as large as the dinner it came from.']))],
      [sec('How sure the numbers are', p('They are estimates for planning, not a measurement or a medical judgement.'),
        ul(['<strong>Nutrients:</strong> averages for each food from laboratory analyses and calculations. The real carrot varies.',
          '<strong>Cooking losses:</strong> rounded, cautious averages. Cooked food is counted as keeping 60% of its vitamin C and 70% of its folate, for example.',
          `<strong>Climate:</strong> ${count(f => f.climateSource === 'RISE')} of ${count(() => true)} foods use published Swedish figures. The rest are estimates from similar foods.`,
          '<strong>Prices and seasons:</strong> rough estimates by hand for Sweden in 2026. The cost is for the amount you eat, not for whole packages.',
          '<strong>Needs:</strong> recommendations for groups of healthy adults with an average body. Your own needs may differ.'])),
      sec('Who it is not for', p('DaMP is made for healthy adults. It is not made for children, pregnancy, breastfeeding or illness, and it doesn\'t replace a doctor or dietitian.'))],
      [sec('Sources', ul([
        `${a(SLV, 'Livsmedelsverket, the Swedish food composition database')}: nutrients for ${count(f => ['analysed', 'calculated'].includes(f.basis))} foods, CC BY 4.0, fetched ${FETCHED}.`,
        `${a(NNR, 'Nordic Nutrition Recommendations 2023')}: energy, recommended intakes, limits and food guidelines.`,
        `${a(RISE, 'RISE Öppna listan')}, version 1.7 from 2020: climate figures.`,
        `${a(USDA, 'USDA National Nutrient Database SR28')}: five seasonings that the Swedish database lacks.`,
        'Pea drink uses typical values from the package.'])),
      sec('Privacy and code', p('Everything you enter stays in your browser. The page contacts no other sites, and it works without a connection once you have opened it.'),
        p(`The source code is on ${a(repo, 'GitHub')}. Something wrong, or a dish that didn't work? ${a(`${repo}/issues`, 'Report it there')}. DaMP is made by Björn Kenneth Holmström together with AI assistants.`))],
    ],
    table: 'All foods, with source, climate and price', head: ['Food', 'Nutrients', 'kg CO₂e/kg', 'Climate source', 'kr/kg'],
    basis: { analysed: 'Analysed', calculated: 'Calculated', usda: 'USDA', label: 'Package' }, src: { RISE: 'RISE', estimate: 'Estimate' }, note: 'Analysed and calculated are the food agency\'s own labels for each food. The links open its raw data.',
  }),
  sv: repo => ({
    title: 'Om DaMP',
    lead: 'DaMP, diet and meal planner, utgår från vad en kropp behöver. Sedan får du bestämma vad som är viktigt.',
    parts: [
      [sec('Vad den är till för', p('Det tar kraft att bestämma vad man ska äta, och de flesta verktyg gör det till en fråga om att räkna kalorier. DaMP räknar så att du slipper, och lämnar valen till dig.'),
        ul(['Mänskliga behov går först.', 'Dina värderingar vägs öppet, och du ser vad var och en av dem ändrar.', 'Du kan byta, behålla eller säga nej till varje måltid. DaMP föreslår, du bestämmer.', 'Den har inget konto, ingen reklam och ingen spårning, och den planerar aldrig för viktnedgång.'])),
      sec('Så blir en vecka till', ul([
        `Av ${DISHES.length} rätter behåller DaMP dem du kan äta. Livsmedel byts ut eller utelämnas där det går, även i receptens steg.`,
        'Sedan söker den en vecka som kommer så nära som möjligt de rekommenderade intagen, gränserna för salt, socker och mättat fett, balansen mellan kolhydrater, fett och protein samt de nordiska kostråden.',
        'Först därefter räknas dina reglage. De väljer bland veckor som når målen lika bra. Om ett mål inte går att nå med rätterna som finns kvar ger DaMP nästan inte efter alls, och berättar hur långt maten räcker.',
        'Portionerna anpassas så att varje dag ger den energi du behöver. En lunch av rester är lika stor som middagen den kom från.']))],
      [sec('Hur säkra siffrorna är', p('De är uppskattningar för planering, inte en mätning eller en medicinsk bedömning.'),
        ul(['<strong>Näring:</strong> medelvärden för varje livsmedel från laboratorieanalyser och beräkningar. Den verkliga moroten varierar.',
          '<strong>Förluster vid tillagning:</strong> avrundade och försiktiga snitt. Tillagad mat räknas till exempel behålla 60 % av sitt C-vitamin och 70 % av sitt folat.',
          `<strong>Klimat:</strong> ${count(f => f.climateSource === 'RISE')} av ${count(() => true)} livsmedel har publicerade svenska siffror. Resten är uppskattningar utifrån liknande livsmedel.`,
          '<strong>Priser och säsonger:</strong> grova uppskattningar för hand, för Sverige 2026. Kostnaden gäller mängden du äter, inte hela förpackningar.',
          '<strong>Behov:</strong> rekommendationer för grupper av friska vuxna med en genomsnittlig kropp. Dina egna behov kan skilja sig.'])),
      sec('Vem den inte är till för', p('DaMP är gjord för friska vuxna. Den är inte gjord för barn, graviditet, amning eller sjukdom, och ersätter inte läkare eller dietist.'))],
      [sec('Källor', ul([
        `${a(SLV, 'Livsmedelsverkets livsmedelsdatabas')}: näring för ${count(f => ['analysed', 'calculated'].includes(f.basis))} livsmedel, CC BY 4.0, hämtad ${FETCHED}.`,
        `${a(NNR, 'Nordiska näringsrekommendationer 2023')}: energi, rekommenderade intag, gränser och kostråd.`,
        `${a(RISE, 'RISE Öppna listan')}, version 1.7 från 2020: klimatsiffror.`,
        `${a(USDA, 'USDA National Nutrient Database SR28')}: fem smaksättare som saknas i den svenska databasen.`,
        'Ärtdryck har typiska värden från förpackningen.'])),
      sec('Integritet och kod', p('Allt du anger stannar i din webbläsare. Sidan kontaktar inga andra webbplatser, och fungerar utan uppkoppling när du väl har öppnat den.'),
        p(`Källkoden finns på ${a(repo, 'GitHub')}. Är något fel, eller blev en rätt inte bra? ${a(`${repo}/issues`, 'Berätta det där')}. DaMP är gjord av Björn Kenneth Holmström tillsammans med AI-assistenter.`))],
    ],
    table: 'Alla livsmedel, med källa, klimat och pris', head: ['Livsmedel', 'Näring', 'kg CO₂e/kg', 'Klimatkälla', 'kr/kg'],
    basis: { analysed: 'Analyserat', calculated: 'Beräknat', usda: 'USDA', label: 'Förpackning' }, src: { RISE: 'RISE', estimate: 'Uppskattning' }, note: 'Analyserat och beräknat är Livsmedelsverkets egna beteckningar för varje livsmedel. Länkarna öppnar deras rådata.',
  }),
};

export function aboutView(lang, repo) {
  const t = TEXT[lang](repo), n = new Intl.NumberFormat(lang === 'sv' ? 'sv-SE' : 'en-GB');
  const rows = Object.values(FOODS).sort((x, y) => x[lang].localeCompare(y[lang], lang)).map(f => `<tr><td>${f[lang]}</td><td>${/^\d+$/.test(f.ref) ? a(API(f.ref) + (lang === 'sv' ? 1 : 2), `${t.basis[f.basis]}, ${f.ref}`) : t.basis[f.basis]}</td><td class="r">${n.format(f.climate)}</td><td>${t.src[f.climateSource]}</td><td class="r">${n.format(f.price)}</td></tr>`).join('');
  return `<h1>${t.title}</h1><p class="lead">${t.lead}</p><div class="prose">${t.parts.map(x => `<div class="pair">${x.join('')}</div>`).join('')}
  <details class="table"><summary>${t.table}</summary><p class="soft">${t.note}</p><div class="scroll" tabindex="0"><table><thead><tr>${t.head.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div></details></div>`;
}
