const pinKey = 'swaps', basket = 'picked up';
const read = (store, key) => {
const list = store.get(key, []);
return Array.isArray(list) ? [...new Set(list.filter(s => typeof s === 'string'))] : [];
};
const link = id => 'swaps/?pick=' + encodeURIComponent(id);
function show(ctx) {
const {host, onLeave} = ctx;
host.addEventListener('error', e => {
if (e.target.matches('img')) e.target.hidden = true;
}, true);
if (host.dataset.kind === 'swaps') swaps(ctx);
else shelf(ctx);
let timer;
function tick() {
const t = new Date();
timer = setTimeout(() => { window.ended(); ctx.checkDates?.(); tick(); }, new Date(t.getFullYear(),t.getMonth(),t.getDate()+1) - t + 100);
}
tick();
onLeave(() => clearTimeout(timer));
}
function swaps({host, $, $$, store, share, said, at, note, from, loadPicture, calm, onLeave, back}) {
const select = $('#craving'), bar = $('.jump'), deck = $('.choices');
const groups = () => $$('.part', deck);
const pins = () => read(store, pinKey);
let active, x, y;
function reflect() {
const kept = pins();
for (const r of $$('.swap', deck)) {
const on = kept.includes(r.dataset.pick), b = $('[data-pin]', r);
b.setAttribute('aria-pressed', on);
$('span', b).textContent = on ? 'Saved' : 'Save swap';
b.setAttribute('aria-label', (on ? 'Saved ' : 'Save swap ') + $('h3', r).textContent);
$('[data-forward]', r).setAttribute('aria-label', 'Share ' + $('h3', r).textContent);
}
}
function choose(id, announce = true) {
const list = groups();
if (!list.length) return;
active = id === '' ? '' : (list.find(g => g.id === id) || list[0]).id;
select.value = active;
host.classList.toggle('all', !active);
for (const g of list) {
g.hidden = !!active && active !== g.id;
if (!g.hidden) {
for (const img of $$('img[data-src]', g)) {
if (active && announce && navigator.onLine && !navigator.connection?.saveData)
img.dataset.src = img.dataset.src.replace('.s.webp','.m.webp');
loadPicture(img);
}
}
}
for (const a of $$('.jump a, .more a', host)) {
const selected = a.hash === '#' + active;
if (selected) a.setAttribute('aria-current', 'true');
else a.removeAttribute('aria-current');
if (selected && bar.contains(a)) {
const box = a.getBoundingClientRect(), strip = bar.getBoundingClientRect();
if (box.left < strip.left + 5 || box.right > strip.right - 5) {
bar.scrollBy({left: box.left + box.width/2 - strip.left - strip.width/2, behavior: calm() || !announce ? 'instant' : 'smooth'});
}
}
}
const g = list.find(item => item.id === active);
if (announce) {
$('#heard').textContent = g ? $('h2',g).textContent + '. ' + $('h3',g).textContent : 'All cravings';
note({craving:active});
if (location.search || location.hash) history.replaceState(history.state,'',location.pathname);
}
if (g && announce && !calm() && g.animate) {
$('.orbit', g).animate([{transform:'translateY(7px) rotate(-12deg) scale(.86)', opacity:.55}, {transform:'none',opacity:1}], {duration:340,easing:'cubic-bezier(.17,.88,.28,1.17)'});
}
host.classList.add('enhanced');
}
function step(g, delta, focus) {
const list = groups(), next = list[(list.indexOf(g) + delta + list.length) % list.length];
choose(next.id);
if (focus) $(delta < 0 ? '.backward' : '.forward',next).focus({preventScroll:true});
if (deck.getBoundingClientRect().top < -5) bar.scrollIntoView({block:'start'});
}
function shelve(b) {
if (calm() || !b.animate) return;
const target = $('.dock [data-tab=saved] svg'), origin = $('svg',b);
const a = origin.getBoundingClientRect(), z = target.getBoundingClientRect();
const token = origin.cloneNode(true);
token.style.cssText = 'position:fixed;z-index:9;pointer-events:none;width:24px;height:24px;fill:var(--lime);color:#265022;left:'+a.x+'px;top:'+a.y+'px';
host.append(token);
const dx = z.x-a.x, dy = z.y-a.y;
const fly = token.animate([
{transform:'translate(0,0) scale(.65)'},
{transform:'translate('+dx*.47+'px,'+(dy*.28-45)+'px) rotate(-25deg) scale(1.4)',offset:.44},
{transform:'translate('+dx+'px,'+dy+'px) scale(.8)'}
],{duration:490,easing:'ease-in-out'});
fly.onfinish = () => {
token.remove();
if (host.isConnected) target.animate([{scale:1},{scale:1.32,color:'#beff57'},{scale:1}],240);
};
}
select.onchange = () => choose(select.value);
host.addEventListener('click', e => {
const a = e.target.closest('.jump a,.more a'), b = e.target.closest('button');
if (a) {
e.preventDefault();
choose(a.hash.slice(1));
if (!bar.contains(a)) {
$('.jump [aria-current]').focus({preventScroll:true});
bar.scrollIntoView({block:'start',behavior:calm()?'instant':'smooth'});
}
}
if (!b) return;
if (b.matches('.step')) return step(b.closest('.part'), b.matches('.forward') ? 1 : -1, true);
const row = b.closest('[data-pick]');
if (!row) return;
const id = row.dataset.pick, name = $('h3', row).textContent;
if (b.matches('[data-forward]')) {
share({title:name,text:name + '\n' + $('.basis',row).textContent + ' ' + $('.details',row).textContent,url:at(link(id))}, $('.take',row));
} else if (b.matches('[data-pin]')) {
const kept = pins(), had = kept.includes(id);
store.set(pinKey, had ? kept.filter(s => s !== id) : [id,...kept]);
if (pins().includes(id) === had) return b.parentNode.after(said('Storage is unavailable. Share this swap to keep it.'));
reflect();
if (!had) shelve(b);
$('#heard').textContent = name + (had ? ' removed from Saved.' : ' added to Saved.');
}
});
host.onkeydown = e => {
if (!['ArrowLeft','ArrowRight'].includes(e.key) || !e.target.closest('.turn,.jump')) return;
e.preventDefault();
const g = e.target.closest('.part') || document.getElementById(e.target.closest('a').hash.slice(1));
step(g,e.key === 'ArrowRight' ? 1 : -1,!!e.target.closest('.turn'));
if (bar.contains(e.target)) $('.jump [aria-current]').focus({preventScroll:true});
};
deck.ontouchstart = e => { const t = e.touches[0]; x = t.clientX; y = t.clientY; };
deck.ontouchend = e => {
const g = e.target.closest('.turn'), t = e.changedTouches[0], dx = t.clientX - x;
if (g && !e.touches.length && Math.abs(dx) > Math.max(42,Math.abs(t.clientY-y)*1.5)) step(g.parentNode,dx < 0 ? 1 : -1,false);
};
const pick = new URLSearchParams(location.search).get('pick');
const match = pick && $$('.swap',deck).find(r => r.dataset.pick === pick);
const previous = from && groups().find(g => g.dataset.packs.split(' ').includes(from));
const prior = back ? history.state?.craving : undefined;
choose(prior ?? (match?.closest('section').id || previous?.id || location.hash.slice(1) || undefined), false);
if (match) match.parentNode.prepend(match);
if (pick && !match) bar.after(said('That swap is no longer listed. Try another craving.'));
reflect();
const expiry = new MutationObserver(() => choose(active,false));
expiry.observe(bar,{childList:true});
onLeave(() => expiry.disconnect());
}
function shelf(ctx) {
const {host, $, $$, esc, nm, icon, at, index, book, onLeave, store, share, said, note, write, loadPicture, back} = ctx;
const box = $('#saved-list'), starter = box.innerHTML, lead = $('#saved-lead'), send = $('[data-send-list]');
const glyph = (path) => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="${path}"/></svg>`;
const mark = glyph('M6 3h12v18l-6-4.75L6 21Z'), cart = glyph('M3 9h18l-2 11H5ZM7 9l4-6m6 6-4-6M9 13v3m6-3v3');
const grid = glyph('M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z');
let catalog, entries, shown, query = back && history.state?.shelfQuery || '', trip = !!(back && history.state?.trip);
let picked = new Set(read(store,basket)), pending = false;
const pins = () => read(store,pinKey);
function products() {
return ctx.saved.map(x => {
const it = ctx.finder?.bySlug(x.s), held = ctx.finder && !it;
const loose = !held && x.c && (!it || it.loose.includes(x.c));
const msg = held ? 'We are reading this label again.' : loose ? 'Check this pack' :
it && x.a && it.answer !== x.a ? 'Answer updated. Tap to check again.' : '';
const name = it ? it.name : x.n, small = it?.pic;
const large = (ctx.saved.length === 1 || innerWidth >= 900) && navigator.onLine && !navigator.connection?.saveData && small?.endsWith('.s.webp');
const pic = large ? small.replace('.s.webp','.m.webp') : small;
const image = `<span class="initial" aria-hidden="true">${esc(name.slice(0,1))}</span>` +
(pic ? `<img class="${large?'large':''}" src="${at(pic)}" alt="" width="134" height="134" loading="lazy" decoding="async">` : '');
const url = at('is/' + encodeURIComponent(x.s) + '/' + (loose ? '?n=' + encodeURIComponent(x.c) : ''));
return {id:x.s, name, image, url, msg, held, loose};
});
}
function swaps() {
if (!catalog) return [];
return pins().map(key => {
const r = $('[data-pick="'+ CSS.escape(key) +'"]',catalog);
if (!r) return null;
const name = $('h3',r).textContent, image = $('.bite',r).outerHTML;
const msg = $('.basis',r).textContent + ' ' + $('.details',r).textContent;
return {id:'swap:'+key, name, msg, image, url:at(link(key)), swap:true};
}).filter(Boolean);
}
function item(x) {
const key = esc(x.id), label = esc(x.name), done = picked.has(x.id);
const state = x.swap ? ' swap-entry' : '';
const control = trip ? `<label class="tick"><input type="checkbox" data-done="${key}" aria-label="Picked up ${label}"${done?' checked':''}>${glyph('m5 12 5 5L20 6')}</label>` :
`<button class="off" type="button" aria-label="Remove ${label}" data-off="${key}">${mark}</button>`;
return `<li class="stand${state}">${trip?control:''}<a href="${esc(x.url)}"><span class="stock">${x.image}</span><span class="caption"><b>${nm(x.name)}</b>${x.msg?`<i>${esc(x.msg)}</i>`:''}</span></a>${trip?'':control}</li>`;
}
function summary() {
const left = entries.filter(x => !picked.has(x.id));
send.disabled = trip && !left.length;
send.setAttribute('aria-label',trip?'Share items still to pick up':'Share the list');
if (!trip) return;
const n = entries.length-left.length;
$('#count').textContent = n === entries.length ? 'All picked up' : left.length+' of '+entries.length+' left';
$('progress',box).value = n;
$('[data-reset]',box).disabled = !n;
}
function fill() {
shown = entries.filter(x => x.name.toLowerCase().includes(query.toLowerCase().trim()));
const packs = shown.filter(x => !x.swap), choices = shown.filter(x => x.swap);
const shelves = (items,style) => `<ul class="shelves ${style}" role="list">${items.map(item).join('')}</ul>`;
$('.stockroom',box).innerHTML = !shown.length ? '<p class="missing">Nothing on your shelf matches this search.</p>' :
trip ? shelves(shown,'running') : (packs.length ? shelves(packs, 'rack'+(packs.length===1?' solo':'')) : '') +
(choices.length ? '<h2>Saved swaps</h2>'+shelves(choices,'pinned') : '');
summary();
$('#results').textContent = query ? shown.length + ' matching' : '';
}
function paint() {
if (!host.isConnected) return;
entries = [...products(),...swaps()];
send.hidden = !entries.length;
if (!entries.length) {
if (pending) { box.textContent = 'Your saved swaps could not load. Try again when you have signal.'; return; }
trip = false; query = '';
box.innerHTML = starter;
$$('.fan img',box).forEach(loadPicture);
lead.textContent = '';
return;
}
const n = entries.length;
const search = n > 6 || query ? `<label class="within">${icon('check')}<input type="search" aria-label="Search your shelf" placeholder="Search your shelf" value="${esc(query)}" autocomplete="off"><span id="results" role="status"></span></label>` : '<span id="results" class="vh" role="status"></span>';
box.innerHTML = `<div class="modes" role="group" aria-label="View"><button aria-pressed="${!trip}" data-mode="shelf">${grid}Shelf (${n})</button><button aria-pressed="${trip}" data-mode="trip">${cart}Shopping list</button></div>
${trip ? `<div class="progress"><span role="status" id="count"></span><button data-reset>New trip</button><progress max="${n}" aria-label="Picked up"></progress></div>` : ''}
${search}<div class="stockroom"></div>
<div class="restock"><a class="btn main" href="${at('?find')}" data-find>${icon('check')}Find a snack</a><a class="btn" href="${at('swaps/')}">${glyph('M3 8h17l-4-4M21 16H4l4 4')}Swaps</a></div>`;
fill();
ctx.savedSay().then(t => { if (entries.length) lead.textContent = t; });
if (pending) box.append(said('Couldn’t open your saved swaps. Your choices are still on this phone.'));
}
function focus(key) { return $('[data-off="'+CSS.escape(key)+'"]',box); }
function remove(b) {
const key = b.dataset.off, x = entries.find(e => e.id === key), was = picked.delete(key);
const prev = x.swap ? pins() : ctx.saved.slice();
const other = shown.findIndex(e => e.id === key);
const save = x.swap ? list => store.set(pinKey,list) : write;
save(prev.filter(i => x.swap ? 'swap:'+i !== key : i.s !== key));
store.set(basket,[...picked]);
paint();
const feedback = said('Removed '+x.name+'.', 'Undo', () => {
save(prev);
if (was) { picked.add(key); store.set(basket,[...picked]); }
paint();
(focus(key) || $('.within input',box) || $('h1',host)).focus();
});
const next = shown[Math.min(other,shown.length-1)], near = next && focus(next.id)?.closest('li');
if (!near) box.prepend(feedback);
else {
const li = document.createElement('li');
li.className = 'gone'; li.append(feedback); near.before(li);
}
$('button',feedback).focus();
}
send.onclick = () => {
const lines = entries.filter(x => !x.held && (!trip || !picked.has(x.id))).map(x =>
(x.loose?'Not compared yet, check the pack\n':'')+x.name+'\n'+(x.swap?x.msg+'\n':'')+x.url);
if (!lines.length) return send.parentNode.after(said('No current labels to share.'));
share({title:'My list from Halal or Nah', text:[trip?'Still to pick up':'My snacks from Halal or Nah', ...lines, 'Open a snack to see what its US label says.'].join('\n\n')},send.parentNode);
};
box.oninput = e => {
const f = e.target;
if (f.type === 'search') { query = f.value; note({shelfQuery:query}); fill(); }
if (f.dataset.done) {
if (f.checked) picked.add(f.dataset.done); else picked.delete(f.dataset.done);
store.set(basket,[...picked]); summary();
}
};
box.onclick = e => {
const b = e.target.closest('button');
if (!b) return;
if (b.dataset.mode) {
trip = b.dataset.mode === 'trip'; query = '';
note({trip, shelfQuery:''}); paint();
$('.modes [aria-pressed=true]', box).focus({preventScroll:true});
} else if (b.hasAttribute('data-reset')) {
const old = [...picked];
picked.clear(); store.set(basket,[]); fill();
$('.progress').after(said('Ready for a new trip.', 'Undo', () => {
picked = new Set(old); store.set(basket,old); fill(); $('[data-reset]').focus();
}));
$('.said button').focus();
} else if (b.dataset.off) remove(b);
};
if (pins().length) pending = true;
if (pending || (ctx.saved.length && !ctx.finder)) box.textContent = 'Opening your shelf…';
else if (!ctx.saved.length || ctx.finder) paint();
const load = !pending ? null : book().then(pages => {
catalog = document.createElement('template');
catalog.innerHTML = pages['swaps/'].m;
catalog = catalog.content;
window.ended(catalog);
pending = false;
}).catch(() => {});
const packs = ctx.saved.length || document.cookie.match(/(?:^|; )saved=[a-z0-9]/) ? index().then(ctx.mergeSaved).catch(()=>{}) : null;
if (load || packs) Promise.all([load,packs]).then(() => {
if (!host.isConnected) return;
paint();
if (back && history.state?.y) scrollTo(0,history.state.y);
if (catalog) {
const expiry = new MutationObserver(paint);
const check = ctx.checkDates = () => window.ended(catalog);
expiry.observe(catalog,{childList:true,subtree:true});
document.addEventListener('visibilitychange',check);
onLeave(() => { expiry.disconnect(); document.removeEventListener('visibilitychange',check); });
}
});
if (navigator.serviceWorker) navigator.serviceWorker.ready.then(async () => {
if (host.isConnected && entries?.length) lead.textContent = await ctx.savedSay();
});
}

export { show };
