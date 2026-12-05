// Sends a small "slot" ping to the phone. The phone's service worker writes the actual message
// from on-device data, so nothing personal is stored here or sent through GitHub.
import webpush from 'web-push';
import { readFileSync } from 'node:fs';

const cfg = JSON.parse(readFileSync(new URL('./config.json', import.meta.url), 'utf8'));
const { PUSH_SUBSCRIPTION, SLOT, DRY_RUN } = process.env;

function currentSlot(now = new Date()) {
  const hour = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', hourCycle: 'h23', timeZone: cfg.timezone }).format(now);
  return cfg.schedule[hour] || null;
}

const slot = (SLOT && SLOT.trim()) || currentSlot();
if (!slot) { console.log('No reminder scheduled this hour.'); process.exit(0); }
if (!PUSH_SUBSCRIPTION) { console.log('Not set up yet: add the PUSH_SUBSCRIPTION repository secret (setup code from RECLAIM).'); process.exit(0); }

let devices;
try { const parsed = JSON.parse(PUSH_SUBSCRIPTION.trim()); devices = Array.isArray(parsed) ? parsed : [parsed]; }
catch { console.error('PUSH_SUBSCRIPTION is not valid JSON. Copy the setup code from RECLAIM again.'); process.exit(1); }

const payload = JSON.stringify({ slot, sent: Date.now() });
for (const d of devices) {
  if (!d || !d.subscription || !d.vapidPublicKey || !d.vapidPrivateKey) { console.error('Setup code is incomplete. Copy it from RECLAIM again.'); process.exitCode = 1; continue; }
  const sub = d.subscription;
  const opts = { TTL: 10800, urgency: 'normal', topic: `reclaim-${slot}`, vapidDetails: { subject: cfg.subject, publicKey: d.vapidPublicKey, privateKey: d.vapidPrivateKey } };
  if (DRY_RUN) { const req = webpush.generateRequestDetails(sub, payload, opts); console.log('dry run ok', req.method, new URL(req.endpoint).host, req.body.length, 'bytes, auth', req.headers.Authorization.slice(0, 12)); continue; }
  try {
    const res = await webpush.sendNotification(sub, payload, opts);
    console.log(`Sent "${slot}" (${res.statusCode}).`);
  } catch (e) {
    console.error(`Failed (${e.statusCode || 'error'}): ${e.body || e.message}`);
    if (e.statusCode === 404 || e.statusCode === 410) console.error('This phone subscription has expired. Turn notifications on again in RECLAIM and update the PUSH_SUBSCRIPTION secret.');
    if (e.statusCode === 403) console.error('Key mismatch: copy a fresh setup code from RECLAIM and update the secret.');
    process.exitCode = 1;
  }
}
