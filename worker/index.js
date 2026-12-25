/* halalornah.com: every page is a plain file. Only /api/ runs here.
     GET /api/health                                {"ok":true,"lookup":true|false}: is the paid step switched on; a watch from outside reads it
   /api/look looks up one product that is on none of our lists:
     GET /api/look?code=<8 to 14 digits>            a product number
     GET /api/look?q=<name, at most 80 characters>  a name; together with code it is only a hint for the search
     &world=no                                      the phone has asked Open Food Facts by itself
   The answer is lines of JSON: {"step":"world"} for every step that really happens, and one last line {"status":"found" | "not_found" | "busy" | "self", ...}.
   Nothing about the person is kept or written down: not the address, not the phone, not the page. */
import { LETTER } from './english.js';
import { toWide } from './number.js';
import { look } from './look.js';
import { world } from './world.js';
import { web } from './web.js';
export { Shelf } from './shelf.js';

const HEAD = { 'content-type': 'application/x-ndjson; charset=utf-8', 'cache-control': 'no-store, no-transform', 'x-content-type-options': 'nosniff', 'x-robots-tag': 'noindex' };
const plain = (data, status = 200) => new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
const one = (status, data) => new Response(`${JSON.stringify(data)}\n`, { status, headers: HEAD });

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === '/api/health') return plain({ ok: true, lookup: Boolean(env.ANTHROPIC_API_KEY) });
    if (url.pathname !== '/api/look') return url.pathname.startsWith('/api/') ? plain({ ok: false }, 404) : env.ASSETS.fetch(request);
    if (request.method !== 'GET') return one(405, { status: 'busy', why: 'method' });
    if (!ours(request, url)) return one(403, { status: 'busy', why: 'only for this site' });
    const code = toWide(url.searchParams.get('code')), name = clean(url.searchParams.get('q'));
    if (url.searchParams.get('code') ? !code : name.toLowerCase().replace(NOLETTER, '').length < 3) return one(400, { status: 'not_found', why: 'number' });
    if (env.LOOK === 'off') return one(200, code && url.searchParams.get('world') !== 'no' ? { status: 'self' } : { status: 'busy', why: 'limit' }); // the brake: nothing is asked or spent here, the phone asks the food list by itself
    if (!(await mayAsk(request, env))) return one(429, { status: 'busy', why: 'tries' });

    const { readable, writable } = new TransformStream(), out = writable.getWriter(), text = new TextEncoder(), began = Date.now(), notes = [], told = new Set();
    let open = true, first = true;
    const line = data => { if (open) out.write(text.encode(`${JSON.stringify(data)}${first ? ' '.repeat(1024) : ''}\n`)).catch(() => { open = false; }); first = false; }; // some browsers hold back the first bytes
    const step = id => { if (!told.has(id)) line({ step: id }); told.add(id); };
    const close = () => { if (open) out.close().catch(() => {}); open = false; };
    const work = look({ id: code ? Number(code) : await idOf(name), code, name, world: url.searchParams.get('world') !== 'no' }, {
      shelf: env.SHELF.get(env.SHELF.idFromName('all'), { locationHint: 'enam' }), ai: env.AI, step, note: x => notes.push(x),
      world: (c, ms) => world(c, { fetch: (...a) => fetch(...a), ms }),
      web: env.ANTHROPIC_API_KEY ? (product, left) => web(product, { key: env.ANTHROPIC_API_KEY, fetch: (...a) => fetch(...a), left, step, note: x => notes.push(x), today: new Date().toISOString().slice(0, 10) }) : null,
      tell: (result, how) => { line(result); close(); console.log(JSON.stringify({ look: code || 'a name', how, status: result.status, ms: Date.now() - began, notes })); },
    }).catch(e => { line({ status: 'busy', why: 'limit' }); console.log(JSON.stringify({ look: code || 'a name', error: String(e && e.message).slice(0, 200) })); }).finally(close);
    ctx.waitUntil(work); // whoever closes the page early has still found it for the next one
    return new Response(readable, { headers: HEAD });
  },
};

const NOLETTER = new RegExp(`[^${LETTER}]`, 'g');
const clean = s => String(s || '').slice(0, 300).normalize('NFC').replace(/[\x00-\x1f"#$()*/:-@[-`{-\u00bf\u2010-\u2017\u201a-\u206f\ud800-\uf8ff\ufff0-\uffff]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 80);
/* a name gets a number of its own, below zero, so it never meets a product number */
async function idOf(name) { return -parseInt((await hash(name.toLowerCase())).slice(0, 12), 16); }
async function hash(text) { return [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)))].map(b => b.toString(16).padStart(2, '0')).join(''); }

/* only our own pages */
function ours(request, url) {
  const site = request.headers.get('sec-fetch-site');
  if (site) return site === 'same-origin';
  try { return new URL(request.headers.get('origin') || request.headers.get('referer') || '').origin === url.origin; } catch (e) { return false; }
}

/* 10 tries a minute for one phone, 60 for one address, because many phones share one address. The key is mixed and never kept. */
async function mayAsk(request, env) {
  const ip = request.headers.get('cf-connecting-ip') || '', net = ip.includes(':') ? ip.split(':').slice(0, 4).join(':') : ip;
  for (const [gate, key] of [[env.TRIES, `${net} ${request.headers.get('user-agent') || ''}`], [env.CROWD, net]]) {
    if (!gate) continue;
    try { if (!(await gate.limit({ key: await hash(key) })).success) return false; } catch (e) { /* a gate that does not answer stops nobody */ }
  }
  return true;
}
