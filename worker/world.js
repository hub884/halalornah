/* Open Food Facts, the worldwide food list that people fill in by hand: one question for exactly this product number. */
import { garbled, isEnglish, lost, noNotes, oneLine, parts, tidy } from './english.js';

const TONGUES = 'en de fr es it pt nl tr pl cs sk hu ro bg hr sr sl bs sq el ru uk sv da nb no fi et lv lt is ar he fa ur hi bn ta th vi id ms ja zh ko ka hy az kk uz'.split(' ');
const FIELDS = ['code', 'lang', 'product_name', 'product_name_en', 'brands', 'ingredients_text', ...TONGUES.map(t => `ingredients_text_${t}`)].join(',');
export const NAME = 'Open Food Facts';
export const address = code => `https://world.openfoodfacts.org/product/${short(code)}`;
const short = code => (/^00000\d{8}$/.test(code) ? code.slice(5) : code); // the short number on small packs is stored short
export const isCut = s => /(?:\.\.\.|\u2026|[,;:(\u3001]|\b(?:read|see|show) more)\s*$/i.test(s.trim());

/* { state: 'down' } no answer · { state: 'unknown' } nobody has typed it in · { state: 'known', name, brand, list, lang, english }
   list is '' when the product is known without a usable list; english says whether list can go to our rules as it is */
export async function world(code, { fetch, ms }) {
  let p;
  const stop = new AbortController(), clock = setTimeout(() => stop.abort(), ms);
  try {
    const r = await fetch(`https://world.openfoodfacts.org/api/v2/product/${short(code)}.json?fields=${FIELDS}`, { signal: stop.signal, headers: { 'user-agent': 'HalalOrNah/1.0 (https://halalornah.com)', accept: 'application/json' } });
    if (r.status === 404) return { state: 'unknown' };
    if (!r.ok) return { state: 'down' };
    p = (await r.json()).product;
  } catch (e) { return { state: 'down' }; } finally { clearTimeout(clock); }
  if (!p || (p.code && Number(p.code) !== Number(code))) return { state: 'unknown' };
  return { state: 'known', ...choose(p) };
}

export function choose(p) {
  const name = oneLine(p.product_name_en || p.product_name).slice(0, 120), brand = oneLine(String(p.brands || '').split(',')[0]).slice(0, 60), main = /^[a-z]{2}$/.test(p.lang || '') ? p.lang : '';
  const every = [['en', p.ingredients_text_en], [main, p.ingredients_text], ...TONGUES.slice(1).map(t => [t, p[`ingredients_text_${t}`]])].filter(x => x[1] && String(x[1]).trim().length > 2)
    .flatMap(([lang, t]) => parts(String(t).slice(0, 6000)).slice(0, 4).filter(list => !isCut(list)).map(list => ({ lang, list: noNotes(list) }))).filter(x => x.list);
  const misread = every.some(x => /[\u2600-\u27bf]/.test(x.list) || (isEnglish(x.list) && garbled(x.list))), texts = misread ? [] : every; // one garbled reading of a pack: nothing else in the same entry is trusted, in no language
  const foreign = texts.filter(x => !isEnglish(x.list)), pack = foreign.find(x => x.lang === main) || foreign[0];
  // an English list that leaves out a word the pack's own list has is not believed: then the pack's own list is translated
  const good = texts.find(x => isEnglish(x.list) && !(pack && lost(pack.list, x.list)));
  const best = good || pack;
  return { name, brand, list: best ? tidy(best.list) : '', lang: best ? best.lang : '', english: !!good };
}
