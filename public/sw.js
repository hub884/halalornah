const V = '9d261993ce', CORE = ["shell.html", "a/app.b4c71c7100.js", "a/pantry.01abc5f958.js", "a/receipt.97c6d755c2.js", "a/pro.c679b7adbb.js", "a/auto.5ca6c58b35.js", "a/names.c9f786cd2b.js", "a/archivo.5c0e9a7fad.woff2", "a/index.aa007cae59.json", "a/scan-1fc5d1c50a/scan.js", "a/scan-1fc5d1c50a/scan-core.js", "a/scan-1fc5d1c50a/scan-worker.js", "a/all.0853f5b08a.json", "a/says.4dd017a680.json", "a/cheetos-crunchy.dde38528.291a18d610.webp", "a/takis-fuego.a0e5d52d.a2d8ce978a.webp", "a/glow-infinity.c385ddc774.webp", "a/glow-ring-depends.8f13f1be10.webp", "a/glow-ring-halal.94e35a05ec.webp", "a/glow-ring-haram.cd8ce7d463.webp", "a/glow-ring-likely.364a8f3355.webp", "a/glow-word-depends.4159fbbcd6.webp", "a/glow-word-halal.9dc7561802.webp", "a/glow-word-haram.233adf6083.webp", "a/glow-word-likely.a22f14b3b4.webp", "manifest.webmanifest", "icons/icon.svg", "icons/icon-192.png"], BUNDLE = "a/all.0853f5b08a.json";
const MINE = 'halal-or-nah ', HERE = MINE + V, PICS = 'halal-or-nah pictures', BASE = new URL('./', self.location).href;
const at = p => new URL(p, BASE).href;
let shell = null, pages = null;
const born = Date.now(), ours = new Set();
self.addEventListener('install', e => {
e.waitUntil((async () => {
const c = await caches.open(HERE);
await Promise.all(CORE.map(async p => {
const r = await fetch(at(p), { cache: /^a\//.test(p) ? 'default' : 'reload' });
if (!r.ok) throw new Error(p + ' ' + r.status);
await c.put(at(p), r);
}));
await self.skipWaiting();
})());
});
self.addEventListener('activate', e => {
e.waitUntil((async () => {
let early = false;
for (const k of await caches.keys()) if (k.startsWith(MINE) && k !== HERE && k !== PICS) {
const has = (await (await caches.open(k)).keys()).map(r => r.url);
if (has.length && !has.some(u => /\/a\/names\./.test(u))) early = true;
await caches.delete(k);
}
await self.clients.claim();
for (const c of await self.clients.matchAll({ type: 'window' })) c.postMessage({ v: V });
if (early) renewOld();
})());
});
async function renewOld() {
for (; Date.now() - born < 6000; await new Promise(r => setTimeout(r, 400))) {
try {
await self.clients.claim();
for (const c of await self.clients.matchAll({ type: 'window' })) if (c.url === BASE && !ours.has(c.id) && c.navigate) { await c.navigate(BASE); return; }
} catch (err) { /* its page is still opening: once more */ }
}
}
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
async function page(url, away) {
const c = await caches.open(HERE);
if (!shell || !pages) {
const [a, b] = await Promise.all([c.match(at('shell.html')), c.match(at(BUNDLE))]);
if (!a || !b) return null;
shell = await a.text(); pages = (await b.json()).pages;
}
const key = decodeURI(url.origin + url.pathname).slice(BASE.length).replace(/index\.html$/, '');
const p = pages[key] || (key && !key.endsWith('/') ? pages[key + '/'] : null);
if (!p) return null;
if (key && key !== '404' && !key.endsWith('/')) return Response.redirect(at(key + '/') + url.search, 302);
const theme = `<meta name="theme-color" content="${p.h || '#041612'}">`;
const put = { TITLE: esc(p.t), MAIN: p.m, CLS: p.c, KIND: p.k, ROOT: key === '404' ? BASE : '../'.repeat(key.split('/').length - 1) || './' };
let html = shell.replace('<meta name="theme-color" content="__THEME__">', theme).replace('data-kind="__KIND__"__ATTRS__', () => `data-kind="${p.k}"${p.a}`);
if (p.b) html = html.replace(`data-tab="${p.b}"`, `data-tab="${p.b}" aria-current="page"`);
html = html.replace(/__(TITLE|MAIN|CLS|KIND|ROOT)__/g, (_, k) => put[k]);
if (away) html = html.replace(/This page does not exist, or we are reading that label again\./, 'This page is not on your phone yet. Try it again when you have signal, or search for the product now.').replace('>Nothing on this shelf<', '>No signal<');
return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}
self.addEventListener('fetch', e => {
const r = e.request, url = new URL(r.url);
if (r.method !== 'GET' || !r.url.startsWith(BASE)) return;
const path = r.url.slice(BASE.length).split('?')[0];
if (path === 'version.json' || path === 'sw.js' || path === 'codes.json' || path === 'ended.json' || path.startsWith('share/') || path.startsWith('api/')) return;
if (r.mode === 'navigate') {
if (e.resultingClientId) ours.add(e.resultingClientId);
e.respondWith((async () => {
const mine = await page(url).catch(() => null);
if (mine) return mine;
try { return await fetch(r); } catch (err) {
const lost = await page(new URL('404', BASE), true).catch(() => null);
return lost || new Response('No signal.', { status: 503, headers: { 'Content-Type': 'text/plain' } });
}
})());
return;
}
if (path.startsWith('p/')) {
e.respondWith((async () => {
const c = await caches.open(PICS), hit = await c.match(r.url);
if (hit) return hit;
try {
const ask = fetch(r), wait = ms => new Promise(y => setTimeout(y, ms));
ask.catch(() => 0);
let n = await Promise.race([ask, wait(3000)]);
if (!n) {
const small = await c.match(r.url.replace(/\.m\.(jpg|webp)$/, '.s.$1'));
if (small) return small;
n = await Promise.race([ask, wait(5000)]);
}
if (!n) return Response.error();
if (n.ok) e.waitUntil(c.put(r.url, n.clone()));
return n;
} catch (err) {
return (await c.match(r.url.replace(/\.m\.(jpg|webp)$/, '.s.$1'))) || Response.error();
}
})());
return;
}
e.respondWith((async () => (await (await caches.open(HERE)).match(r.url)) || fetch(r))());
});
self.addEventListener('message', e => {
const want = e.data && e.data.pics;
if (!Array.isArray(want)) return;
e.waitUntil((async () => {
const c = await caches.open(PICS), have = new Set((await c.keys()).map(k => k.url)), keep = new Set();
const list = want.map(at);
for (const u of list) { keep.add(u); keep.add(u.replace(/\.s\.(jpg|webp)$/, '.m.$1')); }
for (const u of have) if (!keep.has(u)) await c.delete(u);
for (const u of list) if (!have.has(u)) try { const r = await fetch(u); if (r.ok) await c.put(u, r); } catch (err) { return; }
})());
});
