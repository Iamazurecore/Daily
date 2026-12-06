// Finds personal reminders due in this 5-minute tick. The list (REMINDERS variable) holds only ids and
// times, never reminder text: the phone fills in the words. Each tick covers (boundary-5min, boundary],
// so every reminder falls into exactly one tick.
import { readFileSync, appendFileSync } from 'node:fs';

const cfg = JSON.parse(readFileSync(new URL('./config.json', import.meta.url), 'utf8'));
const TICK = 5 * 60 * 1000;

function zoneParts(ms) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: cfg.timezone, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', weekday: 'short', hourCycle: 'h23' })
    .formatToParts(new Date(ms)).map(x => [x.type, x.value]));
  return { y: +p.year, m: +p.month, d: +p.day, h: +p.hour, min: +p.minute, wd: p.weekday };
}
// UTC instant of a wall-clock time in the configured zone (handles BST/GMT).
function zonedInstant(y, m, d, h, min) {
  const guess = Date.UTC(y, m - 1, d, h, min);
  const p = zoneParts(guess), offset = Date.UTC(p.y, p.m - 1, p.d, p.h, p.min) - guess;
  return guess - offset;
}
export function dueReminders(list, runAt = Date.now()) {
  const to = Math.floor(runAt / TICK) * TICK, from = to - TICK, out = [];
  for (const r of (list && list.items) || []) {
    if (!r || !r.id) continue;
    if (r.at) { const t = Date.parse(r.at); if (t > from && t <= to) out.push(r.id); continue; }
    if (!r.t || !/^\d\d:\d\d$/.test(r.t)) continue;
    const [hh, mm] = r.t.split(':').map(Number);
    for (const dayOffset of [0, -1]) {
      const p = zoneParts(to + dayOffset * 86400000), t = zonedInstant(p.y, p.m, p.d, hh, mm);
      if (t > from && t <= to) {
        const wd = zoneParts(t).wd;
        if (r.rep === 'weekdays' && (wd === 'Sat' || wd === 'Sun')) break;
        out.push(r.id); break;
      }
    }
  }
  return { boundary: new Date(to).toISOString(), ids: [...new Set(out)] };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const manual = (process.env.SLOT || '').trim();
  let list = { items: [] };
  try { if (process.env.REMINDERS) list = JSON.parse(process.env.REMINDERS); } catch { console.log('REMINDERS variable is not valid JSON; ignoring.'); }
  const runAt = process.env.RUN_AT ? Date.parse(process.env.RUN_AT) : Date.now();
  const { boundary, ids } = manual && manual !== 'auto' ? { boundary: '', ids: [] } : dueReminders(list, runAt);
  const payloads = ids.map(id => ({ slot: 'reminder', id, sent: Date.now() }));
  console.log(ids.length ? `Reminders due at ${boundary}: ${ids.length}` : 'No personal reminders due.');
  if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `count=${ids.length}\nkey=rem-${boundary}\npayloads=${JSON.stringify(payloads)}\n`);
}
