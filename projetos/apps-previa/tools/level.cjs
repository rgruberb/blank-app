// Detector de nivelamento: cards da mesma linha com altura ou bordas diferentes, e card que anima
// (entrada ou hover) sozinho enquanto os vizinhos da linha ficam parados.
// Roda as 3 direções × telas × larguras, com o menu aberto e recolhido. Serve a pasta do projeto sozinho.
// Uso: node tools/level.cjs   ·   filtros opcionais: R=resolva,orbit W=1280,1440 S=full INJECT='<css>'
// INJECT aplica CSS antes de medir: serve de controle (injete um defeito e veja se ele é acusado).
// Sai com código 1 se achar algum caso. Requer Playwright com Chromium.
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.txt': 'text/plain' };
const serve = () => new Promise(res => { const s = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html')); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }); s.listen(0, '127.0.0.1', () => res(s)); });
const { chromium } = require('playwright');
const ROUTES = ['fluxo/X/fluxo', 'fluxo/X/fluxo#prop', 'fluxo/X/fila', 'fluxo/X/nova', 'simulador/X/simular', 'simulador/X/salvas', 'assertiva/X/processar', 'assertiva/X/historico'];
const REFS = (process.env.R || 'resolva,synthex,orbit').split(',');
const WIDTHS = (process.env.W || '1180,1280,1366,1440,1920').split(',').map(Number);
const SIDES = (process.env.S || 'full,mini').split(',');
(async () => {
  const srv = await serve(), BASE = `http://127.0.0.1:${srv.address().port}`;
  const b = await chromium.launch(); const found = {};
  for (const side of SIDES) for (const w of WIDTHS) {
    const ctx = await b.newContext({ viewport: { width: w, height: 900 } });
    await ctx.addInitScript(s => { try { localStorage.setItem('ap-side', s); } catch {} }, side);
    const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
    for (const ref of REFS) for (const r0 of ROUTES) {
      const [r, extra] = r0.split('#');
      await p.goto('about:blank'); await p.goto(`${BASE}/#${r.replace('X', ref)}`);
      // animações logo na entrada (antes de terminarem)
      await p.waitForTimeout(120);
      const anim = await p.evaluate(() => { const s = new Set(); document.getAnimations().forEach(a => { const t = a.effect?.target; if (t && t.closest && t.closest('.page')) { const c = t.closest('.panel, .card, .glass, .kpi, .mkpi, .lot, .cnt, .stk, .pcard, .et, .side-card, .fn, .tile') || t; c.dataset.anim = '1'; } }); return 1; });
      if (extra === 'prop') await p.click('[data-tab="fluxo:propostas"]').catch(() => {});
      await p.waitForTimeout(300);
      await p.evaluate(() => document.querySelectorAll('.rv').forEach(e => e.classList.add('in'))); await p.waitForTimeout(450);
      if (process.env.INJECT) await p.addStyleTag({ content: process.env.INJECT });
      const issues = await p.evaluate(() => {
        const out = []; const CARD = '.panel, .card, .glass, .kpi, .mkpi, .lot, .cnt, .stk, .pcard, .et, .fn, .tile, .dropzone, .callout';
        const name = el => (typeof el.className === 'string' && el.className.trim() ? '.' + el.className.trim().split(/\s+/).filter(c => !['rv', 'in', 'moment'].includes(c)).slice(0, 2).join('.') : el.tagName.toLowerCase());
        const LIFT = ':is(button.kpi, .ch, .pcard, .cnt, button.fn)';
        for (const par of document.querySelectorAll('.page *')) {
          const d = getComputedStyle(par).display; if (!/grid|flex/.test(d)) continue;
          const kids = [...par.children].filter(k => { const cs = getComputedStyle(k); return cs.display !== 'none' && cs.position !== 'absolute' && cs.position !== 'fixed' && k.getBoundingClientRect().height > 30; });
          const cards = kids.map(k => k.matches(CARD) ? k : k.querySelector(':scope > ' + CARD.split(', ').join(', :scope > '))).filter(Boolean);
          if (cards.length < 2 || cards.length !== kids.length) continue;
          // linhas: mesmo topo do item da linha
          const rows = {}; { const box = k => { if (k.matches(CARD)) return k.getBoundingClientRect(); const cs = [...k.children].filter(c => c.getBoundingClientRect().height); const r = k.getBoundingClientRect(); return { top: r.top, bottom: Math.max(...cs.map(c => c.getBoundingClientRect().bottom)), height: 0 }; }; const ord = kids.map((k, i) => [box(k), cards[i], k]).sort((a, b) => a[0].top - b[0].top); let ri = 0, bot = -1e9; for (const [r, c] of ord) { if (r.top >= bot - 2) { ri++; bot = r.bottom; } else bot = Math.max(bot, r.bottom); (rows[ri] ??= []).push([c, r]); } }
          for (const row of Object.values(rows)) {
            if (row.length < 2) continue;
            const rs = row.map(x => x[0].matches && false ? 0 : { top: x[1].top, bottom: x[1].bottom, height: x[1].bottom - x[1].top }); row.forEach((x, i) => row[i] = x[0]);
            const hs = rs.map(r => r.height), tops = rs.map(r => r.top), bots = rs.map(r => r.bottom);
            const dh = Math.max(...hs) - Math.min(...hs), dt = Math.max(...tops) - Math.min(...tops), db = Math.max(...bots) - Math.min(...bots);
            if (dh > 4 || dt > 3 || db > 3) out.push(['level', name(par) + '>' + row.map(name).join('|').slice(0, 90), `h${Math.round(dh)} t${Math.round(dt)} b${Math.round(db)}`]);
            const an = row.filter(c => c.dataset.anim || c.classList.contains('rv') || c.parentElement.classList.contains('rv'));
            if (an.length && an.length < row.length) out.push(['solo-anim', name(par) + '>' + row.map(c => name(c) + (c.dataset.anim || c.classList.contains('rv') || c.parentElement.classList.contains('rv') ? '*' : '')).join('|').slice(0, 110), '']);
            const lf = row.filter(c => c.matches(LIFT));
            if (lf.length && lf.length < row.length) out.push(['solo-lift', name(par) + '>' + row.map(c => name(c) + (c.matches(LIFT) ? '^' : '')).join('|').slice(0, 110), '']);
          }
        }
        return out;
      });
      for (const [k, pth, d] of issues) { const key = `${ref} ${r0} ${k} ${pth}`; (found[key] ??= []).push(`${side}${w}:${d}`); }
    }
    if (errs.length) console.log('ERR', side, w, errs.slice(0, 3));
    await ctx.close();
  }
  for (const [k, v] of Object.entries(found)) console.log(k, '|', v.slice(0, 3).join(' '), v.length > 3 ? `(+${v.length - 3})` : '');
  console.log('total', Object.keys(found).length);
  await b.close(); srv.close();
  process.exitCode = Object.keys(found).length ? 1 : 0;
})();
