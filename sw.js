/* RECLAIM service worker: offline shell + notifications written on-device */
const CACHE = 'reclaim-3925dc1417';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-180.png'];
const FALLBACK_VERSES = [{"t": "The LORD will guard you from all evil; He will preserve your soul. The LORD will watch over your coming and going, both now and forevermore.", "r": "Psalm 121:7-8"}, {"t": "God is our refuge and strength, an ever-present help in times of trouble.", "r": "Psalm 46:1"}, {"t": "But the Lord is faithful, and He will strengthen you and guard you from the evil one.", "r": "2 Thessalonians 3:3"}, {"t": "I will lie down and sleep in peace, for You alone, O LORD, make me dwell in safety.", "r": "Psalm 4:8"}, {"t": "The name of the LORD is a strong tower; the righteous run to it and are safe.", "r": "Proverbs 18:10"}, {"t": "The LORD is my rock, my fortress, and my deliverer. My God is my rock, in whom I take refuge, my shield, and the horn of my salvation, my stronghold.", "r": "Psalm 18:2"}, {"t": "The LORD Himself goes before you; He will be with you. He will never leave you nor forsake you. Do not be afraid or discouraged.”", "r": "Deuteronomy 31:8"}, {"t": "Do not fear, for I am with you; do not be afraid, for I am your God. I will strengthen you; I will surely help you; I will uphold you with My right hand of righteousness.", "r": "Isaiah 41:10"}, {"t": "Have I not commanded you to be strong and courageous? Do not be afraid; do not be discouraged, for the LORD your God is with you wherever you go.”", "r": "Joshua 1:9"}, {"t": "Even though I walk through the valley of the shadow of death, I will fear no evil, for You are with me; Your rod and Your staff, they comfort me.", "r": "Psalm 23:4"}, {"t": "For God has not given us a spirit of fear, but of power, love, and self-control.", "r": "2 Timothy 1:7"}, {"t": "Cast all your anxiety on Him, because He cares for you.", "r": "1 Peter 5:7"}, {"t": "When I am afraid, I put my trust in You.", "r": "Psalm 56:3"}, {"t": "Peace I leave with you; My peace I give to you. I do not give to you as the world gives. Do not let your hearts be troubled; do not be afraid.", "r": "John 14:27"}, {"t": "Therefore do not worry about tomorrow, for tomorrow will worry about itself. Today has enough trouble of its own.", "r": "Matthew 6:34"}, {"t": "I sought the LORD, and He answered me; He delivered me from all my fears.", "r": "Psalm 34:4"}, {"t": "I can do all things through Christ who gives me strength.", "r": "Philippians 4:13"}, {"t": "But those who wait upon the LORD will renew their strength; they will mount up with wings like eagles; they will run and not grow weary, they will walk and not faint.", "r": "Isaiah 40:31"}, {"t": "My flesh and my heart may fail, but God is the strength of my heart and my portion forever.", "r": "Psalm 73:26"}, {"t": "He gives power to the faint and increases the strength of the weak.", "r": "Isaiah 40:29"}, {"t": "Finally, be strong in the Lord and in His mighty power.", "r": "Ephesians 6:10"}, {"t": "The LORD is my strength and my shield; my heart trusts in Him, and I am helped. Therefore my heart rejoices, and I give thanks to Him with my song.", "r": "Psalm 28:7"}, {"t": "Let us not grow weary in well-doing, for in due time we will reap a harvest if we do not give up.", "r": "Galatians 6:9"}, {"t": "Whatever you do, work at it with your whole being, for the Lord and not for men,", "r": "Colossians 3:23"}, {"t": "For though a righteous man may fall seven times, he still gets up; but the wicked stumble in bad times.", "r": "Proverbs 24:16"}, {"t": "Therefore, my beloved brothers, be steadfast and immovable. Always excel in the work of the Lord, because you know that your labor in the Lord is not in vain.", "r": "1 Corinthians 15:58"}, {"t": "There is profit in all labor, but mere talk leads only to poverty.", "r": "Proverbs 14:23"}, {"t": "Whatever you find to do with your hands, do it with all your might, for in Sheol, where you are going, there is no work or planning or knowledge or wisdom.", "r": "Ecclesiastes 9:10"}, {"t": "The slacker craves yet has nothing, but the soul of the diligent is fully satisfied.", "r": "Proverbs 13:4"}, {"t": "No discipline seems enjoyable at the time, but painful. Later on, however, it yields a harvest of righteousness and peace to those who have been trained by it.", "r": "Hebrews 12:11"}, {"t": "Whoever loves discipline loves knowledge, but he who hates correction is stupid.", "r": "Proverbs 12:1"}, {"t": "The plans of the diligent bring plenty, as surely as haste leads to poverty.", "r": "Proverbs 21:5"}, {"t": "Like a city whose walls are broken down is a man who does not control his temper.", "r": "Proverbs 25:28"}, {"t": "But the fruit of the Spirit is love, joy, peace, patience, kindness, goodness, faithfulness, gentleness, and self-control. Against such things there is no law.", "r": "Galatians 5:22-23"}, {"t": "He who is slow to anger is better than a warrior, and he who controls his temper is greater than one who captures a city.", "r": "Proverbs 16:32"}, {"t": "Be sober-minded and alert. Your adversary the devil prowls around like a roaring lion, seeking someone to devour.", "r": "1 Peter 5:8"}, {"t": "Blessed is the man who perseveres under trial, because when he has stood the test, he will receive the crown of life that God has promised to those who love Him.", "r": "James 1:12"}, {"t": "Submit yourselves, then, to God. Resist the devil, and he will flee from you.", "r": "James 4:7"}, {"t": "How can a young man keep his way pure? By guarding it according to Your word.", "r": "Psalm 119:9"}, {"t": "I have hidden Your word in my heart that I might not sin against You.", "r": "Psalm 119:11"}, {"t": "“Watch and pray so that you will not enter into temptation. For the spirit is willing, but the body is weak.”", "r": "Matthew 26:41"}, {"t": "Flee from youthful passions and pursue righteousness, faith, love, and peace, together with those who call on the Lord out of a pure heart.", "r": "2 Timothy 2:22"}, {"t": "“I have made a covenant with my eyes. How then could I gaze with desire at a virgin?", "r": "Job 31:1"}, {"t": "Instead, clothe yourselves with the Lord Jesus Christ, and make no provision for the desires of the flesh.", "r": "Romans 13:14"}, {"t": "Trust in the LORD with all your heart, and lean not on your own understanding; in all your ways acknowledge Him, and He will make your paths straight.", "r": "Proverbs 3:5-6"}, {"t": "Now if any of you lacks wisdom, he should ask God, who gives generously to all without finding fault, and it will be given to him.", "r": "James 1:5"}, {"t": "Your word is a lamp to my feet and a light to my path.", "r": "Psalm 119:105"}, {"t": "Guard your heart with all diligence, for from it flow springs of life.", "r": "Proverbs 4:23"}, {"t": "I will instruct you and teach you the way you should go; I will give you counsel and watch over you.", "r": "Psalm 32:8"}, {"t": "Commit your works to the LORD and your plans will be achieved.", "r": "Proverbs 16:3"}, {"t": "So teach us to number our days, that we may present a heart of wisdom.", "r": "Psalm 90:12"}, {"t": "Pay careful attention, then, to how you walk, not as unwise but as wise, redeeming the time, because the days are evil.", "r": "Ephesians 5:15-16"}, {"t": "Wait patiently for the LORD; be strong and courageous. Wait patiently for the LORD!", "r": "Psalm 27:14"}, {"t": "Be joyful in hope, patient in affliction, persistent in prayer.", "r": "Romans 12:12"}, {"t": "The LORD is good to those who wait for Him, to the soul who seeks Him. It is good to wait quietly for the salvation of the LORD.", "r": "Lamentations 3:25-26"}, {"t": "Not only that, but we also rejoice in our sufferings, because we know that suffering produces perseverance; perseverance, character; and character, hope.", "r": "Romans 5:3-4"}, {"t": "The end of a matter is better than the beginning, and a patient spirit is better than a proud one.", "r": "Ecclesiastes 7:8"}, {"t": "For I know the plans I have for you, declares the LORD, plans to prosper you and not to harm you, to give you a future and a hope.", "r": "Jeremiah 29:11"}, {"t": "A man’s heart plans his course, but the LORD determines his steps.", "r": "Proverbs 16:9"}, {"t": "And we know that God works all things together for the good of those who love Him, who are called according to His purpose.", "r": "Romans 8:28"}, {"t": "For we are God’s workmanship, created in Christ Jesus to do good works, which God prepared in advance as our way of life.", "r": "Ephesians 2:10"}, {"t": "Commit your way to the LORD; trust in Him, and He will do it.", "r": "Psalm 37:5"}, {"t": "He is like a tree planted by streams of water, yielding its fruit in season, whose leaf does not wither, and who prospers in all he does.", "r": "Psalm 1:3"}, {"t": "Therefore, there is now no condemnation for those who are in Christ Jesus.", "r": "Romans 8:1"}, {"t": "Because of the loving devotion of the LORD we are not consumed, for His mercies never fail. They are new every morning; great is Your faithfulness!", "r": "Lamentations 3:22-23"}, {"t": "The LORD is near to the brokenhearted; He saves the contrite in spirit.", "r": "Psalm 34:18"}, {"t": "We are hard pressed on all sides, but not crushed; perplexed, but not in despair; persecuted, but not forsaken; struck down, but not destroyed.", "r": "2 Corinthians 4:8-9"}, {"t": "For His anger is fleeting, but His favor lasts a lifetime. Weeping may stay the night, but joy comes in the morning.", "r": "Psalm 30:5"}, {"t": "Do not gloat over me, my enemy! Though I have fallen, I will arise; though I sit in darkness, the LORD will be my light.", "r": "Micah 7:8"}, {"t": "I have told you these things so that in Me you may have peace. In the world you will have tribulation. But take courage; I have overcome the world!”", "r": "John 16:33"}, {"t": "If we confess our sins, He is faithful and just to forgive us our sins and to cleanse us from all unrighteousness.", "r": "1 John 1:9"}, {"t": "He heals the brokenhearted and binds up their wounds.", "r": "Psalm 147:3"}, {"t": "Now faith is the assurance of what we hope for and the certainty of what we do not see.", "r": "Hebrews 11:1"}, {"t": "Now may the God of hope fill you with all joy and peace as you believe in Him, so that you may overflow with hope by the power of the Holy Spirit.", "r": "Romans 15:13"}, {"t": "Immediately the boy’s father cried out, “I do believe; help my unbelief!”", "r": "Mark 9:24"}, {"t": "Keep your lives free from the love of money and be content with what you have, for God has said: “Never will I leave you, never will I forsake you.”", "r": "Hebrews 13:5"}, {"t": "The LORD your God is among you; He is mighty to save. He will rejoice over you with gladness; He will quiet you with His love; He will rejoice over you with singing.”", "r": "Zephaniah 3:17"}, {"t": "You will keep in perfect peace the steadfast of mind, because he trusts in You.", "r": "Isaiah 26:3"}, {"t": "“Be still and know that I am God; I will be exalted among the nations, I will be exalted over the earth.”", "r": "Psalm 46:10"}];
const QUOTES = [["Rome wasn’t built in a day.", "Proverb"], ["Fall seven times, stand up eight.", "Japanese proverb"], ["Slow and steady wins the race.", "Aesop"], ["Little by little, a little becomes a lot.", "Tanzanian proverb"], ["Be not afraid of going slowly; be afraid only of standing still.", "Chinese proverb"], ["The best time to plant a tree was 20 years ago. The second best time is now.", "Proverb"], ["A journey of a thousand miles begins with a single step.", "Laozi"], ["The man who moves a mountain begins by carrying away small stones.", "Proverb"], ["We suffer more often in imagination than in reality.", "Seneca"], ["Difficulties strengthen the mind, as labour does the body.", "Seneca"], ["Waste no more time arguing what a good man should be. Be one.", "Marcus Aurelius"], ["No man is free who is not master of himself.", "Epictetus"], ["First say to yourself what you would be; then do what you have to do.", "Epictetus"], ["Well done is better than well said.", "Benjamin Franklin"], ["Energy and persistence conquer all things.", "Benjamin Franklin"], ["Discipline is the bridge between goals and accomplishment.", "Jim Rohn"], ["Motivation is what gets you started. Habit is what keeps you going.", "Jim Ryun"], ["Don’t count the days. Make the days count.", "Muhammad Ali"], ["Hard work beats talent when talent doesn’t work hard.", "Tim Notke"], ["Small deeds done are better than great deeds planned.", "Peter Marshall"], ["Success is the sum of small efforts, repeated day in and day out.", "Robert Collier"], ["What you do every day matters more than what you do once in a while.", "Gretchen Rubin"], ["Champions keep playing until they get it right.", "Billie Jean King"], ["The secret of getting ahead is getting started.", "Saying"], ["Suffer the pain of discipline or suffer the pain of regret.", "Saying"], ["Patience is bitter, but its fruit is sweet.", "Proverb"], ["Don’t wish it were easier. Wish you were better.", "Jim Rohn"], ["You don’t have to be great to start, but you have to start to be great.", "Zig Ziglar"], ["It is not that we have a short time to live, but that we waste a lot of it.", "Seneca"], ["Courage is not the absence of fear, but acting in spite of it.", "Saying"]];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).catch(() => { }));
  self.skipWaiting();
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Network first (so updates arrive immediately), cache as offline fallback.
self.addEventListener('fetch', (e) => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url); if (url.origin !== location.origin) return;
  e.respondWith(fetch(req).then(res => {
    if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  }).catch(() => caches.match(req).then(r => r || caches.match('./'))));
});

function readKV(key) {
  return new Promise((resolve) => {
    try {
      const o = indexedDB.open('reclaim-sw', 1);
      o.onupgradeneeded = () => o.result.createObjectStore('kv');
      o.onsuccess = () => { try { const g = o.result.transaction('kv', 'readonly').objectStore('kv').get(key); g.onsuccess = () => resolve(g.result || null); g.onerror = () => resolve(null); } catch { resolve(null); } };
      o.onerror = () => resolve(null);
    } catch { resolve(null); }
  });
}
function readSummary() {
  return new Promise((resolve) => {
    try {
      const o = indexedDB.open('reclaim-sw', 1);
      o.onupgradeneeded = () => o.result.createObjectStore('kv');
      o.onsuccess = () => { try { const g = o.result.transaction('kv', 'readonly').objectStore('kv').get('summary'); g.onsuccess = () => resolve(g.result || null); g.onerror = () => resolve(null); } catch { resolve(null); } };
      o.onerror = () => resolve(null);
    } catch { resolve(null); }
  });
}
const pad = (n) => String(n).padStart(2, '0');
const ymd = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
// same day rule as the app: your day ends at 4am, so a 1:30am check-in belongs to the evening before
const myDay = () => { const d = new Date(); if (d.getHours() < 4) d.setDate(d.getDate() - 1); return ymd(d); };
const plural = (n, w) => `${n} ${n === 1 ? w : w + 's'}`;

function verseFor(s) {
  if (s && (s.discreet || s.scripture === false)) return null;
  if (s && s.date === myDay() && s.verse) return s.verse;
  const day = Math.floor(Date.now() / 86400000);
  return FALLBACK_VERSES[day % FALLBACK_VERSES.length];
}
function quoteFor(s) {
  if (s && s.date === myDay() && s.quote) return s.quote;
  const [q, a] = QUOTES[(Math.floor(Date.now() / 86400000) + 7) % QUOTES.length]; return { q, a };
}
function compose(slot, s) {
  const qt = quoteFor(s), qline = `\u201c${qt.q}\u201d (${qt.a})`;
  const fresh = !!(s && s.date === myDay());
  const v = verseFor(s);
  const vt = v ? `${v.t} (${v.r})` : '';
  const streakLine = !s ? '' : fresh && s.todayMet ? `Day ${s.streak} secured.` : (s.prior || s.streak) ? `Your streak is at ${plural(fresh ? s.prior : s.streak, 'day')}.` : '';
  switch (slot) {
    case 'morning':
      return { title: 'Good morning', body: vt || (s && s.discreet ? 'Your verse for today is ready.' : 'Your first 30 minutes belong to you. Phone down, day up.') };
    case 'midday':
      if (fresh && s.todayMet) return { title: 'Check-in', body: 'Every commitment is done today. Streak secured.' };
      if (fresh) return { title: 'Check-in', body: `${s.done} of ${s.total} done. ${plural(s.left, 'commitment')} to go. ${streakLine}`.trim() };
      return { title: 'Check-in', body: 'How is today going? Open RECLAIM and tick off what you’ve done.' };
    case 'afternoon':
      if (fresh && s.todayMet) return { title: 'All done today', body: 'Every commitment kept. Protect your evening and sleep on time.' };
      if (fresh && !s.moved) return { title: 'Move for 15 minutes', body: `${qline} 15 minutes today beats zero tomorrow.` };
      if (fresh && s.focusMin < s.focusTarget) return { title: 'One focus session', body: `${qline} Five minutes is enough to start.` };
      return { title: 'Keep going', body: `${qline} Have you done your most important task today?` };
    case 'evening': {
      if (fresh && s.checkedIn) return { title: `\u{1F525} Day ${s.streak} secured`, body: v ? vt : 'Checked in. Rest well and protect your sleep.' };
      const n = s ? (fresh ? s.prior : s.streak) : 0;
      return { title: 'Time to check in \u{1F525}', body: n ? `Tap to check in and keep your ${n}-day streak. Open until 4am.` : 'Tap to check in and light your first flame. Open until 4am.', checkin: true };
    }
    case 'lastcall': {
      if (fresh && s.checkedIn) return { title: 'You\u2019re checked in', body: `Day ${s.streak} is safe. Phone down soon. ${qline}` };
      const n = s ? (fresh ? s.prior : s.streak) : 0;
      return { title: 'Don\u2019t sleep on your streak', body: n ? `Tap to check in now. Your ${n}-day streak \u{1F525} is waiting. Open until 4am.` : 'Tap to check in before you sleep. Open until 4am.', checkin: true };
    }
    case 'latenight': {
      if (fresh && s.checkedIn) return { title: 'Checked in. Sleep well', body: `Day ${s.streak} is safe. Phone away from the bed.` };
      const n = s ? (fresh ? s.prior : s.streak) : 0;
      return { title: 'Check in before 4am \u{1F525}', body: n ? `You're home. One minute to check in and keep your ${n}-day streak.` : 'You\u2019re home. One minute to check in before 4am.', checkin: true };
    }
    case 'night':
      return { title: 'Wind down', body: `Put your phone away. ${qline}` };
    case 'test':
      return { title: 'RECLAIM', body: 'Notifications are working. You’ll hear from me at your check-in times.' };
    default:
      return { title: 'RECLAIM', body: 'Time for a quick check-in.' };
  }
}
self.addEventListener('push', (e) => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch { }
  e.waitUntil((d.slot === 'reminder' ? readKV('reminders').then(t => ({ title: 'Reminder', body: (t && t[d.id]) || 'You set a reminder for now.' })) : readSummary().then(s => compose(d.slot || 'checkin', s))).then(m => {
    return self.registration.showNotification(m.title, { body: m.body, tag: 'reclaim-' + (d.slot || 'x') + '-' + (d.id || '') + (d.sent || Date.now()), requireInteraction: d.slot === 'reminder', renotify: true, icon: './icon-192.png', data: { url: m.checkin ? './#checkin' : './', checkin: !!m.checkin } });
  }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const data = e.notification.data || {};
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(ws => {
    for (const w of ws) if ('focus' in w) { if (data.checkin) w.postMessage({ type: 'open-checkin' }); return w.focus(); }
    return self.clients.openWindow(data.url || './');
  }));
});
