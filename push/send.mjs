// Sends a small "slot" ping to the phone. The phone's service worker writes the actual message
// from on-device data, so nothing personal is stored here or sent through GitHub.
import webpush from 'web-push';
import { readFileSync } from 'node:fs';

const cfg = JSON.parse(readFileSync(new URL('./config.json', import.meta.url), 'utf8'));
const { VAPID_PRIVATE_KEY, PUSH_SUBSCRIPTION, SLOT, DRY_RUN } = process.env;

function currentSlot(now = new Date()) {
  const hour = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', hourCycle: 'h23', timeZone: cfg.timezone }).format(now);
  return cfg.schedule[hour] || null;
}

const slot = (SLOT && SLOT.trim()) || currentSlot();
if (!slot) { console.log('No reminder scheduled this hour.'); process.exit(0); }
if (!VAPID_PRIVATE_KEY || !PUSH_SUBSCRIPTION) {
  console.log('Not set up yet: add the VAPID_PRIVATE_KEY and PUSH_SUBSCRIPTION repository secrets.');
  process.exit(0);
}

let subs;
try { const parsed = JSON.parse(PUSH_SUBSCRIPTION.trim()); subs = Array.isArray(parsed) ? parsed : [parsed]; }
catch { console.error('PUSH_SUBSCRIPTION is not valid JSON. Copy the setup code from RECLAIM again.'); process.exit(1); }

webpush.setVapidDetails(cfg.subject, cfg.vapidPublicKey, VAPID_PRIVATE_KEY.trim());
const payload = JSON.stringify({ slot, sent: Date.now() });

for (const sub of subs) {
  if (DRY_RUN) { const req = webpush.generateRequestDetails(sub, payload, { TTL: 10800 }); console.log('dry run ok', req.method, new URL(req.endpoint).host, req.body.length, 'bytes'); continue; }
  try {
    const res = await webpush.sendNotification(sub, payload, { TTL: 10800, urgency: 'normal', topic: `reclaim-${slot}` });
    console.log(`Sent "${slot}" (${res.statusCode}).`);
  } catch (e) {
    console.error(`Failed (${e.statusCode || 'error'}): ${e.body || e.message}`);
    if (e.statusCode === 404 || e.statusCode === 410) console.error('This phone subscription has expired. Turn notifications on again in RECLAIM and update the PUSH_SUBSCRIPTION secret.');
    if (e.statusCode === 403) console.error('Key mismatch: check VAPID_PRIVATE_KEY matches the app.');
    process.exitCode = 1;
  }
}
