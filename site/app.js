(() => {
  const P = PRICES, $ = q => document.querySelector(q), root = document.documentElement, wide = matchMedia('(min-width: 900px)'), calm = matchMedia('(prefers-reduced-motion: reduce)');
  const STEPS = ['way', 'have', 'body', 'extras', 'use', 'features', 'budget', 'date'], MANY = ['extras', 'features'];
  const OPTS = { way: Object.keys(P.way), have: Object.keys(P.have), body: Object.keys(P.body), extras: Object.keys(P.extras), use: Object.keys(P.use), features: Object.keys(P.features), budget: [...P.budget.dollars.keys(), P.budget.dollars.length], date: ['free', 'soon', 'pick'] };
  const blank = () => ({ way: '', have: '', body: '', extras: [], use: '', features: [], budget: '', date: '' });
  const stage = 'outfit' in P.extras ? ['outfit'] : [];
  const show = { ...blank(), way: 'live2d', body: 'full', extras: calm.matches ? stage : [] };       // the example on the first screen; it changes clothes once
  const s = { step: 'intro', lang: SITE.defaultLang, a: blank(), words: '', back: false, month: null, last: '' };
  try { Object.assign(s, JSON.parse(sessionStorage.getItem('brief') || '{}'), { month: null, last: '' }); } catch {}
  // a price line that was deleted since the answers were saved
  for (const k of MANY) s.a[k] = s.a[k].filter(o => o in P[k]);
  if (history.state?.step) Object.assign(s, { step: history.state.step, back: !!history.state.back });
  if (TEXT[location.hash.slice(1)]) s.lang = location.hash.slice(1);
  const keep = () => { try { sessionStorage.setItem('brief', JSON.stringify({ step: s.step, lang: s.lang, a: s.a, words: s.words, back: s.back })); } catch {} };

  // words and money
  const t = () => TEXT[s.lang], esc = x => String(x).replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`), put = (str, o) => str.replace(/\{(\w)\}/g, (_, k) => o[k]);
  const ph = str => str.split('|').map(p => `<span class="ph">${esc(p)}</span>`).join(' '), flat = str => str.replaceAll('|', ' ');
  const money = n => s.lang === 'ko' ? n.toLocaleString('ko-KR') + '원' : '$' + n.toLocaleString('en-US'), signed = n => n ? (n < 0 ? '−' : '+') + money(Math.abs(n)) : t().same;
  const locale = () => s.lang === 'ko' ? 'ko-KR' : 'en-US', longDate = d => new Intl.DateTimeFormat(locale(), { dateStyle: 'long' }).format(d), day = iso => { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d); };
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`, picked = d => /^\d{4}-/.test(d);
  const now = () => s.step === 'intro' ? show : s.a, bill = () => QUOTE.quote(now(), s.lang, P), percent = x => Math.round((x - 1) * 100);
  const limit = () => { const b = P.budget[s.lang === 'ko' ? 'won' : 'dollars']; return b[s.a.budget]; };
  const name = (k, v) => k === 'have' && v === 'ready' ? t().ready[s.a.way || 'live2d']
    : k === 'budget' ? (v === '' || v === 'skip' ? t().skipped : (b => v < b.length ? put(t().upTo, { x: money(b[v]) }) : put(t().over, { x: money(b[b.length - 1]) }))(P.budget[s.lang === 'ko' ? 'won' : 'dollars']))
    : k === 'date' && picked(v) ? longDate(day(v)) : k === 'date' && !['free', 'soon'].includes(v) ? t().skipped : t()[k][v];
  const lineName = l => l.kind === 'body' ? `${t().way[now().way || 'live2d']}, ${t().body[l.key]}` : l.kind === 'use' ? `${t().useName[l.key]}, ${put(t().more, { n: percent(P.use[l.key]) })}` : l.kind === 'rush' ? `${put(t().rush, { d: P.rush.days })}, ${put(t().more, { n: percent(P.rush.times) })}` : name(l.kind, l.key);

  const alt = () => CHARACTER.alt?.[s.lang] || t().alt;

  // the canvas
  const fig = $('#fig'), board = $('#board'), spare = $('#spare'), useCard = $('#useCard'); FIGURE.mount(fig, true); FIGURE.mount(spare.firstElementChild);
  const layout = () => {
    if (s.step === 'brief') return; const a = now(), on = new Set(a.extras), w = board.clientWidth, h = board.clientHeight, top = !wide.matches && s.step === 'intro' ? $('.title').offsetHeight + 30 : 0;
    // expressions and face tracking are easier to see up close
    const near = s.step === 'features' && ['faces', 'tracking'].includes(s.last) && a.features.includes(s.last), body = near ? 'bust' : a.body;
    FIGURE.fit(fig, FIGURE.view(body, on), w, h - top, body !== 'full', top); root.dataset.view = body || 'none';
    FIGURE.fit(spare.firstElementChild, FIGURE.view('full', new Set()), spare.clientWidth, spare.clientHeight);
    const m = useCard.querySelector('.fig'); if (m) { const v = FIGURE.view(useCard.dataset.kind === 'sell' ? 'full' : 'bust', new Set()), b = m.parentElement; FIGURE.fit(m, v, b.clientWidth, b.clientHeight, useCard.dataset.kind !== 'sell'); }
  };
  const paintFigure = () => {
    const a = now(), on = new Set(a.extras), other = new Set(on); other.has('outfit') ? other.delete('outfit') : other.add('outfit'); ['ears', 'wings', 'prop'].forEach(k => other.delete(k));
    const use = s.step === 'intro' ? '' : a.use;
    if (useCard.dataset.kind !== use) { useCard.dataset.kind = use; useCard.innerHTML = use ? `<div class="scene">${use === 'stream' ? '<i class="chat"></i>' : ''}<div class="who"><div></div></div></div>` : ''; if (use) FIGURE.mount(useCard.querySelector('.who > div')); }
    FIGURE.wear(fig, on); FIGURE.wear(spare.firstElementChild, other); const m = useCard.querySelector('.fig'); m && FIGURE.wear(m, on);
    root.dataset.way = a.way || ''; root.dataset.have = a.have || ''; root.dataset.body = a.body || 'none'; for (const k of OPTS.features) root.toggleAttribute('data-f-' + k, a.features.includes(k));
    fig.setAttribute('role', 'img'); fig.setAttribute('aria-label', `${alt()}. ${t().shows} ${[a.body && t().body[a.body], ...(a.extras.length ? OPTS.extras.filter(k => on.has(k)).map(k => t().extras[k]) : [t().plain])].filter(Boolean).join(', ')}`);
  };

  // layers and total
  const ORDER = ['prop', 'wings', 'ears', 'outfit'].filter(k => k in P.extras), eye = '<svg class="eye" viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12S6 5.8 12 5.8 21.5 12 21.5 12 18 18.2 12 18.2 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="2.7"/></svg>';
  const thumb = k => { const set = CHARACTER.thumb?.[k]; if (set) return set; const L = CHARACTER.layers, l = k === 'body' ? L.find(l => l.body && !l.show) || L[0] : L.find(l => [].concat(l.show || []).includes(k)); return l && [l.img, 'contain', '50% 50%']; };
  const small = k => { const x = thumb(k); if (!x) return `<i class="th word" data-word="${k}"></i>`; const [i, size, pos] = x; return `<i class="th" style="background-image:url(${FIGURE.url(i)}),var(--check);background-size:${size},10px 10px;background-position:${pos},0 0"></i>`; };
  $('#rows').innerHTML = [...ORDER, 'body'].map(k => { const tag = k === 'body' ? 'div' : 'button'; return `<li class="row" data-row="${k}"><${tag} ${k === 'body' ? '' : `type="button" data-pick="${k}"`} class="hit">${eye}${small(k)}<span class="nm"></span><span class="pr"></span></${tag}></li>`; }).join('');
  const total = $('#total'); let from = 0, raf = 0, tongue = '';
  const tell = (n, low) => { total.innerHTML = low ? t().from.split('{x}').map(x => x && `<small>${x}</small>`).join(money(n)) : money(n); };
  const count = q => {
    cancelAnimationFrame(raf); const a = from, b = q.total, unit = s.lang === 'ko' ? P.wonRoundTo : 1; from = b;
    if (a === b || calm.matches || tongue !== s.lang) { tongue = s.lang; tell(b, q.from); return; }
    const t0 = performance.now(), f = at => { const p = Math.min((at - t0) / 480, 1); tell(p < 1 ? Math.round((a + (b - a) * (1 - (1 - p) ** 3)) / unit) * unit : b, q.from); if (p < 1) raf = requestAnimationFrame(f); }; raf = requestAnimationFrame(f);
  };
  const paintLayers = () => {
    const a = now(), q = bill(), price = (kind, key) => q.lines.find(l => l.kind === kind && (kind === 'body' || l.key === key))?.amount;
    document.querySelectorAll('[data-row]').forEach(r => {
      const k = r.dataset.row, lit = k === 'body' ? !!a.body : a.extras.includes(k), b = r.querySelector('button'), p = k === 'body' ? price('body') : lit && price('extras', k);
      r.classList.toggle('lit', lit); r.classList.toggle('now', s.last === k || (k === 'body' && (s.last === a.way || s.last === a.body) && !!s.last));
      const word = r.querySelector('[data-word]'); if (word) word.textContent = k === 'body' ? t().bodyRow : t().extras[k];
      r.querySelector('.nm').textContent = k === 'body' ? (a.body ? t().body[a.body] : t().bodyRow) : t().extras[k]; r.querySelector('.pr').textContent = p ? (k === 'body' && q.from ? put(t().from, { x: money(p) }) : money(p)) : '';
      if (b) { b.disabled = s.step !== 'extras'; b.setAttribute('aria-pressed', lit); b.setAttribute('aria-label', t().extras[k]); }
    });
    $('#adj').innerHTML = q.lines.filter(l => ['have', 'features', 'use', 'rush'].includes(l.kind)).map(l => `<li class="${s.last === l.key || (l.kind === 'rush' && picked(s.last)) ? 'now' : ''}"><span>${esc(lineName(l))}</span><b>${signed(l.amount)}</b></li>`).join('');
    const top = s.step === 'intro' || s.a.budget === '' || s.a.budget === 'skip' ? 0 : limit() || Infinity, g = $('#gauge'), over = q.total > top;
    g.hidden = !top; g.classList.toggle('over', over); g.style.setProperty('--w', top === Infinity ? .5 : Math.min(q.total / (top || 1), 1));
    const note = $('#fits'); if (note) { note.textContent = !top ? '' : over ? put(t().above, { x: money(q.total - top) }) : t().fits; note.classList.toggle('over', over); }
    count(q); return q;
  };

  // one question
  const effect = (k, o) => { const { cash } = bill();
    if (k === 'way') { const x = money(cash(P.body[s.a.body || 'bust'] * P.way[o])); return s.a.body ? x : put(t().from, { x }); }
    if (k === 'body') return money(cash(P.body[o] * P.way[s.a.way || 'live2d'])); if (k === 'use') return P.use[o] === 1 ? t().same : put(t().more, { n: percent(P.use[o]) });
    return k === 'have' ? signed(cash(P.have[o])) : MANY.includes(k) ? signed(cash(P[k][o])) : ''; };
  const chosen = (k, o) => MANY.includes(k) ? s.a[k].includes(o) : k === 'date' ? s.a.date === o || (o === 'pick' && picked(s.a.date)) : s.a[k] === o;
  const ready = k => MANY.includes(k) || (k === 'date' ? ['free', 'soon'].includes(s.a.date) || picked(s.a.date) : s.a[k] !== '' && s.a[k] !== 'skip');
  const calendar = () => {
    const today = new Date(), sel = picked(s.a.date) ? day(s.a.date) : null, m = s.month || (sel ? new Date(sel.getFullYear(), sel.getMonth(), 1) : (d => new Date(d.getFullYear(), d.getMonth(), 1))(new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1))); s.month = m;
    const first = m.getDay(), n = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate(), t0 = iso(today), cells = [], live = [...Array(n)].map((_, i) => iso(new Date(m.getFullYear(), m.getMonth(), i + 1))).filter(d => d > t0), stop = live.includes(s.focus) ? s.focus : live.includes(s.a.date) ? s.a.date : live[0];
    for (let i = 0; i < first; i++) cells.push('<span></span>');
    for (let i = 1; i <= n; i++) { const d = iso(new Date(m.getFullYear(), m.getMonth(), i)), hot = QUOTE.daysTo(d, today) < P.rush.days && d > t0; cells.push(`<button type="button" data-day="${d}" ${d <= t0 ? 'disabled' : ''} tabindex="${d === stop ? 0 : -1}" aria-pressed="${d === s.a.date}" class="${hot ? 'hot' : ''}" aria-label="${longDate(day(d))}${hot ? ', ' + put(t().more, { n: percent(P.rush.times) }) : ''}">${i}</button>`); }
    const wd = new Intl.DateTimeFormat(locale(), { weekday: s.lang === 'ko' ? 'short' : 'narrow' });
    return `<div class="cal"><div class="cal-top"><button type="button" data-month="-1" aria-label="${t().prev}" ${iso(m) <= t0 ? 'disabled' : ''}><svg viewBox="0 0 16 16"><path d="M10 3 5 8l5 5"/></svg></button><b>${new Intl.DateTimeFormat(locale(), { year: 'numeric', month: 'long' }).format(m)}</b><button type="button" data-month="1" aria-label="${t().following}"><svg viewBox="0 0 16 16"><path d="m6 3 5 5-5 5"/></svg></button></div>
      <div class="days">${[...Array(7)].map((_, i) => `<i>${wd.format(new Date(2027, 0, 3 + i))}</i>`).join('')}${cells.join('')}</div></div>`;
  };
  const question = () => {
    const c = t(), k = s.step, many = MANY.includes(k), hint = c.hint[k] ? put(c.hint[k], { d: P.rush.days, n: percent(P.rush.times) }) : '', last = k === 'date';
    return `<fieldset class="q q-${k}"><legend><span class="count">${put(c.count, { n: STEPS.indexOf(k) + 1 })}</span><span class="ask" data-focus tabindex="-1">${ph(c.q[k])}</span></legend>${hint ? `<p class="hint">${ph(hint)}</p>` : ''}
      <div class="opts">${OPTS[k].map(o => { const e = effect(k, o); return `<label class="opt"><input type="${many ? 'checkbox' : 'radio'}" name="${k}" data-o="${o}" ${chosen(k, o) ? 'checked' : ''}><i class="box"></i><span class="ol">${esc(k === 'date' ? c.date[o] : name(k, o))}${k === 'way' ? `<small>${esc(c.wayNote[o])}</small>` : ''}</span>${e ? `<span class="op">${e}</span>` : ''}</label>`; }).join('')}</div>
      ${last ? `<div id="cal">${s.a.date === 'pick' || picked(s.a.date) ? calendar() : ''}</div>` : ''}${k === 'budget' ? '<p id="fits"></p>' : ''}
      <div class="nav">${s.back ? '' : `<button type="button" class="quiet" data-go="back">${c.back}</button>`}${k === 'budget' ? `<button type="button" class="quiet" data-go="skip">${c.skip}</button>` : ''}<button class="main" type="submit" id="next">${s.back ? c.done : last ? c.see : c.next}</button></div></fieldset>`;
  };

  // the small link for artists who want this page for themselves
  const own = () => SITE.repo ? `<a href="${esc(SITE.repo)}" target="_blank" rel="noopener">${esc(t().own)}</a>` : '';

  // the brief
  const picks = () => STEPS.map(k => { const v = s.a[k]; return [k, MANY.includes(k) ? (v.length ? OPTS[k].filter(o => v.includes(o)).map(o => t()[k][o]) : [t().none]) : [k === 'use' ? t().useName[v] : name(k, v)]]; });
  const briefHTML = () => {
    const c = t(), q = bill(), items = v => v.map((x, i) => `<span class="ph">${esc(x)}${i < v.length - 1 ? ',' : ''}</span>`).join(' ');
    return `<article class="sheet"><header><h1 class="title" data-focus tabindex="-1">${c.brief}</h1><p class="made">${put(c.made, { x: longDate(new Date()) })}</p></header>
      <div class="pic"><div id="pic"></div></div>
      <div class="facts"><dl class="picks">${picks().map(([k, v]) => `<div><dt>${c.ask[k]}</dt><dd>${items(v)}</dd><button type="button" class="edit" data-edit="${k}" aria-label="${c.ask[k]}: ${c.edit}">${c.edit}</button></div>`).join('')}</dl>
      <section class="bill"><h2>${c.sample}</h2><ul>${q.lines.map(l => `<li><span>${esc(lineName(l))}</span><b>${l.amount < 0 ? signed(l.amount) : money(l.amount)}</b></li>`).join('')}</ul><p class="grand"><span>${c.total}</span><b>${money(q.total)}</b></p></section></div>
      <div class="words"><label for="words">${c.words}</label><textarea id="words" maxlength="300" rows="3" placeholder="${esc(c.wordsHint)}">${esc(s.words)}</textarea><p class="words-print"></p></div>
      <p class="note">${ph(c.note)}</p></article>
      <aside class="acts"><button type="button" class="main" data-act="png">${c.png}</button><button type="button" class="second" data-act="print">${c.print}</button><button type="button" class="second" data-act="copy">${c.copy}</button><p id="said" role="status"></p><p class="stays">${ph(c.stays)}</p><button type="button" class="quiet" data-go="again">${c.again}</button></aside><p class="own">${own()}</p>`;
  };
  const grow = () => { const w = $('#words'); if (!w) return; w.style.height = 'auto'; w.style.height = w.scrollHeight + 4 + 'px'; $('.words-print').textContent = s.words; $('.words').classList.toggle('empty', !s.words.trim()); };
  const picFit = () => { const on = new Set(s.a.extras); FIGURE.frame($('#pic'), FIGURE.view(s.a.body, on), 2 / 3, s.a.body !== 'full'); };
  const asText = () => { const c = t(), q = bill(); return [c.brief, put(c.made, { x: longDate(new Date()) }), '', ...picks().map(([k, v]) => `${c.ask[k]}: ${v.join(', ')}`), '', c.sample, ...q.lines.map(l => `- ${lineName(l)}: ${l.amount < 0 ? signed(l.amount) : money(l.amount)}`), `${c.total}: ${money(q.total)}`, flat(c.note), ...(s.words.trim() ? ['', c.words, s.words.trim()] : [])].join('\n'); };
  const sheet = () => { const c = t(), q = bill(), on = new Set(s.a.extras); return SHEET({ title: c.brief, made: put(c.made, { x: longDate(new Date()) }), picks: picks().map(([k, v]) => [c.ask[k], v]), lines: q.lines.map(l => [lineName(l), l.amount < 0 ? signed(l.amount) : money(l.amount)]), priceWord: c.sample, totalWord: c.total, total: money(q.total), note: flat(c.note), wordsLabel: c.words, words: s.words.trim(), on, view: FIGURE.view(s.a.body, on), low: s.a.body !== 'full' }); };
  const say = x => { const e = $('#said'); e.innerHTML = ''; requestAnimationFrame(() => { e.innerHTML = ph(x); }); };
  const act = async (k, b) => {
    if (k === 'print') { window.print(); return; }
    if (k === 'copy') { try { await navigator.clipboard.writeText(asText()); say(t().copied); } catch { say(t().noCopy); } return; }
    b.disabled = true;
    try { const cv = await sheet(), blob = await new Promise((ok, no) => cv.toBlob(x => x ? ok(x) : no(), 'image/png')), a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = t().file + '.png'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); say(t().saved); } catch { say(t().noPng); }
    b.disabled = false;
  };

  // draw everything for the current step
  const paint = full => {
    if (picked(s.a.date) && s.a.date < iso(new Date())) s.a.date = 'skip';                  // the day has passed: not decided, no rush fee
    root.lang = s.lang; root.dataset.step = s.step; const brief = s.step === 'brief';
    if (full) {
      document.title = SITE.name; document.querySelectorAll('[data-name]').forEach(e => { e.textContent = SITE.name; }); document.querySelectorAll('[data-t]').forEach(e => { e.innerHTML = ph(t()[e.dataset.t]); });
      $('[data-own]').innerHTML = own();
      const l = $('[data-lang]'); l.textContent = t().other; l.lang = s.lang === 'ko' ? 'en' : 'ko'; l.setAttribute('aria-label', t().otherLabel);
      $('.file').hidden = brief; $('#brief').hidden = !brief; $('#brief').innerHTML = brief ? briefHTML() : ''; $('#panel').innerHTML = STEPS.includes(s.step) ? question() : '';
      if (brief) { FIGURE.mount($('#pic')); FIGURE.wear($('#pic'), new Set(s.a.extras)); $('#pic').setAttribute('role', 'img'); $('#pic').setAttribute('aria-label', alt()); picFit(); grow(); }
    }
    if (!brief) { paintFigure(); const q = paintLayers(); if (!full && s.step !== 'intro') $('#live').textContent = `${t().total} ${q.from ? put(t().from, { x: money(q.total) }) : money(q.total)}`; layout(); }
    const n = $('#next'); if (n) n.disabled = !ready(s.step); keep();
  };
  // screens. Every step forward adds one entry to the browser history, so "back" (or a swipe) goes to the question before.
  // A click that lands within 0.4 seconds of a new screen is the second half of a double click, so it is ignored.
  let since = -1000;
  const depth = () => history.state?.n || 0, entry = n => ({ step: s.step, back: s.back, n });
  const open = () => { since = performance.now(); s.last = ''; s.month = null; scrollTo(0, 0); paint(true); $(s.step === 'brief' ? '.sheet [data-focus]' : '[data-focus]')?.focus({ preventScroll: true }); };
  const forward = (step, back = false) => { s.step = step; s.back = back; history.pushState(entry(depth() + 1), ''); open(); };
  const go = to => {
    const i = STEPS.indexOf(s.step);
    if (to === 'start') forward(STEPS[0]);
    else if (to === 'again') { s.a = blank(); s.words = ''; if (depth()) { since = performance.now(); history.go(-depth()); } else { s.step = 'intro'; open(); } }
    else if (to === 'back') { if (depth()) { since = performance.now(); history.back(); } else { s.step = i ? STEPS[i - 1] : 'intro'; history.replaceState(entry(0), ''); open(); } }
    else {
      if (to === 'skip') s.a.budget = 'skip';
      if (s.back && depth()) { since = performance.now(); history.back(); }                                    // came from the brief: return to it
      else forward(s.back || i === STEPS.length - 1 ? 'brief' : STEPS[i + 1]);
    }
    keep();
  };
  addEventListener('popstate', e => {
    const lang = location.hash.slice(1), x = e.state;
    if (x?.step) { s.step = x.step; s.back = !!x.back; } else history.replaceState(entry(1), '');             // no state: the address was edited by hand
    if (TEXT[lang] && lang !== s.lang) history.replaceState(history.state, '', '#' + s.lang);                  // an older address must not switch the language back
    open();
  });
  const pick = o => { const k = s.step; if (MANY.includes(k)) s.a[k] = s.a[k].includes(o) ? s.a[k].filter(x => x !== o) : [...s.a[k], o]; else if (k === 'budget') s.a.budget = +o; else if (k !== 'date' || o !== 'pick' || !picked(s.a.date)) s.a[k] = o;
    s.last = o; if (k === 'date') { $('#cal').innerHTML = o === 'pick' ? calendar() : ''; } if (MANY.includes(k)) document.querySelectorAll('input[data-o]').forEach(e => { e.checked = chosen(k, e.dataset.o); }); paint(false); };
  const choose = (d, focus) => { s.a.date = d; s.last = d; s.focus = d; $('#cal').innerHTML = calendar(); if (focus) $(`[data-day="${d}"]`)?.focus(); paint(false); };
  addEventListener('change', e => { if (e.target.dataset.o !== undefined) pick(e.target.dataset.o); });
  // ten lines at most, so the saved picture and the printed page stay one sheet
  const LINES = 10, tenLines = x => { const l = x.split('\n'); return l.length > LINES ? [...l.slice(0, LINES - 1), l.slice(LINES - 1).join(' ')].join('\n') : x; };
  addEventListener('beforeinput', e => { const w = e.target; if (w.id === 'words' && /insert(LineBreak|Paragraph)/.test(e.inputType) && (w.value.slice(0, w.selectionStart) + w.value.slice(w.selectionEnd)).split('\n').length >= LINES) e.preventDefault(); });
  addEventListener('input', e => { const w = e.target; if (w.id !== 'words') return; const x = tenLines(w.value); if (x !== w.value) { const at = w.selectionStart; w.value = x; w.setSelectionRange(at, at); } s.words = x; grow(); keep(); });
  $('#panel').addEventListener('submit', e => { e.preventDefault(); if (ready(s.step)) go('next'); });
  const early = () => performance.now() - since < 400;
  addEventListener('click', e => { if (e.detail && early() && e.target.closest('main')) { e.preventDefault(); e.stopImmediatePropagation(); } }, true);
  addEventListener('keydown', e => { if (e.repeat && e.key === 'Enter' && e.target.id !== 'words') e.preventDefault(); }, true);
  addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || b.disabled) return; const d = b.dataset;
    if (d.go) go(d.go); else if (d.pick) pick(d.pick); else if (d.act) act(d.act, b); else if (d.day) choose(d.day, true);
    else if (d.edit) { forward(d.edit, true); keep(); }
    else if (d.month) { s.month = new Date(s.month.getFullYear(), s.month.getMonth() + +d.month, 1); $('#cal').innerHTML = calendar(); const x = $(`[data-month="${d.month}"]`); (x.disabled ? $('[data-month="1"]') : x).focus(); layout(); }
    else if ('lang' in d) { s.lang = s.lang === 'ko' ? 'en' : 'ko'; history.replaceState(history.state, '', '#' + s.lang); paint(true); }
  });
  // arrow keys inside the calendar
  $('#panel').addEventListener('keydown', e => {
    const d = e.target.dataset?.day, move = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key]; if (!d || !move) return; e.preventDefault();
    const n = day(d); n.setDate(n.getDate() + move); if (iso(n) <= iso(new Date())) return; s.focus = iso(n); s.month = new Date(n.getFullYear(), n.getMonth(), 1); $('#cal').innerHTML = calendar(); $(`[data-day="${s.focus}"]`).focus(); layout();
  });
  history.scrollRestoration = 'manual';
  if (!history.state?.step) {
    const to = s.step, way = ['intro', ...STEPS.slice(0, to === 'brief' ? STEPS.length : STEPS.indexOf(to) + 1), ...(to === 'brief' ? ['brief'] : [])];
    way.forEach((step, n) => history[n ? 'pushState' : 'replaceState']({ step, back: false, n }, ''));
  }
  new ResizeObserver(layout).observe(board); addEventListener('resize', layout); document.fonts.ready.then(layout);
  paint(true); requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add('ready')));
  // practice clothes to stage outfit, once, when every picture is there
  if (!calm.matches) Promise.all([...fig.querySelectorAll('img')].map(i => i.decode().catch(() => {}))).then(() => setTimeout(() => { show.extras = stage; if (s.step === 'intro') paint(false); }, 1000));
  window.BRIEF = { sheet, asText, state: s };                      // for tests
})();
