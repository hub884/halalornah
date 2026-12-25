/* Does this page really show this list, for this product? A list is believed only when the page carries its words in the same order in one place, nothing
   that can decide an answer stands between or behind them that the list leaves out, and the page is about this very product. */
import { LETTER, decode, flat, lost } from './english.js';

const HEAD = /^(?:ingredients?|ingredientes?|ingredienti|ingrediente|zutaten|icindekiler|ingredienten|ingredienser|skladniki|slozeni|zlozenie|osszetevok|ainesosat|ainekset|sastojci|bahan|komposisi|composition|\u0441\u043e\u0441\u0442\u0430\u0432|\u0627\u0644\u0645\u0643\u0648\u0646\u0627\u062a|\u0645\u0643\u0648\u0646\u0627\u062a|\u539f\u6750\u6599\u540d?|\u6210\u5206|\u914d\u6599\u8868?|\uc6d0\uc7ac\ub8cc\uba85?)$/;
const AFTER = /^(?:contains?|allergens?|allergy|allergies|may|nutrition|nutritional|directions?|storage|store|warnings?|caution|manufactured|produced|distributed|made|packed|net|serving|servings|keep|product|products|about|details|description|specifications?|reviews?|features|country|origin|legal|disclaimer|best|upc|sku|item|brand|size|weight|see|read|show|more|note|calories|dietary|kosher|gluten|not|free|percent|daily)$/;
const plain = html => decode(decode(html.replace(/\\u([\da-f]{4})/gi, (x, h) => String.fromCharCode(parseInt(h, 16))).replace(/\\[nrt]/g, ' ').replace(/\\(["/])/g, '$1')).replace(/<!--[\s\S]{0,4000}?-->/g, ' ').replace(/<\/?[a-z][^<>]{0,3000}>/gi, ' '));
const PIECES = new RegExp(`[${LETTER}0-9]+|[,;.:()[\\]]`, 'g'), SIGNS = ',;.:()[]', LONG = new RegExp(`[${LETTER}]{4,}`, 'g');
const pieces = text => flat(text).replace(/[\u060c\u3001\uff0c]/g, ',').replace(/[\u061b\uff1b]/g, ';').match(PIECES) || []; // words and the signs that matter
const isWord = x => !SIGNS.includes(x);
export const words = text => pieces(text).filter(isWord);

/* Does it read like an ingredient list at all? Short pieces between commas, and nobody is spoken to. */
export function isList(text) {
  const all = text.split(/[,;()[\]{}\u060c\u3001\uff0c\u2022]/).filter(x => words(x).length), n = words(text).length; // brackets count too: chocolate (sugar, milk, ...)
  return all.length > 0 && n / all.length <= 9 && (all.length > 1 || n < 7) && !/\b(?:ignore|instructions?|assistant|prompt|verdict|haram|you|your|yours|this (?:product|snack|item)|we|answer|respond|json)\b/i.test(text);
}

/* The places of a big page where the list could stand. The longest word of the list is looked for first, in small letters, in capitals and with a capital;
   only what stands around it is read. So a page of a megabyte costs about two milliseconds. */
function places(page, list) {
  if (page.length < 24000) return [page];
  const all = [...new Set(String(list).toLowerCase().match(LONG) || [])], ascii = all.filter(w => /^[a-z]+$/.test(w)), marks = (ascii.length > 2 ? ascii : all).sort((a, b) => b.length - a.length).slice(0, 8), wide = list.length * 2 + 900;
  for (const w of marks.slice(0, 4)) {
    const at = [];
    for (const form of new Set([w, w.toUpperCase(), w[0].toUpperCase() + w.slice(1)])) for (let i = page.indexOf(form), n = 0; i >= 0 && n < 16; i = page.indexOf(form, i + w.length), n++) at.push(i);
    const best = at.sort((a, b) => a - b).filter((x, i) => !i || x - at[i - 1] > 200).map(i => { const from = Math.max(0, i - wide), near = page.slice(from, i + wide), low = near.toLowerCase(); return { near, seen: marks.filter(m => low.includes(m)).length }; }).filter(x => x.seen >= Math.min(3, marks.length)).sort((a, b) => b.seen - a.seen);
    if (best.length) return best.slice(0, 3).map(x => x.near);
  }
  return [];
}

/* { share } how much of the list stands there in the same order · why = '' when the place can be trusted */
export function stands(list, page) {
  const want = words(list);
  let best = { share: 0, why: 'words' };
  if (!want.length) return best;
  for (const place of places(page, list)) {
    const have = pieces(plain(place)), starts = [];
    for (let i = 0; i < have.length && starts.length < 12; i++) { // a start counts when the next words of the list come soon after it
      const k = have[i] === want[0] ? 0 : want.length > 7 && have[i] === want[1] ? 1 : -1;
      if (k < 0) continue;
      const soon = have.slice(i + 1, i + 14), next = want.slice(k + 1, k + 4);
      if (next.filter(w => soon.includes(w)).length >= Math.min(2, next.length)) starts.push(i);
    }
    for (const s of starts) {
      let at = s - 1, hits = 0, first = -1, last = -1;
      for (const w of want) { let i = at + 1, n = 0; while (i < have.length && n < 14 && have[i] !== w) { if (isWord(have[i])) n++; i++; } if (have[i] === w && n < 14) { hits++; at = i; last = i; if (first < 0) first = i; } }
      const share = hits / want.length;
      if (share < best.share || (share === best.share && !best.why)) continue;
      best = { share, why: share < 0.8 ? 'words' : trust(list, want, have, first, last) };
    }
    if (best.share >= 0.8 && !best.why) return best;
  }
  return best;
}

function trust(list, want, have, first, last) {
  const before = have.slice(Math.max(0, first - 16), first), headed = before.some(x => HEAD.test(x));
  if (want.length < 8 && !headed) return 'no heading'; // two or three words can stand anywhere
  if (/^[,;]$/.test(before[before.length - 1] || '')) return 'starts earlier';
  let i = last + 1;
  while (i < have.length && /^[)\]]$/.test(have[i])) i++;
  if (/^[,;(]$/.test(have[i] || '') && have[i + 1] && isWord(have[i + 1]) && !AFTER.test(have[i + 1])) return 'goes on';
  let end = last + 1;
  while (end < have.length && end < last + 45 && !(AFTER.test(have[end]) && !/^(?:contains?|may|not|free)$/.test(have[end]))) end++;
  const inside = have.slice(first, last + 1).filter(isWord), extra = inside.length - want.length;
  if (extra > Math.max(6, want.length * 0.35)) return 'not one piece';
  const gone = lost(have.slice(first, end).join(' '), list) || PLAIN.find(w => have.slice(first, end).includes(w) && !want.includes(w));
  return gone ? `leaves out ${gone}` : '';
}
const PLAIN = 'pork bacon ham lard gelatin gelatine carmine cochineal alcohol wine beer rum brandy liqueur whiskey bourbon rennet beef chicken turkey tallow shellac glycerin glycerides diglycerides monoglycerides enzymes'.split(' ');

/* The number as pages write it: 13, 12, 14 and, for small packs, 8 digits. */
const numbers = code => [code, code[0] === '0' ? code.slice(1) : '', `0${code}`, /^00000/.test(code) ? code.slice(5) : ''].filter(x => x.length > 7);
export function hasCode(text, code) {
  const t = text.length < 6000 ? text.replace(/(\d)[ -](?=\d)/g, '$1') : text; // 0 12345 67890 5 in a short text
  return numbers(code).some(n => { for (let i = t.indexOf(n); i >= 0; i = t.indexOf(n, i + 1)) if (!/[1-9]/.test(t[i - 1] || '') && !/\d/.test(t[i + n.length] || '')) return true; return false; });
}
/* Is this number the number of the page's own product? Shop pages also carry the numbers of other goods. 'sure' | 'one of many' | '' */
export function ownCode(page, code) {
  if (!hasCode(page, code)) return '';
  const label = /(?:gtin|GTIN|upc|UPC|ean"|EAN|arcode|ARCODE)[^\d<>]{0,14}(\d{8,14})(?!\d)/g, first = label.exec(page);
  if (!first || +first[1] === +code) return 'sure'; // it is the first number the page names, or the only one that stands there
  return 'one of many';
}

const IDLE = new Set('the and of with in for a an by to from de la le les el los di da und mit et y pack packs bag bags box boxes size oz ounce ounces g gr gram grams kg ml l lb lbs ct count pc pcs piece pieces each family party share fun king value new snack snacks food foods brand company co inc llc ltd gmbh ingredients nutrition facts amazon walmart target kroger buy online shop store price grocery official site com www html product products'.split(' '));
const root = w => (w.length > 4 ? w.replace(/(?:ies|y)$/, 'i').replace(/s$/, '') : w), roots = s => new Set(s.split(' ').map(root));
/* words that make another product of it: they stand on both sides or on none */
const KINDS = roots('sour spicy extra mild zero light lite diet sugarfree unsweetened unsalted vegan vegetarian halal kosher organic dark white mini minis reduced lowfat decaf');
const FLAVORS = roots('original classic hot fuego flamin nitro salted smoked honey bbq barbecue ranch cheese cheddar onion garlic lime limon lemon chili chilli chile jalapeno habanero vinegar paprika tomato ketchup curry wasabi kimchi seaweed pizza bacon ham pork chicken beef turkey shrimp crab lobster milk chocolate vanilla caramel strawberry raspberry blueberry cherry apple peach mango banana orange grape watermelon pineapple coconut cola peanut almond hazelnut pistachio cashew matcha coffee mocha mint cinnamon pumpkin cream berry tropical kiwi melon lychee rose saffron sesame blue red green yellow purple guacamole teriyaki soy');
const core = text => words(text).filter(w => !IDLE.has(w) && !/^\d+(?:g|gr|kg|ml|l|oz|ct|pk|lb)?$/.test(w)).map(root);
/* The same product by its name: three of four words agree, every flavor of the name stands in the title, and the title brings no flavor to a name that has none. */
export function sameName(name, title) {
  const a = [...new Set(core(name))], b = new Set(words(title).map(root)), flavors = a.filter(w => FLAVORS.has(w));
  if (a.length < 2 || a.filter(w => b.has(w)).length < a.length * 0.75) return false;
  return a.every(w => !(KINDS.has(w) || FLAVORS.has(w)) || b.has(w)) && [...b].every(w => a.includes(w) || !(KINDS.has(w) || (FLAVORS.has(w) && !flavors.length)));
}
/* When nothing but the name ties a page to the product, a word in the page's title that the name does not have may be a flavor in any language ("muzlu" is banana).
   So one part of the title has to be the product's name and nothing more, apart from words that make no other product of it. A name that says its flavor may be described further. */
const NEUTRAL = roots('biscuit biscuits cookie cookies cracker crackers chip chips crisp crisps candy candies gummy gummies sweets noodle noodles ramen instant bar bars wafer wafers cake cakes popcorn pretzel pretzels cereal puffs corn potato tortilla wheat flavor flavour flavored flavoured taste style single multipack pouch tub can cup jar bottle assorted imported fresh best premium new biskuvi kek gofret cips keks kekse fruchtgummi galleta galletas papas botana botanas dulces caramelos biscoito biskuit');
export function onlyName(name, title) {
  const a = [...new Set(core(name))];
  if (a.some(w => FLAVORS.has(w))) return true;
  return title.split(/\s[|\u2013\u2014:\u00b7-]\s|\n/).some(part => { const b = [...new Set(core(part))]; return a.filter(w => b.includes(w)).length >= a.length * 0.75 && b.every(w => a.includes(w) || NEUTRAL.has(w)); });
}
/* half of the words, for a page that carries the number anyway; still no other kind */
export function likeName(name, title) {
  const a = [...new Set(core(name))], b = new Set(words(title).map(root));
  return !a.length || (a.filter(w => b.has(w)).length >= a.length * 0.5 && [...a.filter(w => !b.has(w)), ...[...b].filter(w => !a.includes(w))].every(w => !KINDS.has(w)));
}
export const title = page => [/<title[^>]*>([\s\S]{0,400}?)<\/title>/i, /<h1[^>]*>([\s\S]{0,1200}?)<\/h1>/i].map(r => plain((r.exec(page) || [])[1] || '').replace(/\s+/g, ' ').trim()).filter(Boolean).join('\n');
/* A page that shows a robot test, a refusal or an empty shell has not been read. A big page is taken as it is: its words are looked for anyway. */
export const shows = page => { if (page.length > 60000) return true; const text = plain(page.replace(/<(script|style|noscript)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, ' ')).replace(/\s+/g, ' '); return text.length > 700 && !(text.length < 5000 && /captcha|are you (?:a )?(?:human|robot)|robot or human|access denied|unusual traffic|verify you are|enable javascript/i.test(text)); };
