/* Every limit of the look-up, in one place. How often one phone may ask stands in wrangler.jsonc (ratelimits). */
export const DAY_DOLLARS = 3; // the paid step never spends more than this in one day; a day starts at 00:00 UTC
export const ASIDE = 0.05; // set aside before one paid look-up starts; the real price takes its place when it is done
export const WORLD_A_MINUTE = 12; // Open Food Facts allows 15 product questions a minute from one address
export const TIME = { all: 18500, shelf: 1500, world: 3000, words: 5000, web: 14000, page: 3000, turn: 25000 }; // milliseconds; the page itself stops after 20 seconds
export const DAYS = { found: 45, not_found: 7, unread: 1 }; // how long a result is kept; unread = there is a list, but it could not be read safely
export const EDITION = 1; // one higher: every kept result is looked up again
export const NEVER = []; // product numbers (13 digits) that get no automatic answer
