const T = {
en: {
  week:'Week', shopping:'Shopping', nutrition:'Nutrition', you:'You', skip:'Skip to content', other:'Svenska',
  weekTitle:d=>`Your week from ${d}`,
  lead:(p,n)=>`${p} different plants. ${n}`, allMet:n=>`By our estimate, the food reaches all ${n} recommended intakes on average.`, someShort:l=>`By our estimate, the food falls short on ${l}.`, apart:l=>`You take ${l} separately.`,
  matters:'What matters to you', mattersHelp:'Nutrition always comes first. These choose among weeks that meet it equally well.',
  climate:'Climate', cost:'Cost', time:'Less cooking', season:'In season', shop:'Short shopping list', levels:['Off','A little','Much','Most'],
  eClimate:v=>`${v} kg CO₂e a week`, eCost:v=>`food for about ${v} kr a week`, eTime:v=>`${v} of cooking a week`, eSeason:v=>`${v} g a day out of season`, eShop:v=>`${v} things to buy`,
  vs:'The percentages compare with a week planned with all five sliders off. Climate and cost are per person.',
  newWeek:'Suggest a new week', undo:'Undo', madeWeek:'New week suggested', kept:'Meals you keep stay when the week changes.',
  b:'Breakfast', l:'Lunch', d:'Dinner', s:'Snack', min:m=>`${m} min`, hours:(h,m)=>h?`${h} h ${m} min`:`${m} min`,
  leftover:'Leftovers from yesterday', today:'today',
  setup:'This week is planned for a woman of 25–50 with ordinary activity who eats everything and cooks three evenings.', setupBtn:'Make it fit you', setupClose:'It fits as it is',
  close:'Close', amounts:n=>`For ${n} ${n===1?'portion':'portions'}`, double:'Dinner today and an equal portion for lunch tomorrow. Chill the leftovers within two hours and heat them until steaming.',
  how:'How to make it', swapped:(a,b)=>b?`${b} instead of ${a.toLowerCase()}`:`Without ${a.toLowerCase()}`,
  gives:'One portion gives you', change:'Choose something else', best:'Nutrition stays as good', drop:(k,p)=>`${k} drops to ${p}%`, near:'Nutrition nearly as good', worse:{sodium:'More salt than advised',satE:'More saturated fat than advised',freeSugarE:'More free sugar than advised',carbE:'Carbohydrates outside the advised range',fatE:'Fat outside the advised range',pufaE:'Polyunsaturated fat outside the advised range',proteinE:'Protein outside the advised range',veg:'Fewer vegetables than advised',wholegrain:'Less wholegrain than advised',red:'More red meat than advised',nuts:'Fewer nuts than advised',fish:'Less fish than advised',energy:'Gives uneven portions'},
  keep:'Keep this meal', keeping:'Keeping this meal', love:'More of this', loving:'You like this', ban:'Never suggest this', banned:d=>`${d} won't be suggested again`, swappedTo:d=>`Changed to ${d}`,
  shopTitle:n=>n===1?'Shopping for one':`Shopping for ${n}`, shopLead:c=>`This is food for about ${c} kr, from rough prices. Expect to pay more at the till, since packages are often bigger than you need. Weights include peel and core.`, more:a=>`${a} more`, copy:'Copy list', copied:'List copied', copyFail:'Copying was blocked by the browser', left:n=>`${n} left to buy`, allDone:'Everything is ticked off', clear:'Untick all',
  aisle:{veg:'Fruit and vegetables',fish:'Fish counter',meat:'Meat',fridge:'Fridge',frozen:'Freezer',bread:'Bread',dry:'Dry goods and tins',home:'Check at home first'},
  nutTitleAll:n=>`The food reaches all ${n} recommended intakes`, nutTitleSome:(k,n)=>`The food reaches ${k} of ${n} recommended intakes`,
  below:'Below the recommendation', apartTitle:'You take separately', apartHelp:'The bars show what the food gives. DaMP doesn\'t know the dose of your supplement.', reached:'Reached through food', notAssessed:'Not assessed', notAssessedText:'DaMP doesn\'t look at vitamin K, biotin, pantothenic acid, choline, phosphorus, copper, manganese, molybdenum or fluoride. It can\'t see how well your body absorbs what you eat, your health or your medicines either.',
  nutLead:'Estimated average per day, compared with the Nordic Nutrition Recommendations 2023 for your age and sex. The line marks the recommended intake.',
  mostly:l=>`Mostly from ${l}`, limits:'Worth keeping low', pattern:'The food behind the numbers', upTo:v=>`up to ${v}`, atLeast:v=>`at least ${v}`,
  salt:'Salt', satE:'Saturated fat', freeSugarE:'Free sugar', ofEnergy:'of energy',
  veg:'Vegetables, fruit and berries', wholegrain:'Wholegrain', nuts:'Nuts', fish:'Fish', red:'Red meat', perDay:'a day', perWeek:'a week',
  tipD:'Vitamin D is hard to get from food alone, above all in the dark half of the year. Fatty fish and fortified milk help most. If you take a supplement, say so under You.',
  tipB12:'Vitamin B12 only occurs in animal foods and fortified ones. On a vegan diet, a supplement is needed.',
  tipIodine:'Iodine and selenium are hard to cover without fish and dairy. Iodised salt gives iodine. Swedish soil is poor in selenium, so ask a dietitian about supplements if you eat vegan long term.',
  tipIron:'Iron needs vary a lot. Vitamin C in the same meal helps the body absorb iron from plants.',
  notCounted:'What the numbers leave out',
  notCountedText:'The iodine figure assumes that you cook with iodised salt. Sea salt and most ready-made food are without it.',
  notCounted2:'Cooking losses are rounded averages, and real foods vary. Treat the figures as a good compass rather than a measurement.',
  youTitle:'Who eats?', youLead:'Everything you enter stays in this browser. Nothing is sent anywhere.',
  sex:'Recommendations for', sexes:{f:'Women',m:'Men'}, age:'Age', activity:'Daily life', activities:{low:'Mostly sitting',medium:'Ordinary',high:'Active'},
  cook:'Evenings I cook', cookHelp:'The other dinners take at most 15 minutes: rolls, wraps and salads. New to cooking? One or two evenings is a good start.', appetite:'Portions', appetites:{'0.9':'Smaller','1':'As calculated','1.1':'Larger','1.25':'Much larger'}, energy:k=>`${k} kcal a day. The recommendations assume an average body, so trust your hunger over the number.`,
  people:'People at the table', peopleHelp:'Everyone gets the same portion.', leftovers:'Cook double, and eat the rest for lunch the day after',
  diet:'I eat', diets:{everything:'Everything',pescetarian:'Fish and vegetarian',vegetarian:'Vegetarian',vegan:'Vegan'},
  allergens:'Allergies and intolerances', allergenHelp:'DaMP removes these foods or swaps them, also in the recipe steps. Brands vary, so always read the label too.',
  al:{gluten:'Gluten',milk:'Milk',egg:'Egg',fish:'Fish',shellfish:'Shellfish',nuts:'Nuts',peanut:'Peanut',soy:'Soy',sesame:'Sesame',celery:'Celery',mustard:'Mustard',sulphites:'Sulphites'},
  avoid:'Foods to leave out', avoidAdd:'Add a food', supp:'I take supplements with', suppD:'Vitamin D', suppB12:'Vitamin B12',
  hidden:'Dishes you never want', restore:'Allow again', loved:'Dishes you like',
  notFor:'Who DaMP is not for', notForText:'DaMP plans ordinary food for healthy adults. It isn\'t made for children, pregnancy or breastfeeding, and it doesn\'t replace advice from a doctor or dietitian if you have an illness or a difficult relationship with food. It never plans for weight loss.',
  errTitle:'No week fits these choices', err:t=>`There is no ${t.toLowerCase()} left with these allergies and exclusions. Allow a food or a dish again, and DaMP will plan the week.`, toYou:'Change my choices',
  reset:'Erase everything saved here', resetAsk:'Press again to erase', 
  energyTitle:'Energy', energyIs:k=>`The week gives about ${k} kcal a day, which is also the estimated need for your age, sex, activity and choice of portions.`, energyDiffers:(k,n)=>`The week gives about ${k} kcal a day. The estimated need for your age, sex, activity and choice of portions is about ${n} kcal.`,
  energyNote:'Needs differ between people and from day to day. Your hunger tells you more than this figure.', energyFrom:'Where the energy comes from', advised:(a,b)=>`advised ${a}–${b}%`, split:{carb:'Carbohydrates',fat:'Fat',protein:'Protein'},
  hideEnergy:'Hide energy figures', showEnergy:'Show energy figures', energyPlain:'Portions follow an estimate for your age, sex and activity. Trust your hunger over the estimate.', energyHidden:'Energy figures are hidden. You can show them again under You.', display:'Display',
  about:'About DaMP', code:'Source code', method:'How this is estimated',
  n:{protein:'Protein',fibre:'Fibre',pufa:'Polyunsaturated fat',vitA:'Vitamin A',vitD:'Vitamin D',vitE:'Vitamin E',vitC:'Vitamin C',b1:'Thiamin',b2:'Riboflavin',b3:'Niacin',b6:'Vitamin B6',folate:'Folate',b12:'Vitamin B12',calcium:'Calcium',iron:'Iron',zinc:'Zinc',magnesium:'Magnesium',potassium:'Potassium',iodine:'Iodine',selenium:'Selenium',n3:'Omega-3'},
  u:{st:['',''],skiva:['slice','slices'],klyfta:['clove','cloves'],burk:['tin','tins'],'tärning':['cube','cubes'],msk:['tbsp','tbsp'],tsk:['tsp','tsp'],dl:['dl','dl']}, and:'and',
},
sv: {
  week:'Veckan', shopping:'Handla', nutrition:'Näring', you:'Du', skip:'Hoppa till innehållet', other:'English',
  weekTitle:d=>`Din vecka från ${d}`,
  lead:(p,n)=>`${p} olika växter. ${n}`, allMet:n=>`Maten beräknas i snitt nå alla ${n} rekommenderade intag.`, someShort:l=>`Maten beräknas ge för lite ${l}.`, apart:l=>`Du tar ${l} separat.`,
  matters:'Vad är viktigt för dig?', mattersHelp:'Näringen går alltid först. Här väljer du bland veckor som klarar den lika bra.',
  climate:'Klimat', cost:'Kostnad', time:'Mindre matlagning', season:'I säsong', shop:'Kort inköpslista', levels:['Av','Lite','Mycket','Mest'],
  eClimate:v=>`${v} kg CO₂e i veckan`, eCost:v=>`mat för cirka ${v} kr i veckan`, eTime:v=>`${v} matlagning i veckan`, eSeason:v=>`${v} g om dagen utanför säsong`, eShop:v=>`${v} saker att köpa`,
  vs:'Procenten jämför med en vecka där alla fem reglagen är av. Klimat och kostnad gäller per person.',
  newWeek:'Föreslå en ny vecka', undo:'Ångra', madeWeek:'Ny vecka föreslagen', kept:'Måltider du behåller ligger kvar när veckan ändras.',
  b:'Frukost', l:'Lunch', d:'Middag', s:'Mellanmål', min:m=>`${m} min`, hours:(h,m)=>h?`${h} tim ${m} min`:`${m} min`,
  leftover:'Rester från i går', today:'i dag',
  setup:'Veckan är planerad för en kvinna på 25–50 år med vanlig aktivitet som äter allt och lagar mat tre kvällar.', setupBtn:'Anpassa efter dig', setupClose:'Den passar som den är',
  close:'Stäng', amounts:n=>`För ${n} ${n===1?'portion':'portioner'}`, double:'Middag i dag och en lika stor portion till lunch i morgon. Kyl resterna inom två timmar och värm dem rykande heta.',
  how:'Gör så här', swapped:(a,b)=>b?`${b} i stället för ${a.toLowerCase()}`:`Utan ${a.toLowerCase()}`,
  gives:'En portion ger dig', change:'Välj något annat', best:'Näringen förblir lika bra', drop:(k,p)=>`${k} sjunker till ${p} %`, near:'Näringen blir nästan lika bra', worse:{sodium:'Mer salt än kostråden',satE:'Mer mättat fett än kostråden',freeSugarE:'Mer fritt socker än kostråden',carbE:'Kolhydrater utanför rekommendationen',fatE:'Fett utanför rekommendationen',pufaE:'Fleromättat fett utanför rekommendationen',proteinE:'Protein utanför rekommendationen',veg:'Mindre grönsaker än kostråden',wholegrain:'Mindre fullkorn än kostråden',red:'Mer rött kött än kostråden',nuts:'Mindre nötter än kostråden',fish:'Mindre fisk än kostråden',energy:'Ger ojämna portioner'},
  keep:'Behåll måltiden', keeping:'Måltiden behålls', love:'Mer av det här', loving:'Du gillar det här', ban:'Föreslå aldrig det här', banned:d=>`${d} föreslås inte igen`, swappedTo:d=>`Bytt till ${d}`,
  shopTitle:n=>n===1?'Handla för en':`Handla för ${n}`, shopLead:c=>`Det här är mat för cirka ${c} kr, enligt grova priser. Räkna med att betala mer i kassan, eftersom förpackningarna ofta är större än du behöver. Vikterna är med skal och kärnhus.`, more:a=>`${a} till`, copy:'Kopiera listan', copied:'Listan är kopierad', copyFail:'Webbläsaren stoppade kopieringen', left:n=>`${n} kvar att köpa`, allDone:'Allt är avbockat', clear:'Avmarkera alla',
  aisle:{veg:'Frukt och grönt',fish:'Fisk',meat:'Kött',fridge:'Kyl',frozen:'Frys',bread:'Bröd',dry:'Torrvaror och konserver',home:'Kolla hemma först'},
  nutTitleAll:n=>`Maten når alla ${n} rekommenderade intag`, nutTitleSome:(k,n)=>`Maten når ${k} av ${n} rekommenderade intag`,
  below:'Under rekommendationen', apartTitle:'Du tar separat', apartHelp:'Staplarna visar vad maten ger. DaMP vet inte hur stor dos ditt tillskott har.', reached:'Nås genom maten', notAssessed:'Bedöms inte', notAssessedText:'DaMP tittar inte på vitamin K, biotin, pantotensyra, kolin, fosfor, koppar, mangan, molybden eller fluorid. Den kan inte heller se hur väl kroppen tar upp det du äter, din hälsa eller dina läkemedel.',
  nutLead:'Beräknat snitt per dag, jämfört med Nordiska näringsrekommendationer 2023 för din ålder och ditt kön. Strecket visar rekommenderat intag.',
  mostly:l=>`Mest från ${l}`, limits:'Bra att hålla nere', pattern:'Maten bakom siffrorna', upTo:v=>`högst ${v}`, atLeast:v=>`minst ${v}`,
  salt:'Salt', satE:'Mättat fett', freeSugarE:'Fritt socker', ofEnergy:'av energin',
  veg:'Grönsaker, frukt och bär', wholegrain:'Fullkorn', nuts:'Nötter', fish:'Fisk', red:'Rött kött', perDay:'om dagen', perWeek:'i veckan',
  tipD:'D-vitamin är svårt att få i sig från enbart mat, särskilt under den mörka delen av året. Fet fisk och berikad mjölk ger mest. Tar du tillskott kan du ange det under Du.',
  tipB12:'Vitamin B12 finns bara i animalisk och berikad mat. Den som äter veganskt behöver tillskott.',
  tipIodine:'Jod och selen är svåra att täcka utan fisk och mejeriprodukter. Salt med jod ger jod. Svensk jord är fattig på selen, så fråga en dietist om tillskott om du äter veganskt länge.',
  tipIron:'Järnbehovet varierar mycket. C-vitamin i samma måltid hjälper kroppen att ta upp järn från växter.',
  notCounted:'Vad siffrorna inte visar',
  notCountedText:'Siffran för jod förutsätter att du lagar mat med joderat salt. Havssalt och de flesta färdiga livsmedel är utan jod.',
  notCounted2:'Förluster vid tillagning är avrundade snitt, och riktig mat varierar. Se siffrorna som en bra kompass snarare än en mätning.',
  youTitle:'Vem äter?', youLead:'Allt du anger stannar i den här webbläsaren. Inget skickas någonstans.',
  sex:'Rekommendationer för', sexes:{f:'Kvinnor',m:'Män'}, age:'Ålder', activity:'Vardag', activities:{low:'Mest stillasittande',medium:'Vanlig',high:'Aktiv'},
  cook:'Kvällar jag lagar mat', cookHelp:'Övriga middagar tar högst 15 minuter: frallor, wraps och sallader. Ovan i köket? En eller två kvällar är en bra början.', appetite:'Portioner', appetites:{'0.9':'Mindre','1':'Som beräknat','1.1':'Större','1.25':'Mycket större'}, energy:k=>`${k} kcal om dagen. Rekommendationerna utgår från en genomsnittlig kropp, så lita mer på din hunger än på siffran.`,
  people:'Personer vid bordet', peopleHelp:'Alla får samma portion.', leftovers:'Laga dubbelt och ät resten till lunch dagen efter',
  diet:'Jag äter', diets:{everything:'Allt',pescetarian:'Fisk och vegetariskt',vegetarian:'Vegetariskt',vegan:'Veganskt'},
  allergens:'Allergier och intoleranser', allergenHelp:'DaMP tar bort eller byter ut de här livsmedlen, även i receptens steg. Märken varierar, så läs alltid förpackningen också.',
  al:{gluten:'Gluten',milk:'Mjölk',egg:'Ägg',fish:'Fisk',shellfish:'Skaldjur',nuts:'Nötter',peanut:'Jordnöt',soy:'Soja',sesame:'Sesam',celery:'Selleri',mustard:'Senap',sulphites:'Sulfit'},
  avoid:'Livsmedel att hoppa över', avoidAdd:'Lägg till livsmedel', supp:'Jag tar tillskott med', suppD:'D-vitamin', suppB12:'Vitamin B12',
  hidden:'Rätter du aldrig vill ha', restore:'Tillåt igen', loved:'Rätter du gillar',
  notFor:'Vem DaMP inte är till för', notForText:'DaMP planerar vanlig mat för friska vuxna. Den är inte gjord för barn, graviditet eller amning, och ersätter inte råd från läkare eller dietist om du har en sjukdom eller ett svårt förhållande till mat. Den planerar aldrig för viktnedgång.',
  errTitle:'Ingen vecka passar de här valen', err:t=>`Det finns ingen ${t.toLowerCase()} kvar med de här allergierna och undantagen. Tillåt ett livsmedel eller en rätt igen, så planerar DaMP veckan.`, toYou:'Ändra mina val',
  reset:'Radera allt som sparats här', resetAsk:'Tryck igen för att radera', 
  energyTitle:'Energi', energyIs:k=>`Veckan ger cirka ${k} kcal om dagen, vilket också är det uppskattade behovet för din ålder, ditt kön, din aktivitet och de portioner du valt.`, energyDiffers:(k,n)=>`Veckan ger cirka ${k} kcal om dagen. Det uppskattade behovet för din ålder, ditt kön, din aktivitet och de portioner du valt är cirka ${n} kcal.`,
  energyNote:'Behovet skiljer sig mellan människor och från dag till dag. Din hunger säger mer än den här siffran.', energyFrom:'Varifrån energin kommer', advised:(a,b)=>`rekommenderat ${a}–${b} %`, split:{carb:'Kolhydrater',fat:'Fett',protein:'Protein'},
  hideEnergy:'Dölj energisiffror', showEnergy:'Visa energisiffror', energyPlain:'Portionerna följer en uppskattning för din ålder, ditt kön och din aktivitet. Lita mer på din hunger än på uppskattningen.', energyHidden:'Energisiffrorna är dolda. Du kan visa dem igen under Du.', display:'Visning',
  about:'Om DaMP', code:'Källkod', method:'Så är det beräknat',
  n:{protein:'Protein',fibre:'Fibrer',pufa:'Fleromättat fett',vitA:'Vitamin A',vitD:'Vitamin D',vitE:'Vitamin E',vitC:'Vitamin C',b1:'Tiamin',b2:'Riboflavin',b3:'Niacin',b6:'Vitamin B6',folate:'Folat',b12:'Vitamin B12',calcium:'Kalcium',iron:'Järn',zinc:'Zink',magnesium:'Magnesium',potassium:'Kalium',iodine:'Jod',selenium:'Selen',n3:'Omega-3'},
  u:{st:['st','st'],skiva:['skiva','skivor'],klyfta:['klyfta','klyftor'],burk:['burk','burkar'],'tärning':['tärning','tärningar'],msk:['msk','msk'],tsk:['tsk','tsk'],dl:['dl','dl']}, and:'och',
} };
export let lang = 'en', t = T.en;
export function setLang(l) { lang = l === 'sv' ? 'sv' : 'en'; t = T[lang]; }
export const name = f => f[lang];
export const num = (x, d = 0) => new Intl.NumberFormat(lang === 'sv' ? 'sv-SE' : 'en-GB', { maximumFractionDigits: d }).format(x);
export const date = (d, o) => new Intl.DateTimeFormat(lang === 'sv' ? 'sv-SE' : 'en-GB', o).format(d);
export const list = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} ${t.and} ${a.at(-1)}`;
export const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
/** Grams as a cook would say it. */
export function amount(f, g) {
  const half = x => { const r = Math.max(.5, Math.round(x * 2) / 2), w = Math.floor(r); return [r, (w || '') + (r % 1 ? '½' : '')]; };
  // Very small amounts: Swedish has a 1 ml measure, English counts quarter teaspoons.
  const ml = g * ({ tsk: 5, msk: 15, dl: 100 }[f.unit?.[0]] ?? 0) / (f.unit?.[1] ?? 1);
  if (ml && ml < 4) return lang === 'sv' ? `${half(ml)[1]} krm` : `${['¼', '½', '¾'][Math.min(2, Math.max(0, Math.round(ml / 1.25) - 1))]} tsp`;
  const grams = `${num(g < 30 ? g : Math.round(g / 5) * 5)} g`;
  if (!f.unit) return grams;
  let [u, w] = f.unit;
  if (u === 'msk' && g / w < .75) { u = 'tsk'; w /= 3; }
  const [n, txt] = half(g / w), label = t.u[u][n > 1 ? 1 : 0];
  return `${txt}${label ? ' ' + label : ''}${u === 'msk' || u === 'tsk' ? '' : ` (${grams})`}`;
}
