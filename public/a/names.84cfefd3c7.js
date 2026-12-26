export const makeSuggest = plain => {
const suggest = (() => {
const OWN = {"v": "4d234a"}; // null, or { v }: which edition
const START = 32, MARK = 26, NAME = 16; // a word at the start of the brand, of a well-known name inside, of the name. The same in tools/names_build.py
const TIME = 6000, SIGNS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
const SMALL = new Set('and with in of the a an to for from by or on at n is made flavor flavors flavored flavour s oz'.split(' '));
const files = new Map(), brands = new Map(); // what was fetched stays: file name -> its products; first word of a brand -> brands with files of their own
let map = null, heard = true, before = '';
const number = s => { let n = 0; for (const c of s) n = n * 62 + SIGNS.indexOf(c); return n; };
async function get(file) {
const stop = new AbortController(), clock = setTimeout(() => stop.abort(), TIME);
try {
const root = document.querySelector('script[data-root]').dataset.root;
const r = await fetch(new URL(`${root}names/${file}.json?${OWN.v}`, location.href).href, { signal: stop.signal, credentials: 'omit' });
if (r.ok) return await r.json();
} catch (e) { /* no signal, or too slow */ } finally { clearTimeout(clock); }
heard = false;
return null;
}
const bare = s => s.replace(/^[!=]+/, '').replace(/\^/g, '');
const flat = s => s.toLowerCase().normalize('NFD').replace(/&/g, ' and ').replace(/\bn['\u2019]? /g, 'and ').replace(/[\u0300-\u036f'\u2019.!]/g, '').replace(/[^a-z0-9|^]+/g, ' '); // plain() for a whole file at once
function open(d) {
const own = d.b.map(b => { const [name, more = '', at = ''] = b.split('|'); return { name, words: plain(name), more, at }; });
for (const b of own) if (b.at) {
const w = b.words.split(' ').filter(x => !SMALL.has(x)), k = w[0];
if (k && !(brands.get(k) || []).some(x => x.words === b.words)) brands.set(k, [...(brands.get(k) || []), { words: b.words, need: w, at: b.at }]);
}
const e = d.e.split('|'), low = flat(e.map(x => x.slice(10)).join('|')).split('|');
return e.map((x, i) => {
const b = own[number(x.slice(1, 3))], front = ` ${b.words} `, text = `${front}${low[i].trim().replace(/ ?\^/g, '~ ')} `.replace('  ', ' ');
return { s: SIGNS.indexOf(x[0]) * 2 - 25, b, code: x.slice(3, 10), raw: x.slice(10), at: front.length - 1, text: `${text}|${b.more ? ` ${b.more} ` : ''}` };
});
}
function load(file) {
if (!files.has(file)) files.set(file, get(file).then(d => { if (!d) { files.delete(file); return []; } const rows = open(d); files.set(file, rows); return rows; }));
if (files.size > 80) files.delete(files.keys().next().value); // an old phone has little room
return files.get(file);
}
const last = (list, w) => { let a = 0, z = list.length; while (a < z) { const m = (a + z) >> 1; if (list[m] <= w) a = m + 1; else z = m; } return Math.max(0, a - 1); };
function places(w, whole) {
const a = last(map.n, w), z = whole ? a : last(map.n, `${w}~`);
if (a === z) return [`n-${a}`];
for (let k = w; k.length > 1; k = k.slice(0, -1)) if (map.c.has(k)) return [k];
return [`n-${a}`, `n-${a + 1}`];
}
const ONE = w => (w.length > 3 && /[^s]s$/.test(w) ? [w.slice(0, -1), ...(w.endsWith('ies') ? [`${w.slice(0, -3)}y`] : w.endsWith('es') ? [w.slice(0, -2)] : [])] : []); // cookies, cookie
const worth = (x, i) => (i === 0 ? START : x.text[i - 1] === '~' ? MARK : i === x.at ? NAME : 1);
function fit(x, w) {
if (w.includes('|')) return Math.max(...w.split('|').map(o => fit(x, o))); // what a typo may have meant: cheez|chex|chew
const t = x.text, k = ` ${w}`;
let i = t.indexOf(k), good = 0;
for (; i > -1; i = t.indexOf(k, i + 1)) good = Math.max(good, worth(x, i) + (t[i + k.length] === ' ' ? 3 : 0));
if (!good) for (const o of ONE(w)) { i = t.indexOf(` ${o} `); if (i > -1) good = Math.max(good, worth(x, i)); }
return good;
}
function glued(x, w) { // kitkat, cheezit, poptarts: one word for two
if (w.length < 5) return 0;
const p = x.text.split('|')[0].replace(/~/g, '').trim().split(' ');
for (let i = 0; i < p.length - 1; i++) if (w.startsWith(p[i]) && p.slice(i, i + 4).join('').startsWith(w)) return i ? NAME : START;
return 0;
}
const loose = (x, w) => fit(x, w) || glued(x, w);
function find(words, rows, how) {
const row = words.length > 1 && new RegExp(` ${words.map(w => `(?:${w})[a-z0-9]*`).join(' ')}(?= )`), out = [];
const twice = words.map((w, i) => words.find((o, j) => j !== i && o.startsWith(w) && (o !== w || j < i))); // great value v: the v is not the one of value
for (const x of rows) {
let top = 0, sum = 0;
for (const [i, w] of words.entries()) {
const f = twice[i] ? +x.text.replace(` ${twice[i]}`, '').includes(` ${w}`) : how(x, w);
if (!f) { top = 0; break; }
top = Math.max(top, f); sum += f;
}
if (!top) continue;
let s = x.s + (top + sum / words.length) / 2;
if (row) { const m = row.exec(x.text.replace(/~ /g, '')); if (m) s += m.index ? 9 : 14; } // hot po: Hot Pockets before Pop-Tarts with hot fudge
else if (top > NAME + 3 && top < START && x.text.indexOf(' ', x.text.indexOf('~') + 2) === x.text.indexOf(' |')) s += 7; // twinkies: Hostess Twinkies before Hostess Twinkies Candy Canes
out.push([s, x]);
}
return out;
}
function meant(a, b) {
if (b.startsWith(a)) return a;
let i = 0; while (i < a.length && a[i] === b[i]) i++;
const rest = a.slice(i + 1);
for (const [x, y] of [[rest, i], [rest, i + 1], [a.slice(i), i + 1], [a[i + 1] + a[i] + a.slice(i + 2), i]]) if (b.startsWith(x, y) && y + x.length <= b.length) return b.slice(0, y + x.length);
return '';
}
function repair(w, rows) { // the well-known words first, then the words of the products that are here
const out = new Set(), beside = k => { const m = meant(w, k); if (m && m !== w) out.add(m); };
map.k.forEach(beside);
if (!out.size) for (const x of rows) for (const k of x.text.split(/[ ~|]+/)) if (k.length > 3 && k[0] === w[0]) beside(k);
return [...out].sort((a, b) => b.length - a.length).slice(0, 4).join('|');
}
const last1 = d => String(-[...d].reverse().reduce((n, c, i) => n + c * (i % 2 ? 1 : 3), 0) % 10 + 10).slice(-1); // the check digit
function line(x) {
const d = String(number(x.code)).padStart(12, '0'), sign = /^[!=]*/.exec(x.raw)[0];
return { name: [sign.includes('=') ? '' : x.b.name, bare(x.raw)].filter(Boolean).join(' '), brand: x.b.name, barcode: d + last1(d), slug: '', differs: sign.includes('!') };
}
function mine(words, limit) {
const rows = suggest.ours().map(p => { const b = ` ${plain(p.brand)} `, n = plain(p.name); return { s: 60 - n.length / 5, p, at: 0, text: ` ${n} |${b}` }; });
return find(words, rows, loose).sort((a, b) => b[0] - a[0]).slice(0, limit).map(([, { p }]) => ({ name: p.name, brand: p.brand, barcode: (p.codes || [])[0] || '', slug: p.slug, differs: false }));
}
async function suggest(typed, { limit = 6 } = {}) {
const all = plain(typed).split(' ').filter(Boolean), open1 = !/\s$/.test(String(typed)), text = all.join(' ');
const big = all.filter((w, i) => !SMALL.has(w) || (open1 && i === all.length - 1)), words = big.length ? big : all;
suggest.why = '';
if (words.join('').length < 2) return [];
const out = mine(words, limit);
if (!OWN) return out;
heard = true;
let room = Math.min(10, 2 * Math.max(1, text.length - (text.startsWith(before) ? before.length : 0))); // two files for a letter, a few more for a pasted name
before = text;
map = map || (await get('index').then(d => d && { n: d.n.split(' '), c: new Set(d.c.split(' ')), k: d.k.split(' ') }));
const bring = async list => {
const now = [...new Set(list)], more = now.filter(f => !files.has(f)).slice(0, room);
room -= more.length;
return (await Promise.all(now.filter(f => files.has(f) || more.includes(f)).map(load))).flat();
};
let near = []; // the products that were looked through last
const look = async (ws, how) => {
const at = ws.map((w, i) => w.split('|').flatMap(o => (o.length < 2 ? [] : [...places(o, i < ws.length - 1 || !open1), ...(how === loose && o.length > 4 ? places(o.slice(0, 3)) : ONE(o).flatMap(p => places(p, true)))])));
let rows = await bring([...(at.pop() || []), ...at.flat()]); // the word that is being typed first, then the first one: mostly the brand
const parts = ws.flatMap(w => w.split('|')), own = parts.flatMap(w => brands.get(w) || []).filter(b => b.need.every(x => parts.includes(x))).sort((a, b) => b.words.length - a.words.length).slice(0, 3);
if (own.length) rows = [...rows, ...(await bring(own.flatMap(b => { const [a, z = a] = b.at.split('-').map(Number); return Array.from({ length: z - a + 1 }, (_, i) => `b-${a + i}`); })))];
near = rows;
return find(ws, rows, how);
};
let hits = [];
if (map) {
hits = await look(words, fit);
const first = near;
if (!hits.length) hits = await look(words, loose);
for (let i = 0; !hits.length && i < words.length - 1; i++) if (words[i].length + words[i + 1].length < 13) hits = await look([...words.slice(0, i), words[i] + words[i + 1], ...words.slice(i + 2)], fit); // kit kat for KitKat
const odd = words.map((w, i) => ({ w, i, here: hits.length > 0 || first.some(x => x.text.includes(` ${w}`)) })).sort((a, b) => a.here - b.here || b.i - a.i);
for (const { w, i, here } of hits.length < 4 ? odd : []) {
if (w.length < (hits.length || (here && words.length < 2) ? 5 : 4) || (hits.length && map.k.some(k => k.startsWith(w)))) continue;
const o = repair(w, here ? [] : first), had = new Set(hits.map(h => h[1].code)), more = o ? (await look(words.map((x, j) => (j === i ? o : x)), fit)).filter(h => !had.has(h[1].code)) : [];
hits.push(...more.map(([s, x]) => [s - 6, x]));
if (more.length) break;
}
}
const seen = new Set(out.map(x => plain(x.name))), codes = new Set(suggest.ours().flatMap(p => p.codes || [])), row = [], times = new Map();
hits.sort((a, b) => b[0] - a[0] || a[1].raw.length - b[1].raw.length);
hits = hits.slice(0, 400);
while (out.length < limit && hits.length) {
let best = 0, score = -1e9;
for (let i = 0; i < hits.length && hits[i][0] > score; i++) { const v = hits[i][0] - 5 * (times.get(hits[i][1].b.words) || 0); if (v > score) { score = v; best = i; } }
const [x] = hits.splice(best, 1).map(h => h[1]), l = line(x), k = plain(l.name);
if (seen.has(k) || seen.has(x.code) || codes.has(l.barcode)) continue;
seen.add(k).add(x.code); times.set(x.b.words, (times.get(x.b.words) || 0) + 1); out.push(l);
}
if (!heard) suggest.why = navigator.onLine === false ? 'offline' : 'down';
return out.length || heard ? out : null;
}
suggest.ours = () => [];
suggest.why = '';
return suggest;
})();
return suggest;
};
