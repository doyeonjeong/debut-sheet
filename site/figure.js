// Stacks the pictures listed in shared/character.js, on the page and on a canvas.
(() => {
  const C = CHARACTER, [SW, SH] = C.sheet, url = n => (window.IMG && IMG[n]) || `shared/img/${n}.webp`;
  const list = v => v ? [].concat(v) : [], at = l => l.at || [0, 0, SW, SH];
  const seen = (l, on) => list(l.show).every(k => on.has(k)) && !list(l.hide).some(k => on.has(k));
  // the wipe runs over the whole sheet, not over each picture
  const wipe = ([x, y, w, h]) => `--ms:${SW / w * 100}% ${SH / h * 100}%;--mp:${w < SW ? x / (SW - w) * 100 : 0}% ${h < SH ? y / (SH - h) * 100 : 0}%`;
  const pct = ([x, y, w, h]) => `left:${x / SW * 100}%;top:${y / SH * 100}%;width:${w / SW * 100}%;height:${h / SH * 100}%`;
  // no face box: nothing is drawn over the face, and the head is taken to be the top fifth of the sheet
  const [fx, fy, fw, fh] = C.face || [0, 0, 0, SH / 5], X = u => +(fx + fw * u).toFixed(1), Y = v => +(fy + fh * v).toFixed(1), path = p => p.map(([u, v], i) => `${i ? 'L' : 'M'}${X(u)} ${Y(v)}`).join('');
  // drawn over the figure, all measured from the face box
  const marks = () => {
    if (!C.face) return '';
    const pts = [[.12, .32], [.3, .26], [.42, .33], [.58, .33], [.7, .26], [.88, .32], [.17, .48], [.29, .42], [.41, .5], [.59, .5], [.71, .42], [.83, .48], [.5, .52], [.42, .66], [.5, .69], [.58, .66], [.33, .8], [.5, .84], [.67, .8], [.04, .55], [.14, .82], [.32, 1], [.5, 1.08], [.68, 1], [.86, .82], [.96, .55]];
    const b = [-.22, -.12, 1.22, 1.2], c = .22, corner = (x, y, dx, dy) => path([[x + dx * c, y], [x, y], [x, y + dy * c]]);
    const g = [0, 1 / 3, 2 / 3, 1], gx = u => -.62 + 2.24 * u, gy = v => -.72 + 2.2 * v, bend = (u, v) => [gx(u) + .1 * Math.sin(v * Math.PI), gy(v) - .07 * Math.sin(u * Math.PI)], s = fw * .036;
    const warp = [...g.map(u => path([0, .25, .5, .75, 1].map(v => bend(u, v)))), ...g.map(v => path([0, .25, .5, .75, 1].map(u => bend(u, v))))].join('');
    return `<svg class="marks" viewBox="0 0 ${SW} ${SH}" aria-hidden="true">
      <g class="warp"><path d="${warp}"/>${g.flatMap(u => g.map(v => { const [a, c2] = bend(u, v); return `<rect x="${X(a) - s}" y="${Y(c2) - s}" width="${s * 2}" height="${s * 2}"/>`; })).join('')}</g>
      <g class="track"><path d="${corner(b[0], b[1], 1, 1)}${corner(b[2], b[1], -1, 1)}${corner(b[0], b[3], 1, -1)}${corner(b[2], b[3], -1, -1)}"/>${pts.map(([u, v]) => `<circle cx="${X(u)}" cy="${Y(v)}" r="${fw * .02}"/>`).join('')}</g>
      <g class="faces">${[.2, .8].map(u => `<ellipse cx="${X(u)}" cy="${Y(.67)}" rx="${fw * .11}" ry="${fh * .07}"/>`).join('')}<path class="spark" d="${[[1.72, -.45, .3], [2.06, -.02, .17], [-.72, -.3, .2]].map(([u, v, r]) => { const x = X(u), y = Y(v), q = fw * r; return `M${x} ${y - q}Q${x} ${y} ${x + q} ${y}Q${x} ${y} ${x} ${y + q}Q${x} ${y} ${x - q} ${y}Q${x} ${y} ${x} ${y - q}Z`; }).join('')}"/></g></svg>`;
  };
  const mount = (el, full) => {
    el.classList.add('fig'); el.style.width = SW + 'px'; el.style.aspectRatio = `${SW} / ${SH}`;
    el.innerHTML = '<div class="moves">' + C.layers.map((l, i) => {
      const sway = l.sway ? `;transform-origin:${(l.sway[0] - at(l)[0]) / at(l)[2] * 100}% ${(l.sway[1] - at(l)[1]) / at(l)[3] * 100}%;--deg:${l.sway[2]}deg` : '';
      return `<img class="l${l.show ? ' adds' : l.hide ? ' leaves' : ''}${l.sway ? ' sways' : ''}" data-i="${i}" src="${url(l.img)}" alt="" draggable="false" style="${pct(at(l))};${wipe(at(l))}${sway}">` + (full && l.body ? `<i class="mesh" data-i="${i}" style="${pct(at(l))};--shape:url(${new URL(url(l.img), document.baseURI)});--head:${((fy + fh * 1.12 - at(l)[1]) / at(l)[3] * 100).toFixed(1)}%"></i>` : '');
    }).join('') + '</div>' + (full ? marks() : '');
  };
  const wear = (el, on) => el.querySelectorAll('[data-i]').forEach(e => e.classList.toggle('on', seen(C.layers[e.dataset.i], on)));
  // what each answer shows. Anything left out of CHARACTER.view shows the whole picture
  const V = C.view || {}, all = [SW / 2, 0, SH, SW];
  const view = (body, on) => (body === 'full' && on.has('wings') && V.wings) || (body ? V[body] : V.half) || all;
  // where the sheet goes so that `v` fits a w x h box: scale, left, top
  const place = (v, w, h, low) => { const [cx, y0, y1, nw] = v, k = Math.min(h / (y1 - y0), w / nw); return [k, w / 2 - cx * k, (h - (y1 - y0) * k) / (low ? 1 : 2) - y0 * k]; };
  const fit = (el, v, w, h, low, top = 0) => { const [k, x, y] = place(v, w, h, low); el.style.transform = `translate(${x}px, ${y + top}px) scale(${k})`; };
  // same thing in percent, for a frame whose shape is known (screen and paper then match)
  const frame = (el, v, ratio, low) => { const w = 100, h = w / ratio, [k, x, y] = place(v, w, h, low); el.style.width = SW * k + '%'; el.style.left = x + '%'; el.style.top = y / h * 100 + '%'; };
  const load = n => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = url(n); });
  const draw = async (ctx, on, v, x, y, w, h, low) => {
    const ls = C.layers.filter(l => seen(l, on)), ims = await Promise.all(ls.map(l => load(l.img))), [k, ox, oy] = place(v, w, h, low);
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.imageSmoothingQuality = 'high';
    ls.forEach((l, i) => { const [a, b, c, d] = at(l); ctx.drawImage(ims[i], x + ox + a * k, y + oy + b * k, c * k, d * k); }); ctx.restore();
  };
  window.FIGURE = { mount, wear, view, fit, frame, draw, url };
})();
