// SVG / HTML drawing helpers used by lessons and questions.
const COLORS = ['#ff6b6b', '#4dabf7', '#51cf66', '#fcc419', '#cc5de8', '#ff922b', '#20c997', '#f06595'];

const V = {
  svg(w, h, body, cls = '') {
    return `<svg class="vis ${cls}" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  },

  // ---------- Numbers ----------
  base10(h, t, o) {
    let x = 6, body = '';
    for (let i = 0; i < h; i++) {
      body += `<rect x="${x}" y="10" width="60" height="60" fill="#ffd8a8" stroke="#e8590c" stroke-width="2"/>`;
      for (let g = 1; g < 10; g++) {
        body += `<line x1="${x + g * 6}" y1="10" x2="${x + g * 6}" y2="70" stroke="#e8590c" stroke-width=".6"/>`;
        body += `<line x1="${x}" y1="${10 + g * 6}" x2="${x + 60}" y2="${10 + g * 6}" stroke="#e8590c" stroke-width=".6"/>`;
      }
      x += 68;
    }
    if (h) x += 8;
    for (let i = 0; i < t; i++) {
      body += `<rect x="${x}" y="10" width="8" height="60" fill="#a5d8ff" stroke="#1971c2" stroke-width="1.5"/>`;
      for (let g = 1; g < 10; g++) body += `<line x1="${x}" y1="${10 + g * 6}" x2="${x + 8}" y2="${10 + g * 6}" stroke="#1971c2" stroke-width=".6"/>`;
      x += 12;
    }
    if (t) x += 8;
    for (let i = 0; i < o; i++) {
      const col = Math.floor(i / 5), row = i % 5;
      body += `<rect x="${x + col * 12}" y="${22 + row * 10}" width="8" height="8" fill="#b2f2bb" stroke="#2f9e44" stroke-width="1.5"/>`;
    }
    x += Math.ceil(o / 5) * 12;
    return V.svg(Math.max(x + 6, 120), 80, body);
  },

  numberLine(min, max, step, pointer = null, opts = {}) {
    const w = 380, pad = 24, y = 50;
    const n = Math.round((max - min) / step);
    const sx = v => pad + ((v - min) / (max - min)) * (w - pad * 2);
    const fmt = opts.fmt || (v => String(+v.toFixed(2)));
    const labelEvery = opts.labelEvery || (n > 12 ? Math.ceil(n / 10) : 1);
    let body = `<line x1="${pad - 8}" y1="${y}" x2="${w - pad + 8}" y2="${y}" stroke="#495057" stroke-width="3" stroke-linecap="round"/>`;
    for (let i = 0; i <= n; i++) {
      const v = min + i * step, x = sx(v), big = i % labelEvery === 0;
      body += `<line x1="${x}" y1="${y - (big ? 10 : 6)}" x2="${x}" y2="${y + (big ? 10 : 6)}" stroke="#495057" stroke-width="2"/>`;
      if (big && !(opts.hideLabels || []).includes(+v.toFixed(2))) body += `<text x="${x}" y="${y + 28}" text-anchor="middle" font-size="13" fill="#343a40">${fmt(v)}</text>`;
    }
    if (opts.hops) {
      opts.hops.forEach(([a, b]) => {
        const x1 = sx(a), x2 = sx(b), mx = (x1 + x2) / 2;
        body += `<path d="M${x1} ${y - 6} Q${mx} ${y - 34} ${x2} ${y - 6}" fill="none" stroke="#f76707" stroke-width="2"/>`;
      });
    }
    if (pointer !== null) {
      const x = sx(pointer);
      body += `<path d="M${x} ${y - 6} l-8 -16 h16 z" fill="#e03131"/><text x="${x}" y="${y - 26}" text-anchor="middle" font-size="16" font-weight="bold" fill="#e03131">${opts.pointerLabel ?? '?'}</text>`;
    }
    return V.svg(w, 90, body);
  },

  // ---------- Geometry ----------
  polygonPoints(n, cx, cy, r, rot = -Math.PI / 2) {
    const pts = [];
    for (let i = 0; i < n; i++) {
      const a = rot + (i * 2 * Math.PI) / n;
      pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
    }
    return pts.join(' ');
  },

  shape(name, color = '#74c0fc', size = 130) {
    const s = 'stroke="#1c7ed6" stroke-width="3" stroke-linejoin="round"';
    const c = size / 2;
    let body;
    switch (name) {
      case 'circle': body = `<circle cx="${c}" cy="${c}" r="${c - 10}" fill="${color}" ${s}/>`; break;
      case 'semicircle': body = `<path d="M10 ${c + 20} A${c - 10} ${c - 10} 0 0 1 ${size - 10} ${c + 20} Z" fill="${color}" ${s}/>`; break;
      case 'triangle': body = `<polygon points="${V.polygonPoints(3, c, c + 10, c - 6)}" fill="${color}" ${s}/>`; break;
      case 'square': body = `<rect x="18" y="18" width="${size - 36}" height="${size - 36}" fill="${color}" ${s}/>`; break;
      case 'rectangle': body = `<rect x="8" y="32" width="${size - 16}" height="${size - 64}" fill="${color}" ${s}/>`; break;
      case 'pentagon': body = `<polygon points="${V.polygonPoints(5, c, c + 4, c - 10)}" fill="${color}" ${s}/>`; break;
      case 'hexagon': body = `<polygon points="${V.polygonPoints(6, c, c, c - 10, 0)}" fill="${color}" ${s}/>`; break;
      case 'octagon': body = `<polygon points="${V.polygonPoints(8, c, c, c - 10, Math.PI / 8)}" fill="${color}" ${s}/>`; break;
      case 'oval': body = `<ellipse cx="${c}" cy="${c}" rx="${c - 8}" ry="${c - 30}" fill="${color}" ${s}/>`; break;
    }
    return V.svg(size, size, body);
  },

  solid(name) {
    const st = 'stroke="#5f3dc4" stroke-width="2.5" stroke-linejoin="round"';
    const dash = 'stroke="#5f3dc4" stroke-width="1.5" stroke-dasharray="5 4" fill="none"';
    let b;
    switch (name) {
      case 'cube':
        b = `<polygon points="30,50 90,50 90,110 30,110" fill="#d0bfff" ${st}/><polygon points="30,50 55,25 115,25 90,50" fill="#e5dbff" ${st}/><polygon points="90,50 115,25 115,85 90,110" fill="#b197fc" ${st}/>`; break;
      case 'cuboid':
        b = `<polygon points="15,55 100,55 100,110 15,110" fill="#d0bfff" ${st}/><polygon points="15,55 40,30 125,30 100,55" fill="#e5dbff" ${st}/><polygon points="100,55 125,30 125,85 100,110" fill="#b197fc" ${st}/>`; break;
      case 'cylinder':
        b = `<path d="M30 30 L30 100 A35 12 0 0 0 100 100 L100 30" fill="#d0bfff" ${st}/><ellipse cx="65" cy="30" rx="35" ry="12" fill="#e5dbff" ${st}/><path d="M30 100 A35 12 0 0 1 100 100" ${dash}/>`; break;
      case 'cone':
        b = `<path d="M65 12 L28 100 A37 12 0 0 0 102 100 Z" fill="#d0bfff" ${st}/><path d="M28 100 A37 12 0 0 1 102 100" ${dash}/>`; break;
      case 'sphere':
        b = `<circle cx="65" cy="62" r="48" fill="#d0bfff" ${st}/><path d="M17 62 A48 14 0 0 0 113 62" fill="none" stroke="#5f3dc4" stroke-width="1.5"/><path d="M17 62 A48 14 0 0 1 113 62" ${dash}/>`; break;
      case 'pyramid':
        b = `<polygon points="20,100 85,100 65,12" fill="#d0bfff" ${st}/><polygon points="85,100 112,78 65,12" fill="#b197fc" ${st}/><path d="M20 100 L47 78 L112 78 M47 78 L65 12" ${dash}/>`; break;
      case 'prism':
        b = `<polygon points="15,105 55,105 35,55" fill="#e5dbff" ${st}/><polygon points="55,105 115,85 95,35 35,55" fill="#b197fc" ${st}/><path d="M15 105 L75 85 L115 85 M75 85 L95 35" ${dash}/><line x1="35" y1="55" x2="95" y2="35" stroke="#5f3dc4" stroke-width="2.5"/>`; break;
    }
    return V.svg(130, 125, b);
  },

  angle(deg) {
    const cx = 40, cy = 110, L = 110;
    const a = (deg * Math.PI) / 180;
    const x2 = cx + L * Math.cos(a), y2 = cy - L * Math.sin(a);
    const r = 26, ax = cx + r * Math.cos(a), ay = cy - r * Math.sin(a);
    let mark = deg === 90
      ? `<path d="M${cx + 18} ${cy} L${cx + 18} ${cy - 18} L${cx} ${cy - 18}" fill="none" stroke="#e03131" stroke-width="2"/>`
      : `<path d="M${cx + r} ${cy} A${r} ${r} 0 0 0 ${ax.toFixed(1)} ${ay.toFixed(1)}" fill="none" stroke="#e03131" stroke-width="2"/>`;
    return V.svg(170, 125, `<line x1="${cx}" y1="${cy}" x2="${cx + L}" y2="${cy}" stroke="#343a40" stroke-width="4" stroke-linecap="round"/><line x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#343a40" stroke-width="4" stroke-linecap="round"/>${mark}<circle cx="${cx}" cy="${cy}" r="4" fill="#343a40"/>`);
  },

  compass(facing = null) {
    const c = 80;
    let b = `<circle cx="${c}" cy="${c}" r="62" fill="#fff9db" stroke="#f59f00" stroke-width="3"/>`;
    [['N', c, 30], ['E', 136, c + 6], ['S', c, 142], ['W', 24, c + 6]].forEach(([t, x, y]) => {
      b += `<text x="${x}" y="${y}" text-anchor="middle" font-size="20" font-weight="bold" fill="#e67700">${t}</text>`;
    });
    b += `<polygon points="${c},40 ${c - 8},${c} ${c + 8},${c}" fill="#e03131"/><polygon points="${c},120 ${c - 8},${c} ${c + 8},${c}" fill="#adb5bd"/>`;
    if (facing) b += `<text x="${c}" y="${c + 6}" text-anchor="middle" font-size="22">${facing}</text>`;
    return V.svg(160, 160, b);
  },

  symmetry(shapeName, lineType) {
    // draw a shape with a dashed line; lineType: 'v','h','d'
    const shapes = {
      heart: '<path d="M70 115 C20 80 10 50 35 32 C52 20 66 30 70 42 C74 30 88 20 105 32 C130 50 120 80 70 115 Z" fill="#ffa8a8" stroke="#e03131" stroke-width="3"/>',
      rectangle: '<rect x="20" y="40" width="100" height="60" fill="#a5d8ff" stroke="#1971c2" stroke-width="3"/>',
      square: '<rect x="30" y="30" width="80" height="80" fill="#b2f2bb" stroke="#2f9e44" stroke-width="3"/>',
      triangle: '<polygon points="70,20 120,115 20,115" fill="#ffec99" stroke="#f08c00" stroke-width="3"/>',
      circle: '<circle cx="70" cy="70" r="48" fill="#d0bfff" stroke="#7048e8" stroke-width="3"/>',
      arrow: '<polygon points="70,15 115,60 90,60 90,120 50,120 50,60 25,60" fill="#ffc9c9" stroke="#e03131" stroke-width="3"/>',
    };
    const lines = {
      v: '<line x1="70" y1="5" x2="70" y2="135" stroke="#212529" stroke-width="3" stroke-dasharray="8 6"/>',
      h: '<line x1="5" y1="70" x2="135" y2="70" stroke="#212529" stroke-width="3" stroke-dasharray="8 6"/>',
      d: '<line x1="10" y1="10" x2="130" y2="130" stroke="#212529" stroke-width="3" stroke-dasharray="8 6"/>',
    };
    return V.svg(140, 140, shapes[shapeName] + lines[lineType]);
  },

  // ---------- Multiplication ----------
  array(rows, cols, emoji = null) {
    const g = 26, w = cols * g + 10, h = rows * g + 10;
    let b = '';
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      b += emoji
        ? `<text x="${5 + c * g + g / 2}" y="${5 + r * g + g / 2 + 7}" text-anchor="middle" font-size="19">${emoji}</text>`
        : `<circle cx="${5 + c * g + g / 2}" cy="${5 + r * g + g / 2}" r="9" fill="${COLORS[r % COLORS.length]}"/>`;
    }
    return V.svg(w, h, b);
  },

  groups(nGroups, each, emoji = '🍎') {
    let html = '<div class="groups">';
    for (let i = 0; i < nGroups; i++) html += `<div class="group">${emoji.repeat(each)}</div>`;
    return html + '</div>';
  },

  // ---------- Fractions ----------
  fracHTML(n, d) { return `<span class="frac"><span>${n}</span><span>${d}</span></span>`; },

  fractionBar(d, k, color = '#ff8787', w = 300) {
    const cw = w / d;
    let b = '';
    for (let i = 0; i < d; i++) b += `<rect x="${2 + i * cw}" y="4" width="${cw}" height="46" fill="${i < k ? color : '#fff'}" stroke="#495057" stroke-width="2.5"/>`;
    return V.svg(w + 4, 54, b, "fbar");
  },

  pie(d, k, color = '#ffa94d') {
    const cx = 65, cy = 65, r = 58;
    if (d === 1) return V.svg(130, 130, `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${k ? color : '#fff'}" stroke="#495057" stroke-width="3"/>`);
    let b = '';
    for (let i = 0; i < d; i++) {
      const a1 = -Math.PI / 2 + (i * 2 * Math.PI) / d, a2 = -Math.PI / 2 + ((i + 1) * 2 * Math.PI) / d;
      const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1), x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
      b += `<path d="M${cx} ${cy} L${x1.toFixed(1)} ${y1.toFixed(1)} A${r} ${r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="${i < k ? color : '#fff'}" stroke="#495057" stroke-width="2.5"/>`;
    }
    return V.svg(130, 130, b);
  },

  // ---------- Measurement ----------
  clock(h, m) {
    const c = 80, r = 70;
    let b = `<circle cx="${c}" cy="${c}" r="${r}" fill="#fff" stroke="#1c7ed6" stroke-width="6"/>`;
    for (let i = 0; i < 60; i++) {
      const a = (i * 6 - 90) * Math.PI / 180, big = i % 5 === 0;
      const r1 = big ? r - 12 : r - 7;
      b += `<line x1="${(c + r1 * Math.cos(a)).toFixed(1)}" y1="${(c + r1 * Math.sin(a)).toFixed(1)}" x2="${(c + (r - 3) * Math.cos(a)).toFixed(1)}" y2="${(c + (r - 3) * Math.sin(a)).toFixed(1)}" stroke="#495057" stroke-width="${big ? 2.5 : 1}"/>`;
    }
    for (let i = 1; i <= 12; i++) {
      const a = (i * 30 - 90) * Math.PI / 180;
      b += `<text x="${(c + (r - 24) * Math.cos(a)).toFixed(1)}" y="${(c + (r - 24) * Math.sin(a) + 6).toFixed(1)}" text-anchor="middle" font-size="16" font-weight="bold" fill="#343a40">${i}</text>`;
    }
    const ha = ((h % 12) + m / 60) * 30 - 90, ma = m * 6 - 90;
    const hand = (ang, len, w, col) => {
      const a = ang * Math.PI / 180;
      return `<line x1="${c}" y1="${c}" x2="${(c + len * Math.cos(a)).toFixed(1)}" y2="${(c + len * Math.sin(a)).toFixed(1)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
    };
    b += hand(ha, 36, 7, '#e03131') + hand(ma, 54, 4, '#1c7ed6') + `<circle cx="${c}" cy="${c}" r="6" fill="#343a40"/>`;
    return V.svg(160, 160, b);
  },

  ruler(len, emoji = '✏️') {
    const unit = 28, x0 = 14, max = 12;
    let b = `<rect x="4" y="52" width="${max * unit + 22}" height="44" rx="4" fill="#ffe066" stroke="#f08c00" stroke-width="2"/>`;
    for (let i = 0; i <= max * 2; i++) {
      const x = x0 + (i * unit) / 2, big = i % 2 === 0;
      b += `<line x1="${x}" y1="52" x2="${x}" y2="${big ? 70 : 62}" stroke="#495057" stroke-width="${big ? 2 : 1}"/>`;
      if (big) b += `<text x="${x}" y="88" text-anchor="middle" font-size="12" fill="#343a40">${i / 2}</text>`;
    }
    b += `<rect x="${x0}" y="22" width="${len * unit}" height="20" rx="10" fill="#74c0fc" stroke="#1971c2" stroke-width="2"/>`;
    b += `<text x="${x0 + len * unit / 2}" y="37" text-anchor="middle" font-size="14">${emoji}</text>`;
    b += `<text x="${max * unit + 20}" y="88" text-anchor="end" font-size="11" fill="#495057">cm</text>`;
    return V.svg(max * unit + 30, 100, b);
  },

  // ---------- Data handling ----------
  tally(n) {
    let b = '', x = 8;
    const groups = Math.floor(n / 5), rest = n % 5;
    for (let g = 0; g < groups; g++) {
      for (let i = 0; i < 4; i++) b += `<line x1="${x + i * 9}" y1="8" x2="${x + i * 9}" y2="52" stroke="#343a40" stroke-width="3" stroke-linecap="round"/>`;
      b += `<line x1="${x - 5}" y1="46" x2="${x + 32}" y2="14" stroke="#e03131" stroke-width="3" stroke-linecap="round"/>`;
      x += 50;
    }
    for (let i = 0; i < rest; i++) b += `<line x1="${x + i * 9}" y1="8" x2="${x + i * 9}" y2="52" stroke="#343a40" stroke-width="3" stroke-linecap="round"/>`;
    x += rest * 9;
    return V.svg(Math.max(x + 10, 60), 60, b);
  },

  pictogram(items, perSymbol, symbol) {
    let html = `<table class="picto">`;
    items.forEach(it => {
      const full = Math.floor(it.value / perSymbol), half = it.value % perSymbol !== 0;
      html += `<tr><td class="lbl">${it.emoji} ${it.label}</td><td class="sym">${symbol.repeat(full)}${half ? `<span class="half">${symbol}</span>` : ''}</td></tr>`;
    });
    html += `</table><div class="pkey">Key: ${symbol} = ${perSymbol}${perSymbol === 2 ? ` &nbsp; <span class="half">${symbol}</span> = 1` : ''}</div>`;
    return html;
  },

  barChart(items, scale) {
    const w = 360, h = 230, left = 38, bottom = 190, top = 14;
    const maxV = Math.ceil(Math.max(...items.map(i => i.value)) / scale) * scale + scale;
    const sy = v => bottom - (v / maxV) * (bottom - top);
    let b = '';
    for (let v = 0; v <= maxV; v += scale) {
      b += `<line x1="${left}" y1="${sy(v)}" x2="${w - 6}" y2="${sy(v)}" stroke="#dee2e6"/><text x="${left - 6}" y="${sy(v) + 4}" text-anchor="end" font-size="11" fill="#495057">${v}</text>`;
    }
    const bw = (w - left - 16) / items.length;
    items.forEach((it, i) => {
      const x = left + 8 + i * bw;
      b += `<rect x="${x + bw * 0.15}" y="${sy(it.value)}" width="${bw * 0.7}" height="${bottom - sy(it.value)}" fill="${COLORS[i % COLORS.length]}" rx="3"/>`;
      b += `<text x="${x + bw / 2}" y="${bottom + 18}" text-anchor="middle" font-size="16">${it.emoji}</text><text x="${x + bw / 2}" y="${bottom + 34}" text-anchor="middle" font-size="10" fill="#343a40">${it.label}</text>`;
    });
    b += `<line x1="${left}" y1="${top}" x2="${left}" y2="${bottom}" stroke="#343a40" stroke-width="2"/><line x1="${left}" y1="${bottom}" x2="${w - 6}" y2="${bottom}" stroke="#343a40" stroke-width="2"/>`;
    return V.svg(w, h, b);
  },

  venn(labelA, labelB, a = [], b = [], both = [], out = []) {
    const t = (arr, x, y) => arr.map((v, i) => `<text x="${x}" y="${y + i * 18}" text-anchor="middle" font-size="15" font-weight="bold" fill="#343a40">${v}</text>`).join('');
    return V.svg(330, 190, `<rect x="2" y="2" width="326" height="186" rx="8" fill="#f8f9fa" stroke="#adb5bd"/>
      <circle cx="120" cy="100" r="72" fill="rgba(255,107,107,.25)" stroke="#e03131" stroke-width="2"/>
      <circle cx="210" cy="100" r="72" fill="rgba(77,171,247,.25)" stroke="#1971c2" stroke-width="2"/>
      <text x="85" y="22" text-anchor="middle" font-size="12" font-weight="bold" fill="#c92a2a">${labelA}</text>
      <text x="245" y="22" text-anchor="middle" font-size="12" font-weight="bold" fill="#1864ab">${labelB}</text>
      ${t(a, 88, 90)}${t(both, 165, 90)}${t(b, 242, 90)}${t(out, 305, 160)}`);
  },

  // ---------- Decimals ----------
  tenths(k, color = '#63e6be') { return V.fractionBar(10, k, color, 320); },

  hundredSquare(k) {
    let b = '';
    for (let i = 0; i < 100; i++) {
      const r = Math.floor(i / 10), c = i % 10;
      b += `<rect x="${2 + c * 14}" y="${2 + r * 14}" width="14" height="14" fill="${i < k ? '#748ffc' : '#fff'}" stroke="#495057" stroke-width="1"/>`;
    }
    return V.svg(144, 144, b);
  },
};

// Base ten blocks up to thousands (colours match the place value chart).
V.blocks = function (th, h, t, o) {
  let x = 6, b = '';
  const top = 26, s = 44, d = 13;
  for (let i = 0; i < th; i++) {
    b += `<polygon points="${x},${top} ${x + d},${top - d} ${x + s + d},${top - d} ${x + s},${top}" fill="#e5dbff" stroke="#7048e8" stroke-width="1.5"/>`;
    b += `<polygon points="${x + s},${top} ${x + s + d},${top - d} ${x + s + d},${top + s - d} ${x + s},${top + s}" fill="#b197fc" stroke="#7048e8" stroke-width="1.5"/>`;
    b += `<rect x="${x}" y="${top}" width="${s}" height="${s}" fill="#d0bfff" stroke="#7048e8" stroke-width="1.5"/>`;
    for (let g = 1; g < 10; g++) b += `<line x1="${x + g * s / 10}" y1="${top}" x2="${x + g * s / 10}" y2="${top + s}" stroke="#7048e8" stroke-width=".4"/><line x1="${x}" y1="${top + g * s / 10}" x2="${x + s}" y2="${top + g * s / 10}" stroke="#7048e8" stroke-width=".4"/>`;
    x += s + d + 6;
  }
  if (th) x += 6;
  for (let i = 0; i < h; i++) {
    b += `<rect x="${x}" y="${top}" width="${s}" height="${s}" fill="#ffd8a8" stroke="#e8590c" stroke-width="1.5"/>`;
    for (let g = 1; g < 10; g++) b += `<line x1="${x + g * s / 10}" y1="${top}" x2="${x + g * s / 10}" y2="${top + s}" stroke="#e8590c" stroke-width=".4"/><line x1="${x}" y1="${top + g * s / 10}" x2="${x + s}" y2="${top + g * s / 10}" stroke="#e8590c" stroke-width=".4"/>`;
    x += s + 6;
  }
  if (h) x += 6;
  for (let i = 0; i < t; i++) {
    b += `<rect x="${x}" y="${top}" width="6" height="${s}" fill="#a5d8ff" stroke="#1971c2" stroke-width="1.2"/>`;
    for (let g = 1; g < 10; g++) b += `<line x1="${x}" y1="${top + g * s / 10}" x2="${x + 6}" y2="${top + g * s / 10}" stroke="#1971c2" stroke-width=".4"/>`;
    x += 10;
  }
  if (t) x += 6;
  for (let i = 0; i < o; i++) b += `<rect x="${x + Math.floor(i / 5) * 10}" y="${top + 4 + (i % 5) * 8}" width="6" height="6" fill="#b2f2bb" stroke="#2f9e44" stroke-width="1.2"/>`;
  x += Math.ceil(o / 5) * 10;
  return V.svg(Math.max(x + 6, 100), top + s + 6, b, 'blocks');
};
