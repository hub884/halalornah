function makeRoll(ctx) {
const { $, $$, esc, nm, icon, at, calm, barsOf, SAY, YOURS, idOf } = ctx;
if (!$('#paper-look')) document.head.insertAdjacentHTML('beforeend', '<style id="paper-look">' + ".paper{--ink:#10231b;--faint:#4a6156;--rule:#b4c7bc;position:relative;padding:0 16px 22px;color:var(--ink);text-align:left;font-variant-numeric:tabular-nums;background:#f3faf6;-webkit-mask:conic-gradient(from -45deg at bottom,#0000,#000 1deg 89deg,#0000 90deg) 50% / 10px 100%;mask:conic-gradient(from -45deg at bottom,#0000,#000 1deg 89deg,#0000 90deg) 50% / 10px 100%}.paper :focus-visible{outline-color:#10231b;outline-offset:-2px}.lines{display:grid}.pack-line{display:flex;flex-wrap:wrap;align-items:center;align-content:center;gap:5px 12px;width:100%;min-height:max(54px,3.1765rem);padding:6px 0;border-bottom:1px dashed var(--rule);color:inherit;text-align:left;text-decoration:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}a.pack-line:active,button.pack-line:active{background:rgb(16 35 27 / .07)}.pack-line .art{flex:none;display:grid;place-items:center;width:40px;height:40px}.pack-line .art img{width:40px;height:40px;object-fit:contain}.pack-line .art .bars{width:36px;height:25px}.pack-line .art>svg:not(.bars){width:25px;height:25px}.pack-line .pack-name{flex:1 1 5.8824rem;min-width:0;overflow-wrap:anywhere}.pack-line b{display:block;font-size:0.9412rem;font-weight:660;line-height:1.18;letter-spacing:-.018em}.pack-line i{display:block;margin-top:2px;font-size:0.8824rem;font-style:normal;line-height:1.2;color:var(--faint)}.pack-says{flex:none;margin-left:auto;max-width:7.4em;font-size:0.8824rem;font-weight:840;line-height:1.08;letter-spacing:-.012em;text-align:right}.a-halal .pack-says{color:#0a6748}.a-haram .pack-says{color:#b4231a}.a-likely .pack-says{color:#a5460c}.a-depends .pack-says{color:#7d5600}.a-pack .pack-says,.a-gone .pack-says{font-weight:660;color:var(--faint)}.foil{position:relative;flex:none;margin-left:auto;display:grid;place-items:center;min-width:4.9412rem;min-height:2.1176rem;padding:0 11px;border-radius:5px;overflow:hidden;background:repeating-linear-gradient(115deg,#fff0 0 4px,#fff5 4px 5px),var(--gilt);color:#2c1a00;font-size:0.8824rem;font-weight:860;letter-spacing:.02em;box-shadow:inset 0 0 0 1px #c98a2a66}.waits b{font-size:1.0294rem;font-weight:780;letter-spacing:-.026em}.waits.pack-line{min-height:max(64px,3.7647rem)}.total{display:flex;flex-wrap:wrap;gap:2px 14px;padding-top:13px;font-size:0.8824rem;line-height:1.35;letter-spacing:-.01em}.total b{font-weight:840}.paper .all{display:block;width:100%;min-height:44px;font-size:0.9118rem;font-weight:720;letter-spacing:-.015em;text-align:center;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:4px}.paper .all:active{background:rgb(16 35 27 / .07)}.paper .all[hidden]{display:none}.paper:has(>.all:not([hidden])){padding-bottom:7px}.day{display:flex;justify-content:space-between;align-items:baseline;gap:12px;padding:26px 0 9px;border-bottom:2px solid var(--ink);font-size:1rem;font-weight:780;letter-spacing:-.02em}.day span{font-size:0.8824rem;font-weight:560;letter-spacing:0}.slot{height:14px;border-radius:7px;background:linear-gradient(#010705,#16271f);box-shadow:inset 0 2px 3px #000,inset 0 -1px #ffffff2e}.mouth{position:relative;margin:-7px 9px 0;overflow:hidden;display:flex;flex-direction:column;justify-content:flex-end}.mouth::before{content:\"\";position:absolute;z-index:1;inset:0 0 auto;height:12px;background:linear-gradient(#0a1c15b3,#0a1c1500);pointer-events:none}.mouth>.paper{flex:none;padding-top:13px}#sheet.cartroll{width:calc(100% - 20px);max-width:540px;max-height:min(88dvh,820px);margin:auto auto 0;border-radius:0;background:none;box-shadow:none;overflow:hidden}#sheet.cartroll[open]{animation:pull-up .46s cubic-bezier(.32,.72,0,1)}@keyframes pull-up{from{transform:translateY(100%)}}.cartroll .paper{display:flex;flex-direction:column;min-height:0;max-height:inherit;padding:0;background:#f3faf6;-webkit-mask:conic-gradient(from 135deg at top,#0000,#000 1deg 89deg,#0000 90deg) 50% / 10px 100%;mask:conic-gradient(from 135deg at top,#0000,#000 1deg 89deg,#0000 90deg) 50% / 10px 100%}.pull{position:relative;flex:none;display:flex;align-items:center;gap:12px;padding:27px 8px 7px var(--pad);touch-action:none;cursor:grab}.pull:active{cursor:grabbing}.pull::before{content:\"\";position:absolute;left:calc(50% - 20px);top:14px;width:40px;height:4px;border-radius:2px;background:#9db3a7}.pull h2{flex:1;font-size:1.5882rem;font-weight:840;line-height:1.1;letter-spacing:-.045em;outline:none}.pull .shutit{display:grid;place-items:center;flex:none;width:46px;height:46px;border-radius:50%}.pull .shutit svg{width:21px;height:21px}.cartroll .sheet-in{flex:1;min-height:0;padding:0 var(--pad) 22px}.cartroll .sheet-in>.lines:first-child{border-top:2px solid var(--ink)}.cartroll .sheet-end{display:flex;flex-wrap:wrap;gap:8px;border-top:1px solid var(--rule);background:#f3faf6}.cartroll .sheet-in>.sheet-end{margin:14px calc(var(--pad) * -1) -22px}.cartroll .sheet-end .btn{flex:1 0 auto;max-width:100%;min-height:54px;margin:0;padding-inline:10px;gap:8px}.cartroll .sheet-end :is(.wide,.said){flex:1 0 100%}.cartroll .sheet-end .gold{flex-direction:column;gap:1px;line-height:1.14;text-wrap:balance}.sheet-end small{font-size:0.8824rem;font-weight:640;letter-spacing:-.015em}.cartroll .sheet-end .nextpack{background:#10231b;color:#fff;box-shadow:none}.cartroll .sheet-end .send{background:none;color:#10231b;box-shadow:inset 0 0 0 1.5px #10231b61}.send svg{width:20px;height:20px}.send i{display:grid;place-items:center;width:27px;height:22px;border-radius:6px;background:var(--gilt);color:#2c1a00}.cartroll .said{margin:0;background:#dfeee6}@media (prefers-reduced-motion:no-preference){.waits .foil::after{content:\"\";position:absolute;inset:0 auto 0 -50%;width:40%;background:linear-gradient(100deg,#fff0,#fffc,#fff0);animation:foil 1s .75s ease-out both}}@keyframes foil{to{transform:translateX(500%)}}@media (max-width:374px){.paper{padding-inline:13px}.pack-line{column-gap:10px}.pack-line .art,.pack-line .art img{width:36px}.pack-says{max-width:5.6em}}@media (forced-colors:active){.paper{border:1px solid}.foil{border:1px solid}}" + '</style>');
const TELL = { ...SAY, pack: 'Check the pack', gone: 'Checking again' };
const CROSS = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19"/></svg>';
function now(x) {
const f = ctx.finder;
if (!x.slug || !f) return x;
const it = f.bySlug(x.slug);
if (!it) return { ...x, a: 'gone', w: '' };
return { ...x, name: it.name, pic: it.pic, ...(x.a !== 'pack' && it.answer !== x.a && { a: it.answer, w: it.answer === 'halal' ? '' : it.marks[0] || '' }) };
}
const word = w => (w === w.toUpperCase() ? w[0] + w.slice(1).toLowerCase() : w[0].toUpperCase() + w.slice(1));
function line(x) {
const y = now(x), art = y.pic ? `<img src="${at(y.pic)}" alt="" width="40" height="40" decoding="async">` : /^\d{13}$/.test(x.code || '') ? barsOf(x.code) : icon(x.text ? 'type' : 'check');
const front = `<span class="art">${art}</span><span class="pack-name"><b translate="no">${nm(y.name)}</b>`;
if (!y.a) return `<li><button class="pack-line waits" type="button" data-id="${esc(idOf(x))}">${front}</span><span class="foil">READY</span></button></li>`;
const inside = `${front}${y.w && y.a !== 'halal' ? `<i>${esc(word(y.w))}</i>` : ''}</span><span class="pack-says">${TELL[y.a]}</span>`;
return `<li>${x.to ? `<a class="pack-line a-${y.a}" href="${esc(at(x.to))}" data-id="${esc(idOf(x))}"${x.text && x.name !== YOURS ? ` data-carry="${esc(x.name)}"` : ''}>${inside}</a>` : `<div class="pack-line a-${y.a}">${inside}</div>`}</li>`;
}
function counts(all) {
const n = { packs: all.length, halal: 0, back: 0, depends: 0, check: 0, waiting: 0 };
for (const x of all) n[{ halal: 'halal', haram: 'back', likely: 'back', depends: 'depends' }[now(x).a] || (now(x).a ? 'check' : 'waiting')]++;
return n;
}
function total(all) {
const n = counts(all), say = [[n.packs, n.packs === 1 ? 'pack' : 'packs'], [n.halal, 'halal'], [n.back, 'to put back'], [n.depends, n.depends === 1 ? 'depends' : 'depend'], [n.check, 'to check'], [n.waiting, 'waiting']];
return `<p class="total">${say.filter(([k], i) => k || !i).map(([k, t]) => `<span><b>${k}</b> ${t}</span>`).join(' ')}</p>`;
}
const lines = all => `<ul class="lines">${all.map(line).join('')}</ul>`;
const paper = all => `<div class="paper">${lines(all)}${all.length > 1 ? total(all) : ''}</div>`;
const dayName = d => { const t = new Date(`${d}T12:00`), y = new Date(); y.setDate(y.getDate() - 1); return d === ctx.day(y) ? 'Yesterday' : t.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }); };
function carry(root, all) {
for (const a of $$('a.pack-line', root)) { const x = all.find(y => idOf(y) === a.dataset.id); if (x && x.text) a.addEventListener('click', () => ctx.take(x)); }
}
const plainList = all => all.filter(x => x.name !== YOURS).map(x => `${SAY[x.a] || (x.a === 'pack' ? 'CHECK THE PACK' : 'NOT CHECKED YET')}: ` + [x.name, x.size, /^\d{13}$/.test(x.code || '') && ctx.plainCode(x.code)].filter(Boolean).join(' \u00b7 '));
function pull(from) {
const all = ctx.cart(), day = ctx.day(), mine = all.filter(x => x.day === day), days = [...new Set(all.map(x => x.day))].filter(d => d !== day), waits = all.filter(x => !x.a), blocked = waits.length && !ctx.free();
const list = plainList(mine.length ? mine : all.filter(x => x.day === days[0])), send = `<span>Send ${mine.length ? 'this' : 'the last'} cart</span>`;
const html = `<div class="paper"><header class="pull"><h2 id="sheet-h" tabindex="-1">${mine.length ? 'Today\u2019s cart' : 'Your receipt'}</h2><button class="shutit" type="button" aria-label="Close">${CROSS}</button></header>
<div class="sheet-in">${mine.length ? lines(mine) + total(mine) : ''}${days.map(d => { const l = all.filter(x => x.day === d); return `<h3 class="day">${dayName(d)}<span>${l.length} ${l.length === 1 ? 'pack' : 'packs'}</span></h3>${lines(l)}`; }).join('')}</div>
<div class="sheet-end">${blocked ? `<a class="btn gold wide" href="${at('pro/?full')}"><span>${ctx.getPro(waits.length)}</span><small>${ctx.price('year')}</small></a>` : ''}<a class="btn nextpack" href="${at('scan/')}">${icon('bars')}<span>Next pack</span></a>${!list.length ? '' : ctx.pro() ? `<button class="btn send" type="button">${icon('share')}${send}</button>` : `<a class="btn send" href="${at('pro/')}"><i>${ctx.SIGN}</i>${send}<span class="vh"> with Pro</span></a>`}</div></div>`;
if (!ctx.raise('cart', from, html, 'cartroll', out)) return;
const d = $('#sheet'), body = $('.sheet-in', d), foot = $('.sheet-end', d);
if (body.scrollHeight > body.clientHeight + 1 && body.clientHeight < d.offsetHeight * .42) body.append(foot);
carry(d, all);
$('.shutit', d).onclick = ctx.dismiss;
for (const b of $$('.waits', d)) b.onclick = () => { const x = all.find(y => idOf(y) === b.dataset.id); ctx.open(x); };
$('.nextpack', d).onclick = e => { if (ctx.camera()) { e.preventDefault(); e.stopPropagation(); } };
const post = $('button.send', d);
if (post) post.onclick = () => ctx.share({ title: 'Our cart', text: [...list, 'Label checks, not a halal certificate.', ctx.home].join('\n') }, post);
drag(d, $('.pull', d), body);
}
let y = 0, speed = 0;
const put = (d, v) => { y = v; d.style.transform = v ? `translateY(${v}px)` : ''; };
function out(done) {
const d = $('#sheet'), end = d.offsetHeight + 20, from = y;
if (calm()) return done();
let left = false;
const leave = () => { if (!left) { left = true; done(); } }, late = setTimeout(leave, 500);
put(d, end);
d.animate([{ transform: `translateY(${from}px)` }, { transform: `translateY(${end}px)` }], { duration: Math.max(130, Math.min(260, (end - from) / Math.max(speed, 1.6))), easing: speed > .5 ? 'linear' : 'cubic-bezier(.4, 0, .9, .6)' }).finished.then(leave, () => clearTimeout(late));
}
function drag(d, grip, body) {
let held = false, start = 0, last = 0, when = 0, touch = 0;
put(d, 0); speed = 0;
const down = v => {
const t = getComputedStyle(d).transform, at0 = t === 'none' ? 0 : new DOMMatrix(t).m42;
d.getAnimations().forEach(a => a.cancel()); d.style.animation = 'none';
put(d, at0); held = true; start = v - at0; last = v; when = performance.now(); speed = 0;
};
const move = v => {
const t = performance.now(), gone = v - start;
speed = .5 * speed + .5 * (v - last) / Math.max(1, t - when); last = v; when = t;
put(d, gone > 0 ? gone : gone / 6);
};
const up = () => {
if (!held) return;
held = false;
if (performance.now() - when > 90) speed = 0;
if (y > 120 || speed > .5) return ctx.dismiss();
const from = y; put(d, 0); speed = 0;
if (!calm()) d.animate([{ transform: `translateY(${from}px)` }, { transform: 'none' }], { duration: 280, easing: 'cubic-bezier(.2, 1.15, .4, 1)' });
};
grip.onpointerdown = e => { if (e.button || e.target.closest('button')) return; grip.setPointerCapture(e.pointerId); down(e.clientY); };
grip.onpointermove = e => { if (held) move(e.clientY); };
grip.onpointerup = grip.onpointercancel = up;
body.addEventListener('touchstart', e => { touch = e.touches[0].clientY; }, { passive: true });
body.addEventListener('touchmove', e => {
const v = e.touches[0].clientY;
if (!held && body.scrollTop <= 0 && v > touch + 3 && e.touches.length === 1) down(v);
if (held) { e.preventDefault(); move(v); }
}, { passive: false });
body.addEventListener('touchend', up); body.addEventListener('touchcancel', up);
}
function hang(box, all, o = {}) {
box.innerHTML = `<div class="slot"></div><div class="mouth">${paper(all)}</div>`;
box.hidden = false;
carry(box, all);
const sheet = $('.paper', box), li = $$('.lines > li', sheet), foot = $('.total', sheet), n = li.length, ready = Math.max(1, Math.min(3, all.filter(x => !x.a).length));
if (o.room) sheet.insertAdjacentHTML('beforeend', `<button class="all" type="button" data-roll hidden>See all ${n}</button>`);
const more = $('.all', sheet), sum = h => h.reduce((a, b) => a + b, 0), high = e => e.getBoundingClientRect().height;
const fit = () => {
sheet.classList.remove('short'); li.forEach(x => { x.hidden = false; }); if (foot) foot.hidden = false; if (more) more.hidden = true;
const room = o.room && o.room(sheet), most = room && room.few ? Math.min(ready, n) : n;
if (!room || (most === n && high(sheet) <= room.best)) return;
if (foot) foot.hidden = true;
let over = false;
const count = () => {
more.hidden = true; over = false;
if (n === 1 || (most === n && high(sheet) <= room.best)) return n;
more.hidden = false;
const h = li.map(high), rest = high(sheet) - sum(h);
let k = Math.min(most, n - 1);
while (k > 1 && rest + sum(h.slice(0, k)) > room.best) k--;
over = rest + sum(h.slice(0, k)) > room.best;
return k;
};
let k = count();
if (k < ready || over) { sheet.classList.add('short'); k = count(); }
li.forEach((x, i) => { x.hidden = i >= k; });
};
fit();
if (o.feed && !calm()) {
const way = $$('.lines > li', box).slice(0, o.feed).reduce((n, li) => n + li.offsetHeight, 0), beats = Math.min(4, o.feed) * 3, steps = [];
for (let i = 0; i <= beats; i++) { const v = `translateY(${-way * (1 - i / beats)}px)`; steps.push({ transform: v, offset: Math.min(1, i / (beats + .5)) }); if (i < beats) steps.push({ transform: v, offset: (i + .42) / (beats + .5) }); }
steps.push({ transform: 'none', offset: 1 });
sheet.animate(steps, { duration: 170 * beats + 80, delay: 180, fill: 'backwards' });
}
return fit;
}
let fast = false, moving = [], go = null;
function rush() { fast = true; moving.forEach(a => a.finish()); if (go) go(); }
async function print(box, all, workOut) {
const todo = all.filter(x => !x.a), got = todo.map(workOut), step = Math.min(330, 2200 / todo.length), told = [];
let left = 0;
fast = calm(); moving = [];
for (const [i, x] of todo.entries()) {
const y = await got[i], b = $$('.waits', box).find(e => e.dataset.id === idOf(x));
if (!box.isConnected) return 0;
if (!y) { left++; continue; }
all[all.indexOf(x)] = y; told.push(`${y.name}: ${TELL[y.a].toLowerCase()}`);
const li = b.parentNode, high = li.offsetHeight;
li.outerHTML = line(y);
const fresh = $$('.lines > li', box).find(e => $('.pack-line', e).dataset.id === idOf(x)), says = $('.pack-says', fresh);
carry(fresh, all);
if (fast) continue;
const foil = document.createElement('span');
foil.className = 'foil lifting'; foil.textContent = 'READY'; foil.setAttribute('aria-hidden', 'true');
$('.pack-line', fresh).append(foil);
foil.style.top = `${says.offsetTop + (says.offsetHeight - foil.offsetHeight) / 2}px`;
const wipe = foil.animate([{ clipPath: 'inset(0 0 0 0)' }, { clipPath: 'inset(0 0 0 100%)' }], { duration: step, easing: 'linear', fill: 'forwards' });
wipe.finished.then(() => foil.remove(), () => foil.remove());
moving = [wipe, fresh.animate([{ height: `${high}px` }, { height: `${fresh.offsetHeight}px` }], { duration: step, easing: 'ease-out' }), says.animate([{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: step, easing: 'linear' }), ...$$('.pack-name i', fresh).map(w => w.animate([{ opacity: 0 }, { opacity: 0, offset: .7 }, { opacity: 1 }], { duration: step + 60 }))];
await new Promise(r => { go = r; setTimeout(r, step + 70); });
if (!box.isConnected) return 0;
}
if ($('.total', box)) $('.total', box).outerHTML = total(all);
$('#heard').textContent = told.join('. ');
return left;
}
function belt(box, stands) {
const run = $('.goods', box), first = $$('li', run), beam = $('.beam', box), mouth = $('.mouth', box), ask = $('.mouth .btn', box);
const all = [...first].reverse().map(li => { const it = ctx.finder.bySlug(li.dataset.slug); return it && { slug: it.slug, name: it.name, a: it.answer, w: it.answer === 'halal' ? '' : it.marks[0] || '', to: `is/${it.slug}/`, day: ctx.day() }; }).filter(Boolean);
const was = mouth.offsetHeight, held = document.activeElement === ask;
ask.remove();
mouth.insertAdjacentHTML('beforeend', paper([...all].reverse()));
box.classList.add('ran');
const bar = $('.bar'), floor = bar && getComputedStyle(bar).position === 'fixed' ? bar.getBoundingClientRect().top : innerHeight, aim = () => {
const top = box.getBoundingClientRect().top - 10, under = mouth.getBoundingClientRect().bottom + 12 - floor, ends = $$('.lines > li, .total', mouth).map(e => e.getBoundingClientRect().bottom), whole = ends.filter(b => b - top <= floor);
return under <= 0 || top <= 0 ? 0 : under <= top || whole.length === ends.length ? Math.min(under, top) : Math.max(0, Math.min(top, Math.max(0, ...whole) - floor + 6));
};
let far = aim();
if (stands) { stands(scrollY + far); far = aim(); stands(scrollY + far); }
if (far) scrollBy({ top: far, behavior: calm() ? 'auto' : 'smooth' });
const sheet = $('.paper', mouth), high = mouth.offsetHeight, foot = $('.total', mouth);
const tell = () => { $('#heard').textContent = all.map(x => `${x.name}: ${TELL[x.a].toLowerCase()}`).join('. '); };
sheet.tabIndex = -1; sheet.setAttribute('role', 'group'); sheet.setAttribute('aria-label', 'What we found');
if (held) sheet.focus({ preventScroll: true });
if (calm() || !run.animate) return tell();
for (const li of first) { const c = li.cloneNode(true); c.setAttribute('aria-hidden', 'true'); c.classList.add('again'); $('img', c).alt = ''; run.append(c); }
const wide = run.offsetWidth, light = beam.offsetLeft + beam.offsetWidth / 2, beat = 560, n = all.length, whole = beat * (n + .9), x = [{ transform: 'none', offset: 0 }], h = [{ height: `${was}px`, offset: 0 }], lamp = [{ opacity: .35, offset: 0 }];
const rows = $$('.lines > li', sheet).map(li => li.offsetHeight), rest = high - rows.reduce((a, b) => a + b, 0);
let out0 = Math.max(was, rest);
[...first].reverse().forEach((li, i) => {
const there = light - (li.offsetLeft + li.offsetWidth / 2), t = beat * i;
x.push({ transform: `translateX(${there}px)`, offset: (t + beat * .5) / whole, easing: 'linear' }, { transform: `translateX(${there + 3}px)`, offset: (t + beat * .84) / whole, easing: 'cubic-bezier(.5, 0, .4, 1)' });
lamp.push({ opacity: .35, offset: (t + beat * .42) / whole }, { opacity: 1, offset: (t + beat * .52) / whole }, { opacity: 1, offset: (t + beat * .74) / whole }, { opacity: .35, offset: (t + beat * .86) / whole });
h.push({ height: `${i ? out0 : was}px`, offset: (t + beat * .52) / whole }); out0 = i ? out0 + rows[n - 1 - i] : rest + rows[n - 1];
h.push({ height: `${out0}px`, offset: (t + beat * .98) / whole });
});
x[0].easing = 'cubic-bezier(.5, 0, .4, 1)';
x.push({ transform: `translateX(${wide}px)`, offset: 1 }); h.push({ height: `${high}px`, offset: 1 }); lamp.push({ opacity: .35, offset: 1 });
const going = [run.animate(x, { duration: whole }), mouth.animate(h, { duration: whole }), beam.animate(lamp, { duration: whole }), foot.animate([{ opacity: 0 }, { opacity: 0, offset: .9 }, { opacity: 1 }], { duration: whole })];
box.onclick = e => { if (!e.target.closest('a')) going.forEach(a => a.finish()); };
going[0].finished.then(() => { $$('.again', run).forEach(c => c.remove()); box.onclick = null; tell(); }, () => {});
}
return { pull, hang, print, rush, belt, counts };
}

export { makeRoll };
