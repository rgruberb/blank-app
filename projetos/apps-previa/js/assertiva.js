import { $, $$, esc, icon, N, pct, dmy, hm, toast, ask, reveal, pager } from './ui.js';
import { gauge, lineChart, miniBars, sparkline, globe } from './charts.js';
import { ASSERT_HIST, ASSERT_30, ARQ_EXEMPLO, NOW } from './data.js';

// estado da tela (fica entre trocas de referência)
const A = { files: [], phase: 'idle', timer: 0 };
const kb = b => b > 1048576 ? `${(b / 1048576).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} MB` : `${Math.max(1, Math.round(b / 1024))} KB`;
const last = ASSERT_HIST[0];
const mes = ASSERT_HIST.filter(h => h.quando.getMonth() === NOW.getMonth());

function addFiles(list) {
  const novos = [...list].filter(f => /\.txt$/i.test(f.name || f.nome));
  const recusados = [...list].length - novos.length;
  novos.forEach(f => A.files.push({ nome: f.name || f.nome, tam: f.size ?? f.tam, st: 'pronto', p: 0, fresh: true }));
  if (recusados) toast(`${recusados} arquivo(s) ignorado(s): só aceita .txt (Cliente TXT do WinFact).`);
  if (A.phase === 'done') A.phase = 'idle';
}

// ---------------- peças
const dropzone = (big = false) => `
  <label class="dropzone ${big ? 'dz-big' : ''}" data-dz>
    <input type="file" accept=".txt" multiple class="sr" data-file aria-label="Escolher arquivos TXT">
    <span class="dz-ic">${icon('upload')}</span>
    <p><b>Arraste os arquivos aqui</b> ou clique para escolher<br><small>Cliente TXT do WinFact · pode mandar vários de uma vez</small></p>
    <button type="button" class="link" data-ax="exemplo">Usar arquivos de exemplo</button>
  </label>
  <details class="fmt"><summary>${icon('info')}Formato aceito</summary>
    <ul><li><b>.txt</b> exportado em <i>Relatórios › Cliente TXT</i> no WinFact</li><li>uma linha por sacado, campos separados por <code>;</code></li><li>CNPJ do cedente na 1ª linha · até 20 MB por arquivo</li></ul>
    <button type="button" class="link" data-ax="modelo">${icon('download')}Baixar arquivo de exemplo</button></details>`;

const fileList = () => A.files.length ? `<ul class="files">${A.files.map((f, i) => `
  <li class="f-${f.st}${f.fresh ? ' new' : ''}"><span class="f-ic${f.pop ? ' pop' : ''}">${icon(f.st === 'ok' ? 'check' : f.st === 'erro' ? 'alert' : 'file')}</span>
    <div><b>${esc(f.nome)}</b><small>${kb(f.tam)}${f.st === 'lendo' ? ` · processando ${Math.round(f.p * 100)}%` : f.st === 'ok' ? ` · ${N(f.linhas)} linhas · ${N(f.inc)} sacados incluídos em ${f.grupos} grupos` : f.st === 'erro' ? ' · 12 linhas fora do layout (linhas 88, 141, 203…)' : f.st === 'fila' ? ' · na fila' : ' · pronto para processar'}</small>
      ${f.st === 'lendo' || f.st === 'fila' ? `<span class="prog"><i style="transform:scaleX(${f.p})"></i></span>` : ''}</div>
    ${f.st === 'ok' ? `<button class="btn ghost sm" data-ax="baixar:${i}">${icon('download')}Baixar layout</button>` : f.st === 'erro' ? `<button class="btn ghost sm" data-ax="erros:${i}">Ver linhas</button>` : A.phase === 'idle' ? `<button class="icon-btn sm" data-ax="rm:${i}" aria-label="Tirar ${esc(f.nome)}">${icon('x')}</button>` : ''}
  </li>`).join('')}</ul>` : '<p class="dim files-empty">Nenhum arquivo escolhido ainda.</p>';
// a animação de entrada/confirmação roda uma vez: depois de pintar, as marcas saem
const settle = () => A.files.forEach(f => { f.fresh = false; f.pop = false; });

const actions = () => `
  <div class="row-sb acts">${A.files.length && A.phase === 'idle' ? `<button class="link danger" data-ax="limpar">Limpar lista</button>` : '<span></span>'}
    ${A.phase === 'done' ? `<button class="btn ghost" data-ax="novo">Processar outros</button><button class="btn primary" data-ax="baixartudo">${icon('download')}Baixar todos (.zip)</button>`
      : `<button class="btn primary" data-ax="processar" ${A.files.length && A.phase === 'idle' ? '' : 'disabled'}>${A.phase === 'run' ? 'Processando…' : `${icon('play')}Processar ${A.files.length || ''} arquivo${A.files.length === 1 ? '' : 's'}`}</button>`}</div>`;

const steps = () => `<ol class="how-steps"><li><span>1</span><div><b>Carregue o TXT</b><small>o arquivo “Cliente” exportado do WinFact</small></div></li><li><span>2</span><div><b>O motor casa os sacados</b><small>com os grupos cadastrados do cliente</small></div></li><li><span>3</span><div><b>Baixe o layout pronto</b><small>um arquivo por TXT, para subir na Assertiva</small></div></li></ol>`;

const histList = (n = 6) => `<ul class="flag">${ASSERT_HIST.slice(0, n).map(h => `<li><span class="av ${h.erro ? 'warn' : ''}">${icon(h.erro ? 'alert' : 'check')}</span><div><p><b>Execução ${h.id}</b>${h.erro ? '<span class="pill t-amber">com avisos</span>' : '<span class="pill t-green">ok</span>'}</p>
  <small>${dmy(h.quando)} ${hm(h.quando)} · ${esc(h.por)} · ${h.arquivos} arquivo(s) · ${N(h.linhas)} linhas · ${N(h.incluidos)} incluídos · ${h.seg}s</small></div><button class="btn ghost sm" data-ax="hist:${h.id}">${icon('download')}Baixar</button></li>`).join('')}</ul>`;

const cal30 = () => `<div class="cal30">${ASSERT_30.map(d => `<span class="c l${Math.min(4, d.n)}" title="${dmy(d.dia)}: ${d.n} execução(ões)"><small>${d.dia.getDate()}</small></span>`).join('')}</div><p class="cal-lg"><small>menos</small>${[0, 1, 2, 3, 4].map(i => `<i class="c l${i}"></i>`).join('')}<small>mais</small></p>`;

// ---------------- páginas
const PAGES = {
  resolva: () => `
    <header class="ph"><p class="eyebrow">Previa · Cobrança e boletos · Assertiva</p><h1>Grupos de sacados no layout do cliente.</h1>
      <p class="sub">Carregue o “Cliente TXT” do WinFact. O motor inclui os grupos de sacados e devolve o layout pronto para a Assertiva.</p></header>
    <section class="panel hero moment up-grid"><div>${dropzone(true)}</div><div class="up-r"><div class="panel-h"><h2>Arquivos</h2><span class="meta" data-o="cnt"></span></div><div data-o="files"></div><div data-o="acts"></div></div></section>
    <div class="grid g3">
      <section class="panel rv"><div class="panel-h"><h2>Como funciona</h2></div>${steps()}</section>
      <section class="panel rv"><div class="panel-h"><h2>Últimos 30 dias</h2><span class="meta">${ASSERT_30.reduce((s, d) => s + d.n, 0)} execuções</span></div>${cal30()}</section>
      <section class="panel rv"><div class="panel-h"><h2>Última execução</h2><span class="meta">${dmy(last.quando)}</span></div>
        <div class="g-center">${gauge(last.incluidos / last.sacados * 100, 100, { size: 170, stroke: 11, center: pct(last.incluidos / last.sacados * 100, 0), sub: 'dos sacados incluídos' })}</div>
        <p class="dim center">${N(last.incluidos)} de ${N(last.sacados)} sacados · ${last.grupos} grupos</p></section>
    </div>
    <section class="panel rv"><div class="panel-h"><h2>${icon('clock')}Histórico de processamentos</h2><a class="meta link" href="#assertiva/resolva/historico">ver tudo</a></div>${histList(4)}</section>`,
  synthex: () => `
    <div class="stack moment">
      <button class="stk add" data-ax="pick" aria-label="Escolher arquivos">${icon('plus')}</button>
      <div class="stk on"><div class="peek">${miniBars(ASSERT_30.slice(-12).map(d => d.n + 0.3), { hi: 11 })}<b class="num">${mes.length}</b></div><b>Processar</b><small>execuções este mês</small></div>
      <a class="stk" href="#assertiva/synthex/historico"><div class="peek">${sparkline(ASSERT_HIST.slice(0, 8).reverse().map(h => h.linhas))}<b class="num">${N(last.linhas)}</b></div><b>Histórico</b><small>última: ${dmy(last.quando)}</small></a>
      <div class="stk drop wide">${dropzone()}</div>
    </div>
    <section class="glass big rv">
      <div class="big-l"><h2>Linhas processadas</h2><small>neste mês</small>
        <p class="hero-n num">${N(mes.reduce((s, h) => s + h.linhas, 0))}<small>linhas</small></p>
        <dl class="mets"><div><dt>Execuções</dt><dd class="num">${mes.length}</dd></div><div><dt>Sacados incluídos</dt><dd class="num">${N(mes.reduce((s, h) => s + h.incluidos, 0))}</dd></div><div><dt>Com avisos</dt><dd class="num">${mes.filter(h => h.erro).length}</dd></div><div><dt>Tempo médio</dt><dd class="num">${Math.round(mes.reduce((s, h) => s + h.seg, 0) / (mes.length || 1))}s</dd></div></dl></div>
      <div class="big-r"><p class="chart-t">Execuções por dia <small>últimos 30 dias</small></p>
        ${lineChart({ w: 720, h: 210, series: [{ values: ASSERT_30.map(d => d.n), cls: 'a' }], labels: ASSERT_30.map((d, i) => i % 5 === 0 ? d.dia.getDate() + '/' + (d.dia.getMonth() + 1) : ''), fmt: v => Math.round(v), dots: true, hatch: true, yTicks: 2 })}
        <div class="float-delta"><b>${pct(last.incluidos / last.sacados * 100, 0)}</b><small>dos sacados incluídos na última execução</small></div></div>
    </section>
    <div class="grid g2">
      <section class="glass rv"><div class="panel-h"><div><h2>Arquivos</h2><small data-o="cnt"></small></div></div><div data-o="files"></div><div data-o="acts"></div></section>
      <section class="glass rv"><div class="panel-h"><div><h2>Como funciona</h2><small>3 passos</small></div></div>${steps()}</section>
    </div>
    <div class="dock" role="group" aria-label="Ações"><button class="press" data-ax="pick" title="Escolher arquivos" aria-label="Escolher arquivos">${icon('upload')}</button><button class="press" data-ax="exemplo" title="Arquivos de exemplo" aria-label="Arquivos de exemplo">${icon('file')}</button><button class="press on" data-ax="processar" title="Processar" aria-label="Processar">${icon('play')}</button></div>`,
  orbit: () => {
    const fun = [['Linhas lidas', last.linhas], ['Sacados reconhecidos', last.sacados], ['Em algum grupo', Math.round(last.incluidos + (last.sacados - last.incluidos) * 0.6)], ['Incluídos no layout', last.incluidos]];
    return `
    <header class="ph"><div><h1>Motor de inclusão de grupos</h1><p class="sub">Cliente TXT do WinFact → layout do cliente com os grupos de sacados.</p></div></header>
    <div class="og-top">
      <section class="card globe-card moment"><canvas data-globe aria-hidden="true"></canvas><div class="gc-in"><p class="k">${icon('upload')}Linhas no mês <span class="pill t-brand">${mes.length} execuções</span></p><p class="hero-n num">${N(mes.reduce((s, h) => s + h.linhas, 0))}</p><p class="dim">${N(mes.reduce((s, h) => s + h.incluidos, 0))} sacados incluídos em grupos</p></div></section>
      <section class="card up-card rv"><div class="panel-h"><h2>Processar agora</h2><span class="meta" data-o="cnt"></span></div>${dropzone()}<div data-o="files"></div><div data-o="acts"></div></section>
    </div>
    <section class="card rv"><div class="panel-h"><div><h2>Última execução</h2><small>${dmy(last.quando)} ${hm(last.quando)} · ${esc(last.por)} · ${last.seg}s</small></div><span class="meta">incluídos / lidas <b class="num">${pct(last.incluidos / last.linhas * 100, 1)}</b></span></div>
      <div class="funnel">${fun.map(([l, v], i) => `<div class="fn ${i === 3 ? 'on' : ''}"><span class="fn-h"><small>${l}</small><b class="num">${N(v)}</b></span><span class="fn-bar" style="--h:${v / fun[0][1] * 100}%"><i></i></span></div>${i < 3 ? `<span class="fn-conv">${pct(fun[i + 1][1] / v * 100, 0)}</span>` : ''}`).join('')}</div></section>
    <div class="grid g-heat">
      <section class="card rv"><div class="panel-h"><div><h2>Execuções nos últimos 30 dias</h2><small>cada quadrado é um dia</small></div></div>${cal30()}</section>
      <section class="card rv"><div class="panel-h"><div><h2>Como funciona</h2></div></div>${steps()}</section>
    </div>
    <section class="card rv"><div class="panel-h"><div><h2>Histórico</h2><small>${ASSERT_HIST.length} execuções</small></div><a class="link" href="#assertiva/orbit/historico">ver tudo</a></div>${histList(4)}</section>`;
  },
};

function historico(page, ctx) {
  const paint = () => {
    const { items, bar } = pager('assert-hist', ASSERT_HIST, 10, paint);
    page.innerHTML = `<header class="ph">${ctx.ref === 'resolva' ? '<p class="eyebrow">Previa · Assertiva</p>' : ''}<div><h1>${ctx.ref === 'resolva' ? 'Tudo o que já foi processado.' : 'Histórico'}</h1><p class="sub">${ASSERT_HIST.length} execuções. O layout gerado fica disponível por 30 dias.</p></div>
    <div class="ph-actions"><a class="btn primary sm" href="#assertiva/${ctx.ref}/processar">${icon('upload')}Processar arquivos</a></div></header>
    <section class="${ctx.ref === 'synthex' ? 'glass' : ctx.ref === 'orbit' ? 'card' : 'panel'}"><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Execução</th><th>Quando</th><th>Por</th><th class="r">Arquivos</th><th class="r">Linhas</th><th class="r">Incluídos</th><th>Resultado</th><th></th></tr></thead>
    <tbody>${items.map(h => `<tr><td class="num">${h.id}</td><td class="num">${dmy(h.quando)} ${hm(h.quando)}</td><td>${esc(h.por)}</td><td class="r num">${h.arquivos}</td><td class="r num">${N(h.linhas)}</td><td class="r num">${N(h.incluidos)}</td><td>${h.erro ? '<span class="pill t-amber">com avisos</span>' : '<span class="pill t-green">ok</span>'}</td><td><button class="btn ghost sm" data-ax="hist:${h.id}">${icon('download')}Baixar</button></td></tr>`).join('')}</tbody></table></div>${bar}</section>`;
    reveal(page);
  };
  paint();
  page.onclick = e => { if (e.target.closest('[data-ax^="hist"]')) toast('No app real, baixa o layout gerado nessa execução.'); };
}

export default {
  screens: () => [{ group: 'Assertiva' }, { id: 'processar', label: 'Processar arquivos', short: 'Processar', icon: 'upload' }, { id: 'historico', label: 'Histórico', icon: 'clock', badge: ASSERT_HIST.length }],
  title: s => s === 'historico' ? 'Histórico' : 'Processar arquivos',
  tree: () => [{ label: 'Resultado', icon: 'chart', items: [{ v: 'ok', label: 'Sem avisos', n: ASSERT_HIST.filter(h => !h.erro).length }, { v: 'erro', label: 'Com avisos', n: ASSERT_HIST.filter(h => h.erro).length }] }],
  sideCard: ref => ref !== 'orbit' ? '' : `<div class="side-card"><p><span>Execuções no mês</span><b class="pill t-green">ok</b></p><b class="num sc-v">${mes.length}</b>${miniBars(ASSERT_30.slice(-12).map(d => d.n + 0.2), { hi: 11 })}</div>`,
  render(page, ctx) {
    if (ctx.screen === 'historico') return historico(page, ctx);
    page.innerHTML = PAGES[ctx.ref]();
    const stopGlobe = ctx.ref === 'orbit' ? globe($('[data-globe]', page)) : null;
    const update = () => {
      $$('[data-o="files"]', page).forEach(el => (el.innerHTML = fileList())); settle();
      $$('[data-o="acts"]', page).forEach(el => (el.innerHTML = actions()));
      $$('[data-o="cnt"]', page).forEach(el => (el.textContent = A.files.length ? `${A.files.length} arquivo(s) · ${kb(A.files.reduce((s, f) => s + f.tam, 0))}` : 'nenhum arquivo'));
    };
    update(); reveal(page);
    const dz = $('[data-dz]', page), input = $('[data-file]', page);
    input.addEventListener('change', () => { addFiles(input.files); input.value = ''; update(); });
    ['dragenter', 'dragover'].forEach(t => dz.addEventListener(t, e => { e.preventDefault(); dz.classList.add('over'); }));
    ['dragleave', 'drop'].forEach(t => dz.addEventListener(t, e => { e.preventDefault(); dz.classList.remove('over'); }));
    dz.addEventListener('drop', e => { addFiles(e.dataTransfer.files); update(); });
    const run = () => {
      A.phase = 'run'; A.files.forEach(f => { f.st = 'fila'; f.p = 0; }); update();
      const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
      let i = 0;
      clearInterval(A.timer);
      A.timer = setInterval(() => {
        const f = A.files[i]; if (!f) { clearInterval(A.timer); A.phase = 'done'; update(); toast('Processamento terminado. Protótipo: os arquivos não foram enviados.'); return; }
        f.st = 'lendo'; f.p = Math.min(1, f.p + (still ? 1 : 0.2));
        if (f.p >= 1) { const err = /02/.test(f.nome); f.st = err ? 'erro' : 'ok'; f.pop = !err; f.linhas = Math.round(f.tam / 140); f.inc = Math.round(f.linhas * 0.58); f.grupos = 4 + (f.linhas % 9); i++; }
        if (page.isConnected) update(); else clearInterval(A.timer);
      }, 160);
    };
    page.onclick = async e => {
      const b = e.target.closest('[data-ax]'); if (!b) return;
      const [k, v] = b.dataset.ax.split(':');
      if (k === 'modelo') { e.preventDefault(); toast('Protótipo: no app real, baixa um TXT de exemplo com dados fictícios.'); return; }
      if (k === 'exemplo') { e.preventDefault(); addFiles(ARQ_EXEMPLO); update(); }
      else if (k === 'pick') input.click();
      else if (k === 'rm') { A.files.splice(+v, 1); update(); }
      else if (k === 'limpar') { A.files = []; update(); }
      else if (k === 'processar') {
        if (!A.files.length) { toast('Escolha pelo menos um arquivo .txt.'); return; }
        if (A.phase !== 'idle') return;
        if (await ask({ title: `Processar ${A.files.length} arquivo(s)?`, text: 'O motor lê cada TXT, inclui os grupos de sacados e gera um layout por arquivo. Os arquivos originais não mudam.', yes: 'Processar' })) run();
      }
      else if (k === 'novo') { A.files = []; A.phase = 'idle'; update(); }
      else if (k === 'baixar' || k === 'baixartudo') toast('Protótipo: no app real, baixa o layout gerado.');
      else if (k === 'erros') toast('Linhas 88, 141 e 203 estão fora do layout do WinFact (exemplo).');
      else if (k === 'hist') toast('No app real, baixa o layout gerado nessa execução.');
    };
    return () => { stopGlobe?.(); };
  },
};
