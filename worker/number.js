/* A product number in 13 digits, or '' when the last digit does not fit. 8 to 14 digits come in; the short number on small packs is made long. */
const fits = d => [...d].reverse().reduce((n, c, i) => n + c * (i % 2 ? 3 : 1), 0) % 10 === 0;
function long(d) { // the short US number (8 digits, 0 or 1 in front) in its long form
  const [n, a, b, c, e, f, last, x] = d, mid = +last < 3 ? `${a}${b}${last}0000${c}${e}${f}` : last === '3' ? `${a}${b}${c}00000${e}${f}` : last === '4' ? `${a}${b}${c}${e}00000${f}` : `${a}${b}${c}${e}${f}0000${last}`;
  return n + mid + x;
}
export function toWide(text) {
  let d = String(text || '').trim();
  if (!/^\d{8,14}$/.test(d)) return '';
  if (d.length === 14) d = d[0] === '0' ? d.slice(1) : '';
  if (d.length === 8 && d[0] < '2' && fits(long(d))) return long(d).padStart(13, '0');
  return (d.length === 8 || d.length === 12 || d.length === 13) && fits(d) ? d.padStart(13, '0') : '';
}
