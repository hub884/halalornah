/* The shared shelf: what was looked up once is there for everybody. One object for the whole site, so the count of the day's money is exact and one
   product is never looked up twice at the same time. It keeps product numbers, results and sums. It never gets to see anything about the person. */
import { DurableObject } from 'cloudflare:workers';
import { ASIDE, DAY_DOLLARS, EDITION, TIME, WORLD_A_MINUTE } from './limits.js';

const DAY = 86400000;
export class Shelf extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    this.sql.exec('CREATE TABLE IF NOT EXISTS kept (id INTEGER PRIMARY KEY, edition INTEGER, until INTEGER, record TEXT)');
    this.sql.exec('CREATE TABLE IF NOT EXISTS asked (code INTEGER PRIMARY KEY, times INTEGER, last TEXT)');
    this.sql.exec('CREATE TABLE IF NOT EXISTS money (day INTEGER PRIMARY KEY, dollars REAL, looks INTEGER, searches INTEGER)');
    this.turns = new Map(); // what is being looked up right now
    this.world = []; // when Open Food Facts was asked in the last minute
  }

  rows(text, ...values) { return this.sql.exec(text, ...values).toArray(); }

  read(id) {
    const row = this.rows('SELECT record FROM kept WHERE id = ? AND edition = ? AND until > ?', id, EDITION, Date.now())[0];
    return row ? JSON.parse(row.record) : null;
  }

  /* A look-up begins. routes = what could be tried now. { kept } the result is here · { wait } somebody is looking for it this second ·
     { go, tried, product, world } go and look: tried = what found nothing lately, world = Open Food Facts may be asked now */
  begin(id, code, routes) {
    const now = Date.now();
    if (code) this.sql.exec('INSERT INTO asked VALUES (?, 1, ?) ON CONFLICT (code) DO UPDATE SET times = times + 1, last = excluded.last', code, new Date(now).toISOString().slice(0, 10));
    const kept = this.read(id);
    if (kept && (kept.result.status === 'found' || routes.every(x => kept.tried.includes(x)))) return { kept: kept.result };
    const turn = this.turns.get(id);
    if (turn && now - turn.since < TIME.turn) return { wait: true };
    this.turns.set(id, { since: now, waiting: [] });
    const tried = kept ? kept.tried : [];
    let world = routes.includes('world') && !tried.includes('world');
    if (world) {
      this.world = this.world.filter(t => now - t < 60000);
      world = this.world.length < WORLD_A_MINUTE;
      if (world) this.world.push(now);
    }
    return { go: true, tried, product: kept ? kept.product : null, world };
  }

  wait(id, ms) { // the result of the one who is looking, or null
    const turn = this.turns.get(id);
    if (!turn) { const kept = this.read(id); return kept ? kept.result : null; }
    return new Promise(done => {
      const clock = setTimeout(() => done(null), ms);
      turn.waiting.push(result => { clearTimeout(clock); done(result); });
    });
  }

  aside() { // money for one paid look-up: the day it is booked on, or 0 when the day's money is used up
    const day = Math.floor(Date.now() / DAY), spent = (this.rows('SELECT dollars FROM money WHERE day = ?', day)[0] || { dollars: 0 }).dollars;
    if (spent + ASIDE > DAY_DOLLARS) return 0;
    this.sql.exec('INSERT INTO money VALUES (?, ?, 1, 0) ON CONFLICT (day) DO UPDATE SET dollars = dollars + excluded.dollars, looks = looks + 1', day, ASIDE);
    return day;
  }

  /* A look-up ends. result = what the ones who wait get · keep = what goes on the shelf, for days · paid = { day, dollars, searches };
     dollars null = cut off, the real sum is not known, so what was set aside stays booked */
  finish(id, { result, keep, tried, product, days, paid }) {
    if (paid) this.sql.exec('UPDATE money SET dollars = dollars + ?, searches = searches + ? WHERE day = ?', paid.dollars === null ? 0 : paid.dollars - ASIDE, paid.searches, paid.day);
    if (days) this.sql.exec('INSERT INTO kept VALUES (?, ?, ?, ?) ON CONFLICT (id) DO UPDATE SET edition = excluded.edition, until = excluded.until, record = excluded.record', id, EDITION, Date.now() + days * DAY, JSON.stringify({ result: keep, tried, product }));
    const turn = this.turns.get(id);
    this.turns.delete(id);
    if (turn) for (const tell of turn.waiting) tell(result);
  }
}
