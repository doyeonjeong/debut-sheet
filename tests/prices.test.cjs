// node tests/prices.test.cjs
// First: totals worked out by hand from the sample list below. Then: every combination of answers with your own shared/prices.js.
const SAMPLE = { body: { bust: 240, half: 420, full: 680 }, way: { live2d: 1, rework: 1.4, new3d: 2.6 }, have: { ready: -40, art: 0, refs: 60, nothing: 120 }, extras: { ears: 60, wings: 90, outfit: 140, prop: 45 },
  features: { faces: 45, tracking: 120, spare: 130, sway: 55 }, use: { personal: 1, stream: 1.2, sell: 1.6 }, rush: { days: 30, times: 1.25 }, wonPerDollar: 1335, wonRoundTo: 10000 };
const vm = require('vm'), fs = require('fs'), path = require('path'), R = path.join(__dirname, '..'), w = {}; vm.runInNewContext(fs.readFileSync(R + '/shared/prices.js', 'utf8'), { window: w });
const P = w.PRICES, { quote } = require(R + '/site/quote.js'), today = new Date(2027, 0, 1), base = { extras: [], features: [] }; let bad = 0, n = 0;
const is = (name, a, en, ko) => { for (const [l, want] of [['en', en], ['ko', ko]]) { n++; const got = quote({ ...base, ...a }, l, SAMPLE, today).total; if (got !== want) { bad++; console.log('WRONG', name, l, 'got', got, 'want', want); } } };
is('nothing picked', {}, 0, 0);
is('way only: lowest size', { way: 'live2d' }, 240, 320000);
is('3D way only', { way: 'new3d' }, 625, 830000);                                                             // 624 -> 625, 833,040 -> 830,000
is('discount', { way: 'live2d', have: 'ready', body: 'bust' }, 200, 270000);                                   // 240-40, 32-5
is('plain waist up', { way: 'live2d', have: 'art', body: 'half', use: 'personal', date: 'free' }, 420, 560000);
is('stream', { way: 'live2d', have: 'art', body: 'full', extras: ['ears', 'outfit'], use: 'stream', date: 'soon' }, 1055, 1420000);   // 880 +176->175 ; 118 +23.6->24
is('all, goods, rush', { way: 'new3d', have: 'nothing', body: 'full', extras: ['ears', 'wings', 'outfit', 'prop'], features: ['faces', 'tracking', 'spare', 'sway'], use: 'sell', date: '2027-01-20' }, 5150, 6860000);   // en 1770+120+335+350=2575, +1545, +1030 ; ko 236+16+45+46=343, +206, +137 (x 10,000)
is('30 days away is not a rush', { way: 'live2d', body: 'full', date: '2027-01-31' }, 680, 910000);
is('29 days away is', { way: 'live2d', body: 'full', date: '2027-01-30' }, 850, 1140000);                      // 91*1.25 = 113.75 -> 23 more
const subs = o => { const k = Object.keys(o); return [...Array(1 << k.length)].map((_, i) => k.filter((_, j) => i >> j & 1)); };
for (const l of ['en', 'ko']) for (const way in P.way) for (const body in P.body) for (const have in P.have) for (const use in P.use) for (const extras of subs(P.extras)) for (const features of subs(P.features)) for (const date of ['free', '2027-01-05']) {
  const q = quote({ way, body, have, use, extras, features, date }, l, P, today); n++;
  const usd = (P.body[body] * P.way[way] + P.have[have] + extras.reduce((s, k) => s + P.extras[k], 0) + features.reduce((s, k) => s + P.features[k], 0)) * P.use[use] * (date === 'free' ? 1 : P.rush.times), exact = l === 'ko' ? usd * P.wonPerDollar : usd;
  if (q.lines.reduce((s, x) => s + x.amount, 0) !== q.total || Math.abs(q.total - exact) > (l === 'ko' ? 11 * P.wonRoundTo : 28) || q.total <= 0 || q.total % (l === 'ko' ? P.wonRoundTo : 5)) { bad++; if (bad < 9) console.log('OFF', l, way, body, have, use, extras, features, date, q.total, exact); }
}
console.log(bad ? `${bad} of ${n} wrong` : `all ${n} right`); process.exit(bad ? 1 : 0);
