// Gráficos em SVG puro (sem biblioteca). Cores vêm do CSS (currentColor e variáveis).
let uid = 0;
const path = pts => pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join('');
const smooth = pts => {
  if (pts.length < 3) return path(pts);
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], mx = (x0 + x1) / 2;
    d += ` C${mx},${y0} ${mx},${y1} ${x1},${y1}`;
  }
  return d;
};

// linha/área: series = [{ values, cls }] ; labels no eixo x ; ticks no eixo y
export function lineChart({ w = 640, h = 220, series, labels = [], yTicks = 4, fmt = v => v, area = true, dots = false, hatch = false, pad = [12, 44, 26, 8], marker }) {
  const id = `g${++uid}`;
  const all = series.flatMap(s => s.values.filter(v => v != null));
  const max = Math.max(...all) * 1.08 || 1, min = 0;
  const [pt, pr, pb, pl] = pad, iw = w - pl - pr, ih = h - pt - pb;
  const X = i => pl + (iw * i) / Math.max(1, labels.length - 1), Y = v => pt + ih - ((v - min) / (max - min)) * ih;
  const grid = Array.from({ length: yTicks + 1 }, (_, k) => { const v = min + ((max - min) * k) / yTicks; return `<line x1="${pl}" x2="${w - pr}" y1="${Y(v)}" y2="${Y(v)}" class="grid"/><text x="${w - pr + 8}" y="${Y(v) + 4}" class="ax">${fmt(v)}</text>`; }).join('');
  const xs = labels.map((l, i) => `<text x="${X(i)}" y="${h - 6}" class="ax" text-anchor="middle">${l}</text>`).join('');
  const body = series.map((s, si) => {
    const pts = s.values.map((v, i) => v == null ? null : [X(i), Y(v)]).filter(Boolean);
    if (!pts.length) return '';
    const d = smooth(pts);
    const fill = area && si === 0 ? `<path d="${d} L${pts.at(-1)[0]},${pt + ih} L${pts[0][0]},${pt + ih} Z" class="area" fill="${hatch ? `url(#${id}h)` : `url(#${id}a)`}"/>` : '';
    const dd = dots ? pts.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="2.6" class="dot"/>`).join('') : '';
    return `${fill}<path d="${d}" class="ln ${s.cls || ''}"/>${dd}`;
  }).join('');
  const mk = marker != null && series[0].values[marker] != null ? `<g class="mk"><line x1="${X(marker)}" x2="${X(marker)}" y1="${pt}" y2="${pt + ih}"/><circle cx="${X(marker)}" cy="${Y(series[0].values[marker])}" r="4.5"/></g>` : '';
  return `<svg class="chart line" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" role="img">
    <defs><linearGradient id="${id}a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="s0"/><stop offset="1" class="s1"/></linearGradient>
    <pattern id="${id}h" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" class="hatch"/></pattern>
    <clipPath id="${id}c" class="draw-clip"><rect x="${pl - 6}" y="0" width="${iw + 12}" height="${h}"/></clipPath></defs>
    ${grid}${xs}<g clip-path="url(#${id}c)">${body}${mk}</g></svg>`;
}

export function sparkline(values, { w = 120, h = 32, cls = '' } = {}) {
  const max = Math.max(...values) || 1, min = Math.min(...values);
  const pts = values.map((v, i) => [(w * i) / (values.length - 1), h - 3 - ((v - min) / (max - min || 1)) * (h - 6)]);
  return `<svg class="chart spark ${cls}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true"><path d="${smooth(pts)}" class="ln"/></svg>`;
}

export function miniBars(values, { w = 140, h = 36, hi = -1 } = {}) {
  const max = Math.max(...values) || 1, bw = w / values.length;
  return `<svg class="chart minibars" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true">${values.map((v, i) => `<rect x="${i * bw + 1}" y="${h - (v / max) * h}" width="${Math.max(1, bw - 2)}" height="${(v / max) * h}" rx="1" class="${i === hi ? 'hi' : ''}"/>`).join('')}</svg>`;
}

// rosca: segs = [{ v, cls }]
export function donut(segs, { size = 120, stroke = 12, center = '', sub = '' } = {}) {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r, tot = segs.reduce((s, x) => s + x.v, 0) || 1;
  let off = 0;
  const arcs = segs.map(s => { const len = (s.v / tot) * c; const a = `<circle r="${r}" cx="${size / 2}" cy="${size / 2}" class="seg ${s.cls || ''}" stroke-width="${stroke}" stroke-dasharray="${Math.max(0, len - 2)} ${c}" stroke-dashoffset="${-off}"/>`; off += len; return a; }).join('');
  return `<div class="donut" style="width:${size}px;height:${size}px"><svg viewBox="0 0 ${size} ${size}" aria-hidden="true"><g transform="rotate(-90 ${size / 2} ${size / 2})"><circle r="${r}" cx="${size / 2}" cy="${size / 2}" class="track" stroke-width="${stroke}"/>${arcs}</g></svg><div class="dc"><b>${center}</b><small>${sub}</small></div></div>`;
}

// meio arco (gauge): v de 0 a max
export function gauge(v, max, { size = 170, stroke = 12, center = '', sub = '', cls = '' } = {}) {
  const r = (size - stroke) / 2, len = Math.PI * r, f = Math.max(0, Math.min(1, v / max));
  const d = `M${stroke / 2},${size / 2} A${r},${r} 0 0 1 ${size - stroke / 2},${size / 2}`;
  return `<div class="gauge ${cls}" style="width:${size}px;height:${size / 2 + 34}px"><svg viewBox="0 0 ${size} ${size / 2 + stroke}" aria-hidden="true"><path d="${d}" class="track" stroke-width="${stroke}"/><path d="${d}" class="val" stroke-width="${stroke}" stroke-dasharray="${len * f} ${len}"/></svg><div class="gc"><b>${center}</b><small>${sub}</small></div></div>`;
}

// globo de pontos (Canvas 2D). Gira devagar; para com reduced-motion e com a aba oculta.
export function globe(canvas, { color = [240, 86, 91], dim = [120, 124, 134] } = {}) {
  const ctx = canvas.getContext('2d'); if (!ctx) return () => {};
  const pts = [];
  for (let la = -80; la <= 80; la += 7) {
    const n = Math.max(6, Math.round(52 * Math.cos((la * Math.PI) / 180)));
    for (let k = 0; k < n; k++) pts.push([(la * Math.PI) / 180, (k / n) * Math.PI * 2]);
  }
  // "continentes" fictícios: manchas mais densas para dar leitura de globo
  const land = (la, lo) => Math.sin(lo * 2 + la * 3) + Math.cos(lo * 3 - la * 2) > 0.7;
  let rot = 0.6, raf = 0, last = performance.now(), alive = true;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const draw = now => {
    if (!alive) return;
    const dpr = Math.min(2, devicePixelRatio || 1), W = canvas.clientWidth, H = canvas.clientHeight;
    if (canvas.width !== W * dpr) { canvas.width = W * dpr; canvas.height = H * dpr; }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
    const R = Math.min(W, H) * 0.46, cx = W / 2, cy = H / 2;
    const g = ctx.createRadialGradient(cx - R * 0.3, cy - R * 0.3, R * 0.1, cx, cy, R * 1.25);
    g.addColorStop(0, `rgba(${color},.18)`); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R * 1.25, 0, 7); ctx.fill();
    for (const [la, lo0] of pts) {
      const lo = lo0 + rot, x = Math.cos(la) * Math.sin(lo), y = Math.sin(la), z = Math.cos(la) * Math.cos(lo);
      if (z < -0.1) continue;
      const on = land(la, lo0), a = (0.25 + 0.75 * Math.max(0, z)) * (on ? 1 : 0.35);
      ctx.fillStyle = `rgba(${on ? color : dim},${a})`;
      ctx.beginPath(); ctx.arc(cx + x * R, cy - y * R * 0.98, on ? 1.5 : 1, 0, 7); ctx.fill();
    }
    if (!still && !document.hidden) rot += Math.min(0.05, (now - last) / 1000) * 0.08;
    last = now;
    if (!still) raf = requestAnimationFrame(draw);
  };
  raf = requestAnimationFrame(draw);
  return () => { alive = false; cancelAnimationFrame(raf); };
}
