// Decides which notification (if any) is due right now, and a dedupe key so each one is sent once per day.
// A slot is due from its hour until 90 minutes later, so a late or skipped scheduler run still catches it.
import { readFileSync, appendFileSync } from 'node:fs';

const cfg = JSON.parse(readFileSync(new URL('./config.json', import.meta.url), 'utf8'));
const WINDOW_MIN = 90;

export function londonParts(now = new Date()) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: cfg.timezone, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
    .formatToParts(now).map(x => [x.type, x.value]));
  return { date: `${p.year}-${p.month}-${p.day}`, minutes: Number(p.hour) * 60 + Number(p.minute) };
}
export function dueSlot(now = new Date()) {
  const { date, minutes } = londonParts(now);
  for (const [hour, slot] of Object.entries(cfg.schedule)) {
    const start = Number(hour) * 60;
    if (minutes >= start && minutes < start + WINDOW_MIN) return { slot, key: `sent-${date}-${slot}` };
  }
  return null;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const requested = (process.env.SLOT || '').trim();
  let out;
  if (requested && requested !== 'auto') out = { slot: requested, key: `manual-${process.env.GITHUB_RUN_ID || Date.now()}` };
  else out = dueSlot() || { slot: '', key: '' };
  console.log(out.slot ? `Due: ${out.slot} (${out.key})` : 'Nothing due right now.');
  if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `slot=${out.slot}\nkey=${out.key}\n`);
}
