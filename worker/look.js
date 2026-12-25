/* The order of one look-up: the shared shelf, the worldwide food list, the maker's page. The first list that holds is the result, nothing is ever guessed.
   A result carries the ingredient list and where it stands. Whether something is halal is decided on the page, by our own rules, never here and never by a model. */
import { DAYS, NEVER, TIME } from './limits.js';
import { heard, isEnglish, toEnglish } from './english.js';
import { NAME, address } from './world.js';

/* The day on a clock in New York, in plain numbers: asking the machine's own calendar costs twice the computing time one request may take here.
   Summer time runs from the second Sunday in March to the first Sunday in November, 2 o'clock. */
export function day(t) {
  const y = new Date(t).getUTCFullYear(), sunday = (month, nth) => { const first = new Date(Date.UTC(y, month, 1)).getUTCDay(); return Date.UTC(y, month, 1 + (7 - first) % 7 + 7 * (nth - 1)); };
  return new Date(t - (t >= sunday(2, 2) + 7 * 3600000 && t < sunday(10, 1) + 6 * 3600000 ? 4 : 5) * 3600000).toISOString().slice(0, 10);
}
const TONGUES = Object.fromEntries('de German,fr French,es Spanish,it Italian,pt Portuguese,nl Dutch,tr Turkish,pl Polish,cs Czech,sk Slovak,hu Hungarian,ro Romanian,bg Bulgarian,hr Croatian,sr Serbian,sl Slovenian,bs Bosnian,sq Albanian,el Greek,ru Russian,uk Ukrainian,sv Swedish,da Danish,nb Norwegian,no Norwegian,fi Finnish,et Estonian,lv Latvian,lt Lithuanian,is Icelandic,ar Arabic,he Hebrew,fa Persian,ur Urdu,hi Hindi,bn Bengali,ta Tamil,th Thai,vi Vietnamese,id Indonesian,ms Malay,ja Japanese,zh Chinese,ko Korean,ka Georgian,hy Armenian,az Azerbaijani,kk Kazakh,uz Uzbek'.split(',').map(x => x.split(' ')));
const tongue = lang => TONGUES[lang] || '';
export const busy = why => ({ status: 'busy', why });

/* ask: { id, code (13 digits or ''), name, world: may Open Food Facts be asked }
   tools: { shelf, world(code, ms), web(product, left) or null, ai, step, tell(result), note, now }
   tell gets the result once, as early as possible; the promise ends when everything is put away */
export async function look(ask, { shelf, world, web, ai, step, tell, note = () => {}, now = Date.now }) {
  const end = now() + TIME.all, left = ms => Math.max(0, Math.min(ms, end - now())), routes = [ask.code && ask.world && 'world', web && 'web'].filter(Boolean);
  if (NEVER.includes(ask.code)) return tell({ status: 'not_found' }, 'never');
  let turn;
  try { turn = await shelf.begin(ask.id, ask.code ? Number(ask.code) : 0, routes); } catch (e) { // without the shelf nothing is counted, so nobody is asked and nothing is spent: the phone asks the food list by itself
    note(`shelf: ${String(e && e.message).slice(0, 80)}`);
    return tell(ask.code && ask.world ? { status: 'self' } : busy('limit'), 'no shelf');
  }
  if (turn.kept) return tell(turn.kept, 'kept');
  if (turn.wait) { const r = await shelf.wait(ask.id, left(TIME.all)).catch(() => null); return tell(r || busy('time'), 'waited'); }

  const tried = [...turn.tried], found = (x, list, more, label, url) => ({ status: 'found', name: heard(x.name), brand: x.brand, ingredients: list, whole: more.whole === true, source: { label: more.from ? `${label}, translated from ${more.from}` : label, url }, readOn: day(now()) });
  let product = turn.product, result = null, how = '', days = 0, paid, open = false, unread = false;
  try {
    if (turn.world) { // Open Food Facts
      step('world');
      const w = await world(ask.code, left(TIME.world));
      if (w.state === 'down') open = true;
      else {
        tried.push('world');
        if (w.state === 'known') product = { name: w.name, brand: w.brand };
        if (w.list && w.english) { result = found(w, w.list, {}, NAME, address(ask.code)); how = 'world'; }
        else if (w.list) {
          step('reading');
          const e = await toEnglish(w.list, { ai, left, note });
          if (e.text) { result = found(w, e.text, { from: tongue(w.lang) || 'another language' }, NAME, address(ask.code)); how = 'world, translated'; }
          else if (e.why === 'busy') { tried.pop(); open = true; } else unread = true;
        }
      }
    } else if (routes.includes('world') && !tried.includes('world')) result = { status: 'self' }; // our share of questions for this minute is used up
    if (!result && open && !product) result = { status: 'self' }; // the food list did not answer us, perhaps it answers the phone
    if (!result && web) { // the maker's page
      const booked = await shelf.aside();
      if (!booked) { open = true; note('money: the day is used up'); }
      else {
        step('web');
        const w = await web({ code: ask.code, name: '', brand: '', ...product, typed: ask.name }, left);
        paid = { day: booked, dollars: w.paid.dollars < 0 ? null : w.paid.dollars, searches: w.paid.searches };
        if (w.state === 'busy') open = true;
        else {
          tried.push('web');
          if (w.state === 'found') {
            if (isEnglish(w.ingredients)) result = found(w, w.ingredients, { whole: true }, w.label, w.url);
            else { step('reading'); const e = await toEnglish(w.ingredients, { ai, left, note }); if (e.text) result = found(w, e.text, { whole: true, from: 'another language' }, w.label, w.url); else if (e.why === 'busy') { tried.pop(); open = true; } else unread = true; }
            if (result) how = `web, by ${w.by}`;
          }
        }
      }
    }
  } catch (e) { note(`look: ${String(e && e.message).slice(0, 120)}`); open = true; }
  const nothing = { status: 'not_found', ...(product ? { name: product.name, brand: product.brand } : {}) };
  if (!result) { result = open ? busy(end - now() < 400 ? 'time' : 'limit') : nothing; how = result.status; }
  tell(result, how || result.status);
  // what found nothing is kept too, with the routes that were tried: a route that opens later is still taken
  if (result.status === 'found') days = DAYS.found; else if (tried.length > turn.tried.length) days = unread ? DAYS.unread : DAYS.not_found;
  try { await shelf.finish(ask.id, { result, keep: result.status === 'found' ? result : nothing, tried, product, days, paid }); } catch (e) { note(`shelf: ${String(e && e.message).slice(0, 80)}`); }
}
