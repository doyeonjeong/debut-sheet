// The brief as a picture (PNG). Drawn by hand on a canvas so it looks the same in every browser.
(() => {
  const INK = '#221f48', SOFT = '#5a567d', PICK = '#5546d4', LINE = '#cfcaea', NIGHT = ['#2b2a4f', '#343360'], OWN = '"Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans KR", system-ui, sans-serif';
  // d = { title, made, picks: [[label, [items]]], lines: [[label, amount]], priceWord, totalWord, total, note, wordsLabel, words, on, view, low }
  window.SHEET = async (d, scale = 1.5) => {
    await Promise.all(['400 60px Dodum', '500 26px "Debut Sans"', '600 26px "Debut Sans"'].map(f => document.fonts.load(f, d.title + '가A1')));
    const W = 1240, M = 72, L = 500, RX = M + L + 56, RW = W - M - RX, cv = document.createElement('canvas'), c = cv.getContext('2d');
    const sans = (w, s) => `${w} ${s}px "Debut Sans", ${OWN}`, wide = (t, f) => { c.font = f; return c.measureText(t).width; };
    // whole answers stay together; a line breaks only between them
    const pack = (items, f, w) => { const out = []; let row = ''; items.forEach((t, i) => { t += i < items.length - 1 ? ',' : ''; const next = row ? row + ' ' + t : t; if (row && wide(next, f) > w) { out.push(row); row = t; } else row = next; }); return out.concat(row); };
    const wrap = (text, f, w) => text.split('\n').flatMap(p => { const out = []; let row = ''; for (const word of p.split(/(\s+)/)) { if (wide(row + word, f) <= w) { row += word; continue; } if (row.trim()) out.push(row.trimEnd()); row = word.trimStart(); while (wide(row, f) > w) { let n = row.length; while (n > 1 && wide(row.slice(0, n), f) > w) n--; out.push(row.slice(0, n)); row = row.slice(n); } } return out.concat(row); });
    const VF = sans(600, 27), WF = `500 25px ${OWN}`, picks = d.picks.map(([k, v]) => [k, pack(v, VF, RW)]), words = d.words ? wrap(d.words, WF, L) : [], top = 208, FH = 740;
    let ry = top; picks.forEach(([, v]) => { ry += 60 + v.length * 36; }); const py = ry + 40, end = py + 56 + d.lines.length * 42 + 92, wy = top + FH + 58;
    const H = Math.max(1754, Math.max(end, wy + words.length * 38) + 130); cv.width = W * scale; cv.height = H * scale; c.scale(scale, scale);
    const text = (t, x, y, f, col = INK, al = 'left') => { c.font = f; c.fillStyle = col; c.textAlign = al; c.fillText(t, x, y); }, rule = (x, y, w, col = LINE, h = 1.5) => { c.fillStyle = col; c.fillRect(x, y, w, h); };
    c.fillStyle = '#fff'; c.fillRect(0, 0, W, H);
    // title, selected like a text layer
    const TF = '400 58px Dodum, "Debut Sans", sans-serif', tw = wide(d.title, TF) + 44; text(d.title, M + 22, 134, TF); c.strokeStyle = PICK; c.lineWidth = 2.5; c.strokeRect(M, 70, tw, 92); c.fillStyle = PICK;
    for (const x of [0, .5, 1]) for (const y of [0, .5, 1]) if (x !== .5 || y !== .5) c.fillRect(M + tw * x - 7, 70 + 92 * y - 7, 14, 14);
    text(d.made, W - M, 134, sans(500, 24), SOFT, 'right');
    // the character
    c.save(); c.beginPath(); c.rect(M, top, L, FH); c.clip(); c.fillStyle = NIGHT[0]; c.fillRect(M, top, L, FH); c.fillStyle = NIGHT[1]; for (let y = 0; y * 20 < FH; y++) for (let x = y % 2; x * 20 < L; x += 2) c.fillRect(M + x * 20, top + y * 20, 20, 20); c.restore();
    await FIGURE.draw(c, d.on, d.view, M, top + (d.low ? 0 : 12), L, FH - (d.low ? 0 : 24), d.low); c.strokeStyle = LINE; c.lineWidth = 1.5; c.strokeRect(M, top, L, FH);
    // answers
    let y = top; picks.forEach(([k, v]) => { rule(RX, y, RW); text(k, RX, y + 32, sans(500, 21), SOFT); v.forEach((t, i) => text(t, RX, y + 66 + i * 36, VF)); y += 60 + v.length * 36; }); rule(RX, y, RW);
    // prices
    text(d.priceWord, RX, py + 24, sans(600, 24)); y = py + 56; d.lines.forEach(([k, v]) => { text(k, RX, y + 22, sans(500, 24)); text(v, W - M, y + 22, sans(500, 24), INK, 'right'); y += 42; });
    rule(RX, y + 2, RW, INK, 3); text(d.totalWord, RX, y + 56, sans(600, 26)); text(d.total, W - M, y + 58, sans(600, 44), INK, 'right');
    if (words.length) { text(d.wordsLabel, M, wy, sans(500, 21), SOFT); words.forEach((t, i) => text(t, M, wy + 40 + i * 38, WF)); }
    text(d.note, M, H - 62, sans(500, 21), SOFT);
    return cv;
  };
})();
