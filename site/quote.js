// Turns answers into price lines. No page code in here, so tests can run it.
((g) => {
  // a = { way, have, body, extras: [], features: [], use, date: 'free' | 'soon' | 'YYYY-MM-DD' }
  const daysTo = (iso, today) => { const [y, m, d] = iso.split('-').map(Number); return Math.round((Date.UTC(y, m - 1, d) - Date.UTC(today.getFullYear(), today.getMonth(), today.getDate())) / 864e5); };
  const isRush = (a, P, today = new Date()) => /^\d{4}-/.test(a.date || '') && daysTo(a.date, today) < P.rush.days;
  const quote = (a, lang, P, today = new Date()) => {
    const ko = lang === 'ko', cash = usd => ko ? Math.round(usd * P.wonPerDollar / P.wonRoundTo) * P.wonRoundTo : Math.round(usd / 5) * 5;
    const unit = ko ? P.wonRoundTo : 5, share = (sum, times) => Math.round(sum * (times - 1) / unit + 1e-9) * unit;
    const lines = [], add = (kind, key, amount) => { if (amount) lines.push({ kind, key, amount }); };
    const from = !a.body;                                            // no size picked yet: show the lowest price
    if (a.way || a.body) add('body', a.body || 'bust', cash(P.body[a.body || 'bust'] * P.way[a.way || 'live2d']));
    if (a.have) add('have', a.have, cash(P.have[a.have]));
    for (const k of Object.keys(P.extras)) if (a.extras.includes(k)) add('extras', k, cash(P.extras[k]));
    for (const k of Object.keys(P.features)) if (a.features.includes(k)) add('features', k, cash(P.features[k]));
    const sum = () => lines.reduce((n, l) => n + l.amount, 0);
    if (a.use) add('use', a.use, share(sum(), P.use[a.use]));
    if (isRush(a, P, today)) add('rush', 'rush', share(sum(), P.rush.times));
    return { lines, total: sum(), from: from && lines.length > 0, cash };
  };
  g.QUOTE = { quote, isRush, daysTo };
  if (typeof module !== 'undefined') module.exports = g.QUOTE;
})(typeof window !== 'undefined' ? window : globalThis);
