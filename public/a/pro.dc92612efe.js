function makePro(ctx) {
const { $, $$, SITE, YOURS, askAgain, at, calm, cart, codeInAddress, copy, esc, getPro, index, loadAuto, loadRoll, longDay, main, nm, onLeave, page, phoneDay, priceLine, pro, pull, store, useCode, usedUp, waiting, workOut } = ctx;
const wentToPay = () => { const ago = Date.now() - (Number(store.get('buy', 0)) || 0); return !pro() && ago >= 0 && ago < 864e5; };
return function proPage(o = {}) {
const box = $('#pro'), came = codeInAddress(), waits = waiting(), full = !!waits.length && !pro() && !window.free().left;
const form = $('.codeform', box), field = $('#pro-code'), say = $('#pro-say'), buy = $('[data-buy]', box), bar = $('.bar', box), off = $('[data-off]', box), on = $('[data-on]', box), mine = $('.mine', box), printer = $('.printed', box), till = $('[data-till]', box);
let gone = false, fit = null, stand = 0, linked = false, printing = false, hurry = false, done = false, skip = null;
page.classList.remove('full');
onLeave(() => { gone = true; page.classList.remove('code'); });
const mayDraw = (f, no = () => {}) => { if (ctx.roll) f(); else loadRoll().then(() => { if (!gone) f(); }, () => { if (!gone) no(); }); };
const paint = p => {
const asks = !p && wentToPay();
main().classList.toggle('on', !!p); main().classList.toggle('offer', full && !p); main().classList.toggle('paying', asks);
off.hidden = !!p || asks; on.hidden = !p; $('.tell', box).hidden = !!p || asks;
$('.paid', box).hidden = $('.notyet', box).hidden = !asks;
if (asks) form.hidden = false;
$('label', form).classList.toggle('vh', asks);
if (!p) return settle();
$('#pro-until').textContent = longDay(p.until);
if (SITE.PRO_RENEWS) { $('[data-rolling]', box).hidden = !!p.ends; $('[data-ending]', box).hidden = !p.ends; }
const own = (store.get('pro', null) || {}).code, card = $('.mycode', box);
card.hidden = !own;
if (own) {
$('b', card).textContent = own;
$('button', card).onclick = async e => { const b = e.currentTarget, ok = await copy(own); b.textContent = ok ? 'Copied' : 'Hold the code to copy it'; setTimeout(() => { if (b.isConnected) b.textContent = 'Copy'; }, 2500); };
}
receipt();
};
function receipt() {
if (printing || done) return;
const next = $('[data-next]', box), retry = $('[data-waiting]', box), about = $('.about', box), now = $('.won-p', box), way = $('.go', box), old = cart(), todo = old.filter(x => !x.a), all = [...todo, ...old.filter(x => x.a && x.day === phoneDay())], n = todo.length;
retry.hidden = about.hidden = true; now.hidden = !n; printer.hidden = !all.length;
if (n) now.innerHTML = n === 1 ? `Now, about ${todo[0].name === YOURS ? 'your list' : nm(todo[0].name)}\u2026` : `Now, about those ${n} packs\u2026`;
main().classList.toggle('rolled', !!all.length);
if (all.length) $('span', next).textContent = 'Scan the next one';
else if (linked && !old.length) { about.hidden = false; about.textContent = 'Scanned in TikTok or Instagram? Scan those packs again here. No limit now.'; }
if (!all.length) return;
let late = 0;
const wait = on => { clearTimeout(late); way.classList.toggle('later', on); if (on) late = setTimeout(wait, 4500, false); }; // "Scan the next one" comes when the paper is done, or after a while whatever happens
const failed = () => { wait(false); retry.hidden = about.hidden = false; about.textContent = 'We need signal once to open the rest. Try again when you have some.'; };
const run = async () => {
if (printing) return;
printing = done = true; retry.hidden = about.hidden = true; wait(true);
const had = !!ctx.finder;
await Promise.all([index().catch(() => {}), loadAuto().catch(() => {}), new Promise(r => { skip = r; setTimeout(r, calm() ? 0 : 380); })]);
if (gone) return;
if (!had && ctx.finder) ctx.roll.hang(printer, all);
const left = await ctx.roll.print(printer, all, workOut, hurry);
if (gone) return;
printing = hurry = false; wait(false);
if (left) failed();
};
retry.onclick = run;
on.onclick = e => {
if (!printing || (e.target.closest('a, button') && !printer.contains(e.target))) return;
e.preventDefault(); e.stopPropagation(); hurry = true; skip(); ctx.roll.rush();
};
if (n) wait(true);
mayDraw(() => { ctx.roll.hang(printer, all); if (n) run(); }, () => { if (n) failed(); });
if (!n) index().then(() => { if (!gone && ctx.roll && !done) ctx.roll.hang(printer, all); }).catch(() => {});
}
const settle = (y = stand) => {
const c = main().classList, phone = innerWidth < 900, end = s => $(s, box).getBoundingClientRect().bottom + scrollY;
let floor = 0;
if (gone || !box.isConnected || !bar.getClientRects().length) return;
stand = y;
$$('[data-low]', box).forEach(u => { u.style.marginTop = ''; delete u.dataset.low; });
const lay = () => {
c.remove('flat');
const tall = bar.offsetHeight;
c.toggle('flat', phone && (innerHeight < 480 || tall > innerHeight * .37));
main().style.setProperty('--bar', `${tall}px`);
floor = phone && !c.contains('flat') ? innerHeight - tall : 0;
if (fit) fit(p => ({ few: phone && innerHeight < 665, best: !phone ? Math.max(300, innerHeight - 230) : floor ? p.getBoundingClientRect().height + floor - 2 - end('.ways') : innerHeight < 480 ? 0 : 1e5 }));
return !floor || end(full ? '.plans' : '.ways') < floor - 3;
};
const decide = !y && !$('.till.ran', box);
if (decide) { c.toggle('tight', phone && innerHeight < 721); c.toggle('slim', phone && innerHeight < 600); }
let fits = lay();
const shown = $$('.mine .waits', box).filter(x => x.offsetHeight).length;
if (decide && !c.contains('tight') && (!fits || (full && floor && shown && shown < Math.min(3, waits.length)))) { c.add('tight'); fits = lay(); }
if (decide && !c.contains('slim') && !fits) { c.add('slim'); lay(); }
if (floor) for (const at of y ? [0, y] : [0]) for (const u of $$('.gets, .versus, .plans, .ways, .terms p, .codeform label, .pair, #pro-say, .where, .belt, .till .btn, .fine, .tell h2, .tell li, .never, .foot > *', box)) {
const r = u.getBoundingClientRect(), to = u.matches('.pair') ? u.previousElementSibling : u, top = () => to.getBoundingClientRect().top + scrollY - at - (u.matches('.plans') ? 13 : 0);
if (!r.height || top() >= floor || r.bottom + scrollY - at <= floor - 1) continue;
to.dataset.low = '';
for (let i = 0, m = parseFloat(getComputedStyle(to).marginTop); i < 9 && top() < floor + 5; i++) to.style.marginTop = `${m += Math.max(8, floor + 6 - top())}px`;
break;
}
};
const showForm = () => {
const free = () => innerHeight - (bar.getClientRects().length && getComputedStyle(bar).position === 'fixed' ? bar.offsetHeight : 0);
const mid = () => Math.max(0, Math.min(form.getBoundingClientRect().top + scrollY - Math.max(10, (free() - form.offsetHeight) / 2), document.documentElement.scrollHeight - innerHeight));
form.hidden = false;
settle(mid()); settle(mid());
scrollTo({ top: mid(), behavior: calm() ? 'auto' : 'smooth' });
};
if (full) {
const ready = $('#ready', box), h = $('.hero h1', box), h2 = document.createElement('h2'), n = waits.length, name = waits[0].name === YOURS ? 'your list' : waits[0].name;
if (h) { h2.innerHTML = h.innerHTML; h.replaceWith(h2); }
ready.innerHTML = n === 1 ? `<h1 tabindex="-1"${name.length > 30 ? ' class="many"' : ''}>Is ${nm(name)} halal?</h1><p><span>The answer is ready.</span> ${usedUp()}</p>` : `<h1 tabindex="-1">${n} answers are waiting.</h1><p><span>They are ready.</span> ${usedUp()}</p>`;
ready.hidden = mine.hidden = false;
const all = [...waits, ...cart().filter(x => x.a && x.day === phoneDay())];
mayDraw(() => {
const draw = feed => { let room = null; const f = ctx.roll.hang(mine, all, { feed, room: p => room && room(p) }); fit = r => { room = r; f(); }; settle(); };
draw(o.back || wentToPay() ? 0 : 1);
if (!ctx.finder) index().then(() => { if (!gone) draw(0); }).catch(() => {});
const nudge = () => { buy.focus({ preventScroll: true }); if (!calm()) buy.animate([{ transform: 'none' }, { transform: 'scale(1.035)' }, { transform: 'none' }], { duration: 340, easing: 'ease-out' }); };
mine.onclick = e => { const more = $('.all', mine); if (e.target.closest('.waits')) nudge(); else if (!e.target.closest('a, button') && more && !more.hidden) pull(more); };
});
} else {
if (window.free().start && !pro()) { const n = window.free().left; $('[data-stay]', box).textContent = `Stay free, ${n} ${n === 1 ? 'check' : 'checks'} left`; }
const run = till && $('[data-run]', till);
if (run) {
run.onclick = async () => {
run.setAttribute('aria-busy', 'true');
const ok = await Promise.all([loadRoll(), index()]).then(() => true, () => false);
if (gone || !run.isConnected) return;
run.removeAttribute('aria-busy');
if (ok) ctx.roll.belt(till, settle); else run.textContent = 'No signal. Try again';
};
}
}
const pick = () => {
const v = $('input[name=plan]:checked', box).value, url = v === 'year' ? SITE.PRO_YEAR_URL : SITE.PRO_MONTH_URL, each = SITE.PRO_RENEWS, price = v === 'year' ? SITE.PRO_YEAR_PRICE : SITE.PRO_MONTH_PRICE;
if (each) $('.once', box).textContent = `Renews every ${v} at ${price}. Cancel any time.`;
buy.innerHTML = url ? `<span>${full ? getPro(waits.length) : 'Get Pro'}</span><small>${priceLine(v)}</small>` : 'Opens soon';
if (url) { buy.href = url; buy.removeAttribute('aria-disabled'); } else { buy.removeAttribute('href'); buy.setAttribute('aria-disabled', 'true'); }
settle();
};
buy.onclick = () => { if (buy.hasAttribute('href')) store.set('buy', Date.now()); };
$$('input[name=plan]', box).forEach(i => { i.onchange = pick; });
pick();
paint(pro());
askAgain().then(asked => { if (asked && !gone) paint(pro()); });
let wide = innerWidth, high = 0;
const tall = () => $('.ask', box).offsetHeight + bar.offsetHeight, sized = () => requestAnimationFrame(() => { if (gone || (innerWidth === wide && innerWidth < 900 && tall() === high)) return; wide = innerWidth; settle(); high = tall(); });
addEventListener('resize', sized);
const watch = window.ResizeObserver && new ResizeObserver(sized);
if (watch) { watch.observe($('.ask', box)); watch.observe(bar); }
const back = e => { if (!gone && !document.hidden && (e.type !== 'pageshow' || e.persisted) && !main().matches('.on, .paying') && wentToPay()) { paint(null); scrollTo(0, 0); $('.paid', box).focus({ preventScroll: true }); } };
addEventListener('pageshow', back); document.addEventListener('visibilitychange', back);
onLeave(() => { removeEventListener('resize', sized); if (watch) watch.disconnect(); removeEventListener('pageshow', back); document.removeEventListener('visibilitychange', back); });
$('[data-notyet]', box).onclick = () => { store.set('buy', null); say.textContent = ''; form.hidden = true; paint(null); scrollTo(0, 0); const h = $('#ready:not([hidden]) h1', box) || $('.hero h1', box); h.tabIndex = -1; h.focus({ preventScroll: true }); };
const enterCode = () => { form.hidden = false; field.focus({ preventScroll: true }); showForm(); };
$$('[data-code]', box).forEach(b => { b.onclick = enterCode; });
async function check(typed, mailed) {
const go = $('button', form), rest = new Promise(r => setTimeout(r, 900));
if (go.disabled) return;
if (!mailed && typed.trim()) { say.className = 'busy'; say.textContent = 'Checking your code'; go.disabled = true; }
if (waiting().length) for (const f of [loadRoll, index, loadAuto]) f().catch(() => {});
const r = await useCode(typed);
if (typed.trim()) await rest;
go.disabled = false; say.className = '';
if (gone) return;
if (mailed) {
page.classList.remove('code');
if (r.wrong) { field.value = typed; form.hidden = false; }
}
if (!r.offline && codeInAddress()) history.replaceState(history.state, '', location.pathname + location.search);
if (r.wrong) {
say.innerHTML = esc(r.wrong) + (r.help ? ` <a href="mailto:${esc(SITE.SUPPORT_EMAIL)}">${esc(SITE.SUPPORT_EMAIL)}</a>` : '');
if (!mailed) field.focus({ preventScroll: true });
showForm();
return;
}
say.textContent = ''; field.value = ''; form.hidden = true; linked = !!mailed;
store.set('buy', null);
window.chips();
main().classList.add('won');
paint(r);
if (navigator.vibrate && (!navigator.userActivation || navigator.userActivation.hasBeenActive)) navigator.vibrate([25, 70, 45]);
scrollTo(0, 0);
$('.won-h', box).focus({ preventScroll: true });
}
form.onsubmit = e => { e.preventDefault(); field.blur(); check(field.value); };
field.oninput = () => { say.textContent = ''; };
if (came) check(came, true);
};
}

export { makePro };
