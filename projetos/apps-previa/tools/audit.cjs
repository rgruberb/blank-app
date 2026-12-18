// Detector de layout: texto cortado sem reticências, elemento que sai do card, texto espremido
// palavra por palavra, irmãos sobrepostos, abas com rolagem, página ou tabela rolando de lado.
// Roda as 3 direções × telas × larguras, com o menu aberto e recolhido. Serve a pasta do projeto sozinho.
// Uso: node tools/audit.cjs   ·   filtros opcionais: R=resolva,orbit W=1280,1440 S=full INJECT='<css>'
// INJECT aplica CSS antes de medir: serve de controle (injete um defeito e veja se ele é acusado).
// Sai com código 1 se achar algum caso. Requer Playwright com Chromium.
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.txt': 'text/plain' };
const serve = () => new Promise(res => { const s = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html')); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }); s.listen(0, '127.0.0.1', () => res(s)); });
const { chromium } = require('playwright');
const ROUTES = ['fluxo/X/fluxo', 'fluxo/X/fluxo#prop', 'fluxo/X/fila', 'fluxo/X/nova', 'simulador/X/simular', 'simulador/X/simular#comp', 'simulador/X/salvas', 'assertiva/X/processar', 'assertiva/X/historico'];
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
      await p.goto(`${BASE}/#${r.replace('X', ref)}`); await p.waitForTimeout(500);
      if (extra === 'prop') await p.click('[data-tab="fluxo:propostas"]').catch(() => {});
      if (extra === 'comp') { await p.click('[data-sx="addB"]').catch(() => {}); await p.click('[data-tab="sim:comp"]').catch(() => {}); }
      if (r.includes('processar')) await p.click('[data-ax="exemplo"]').catch(() => {});
      await p.waitForTimeout(350);
      await p.evaluate(() => document.querySelectorAll('.rv').forEach(e => e.classList.add('in'))); await p.waitForTimeout(450);
      if (process.env.INJECT) await p.addStyleTag({ content: process.env.INJECT });
      const issues = await p.evaluate(() => {
        const out = []; const page = document.querySelector('.page') || document.body;
        const box = el => el.closest('.panel, .card, .glass, .kpi, .mkpi, .lot, .cnt, .et, .side-card, .stk, .pcard, .fn, .hero, .ph, .tabs, .fpills, .toolbar, .dock, .tile, .kpis6 > *, .kpis5 > *');
        const name = el => (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.') : el.tagName.toLowerCase());
        const path = el => { const a = []; let x = el; for (let i = 0; i < 3 && x && x !== page; i++, x = x.parentElement) a.unshift(name(x)); return a.join('>'); };
        const all = [...document.querySelectorAll('.page *, .frame aside *, .frame header *')];
        for (const el of all) {
          const cs = getComputedStyle(el); if (cs.display === 'none' || cs.visibility === 'hidden' || !el.checkVisibility({ contentVisibilityAuto: true }) || (el.closest('details:not([open])') && !el.closest('summary')) || el.closest('.tbl-wrap, .sr, svg, canvas, [data-mx="hide"], .mw:not(.open) [data-mx]')) continue;
          const r = el.getBoundingClientRect(); if (!r.width || !r.height) continue;
          // texto cortado sem reticências
          if (el.children.length === 0 && el.textContent.trim() && el.scrollWidth > el.clientWidth + 1 && cs.textOverflow !== 'ellipsis' && cs.overflowX !== 'visible' && el.tagName !== 'INPUT') out.push(['clip', path(el), el.textContent.trim().slice(0, 30)]);
          // sai do cartão
          const bx = box(el.parentElement || el); if (bx && bx !== el) { const R = bx.getBoundingClientRect(); if (r.right > R.right + 2 || r.left < R.left - 2) out.push(['out', path(el), Math.round(Math.max(r.right - R.right, R.left - r.left)) + 'px']); }
          // texto espremido: quebra palavra por palavra numa coluna estreita
          if (el.children.length === 0 && /\s/.test(el.textContent.trim()) && r.width < 110 && r.height > parseFloat(cs.lineHeight || 18) * 2.6 && cs.whiteSpace !== 'nowrap') out.push(['squeeze', path(el), el.textContent.trim().slice(0, 30)]);
          // irmãos que se sobrepõem num grid/flex
          const pd = el.parentElement && getComputedStyle(el.parentElement).display;
          if ((pd === 'flex' || pd === 'grid' || pd === 'inline-flex') && cs.position !== 'absolute' && cs.position !== 'fixed') {
            const nx = el.nextElementSibling; if (nx) { const n2 = nx.getBoundingClientRect(), c2 = getComputedStyle(nx); if (n2.width && c2.position !== 'absolute' && c2.display !== 'none' && r.right > n2.left + 2 && r.left < n2.right - 2 && r.bottom > n2.top + 2 && r.top < n2.bottom - 2) out.push(['overlap', path(el), name(nx)]); }
          }
          // abas com rolagem
          if (el.matches('.tabs') && (el.scrollHeight > el.clientHeight + 1 || el.scrollWidth > el.clientWidth + 1)) out.push(['tabscroll', path(el), '']);
        }
        // a página inteira rola de lado?
        if (document.documentElement.scrollWidth > innerWidth + 1) out.push(['hscroll', 'document', document.documentElement.scrollWidth - innerWidth + 'px']);
        // tabelas que rolam de lado (aviso)
        document.querySelectorAll('.page .tbl-wrap').forEach(t => { if (t.scrollWidth > t.clientWidth + 2) out.push(['tblscroll', path(t), t.scrollWidth - t.clientWidth + 'px']); });
        return out;
      });
      for (const [k, pth, d] of issues) { const key = `${ref} ${r0} ${k} ${pth}`; (found[key] ??= []).push(`${side}${w}:${d}`); }
    }
    if (errs.length) console.log('ERR', side, w, errs.slice(0, 3));
    await ctx.close();
  }
  for (const [k, v] of Object.entries(found)) console.log(k, '|', v.slice(0, 4).join(' '), v.length > 4 ? `(+${v.length - 4})` : '');
  console.log('total keys', Object.keys(found).length);
  await b.close(); srv.close();
  process.exitCode = Object.keys(found).length ? 1 : 0;
})();
