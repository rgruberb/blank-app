import { $, $$, esc, icon, R$, R$k, N, pct, dur, hm, dm, dmy, initials, toast, ask, drawer, reveal, popMenu } from './ui.js';
import { mx, moreBox, pager, resetPage, tab, setTab, tabBar, tabCls } from './ui.js';
import { lineChart, donut, sparkline, miniBars, globe } from './charts.js';
import { PROPOSTAS, ETAPAS, ETAPA, AREAS_FLUXO, GERENTES, EMPRESAS, HORAS, SERIE_DIA, SERIE_MEDIA, LOTES, FILA_STATUS, TIPOS, TITULOS_BUSCA, NOW, USER } from './data.js';

// ---------------- estado (fica entre trocas de referência)
const f = { empresa: 'todas', gerente: 'todos', etapa: 'todas', area: 'todas', espera: 'todos', q: '', ordem: 'fluxo', view: 'tabela' };
const ff = { status: 'todos', tipo: 'todos', q: '', solic: 'todos' };
const sel = new Set(); // propostas marcadas na tabela
const decididos = new Map(); // lotes aprovados/rejeitados nesta sessão (protótipo: só na tela)
const nova = { step: 1, cedente: '', achados: [], marcados: new Set(), tipo: 'Prorrogação', novoVenc: '', motivo: '' };

const AREA_CLS = { Comercial: 'comercial', Diretoria: 'diretoria', Tesouraria: 'tesouraria', Cobrança: 'cobranca', Assinatura: 'assinatura', Pago: 'pago', Fim: 'fim' };
const stCls = id => `st-${AREA_CLS[ETAPA[id].area]}`;
const ativos = () => PROPOSTAS.filter(p => !['pago', 'simples', 'rejeitado'].includes(p.status));
const pessoa = () => PROPOSTAS.filter(p => ETAPA[p.status].quem === 'pessoa');

function lista() {
  const q = f.q.trim().toLowerCase();
  const l = PROPOSTAS.filter(p =>
    (f.empresa === 'todas' || p.empresa === f.empresa) && (f.gerente === 'todos' || p.gerente === f.gerente) &&
    (f.etapa === 'todas' || p.status === f.etapa) && (f.area === 'todas' || ETAPA[p.status].area === f.area) &&
    (f.espera === 'todos' || ETAPA[p.status].quem === f.espera) && (!f.aprov || p.aprovado > 0) &&
    (!q || `${p.cedente} ${p.gerente} ${p.id}`.toLowerCase().includes(q)));
  return f.ordem === 'parada' ? l.sort((a, b) => b.parada - a.parada) : l.sort((a, b) => ETAPAS.indexOf(ETAPA[a.status]) - ETAPAS.indexOf(ETAPA[b.status]) || b.parada - a.parada);
}
const soma = (l, k) => l.reduce((s, p) => s + p[k], 0);
const filtrosAtivos = () => ['empresa', 'gerente', 'etapa', 'area', 'espera'].filter(k => !['todas', 'todos'].includes(f[k])).length + (f.q ? 1 : 0) + (f.aprov ? 1 : 0);

// ---------------- peças
const statusPill = p => `<span class="stp ${stCls(p.status)}"><i></i>${esc(ETAPA[p.status].n ? ETAPA[p.status].n + ' · ' : '')}${esc(ETAPA[p.status].nome)}</span>`;
const esperaPill = p => {
  const q = ETAPA[p.status].quem;
  if (q === 'fim') return `<span class="wait fim">${icon('check')}concluída</span>`;
  if (q === 'sistema') return `<span class="wait sys">${icon('cog')}sistema</span>`;
  return `<span class="wait who">${icon('user')}${esc(p.espera)}</span>`;
};
const paradaTxt = p => p.parada ? `<span class="park ${p.parada >= 120 ? 'hot' : p.parada >= 45 ? 'warm' : ''}">${dur(p.parada)}</span>` : '<span class="dim">—</span>';
const riscoTag = p => `<span class="risk r-${p.risco === 'médio' ? 'medio' : p.risco}" title="Risco ${p.risco}">${icon('gauge')}<span class="sr">Risco ${p.risco}</span></span>`;
const gerLink = (n, label = n) => `<a class="ger" href="#" data-ger="${n}" title="Abrir no GER (nova aba)">${label}${icon('ext')}</a>`;

function tabela(l, { compact = false, all = l } = {}) {
  if (!l.length) return `<div class="empty">${icon('search')}<p><b>Nenhuma proposta com esses filtros.</b><br>Tente outra etapa ou limpe os filtros.</p><button class="btn ghost sm" data-fx="limpar">Limpar filtros</button></div>`;
  const nSel = all.filter(p => sel.has(p.id)).length;
  return `<div class="tbl-wrap"><table class="tbl">
    <thead><tr><th class="ck"><input type="checkbox" data-selall aria-label="Marcar todas as propostas da lista" ${nSel && nSel === all.length ? 'checked' : ''} ${nSel && nSel < all.length ? 'data-mixed' : ''}></th><th>Proposta</th><th>Cedente</th><th class="c-rk">Risco</th><th class="r">Proposto</th>${compact ? '' : '<th class="r c-ap">Aprovado</th><th class="r c-pg">Pago</th><th class="c-bd">Bord.</th>'}<th>Etapa</th><th class="r">Parada</th><th>Espera</th><th><span class="sr">Recado</span></th></tr></thead>
    <tbody>${l.map(p => `<tr data-prop="${p.id}" tabindex="0" class="${sel.has(p.id) ? 'is-sel' : ''}">
      <td class="ck"><input type="checkbox" data-sel="${p.id}" ${sel.has(p.id) ? 'checked' : ''} aria-label="Marcar a proposta ${p.id}"></td>
      <td>${gerLink(p.id)}</td>
      <td><b class="ced">${esc(p.cedente)}</b><small>${esc(p.gerente)} · ${p.empresa}</small></td>
      <td class="c-rk">${riscoTag(p)}</td>
      <td class="r num">${R$(p.proposto)}</td>
      ${compact ? '' : `<td class="r num c-ap">${p.aprovado ? R$(p.aprovado) : '<span class="dim">—</span>'}</td><td class="r num c-pg">${p.pago ? R$(p.pago) : '<span class="dim">—</span>'}</td><td class="c-bd">${p.bordero ? gerLink(p.bordero) : '<span class="dim">—</span>'}</td>`}
      <td>${statusPill(p)}</td><td class="r">${paradaTxt(p)}</td><td>${esperaPill(p)}</td>
      <td>${p.recado ? `<span class="rec" title="${esc(p.recado)}">${icon('feedback')}<span class="sr">Tem recado</span></span>` : ''}</td>
    </tr>`).join('')}</tbody></table></div>`;
}

// contadores por etapa (filtro rápido); as vazias ficam escondidas até pedir
const etapasStrip = () => {
  const vazias = ETAPAS.filter(e => !PROPOSTAS.some(p => p.status === e.id));
  const vis = ETAPAS.filter(e => f.vazias || PROPOSTAS.some(p => p.status === e.id));
  return `<div class="etapas" role="group" aria-label="Etapas">${vis.map(e => { const l = PROPOSTAS.filter(p => p.status === e.id); return `<button class="et ${stCls(e.id)} ${f.etapa === e.id ? 'on' : ''} ${l.length ? '' : 'zero'}" data-fx="etapa:${e.id}" aria-pressed="${f.etapa === e.id}" title="${esc(e.nome)}: ${l.length} · ${R$(soma(l, 'proposto'))}"><span class="et-h"><i></i><span>${e.n ? e.n + ' · ' : ''}${esc(e.nome)}</span></span><span class="et-v"><b class="num">${l.length}</b>${icon(e.quem === 'pessoa' ? 'user' : e.quem === 'sistema' ? 'cog' : 'check')}</span><small class="num">${R$k(soma(l, 'proposto'))}</small></button>`; }).join('')}
    ${vazias.length ? `<button class="link et-more" data-fx="vazias">${f.vazias ? 'Esconder' : 'Mostrar'} etapas vazias (${vazias.length})</button>` : ''}</div>`;
};
const legendaEspera = `<p class="esp-lg">${icon('user')}<span>alguém precisa mover</span>${icon('cog')}<span>o GER move sozinho</span>${icon('check')}<span>fim</span></p>`;

// barra flutuante das propostas marcadas
function selbar(page) {
  let bar = document.querySelector('.selbar');
  const l = PROPOSTAS.filter(p => sel.has(p.id));
  if (!l.length) { if (bar && !bar.classList.contains('out')) { bar.classList.remove('in'); bar.classList.add('out'); setTimeout(() => bar.remove(), 150); } return; }
  if (!bar || bar.classList.contains('out')) { bar?.remove(); bar = document.createElement('div'); bar.className = 'selbar in'; bar.setAttribute('role', 'region'); bar.setAttribute('aria-label', 'Propostas marcadas'); document.body.appendChild(bar); }
  bar.innerHTML = `<span><b>${l.length}</b> marcada${l.length > 1 ? 's' : ''} · <b>${R$(soma(l, 'proposto'))}</b></span>
    <button class="sb-btn" data-sb="copiar">${icon('copy')}Copiar números</button><button class="sb-btn" data-sb="csv">${icon('download')}Exportar CSV</button>
    <button class="sb-x" data-sb="limpar" aria-label="Desmarcar todas">${icon('x')}</button>`;
  bar.onclick = async e => {
    const b = e.target.closest('[data-sb]'); if (!b) return;
    if (b.dataset.sb === 'limpar') { sel.clear(); $$('[data-sel]', page).forEach(c => { c.checked = false; c.closest('tr')?.classList.remove('is-sel'); }); const a = $('[data-selall]', page); if (a) { a.checked = false; a.indeterminate = false; } selbar(page); }
    if (b.dataset.sb === 'copiar') { try { await navigator.clipboard.writeText(l.map(p => p.id).join(', ')); toast(`${l.length} número(s) copiados.`); } catch { toast('Não deu para copiar aqui.'); } }
    if (b.dataset.sb === 'csv') toast('Protótipo: no app real, baixa um CSV com as propostas marcadas.');
  };
}

// propostas paginadas: 10 por página
const tabelaPag = (l, paint, opts = {}) => { const { items, bar } = pager('fluxo', l, 10, paint); return tabela(items, { ...opts, all: l }) + bar; };
const abas = (l, paint) => tabBar('fluxo', [{ v: 'resumo', label: 'Resumo' }, { v: 'propostas', label: 'Propostas', n: l.length }], 'resumo', paint);
const naAba = v => tab('fluxo', 'resumo') === v;

function totais(l) {
  return { n: l.length, proposto: soma(l, 'proposto'), aprovado: soma(l, 'aprovado'), pago: soma(l, 'pago'), esperando: l.filter(p => ETAPA[p.status].quem === 'pessoa').length,
    paradaMedia: (() => { const a = l.filter(p => p.parada); return a.length ? soma(a, 'parada') / a.length : 0; })() };
}

// detalhe da proposta: linha do tempo, recados e instruções para a Tesouraria
function detalhe(p) {
  const t = p.tes;
  const html = `
    <header class="dr-h"><div><p class="k">Proposta ${gerLink(p.id)} · ${p.empresa}</p><h2>${esc(p.cedente)}</h2><p class="meta">${statusPill(p)} ${esperaPill(p)} ${p.parada ? `<span class="dim">parada há ${dur(p.parada)}</span>` : ''}</p></div>
      <button class="icon-btn press" data-close aria-label="Fechar">${icon('x')}</button></header>
    <div class="dr-b">
      <div class="dr-kpis"><div><span>Proposto</span><b class="num">${R$(p.proposto)}</b></div><div><span>Aprovado</span><b class="num">${p.aprovado ? R$(p.aprovado) : '—'}</b></div><div><span>Pago</span><b class="num">${p.pago ? R$(p.pago) : '—'}</b></div><div><span>Títulos</span><b class="num">${p.titulos}</b></div></div>
      <section><h3>Por onde a proposta andou</h3>
        <ol class="tl">${p.tl.map(ev => `<li class="${ev.atual ? 'now' : ''} ${stCls(ev.etapa)}"><time>${dm(ev.quando)} ${hm(ev.quando)}</time><i></i><div><b>${esc(ETAPA[ev.etapa].nome)}</b>${ev.nosso ? '<span class="pill t-ink">nosso fluxo</span>' : ''}<small>por ${esc(ev.por)} · ${ev.atual ? `há ${dur(ev.ficou)} (até agora)` : `ficou ${dur(ev.ficou)}`}</small></div></li>`).join('')}</ol>
      </section>
      ${['tesconf', 'cobranca', 'assinar', 'assinado', 'pago', 'simples'].includes(p.status) ? `<section><h3>Conta liberada pela Tesouraria</h3>
        <dl class="kv"><div><dt>Favorecido</dt><dd>${esc(p.cedente)}</dd></div><div><dt>Banco</dt><dd>Banco Exemplo (000)</dd></div><div><dt>Agência</dt><dd>0001</dd></div><div><dt>Conta</dt><dd>00000-0</dd></div><div><dt>Valor</dt><dd class="num">${R$(p.aPagar)}</dd></div></dl></section>` : ''}
      ${p.status === 'pago' ? `<section><h3>Aviso ao cedente</h3><div class="note wa"><span class="av sm">${icon('send')}</span><div><b>WhatsApp enviado</b><small>hoje ${hm(p.tl.at(-1)?.quando || NOW)} · automático</small><p>“Olá! O borderô ${p.bordero || ''} foi pago: ${R$(p.pago)} na sua conta.”</p></div></div></section>` : ''}
      <section><h3>Recados para a Diretoria</h3>
        ${p.recado ? `<div class="note"><span class="av sm">${initials(p.gerente)}</span><div><b>${esc(p.gerente)}</b><small>hoje ${hm(p.tl[0].quando)}</small><p>${esc(p.recado)}</p></div></div>` : '<p class="dim">Nenhum recado nesta proposta.</p>'}
        <label class="field"><span>Novo recado</span><textarea rows="3" placeholder="Escreva o recado. Dá para colar um print com Ctrl+V." data-recado></textarea></label>
        <p class="callout warn">${icon('alert')}<span>O recado fica <b>só neste portal</b>, não no OBS do GER. Quem olhar só o GER não vê.</span></p>
        <div class="row-end"><button class="btn ghost sm" data-fx="anexar">${icon('clip')}Anexar print</button><button class="btn primary sm" data-fx="publicar">Publicar recado</button></div>
      </section>
      <section><h3>Instruções para a Tesouraria <small class="dim">somente leitura · só o comercial marca</small></h3>
        <dl class="kv">${[['Taxa', `${t.taxa.toLocaleString('pt-BR')} %`], ['D+ (prazo)', `D+${t.dplus}`], ['Critério de cálculo', t.criterio], ['TAC', R$(t.tac)], ['Serasa', R$(t.serasa)], ['TED', R$(t.ted)], ['Boleto', R$(t.boleto)], ['Cheque', R$(t.cheque)], ['Saldo devedor', t.saldo], ['Reter para a C/C', t.reter], ['Sobra da operação', t.sobra]].map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
        <div class="dr-tot"><div><span>Líquido esperado</span><b class="num">${R$(p.liquido)}</b><small>gravado no GER</small></div><div class="ok"><span>A pagar ao cliente</span><b class="num">${R$(p.aPagar)}</b><small>sem recompra</small></div></div>
      </section>
    </div>`;
  drawer(html, { label: `Proposta ${p.id}`, wide: true, onOpen: d => {
    d.addEventListener('click', async e => {
      const b = e.target.closest('[data-fx]'); if (!b) return;
      if (b.dataset.fx === 'anexar') toast('Protótipo: abriria o seletor de imagem.');
      if (b.dataset.fx === 'publicar') {
        const txt = $('[data-recado]', d).value.trim();
        if (!txt) { $('[data-recado]', d).focus(); toast('Escreva o recado antes de publicar.'); return; }
        if (await ask({ title: 'Publicar recado?', text: 'Todos que abrem esta proposta no portal vão ver o recado, assinado por você. Ele não vai para o GER.', yes: 'Publicar' })) { toast('Protótipo: recado não foi publicado de verdade.'); $('[data-recado]', d).value = ''; }
      }
    });
  } });
}

// ---------------- telas
export default {
  screens: () => [
    { group: 'Operação' }, { id: 'fluxo', label: 'Fluxo do dia', short: 'Fluxo do dia', icon: 'flow', badge: pessoa().length },
    { group: 'Instruções' }, { id: 'fila', label: 'Fila', short: 'Fila', icon: 'inbox', badge: LOTES.filter(l => l.status.startsWith('ag_') || l.status === 'diverg').length }, { id: 'nova', label: 'Nova solicitação', icon: 'plus' },
  ],
  title: s => ({ fluxo: 'Fluxo do dia', fila: 'Fila de instruções', nova: 'Nova solicitação' }[s]),
  tree: s => s !== 'fluxo' ? [{ label: 'Status da fila', icon: 'inbox', items: FILA_STATUS.map(x => ({ v: `fila:${x.id}`, label: x.nome, n: LOTES.filter(l => l.status === x.id).length || null, on: ff.status === x.id })) }]
    : [{ label: 'Etapas', icon: 'flow', items: AREAS_FLUXO.map(a => ({ v: `area:${a}`, label: a, n: PROPOSTAS.filter(p => ETAPA[p.status].area === a).length || null, on: f.area === a })) },
       { label: 'Empresas', icon: 'layers', items: EMPRESAS.map(e => ({ v: `emp:${e}`, label: e, n: PROPOSTAS.filter(p => p.empresa === e).length, on: f.empresa === e })) }],
  sideCard: ref => ref !== 'orbit' ? '' : `<div class="side-card"><p><span>Pago hoje</span><b class="pill t-green">${PROPOSTAS.filter(p => p.pago).length} props</b></p><b class="num sc-v">${R$k(soma(PROPOSTAS, 'pago'))}</b>${miniBars([2, 3, 1, 4, 3, 5, 2, 4, 6, 3, 5, 4], { hi: 8 })}</div>`,
  render(page, ctx) {
    const R = { fluxo: { resolva: fluxoResolva, synthex: fluxoSynthex, orbit: fluxoOrbit }, fila: { resolva: fila, synthex: fila, orbit: fila }, nova: { resolva: novaSol, synthex: novaSol, orbit: novaSol } }[ctx.screen][ctx.ref];
    let stop = null;
    const paint = () => { stop?.(); stop = R(page, ctx, paint) || null; reveal(page); $$('[data-selall][data-mixed]', page).forEach(a => { a.indeterminate = true; }); };
    paint();
    // eventos comuns
    const onChange = e => {
      const c = e.target;
      if (c.matches('[data-sel]')) { const id = +c.dataset.sel; c.checked ? sel.add(id) : sel.delete(id); c.closest('tr')?.classList.toggle('is-sel', c.checked); syncAll(); selbar(page); }
      if (c.matches('[data-selall]')) { const l = lista(); l.forEach(p => c.checked ? sel.add(p.id) : sel.delete(p.id)); $$('[data-sel]', page).forEach(x => { x.checked = c.checked; x.closest('tr')?.classList.toggle('is-sel', c.checked); }); selbar(page); }
    };
    const syncAll = () => { const a = $('[data-selall]', page); if (!a) return; const l = lista(), n = l.filter(p => sel.has(p.id)).length; a.checked = n === l.length && n > 0; a.indeterminate = n > 0 && n < l.length; };
    const onClick = e => {
      if (e.target.closest('.ck')) { if (e.target.matches('td.ck')) e.target.querySelector('input')?.click(); return; }
      const g = e.target.closest('[data-ger]'); if (g) { e.preventDefault(); e.stopPropagation(); toast(`No app real, abre a proposta ${g.dataset.ger} no GER em nova aba.`); return; }
      const row = e.target.closest('[data-prop]'); if (row) { detalhe(PROPOSTAS.find(p => p.id === +row.dataset.prop)); return; }
      const fx = e.target.closest('[data-fx]'); if (!fx) return;
      const [k, v] = fx.dataset.fx.split(':');
      if (['limpar', 'etapa', 'area', 'espera', 'emp', 'ordem', 'aprov'].includes(k)) { resetPage('fluxo'); if (ctx.ref !== 'synthex' && ctx.screen === 'fluxo' && fx.closest('.tabp') && naAba('resumo')) setTab('fluxo', 'propostas'); }
      if (k === 'limpar') Object.assign(f, { empresa: 'todas', gerente: 'todos', etapa: 'todas', area: 'todas', espera: 'todos', q: '', aprov: false });
      else if (k === 'etapa') f.etapa = f.etapa === v ? 'todas' : v;
      else if (k === 'area') f.area = f.area === v ? 'todas' : v;
      else if (k === 'espera') f.espera = f.espera === v ? 'todos' : v;
      else if (k === 'emp') f.empresa = f.empresa === v ? 'todas' : v;
      else if (k === 'ordem') f.ordem = v;
      else if (k === 'view') f.view = v;
      else if (k === 'pop') { pop(fx, v); return; }
      else if (k === 'vazias') f.vazias = !f.vazias;
      else if (k === 'aprov') f.aprov = !f.aprov;
      else return;
      paint();
    };
    const onKey = e => { if (e.key === 'Enter' && e.target.matches('tr[data-prop]')) e.target.click(); };
    const pop = (anchor, which) => {
      const opts = { empresa: [{ v: 'todas', label: 'Todas as empresas' }, ...EMPRESAS.map(x => ({ v: x, label: x, n: PROPOSTAS.filter(p => p.empresa === x).length }))],
        gerente: [{ v: 'todos', label: 'Todos os gerentes' }, ...GERENTES.map(x => ({ v: x, label: x, n: PROPOSTAS.filter(p => p.gerente === x).length }))],
        etapa: [{ v: 'todas', label: 'Todas as etapas' }, ...ETAPAS.map(x => ({ v: x.id, label: x.nome, n: PROPOSTAS.filter(p => p.status === x.id).length })).filter(x => x.n)],
        espera: [{ v: 'todos', label: 'Qualquer um' }, { v: 'pessoa', label: 'Uma pessoa precisa agir' }, { v: 'sistema', label: 'O GER move sozinho' }, { v: 'fim', label: 'Concluídas' }],
        ordem: [{ v: 'fluxo', label: 'Ordem do fluxo' }, { v: 'parada', label: 'Mais parada primeiro' }],
        periodo: [{ v: 'hoje', label: 'Hoje' }, { v: 'ontem', label: 'Ontem' }, { v: '7d', label: 'Últimos 7 dias' }, { v: 'datas', label: 'Escolher datas…' }] }[which];
      if (which === 'periodo') { popMenu(anchor, opts.map(o => ({ ...o, on: o.v === 'hoje' })), v => { if (v !== 'hoje') toast('Protótipo: só há propostas de hoje. No app real, busca o período no GER.'); }); return; }
      popMenu(anchor, opts.map(o => ({ ...o, on: f[which] === o.v })), v => { f[which] = v; resetPage('fluxo'); paint(); });
    };
    const onTree = e => { const t = e.target.closest('[data-tree]'); if (!t) return; const [k, v] = t.dataset.tree.split(':');
      resetPage('fluxo'); resetPage('fila'); if (ctx.ref !== 'synthex') setTab('fluxo', 'propostas');
      if (k === 'area') f.area = f.area === v ? 'todas' : v; if (k === 'emp') f.empresa = f.empresa === v ? 'todas' : v; if (k === 'fila') ff.status = ff.status === v ? 'todos' : v;
      ctx.rerender(); };
    const side = document.querySelector('.side');
    page.addEventListener('click', onClick); page.addEventListener('keydown', onKey); page.addEventListener('change', onChange);
    requestAnimationFrame(() => { syncAll(); selbar(page); }); side?.addEventListener('click', onTree);
    return () => { stop?.(); side?.removeEventListener('click', onTree); document.querySelector('.selbar')?.remove(); };
  },
};

// pílulas de filtro reaproveitadas
const filtroPills = () => `
  <div class="fpills" role="group" aria-label="Filtros">
    <button class="fpill press" data-fx="pop:periodo" aria-haspopup="menu">${icon('clock')}Hoje · ${dmy(NOW)}${icon('chev')}</button>
    ${[['empresa', 'Empresa', f.empresa, 'todas'], ['gerente', 'Gerente', f.gerente, 'todos'], ['etapa', 'Etapa', f.etapa === 'todas' ? 'todas' : ETAPA[f.etapa].nome, 'todas'], ['espera', 'Quem espera', { pessoa: 'Uma pessoa', sistema: 'Sistema', fim: 'Concluídas' }[f.espera] || 'todos', 'todos']]
      .map(([k, l, v, none]) => `<button class="fpill press ${v !== none ? 'on' : ''}" data-fx="pop:${k}" aria-haspopup="menu">${l}${v !== none ? `: <b>${esc(v)}</b>` : ''}${icon('chev')}</button>`).join('')}
    <button class="fpill press" data-fx="pop:ordem" aria-haspopup="menu">${icon('filter')}${f.ordem === 'parada' ? 'Mais parada primeiro' : 'Ordem do fluxo'}</button>
    ${filtrosAtivos() ? `<button class="link" data-fx="limpar">Limpar filtros</button>` : ''}
  </div>`;
const buscaInput = ph => `<label class="qbox">${icon('search')}<span class="sr">${ph}</span><input type="search" value="${esc(f.q)}" placeholder="${ph}" data-q></label>`;
function bindBusca(page, paint) {
  const i = $('[data-q]', page); if (!i) return;
  i.addEventListener('input', () => { f.q = i.value; resetPage('fluxo'); const pos = i.selectionStart; paint(); const n = $('[data-q]', page); n.focus(); n.setSelectionRange(pos, pos); });
}

// ================= Fluxo · Seda (REF-0276)
function fluxoResolva(page, ctx, paint) {
  const l = lista(), T = totais(PROPOSTAS), wait = pessoa().sort((a, b) => b.parada - a.parada);
  const porArea = AREAS_FLUXO.slice(0, 5).map(a => ({ a, n: PROPOSTAS.filter(p => ETAPA[p.status].area === a && p.parada).length, max: Math.max(0, ...PROPOSTAS.filter(p => ETAPA[p.status].area === a).map(p => p.parada)) }));
  const maxN = Math.max(...porArea.map(x => x.n)) || 1;
  const q = { pessoa: pessoa().length, sistema: PROPOSTAS.filter(p => ETAPA[p.status].quem === 'sistema').length, fim: PROPOSTAS.filter(p => ETAPA[p.status].quem === 'fim').length };
  const hoje = SERIE_DIA.filter(v => v != null).at(-1), mediaAgora = SERIE_MEDIA[2];
  page.innerHTML = `
    <header class="ph"><p class="eyebrow">Previa · Operação · ${dmy(NOW)}</p><h1>Quem precisa agir agora.</h1>
      <p class="sub">${T.n} propostas hoje · <b>${T.esperando} esperando uma pessoa</b> · espelho do GER atualizado às ${hm(NOW)}</p>
      <div class="ph-actions"><a class="btn ghost sm" href="#" data-ger="FLUXO">Abrir o Fluxo no GER ${icon('ext')}</a></div></header>
    ${abas(l, paint)}
    ${naAba('resumo') ? `<div class="${tabCls('fluxo')}" role="tabpanel">
    <section class="panel hero moment"><div class="panel-h"><h2>Valor que entrou no fluxo hoje</h2><span class="meta">08h – ${hm(NOW)} · ${R$k(hoje)} · <b class="${hoje >= mediaAgora ? 'up' : 'down'}">${hoje >= mediaAgora ? '+' : ''}${pct((hoje / mediaAgora - 1) * 100, 0)} vs média das 4 semanas</b></span></div>
      <div class="legend"><span><i class="lg a"></i>Hoje</span><span><i class="lg b"></i>Média das 4 semanas</span></div>
      ${lineChart({ w: 900, h: 210, series: [{ values: SERIE_DIA, cls: 'a' }, { values: SERIE_MEDIA, cls: 'b' }], labels: HORAS.map(h => `${h}h`), fmt: v => R$k(v).replace('R$ ', ''), marker: 2 })}
    </section>

    <div class="grid g3">
      <section class="panel rv"><div class="panel-h"><h2>Onde estão paradas</h2><span class="meta">${T.n - q.fim} em andamento</span></div>
        <div class="vbars">${porArea.map(x => `<button class="vbar ${f.area === x.a ? 'on' : ''} ${'st-' + AREA_CLS[x.a]}" data-fx="area:${x.a}" aria-pressed="${f.area === x.a}"><b class="num">${x.n}</b><span class="col"><span class="fill" style="--h:${(x.n / maxN) * 100}%"></span></span><span class="lb">${x.a}</span><small>${x.max ? `até ${dur(x.max)}` : '—'}</small></button>`).join('')}</div>
      </section>
      <section class="panel rv"><div class="panel-h"><h2>Quem precisa mover</h2><span class="meta">${T.n} no total</span></div>
        <div class="donut-row">${donut([{ v: q.pessoa, cls: 'c1' }, { v: q.sistema, cls: 'c2' }, { v: q.fim, cls: 'c3' }], { size: 112, stroke: 10, center: q.pessoa, sub: 'com pessoa' })}
          <ul class="lgd">${[['pessoa', 'Uma pessoa', q.pessoa, 'c1'], ['sistema', 'O GER move sozinho', q.sistema, 'c2'], ['fim', 'Concluídas', q.fim, 'c3']].map(([k, l, n, c]) => `<li><button class="${f.espera === k ? 'on' : ''}" data-fx="espera:${k}" aria-pressed="${f.espera === k}"><i class="${c}"></i>${l}<b class="num">${n}</b><small>${pct(n / T.n * 100, 0)}</small></button></li>`).join('')}</ul></div>
      </section>
      <section class="panel rv"><div class="panel-h"><h2>Por empresa</h2><span class="meta">${R$k(T.proposto)} proposto</span></div>
        <div class="chan">${EMPRESAS.map(e => { const le = PROPOSTAS.filter(p => p.empresa === e), tp = soma(le, 'proposto'); return `<button class="ch ${f.empresa === e ? 'on' : ''}" data-fx="emp:${e}" aria-pressed="${f.empresa === e}"><span class="ch-h"><i></i>${e}<b class="pill t-ink">${pct(tp / T.proposto * 100, 0)}</b></span><b class="num">${le.length}</b><span class="bar"><span style="--w:${tp / T.proposto * 100}%"></span></span><small>pago ${R$k(soma(le, 'pago'))}</small></button>`; }).join('')}</div>
      </section>
    </div>

    <section class="panel rv"><div class="panel-h"><h2>${icon('user')}Esperando uma pessoa · mais parada primeiro</h2><span class="meta">${wait.length} propostas</span></div>
      ${moreBox('fluxo-wait', wait.length, 4, `<ul class="flag">${wait.map((p, i) => `<li${mx(i, 4, wait.length)}><span class="av">${initials(p.cedente)}</span><div><p><b>${esc(p.cedente)}</b>${statusPill(p)}</p><small>parada há <b class="${p.parada >= 120 ? 'hotx' : ''}">${dur(p.parada)}</b> · espera <b>${esc(p.espera)}</b> · ${R$(p.proposto)}${p.recado ? ` · “${esc(p.recado)}”` : ''}</small></div>
        <button class="btn ghost sm" data-prop="${p.id}">Ver proposta</button>${gerLink(p.id, 'Abrir no GER')}</li>`).join('')}</ul>`)}
    </section></div>` : `<div class="${tabCls('fluxo')}" role="tabpanel">
    <section class="panel"><div class="panel-h"><h2>Por etapa</h2><span class="meta">clique para filtrar</span></div>${etapasStrip()}</section>
    <section class="panel"><div class="panel-h"><h2>Todas as propostas</h2><span class="meta"><span data-tick="fx-n">${l.length}</span> de ${T.n}</span></div>
      <div class="toolbar">${buscaInput('Buscar cedente, gerente ou nº')}${filtroPills()}</div>${legendaEspera}
      ${tabelaPag(l, paint)}
      <div class="totline"><span>Na tela <b class="num" data-tick="fx-tela">${l.length}</b></span><span>Proposto <b class="num">${R$(soma(l, 'proposto'))}</b></span><span>Aprovado <b class="num">${R$(soma(l, 'aprovado'))}</b></span><span>Pago <b class="num">${R$(soma(l, 'pago'))}</b></span><span>Cob. simples <b class="num">${l.filter(p => p.status === 'simples').length}</b></span></div>
    </section></div>`}`;
  bindBusca(page, paint);
}

// ================= Fluxo · Névoa (REF-0262)
function fluxoSynthex(page, ctx, paint) {
  const l = lista(), T = totais(l), all = totais(PROPOSTAS);
  const hoje = SERIE_DIA.filter(v => v != null).at(-1), media = SERIE_MEDIA[2], delta = (hoje / media - 1) * 100;
  const porHora = HORAS.slice(0, 3).map(h => PROPOSTAS.filter(p => p.tl[0].quando.getHours() === h).length);
  const cards = f.view === 'cards';
  page.innerHTML = `
    <div class="dropline"><label class="qline">${icon('search')}<span class="sr">Buscar</span><input type="search" value="${esc(f.q)}" placeholder="Arraste um filtro aqui ou digite um cedente" data-q></label>
      <span class="datechip">${icon('clock')}Hoje · ${dmy(NOW)}</span></div>

    <div class="stack moment">
      <a class="stk add" href="#fluxo/synthex/nova" aria-label="Nova solicitação">${icon('plus')}</a>
      <div class="stk on"><div class="peek">${miniBars([3, 5, 2, 6, 4, 7, 5], { hi: 5 })}<b class="num">${all.n}</b></div><b>Fluxo do dia</b><small>${all.esperando} esperando pessoa</small><button class="icon-btn sm" data-fx="pop:ordem" aria-label="Ordenar">${icon('dots')}</button></div>
      <a class="stk" href="#fluxo/synthex/fila"><div class="peek">${sparkline([2, 4, 3, 6, 5, 7, 6])}<b class="num">${LOTES.length}</b></div><b>Fila de instruções</b><small>${LOTES.filter(x => x.status.startsWith('ag_')).length} aguardando</small></a>
      <div class="stk drop" data-drop><span>${icon('layers')}Arraste uma etapa aqui para filtrar</span>${f.etapa !== 'todas' ? `<button class="fpill on" data-fx="etapa:${f.etapa}">${esc(ETAPA[f.etapa].nome)}${icon('x')}</button>` : ''}</div>
    </div>
    <div class="drag-src" aria-label="Etapas (arraste ou clique)">${ETAPAS.filter(e => PROPOSTAS.some(p => p.status === e.id)).map(e => `<button class="dchip ${stCls(e.id)} ${f.etapa === e.id ? 'on' : ''}" draggable="true" data-fx="etapa:${e.id}" data-etapa="${e.id}"><i></i>${esc(e.nome)}<small>${PROPOSTAS.filter(p => p.status === e.id).length}</small></button>`).join('')}</div>
    ${abas(l, paint)}
    ${naAba('resumo') ? `<div class="${tabCls('fluxo')}" role="tabpanel">
    <section class="glass big rv">
      <div class="big-l"><h2>Valor no fluxo</h2><small>Hoje, com os filtros</small>
        <p class="hero-n num">${R$(T.proposto).replace('R$', '').trim()}<small>R$ proposto</small></p>
        <dl class="mets"><div><dt>Aprovado</dt><dd class="num">${R$k(T.aprovado)}</dd></div><div><dt>Pago</dt><dd class="num">${R$k(T.pago)}</dd></div><div><dt>Esperando pessoa</dt><dd class="num">${T.esperando}</dd></div><div><dt>Parada média</dt><dd class="num">${dur(T.paradaMedia)}</dd></div></dl>
      </div>
      <div class="big-r">${filtroPills()}
        ${lineChart({ w: 760, h: 230, series: [{ values: SERIE_MEDIA.map((v, i) => i <= 2 ? SERIE_DIA[i] : v * 0.97), cls: 'a' }], labels: HORAS.map(h => `${h}h`), fmt: v => R$k(v).replace('R$ ', ''), dots: true, hatch: true })}
        <div class="float-delta" data-delta><button class="x" data-fx="hidedelta" aria-label="Fechar">${icon('x')}</button><b>${delta >= 0 ? '+' : ''}${pct(delta, 0)}</b><small>vs média das 4 semanas neste horário</small></div>
      </div>
    </section>

    <div class="grid g2">
      <section class="glass rv"><div class="panel-h"><div><h2>Tempo parado</h2><small>propostas que esperam uma pessoa</small></div><button class="icon-btn sm" data-fx="pop:espera" aria-label="Filtrar">${icon('filter')}</button></div>
        <div class="arcwrap"><div class="arc" style="--p:${Math.min(1, T.paradaMedia / 120)}"></div><b class="pill t-dark">${T.esperando} agora</b><p class="num">${dur(T.paradaMedia)}<small>média</small></p></div></section>
      <section class="glass rv"><div class="panel-h"><div><h2>Entradas por hora</h2><small>propostas novas no fluxo</small></div></div>
        <div class="tbars">${HORAS.slice(0, 8).map((h, i) => `<span style="--h:${i < 3 ? (porHora[i] / Math.max(...porHora)) * 100 : 6}%" class="${i < 3 ? '' : 'fut'}"><i></i><small>${h}h</small></span>`).join('')}</div></section>
    </div></div>` : `<div class="${tabCls('fluxo')}" role="tabpanel">
    <section class="glass"><div class="panel-h"><div><h2>Propostas</h2><small>${l.length} de ${all.n} · clique para ver a linha do tempo</small></div>${filtroPills()}</div>${legendaEspera}
      ${cards ? (() => { const { items, bar } = pager('fluxo', l, 12, paint); return `<div class="pcards">${items.map(p => `<button class="pcard" data-prop="${p.id}"><span class="row-sb"><small>${p.id} · ${p.empresa}</small>${paradaTxt(p)}</span><b>${esc(p.cedente)}</b>${statusPill(p)}<span class="row-sb"><span class="num">${R$(p.proposto)}</span>${esperaPill(p)}</span></button>`).join('') || '<p class="dim">Nada com esses filtros.</p>'}</div>${bar}`; })() : tabelaPag(l, paint, { compact: true })}
    </section></div>`}

    ${naAba('propostas') ? `<div class="dock" role="group" aria-label="Como mostrar as propostas">
      ${[['cards', 'grid', 'Cartões'], ['tabela', 'table', 'Tabela']].map(([v, i, t]) => `<button class="press" data-fx="view:${v}" aria-pressed="${f.view === v}" aria-label="${t}" title="${t}">${icon(i)}</button>`).join('')}
      <button class="press" data-fx="ordem:${f.ordem === 'parada' ? 'fluxo' : 'parada'}" aria-pressed="${f.ordem === 'parada'}" title="Mais parada primeiro" aria-label="Mais parada primeiro">${icon('clock')}</button>
    </div>` : ''}`;
  bindBusca(page, paint);
  // arrastar etapa para a zona tracejada
  const drop = $('[data-drop]', page);
  page.ondragstart = e => { const c = e.target.closest?.('[data-etapa]'); if (c) { e.dataTransfer.setData('text/plain', c.dataset.etapa); drop.classList.add('ready'); } };
  page.ondragend = () => drop.classList.remove('ready', 'over');
  drop.addEventListener('dragover', e => { e.preventDefault(); drop.classList.add('over'); });
  drop.addEventListener('dragleave', () => drop.classList.remove('over'));
  drop.addEventListener('drop', e => { e.preventDefault(); const v = e.dataTransfer.getData('text/plain'); if (ETAPA[v]) { f.etapa = v; paint(); } });
  $('[data-fx="hidedelta"]', page)?.addEventListener('click', e => { e.stopPropagation(); $('[data-delta]', page)?.remove(); });
}

// ================= Fluxo · Órbita (REF-0237)
function fluxoOrbit(page, ctx, paint) {
  const l = lista(), T = totais(PROPOSTAS), hoje = SERIE_DIA.filter(v => v != null).at(-1), media = SERIE_MEDIA[2];
  // funil: quantas propostas chegaram (ou passaram) por cada área
  const ordem = ['Comercial', 'Diretoria', 'Tesouraria', 'Cobrança', 'Assinatura', 'Pago'];
  const idxArea = p => ordem.indexOf(ETAPA[p.status].area === 'Fim' ? 'Diretoria' : ETAPA[p.status].area);
  const chegou = ordem.map((a, i) => PROPOSTAS.filter(p => idxArea(p) >= i).length);
  const valor = ordem.map((a, i) => soma(PROPOSTAS.filter(p => idxArea(p) >= i), 'proposto'));
  // mapa de calor: minutos parados por gerente × área (média)
  const areas = ordem.slice(0, 5);
  const heat = GERENTES.map(g => areas.map(a => { const x = PROPOSTAS.filter(p => p.gerente === g && ETAPA[p.status].area === a && p.parada); return x.length ? Math.round(soma(x, 'parada') / x.length) : null; }));
  const hmax = Math.max(...heat.flat().filter(Boolean));
  const tempos = ordem.slice(0, 5).map(a => { const ev = PROPOSTAS.flatMap(p => p.tl.filter(e => ETAPA[e.etapa].area === a && !e.atual)); return ev.length ? soma(ev, 'ficou') / ev.length : 0; });
  page.innerHTML = `
    <header class="ph"><div><h1>Fluxo de operações</h1><p class="sub">Espelho do GER · ${T.n} propostas hoje · ${T.esperando} esperando uma pessoa</p></div>
      <div class="seg" role="group" aria-label="Período"><button aria-pressed="true">Hoje</button><button data-act="noop">Semana</button><button data-act="noop">Mês</button></div></header>
    ${abas(l, paint)}
    ${naAba('resumo') ? `<div class="${tabCls('fluxo')}" role="tabpanel">
    <div class="og-top">
      <section class="card globe-card moment"><canvas data-globe aria-hidden="true"></canvas>
        <div class="gc-in"><p class="k">${icon('flow')}Proposto hoje <span class="pill t-brand">${hoje >= media ? '+' : ''}${pct((hoje / media - 1) * 100, 0)} vs média</span></p>
          <p class="hero-n num">${R$(T.proposto)}</p><p class="dim">${T.n} propostas · ${PROPOSTAS.filter(p => p.pago).length} já pagas</p>
          <a class="btn ghost sm" href="#" data-ger="FLUXO">Abrir o Fluxo no GER ${icon('ext')}</a></div></section>
      <div class="og-r rv">
        <div class="kpis3">
          <button class="card kpi ${f.espera === 'pessoa' ? 'on' : ''}" data-fx="espera:pessoa"><span class="l">Esperando pessoa <b class="pill t-brand">agir</b></span><b class="v num">${T.esperando}</b><span class="s">parada média ${dur(T.paradaMedia)}</span></button>
          <button class="card kpi ${f.aprov ? 'on' : ''}" data-fx="aprov" aria-pressed="${!!f.aprov}"><span class="l">Aprovado</span><b class="v num">${R$k(T.aprovado)}</b><span class="s">${pct(T.aprovado / T.proposto * 100, 0)} do proposto</span></button>
          <button class="card kpi ${f.etapa === 'pago' ? 'on' : ''}" data-fx="etapa:pago" aria-pressed="${f.etapa === 'pago'}"><span class="l">Pago</span><b class="v num">${R$k(T.pago)}</b><span class="s">${PROPOSTAS.filter(p => p.pago).length} propostas</span></button>
        </div>
        <section class="card"><div class="panel-h"><h2>Entrada no fluxo</h2><span class="meta"><b class="hero-s num">+${R$k(hoje)}</b> até ${hm(NOW)}</span></div>
          ${lineChart({ w: 620, h: 150, series: [{ values: SERIE_DIA, cls: 'a' }, { values: SERIE_MEDIA, cls: 'b' }], labels: HORAS.map(h => `${h}h`), fmt: v => R$k(v).replace('R$ ', ''), yTicks: 3 })}</section>
      </div>
    </div>

    <section class="card rv"><div class="panel-h"><div><h2>Funil do dia</h2><small>quantas propostas chegaram a cada etapa · clique para filtrar</small></div><span class="meta">Pago / entrou <b class="num">${pct(chegou[5] / chegou[0] * 100, 1)}</b></span></div>
      <div class="funnel">${ordem.map((a, i) => `
        <button class="fn ${f.area === a ? 'on' : ''}" data-fx="area:${a}" aria-pressed="${f.area === a}">
          <span class="fn-h"><small>${a}</small><b class="num">${chegou[i]}</b><small class="dim">${R$k(valor[i])}</small></span>
          <span class="fn-bar" style="--h:${(chegou[i] / chegou[0]) * 100}%"><i></i></span>
        </button>${i < ordem.length - 1 ? `<span class="fn-conv">${pct(chegou[i + 1] / chegou[i] * 100, 0)}</span>` : ''}`).join('')}</div>
    </section>

    <div class="grid g-heat">
      <section class="card rv"><div class="panel-h"><div><h2>Tempo parado por gerente</h2><small>média em minutos, propostas em andamento</small></div><span class="scale"><small>0</small><i></i><small>${dur(hmax)}</small></span></div>
        <div class="heat" style="--cols:${areas.length}"><span></span>${areas.map(a => `<small class="hx">${a}</small>`).join('')}
          ${GERENTES.map((g, r) => `<small class="hy">${esc(g)}</small>${heat[r].map((v, c) => `<span class="hc ${v == null ? 'nil' : ''}" style="--a:${v == null ? 0 : 0.15 + 0.85 * (v / hmax)}" title="${esc(g)} · ${areas[c]}: ${v == null ? 'sem proposta parada' : dur(v)}">${v == null ? '' : dur(v)}</span>`).join('')}`).join('')}</div></section>
      <section class="card rv"><div class="panel-h"><div><h2>Tempo em cada etapa</h2><small>média das que já passaram hoje</small></div></div>
        <ol class="vtl">${ordem.slice(0, 5).map((a, i) => `<li class="st-${AREA_CLS[a]}"><i></i><b>${a}</b><span class="num">${dur(tempos[i])}</span><small>${PROPOSTAS.filter(p => ETAPA[p.status].area === a).length} agora</small></li>`).join('')}<li class="st-pago end"><i></i><b>Pago</b><span class="num">${dur(tempos.reduce((s, x) => s + x, 0))}</span><small>total médio</small></li></ol></section>
    </div></div>` : `<div class="${tabCls('fluxo')}" role="tabpanel">
    <section class="card"><div class="panel-h"><div><h2>Por etapa</h2><small>clique para filtrar</small></div></div>${etapasStrip()}</section>
    <section class="card"><div class="panel-h"><div><h2>Propostas</h2><small><span data-tick="fx-n">${l.length}</span> de ${T.n}</small></div>${buscaInput('Buscar cedente, gerente ou nº')}</div>
      ${filtroPills()}${legendaEspera}${tabelaPag(l, paint)}
      <div class="totline"><span>Na tela <b class="num" data-tick="fx-tela">${l.length}</b></span><span>Proposto <b class="num">${R$(soma(l, 'proposto'))}</b></span><span>Aprovado <b class="num">${R$(soma(l, 'aprovado'))}</b></span><span>Pago <b class="num">${R$(soma(l, 'pago'))}</b></span><span>Cob. simples <b class="num">${l.filter(p => p.status === 'simples').length}</b></span></div></section></div>`}`;
  bindBusca(page, paint);
  const g = $('[data-globe]', page);
  return g ? globe(g) : null;
}

// ================= Fila de instruções (as 3 referências; o CSS da referência dá o visual)
function fila(page, ctx, paint) {
  const q = ff.q.trim().toLowerCase();
  const l = LOTES.filter(x => !decididos.has(x.id) && (ff.status === 'todos' || x.status === ff.status) && (ff.tipo === 'todos' || x.tipo === ff.tipo) && (ff.solic === 'todos' || x.solicitante === ff.solic) && (!q || `${x.cedente} ${x.solicitante} ${x.id} ${x.titulos.map(t => t.sacado).join(' ')}`.toLowerCase().includes(q)));
  const cnt = id => LOTES.filter(x => !decididos.has(x.id) && x.status === id).length;
  const stTone = { simulacao: 't-gray', ag_dir: 't-brand', ag_cob: 't-amber', diverg: 't-amber', rej_dir: 't-gray', rej_cob: 't-gray', exec: 't-green' };
  const stName = Object.fromEntries(FILA_STATUS.map(x => [x.id, x.nome]));
  const pg = pager('fila', l, 5, paint);
  const heat = ctx.ref === 'orbit' ? `
    <section class="card rv"><div class="panel-h"><div><h2>Pedidos por tipo e status</h2><small>clique numa célula para filtrar</small></div></div>
      <div class="heat" style="--cols:${FILA_STATUS.length}"><span></span>${FILA_STATUS.map(s => `<small class="hx">${s.nome}</small>`).join('')}
      ${TIPOS.map(t => `<small class="hy">${t}</small>${FILA_STATUS.map(s => { const n = LOTES.filter(x => x.tipo === t && x.status === s.id).length; return `<button class="hc ${n ? '' : 'nil'}" style="--a:${n ? 0.25 + 0.3 * n : 0}" data-ff="cell:${t}|${s.id}" ${n ? '' : 'disabled'} aria-label="${t}, ${s.nome}: ${n}">${n || ''}</button>`; }).join('')}`).join('')}</div></section>` : '';
  page.innerHTML = `
    <header class="ph">${ctx.ref === 'resolva' ? `<p class="eyebrow">Previa · Instruções</p>` : ''}<div><h1>${ctx.ref === 'resolva' ? 'Pedidos esperando decisão.' : 'Fila de instruções'}</h1><p class="sub">Prorrogação, abatimento, quitação, baixa e protesto. Seguem para a Diretoria e depois para a Cobrança.</p></div>
      <div class="ph-actions"><a class="btn primary sm" href="#fluxo/${ctx.ref}/nova">${icon('plus')}Nova solicitação</a></div></header>
    <div class="counters ${ctx.ref === 'orbit' ? 'kpis-row' : ''}" role="group" aria-label="Status">
      <button class="cnt ${ff.status === 'todos' ? 'on' : ''}" data-ff="status:todos"><span>Todos</span><b class="num" data-tick="ff-todos">${LOTES.length - decididos.size}</b></button>
      ${FILA_STATUS.map(s => `<button class="cnt ${ff.status === s.id ? 'on' : ''} ${cnt(s.id) ? '' : 'zero'}" data-ff="status:${s.id}" aria-pressed="${ff.status === s.id}"><span>${s.nome}</span><b class="num" data-tick="ff-${s.id}">${cnt(s.id)}</b></button>`).join('')}
    </div>
    ${heat}
    <div class="toolbar"><label class="qbox">${icon('search')}<span class="sr">Buscar</span><input type="search" placeholder="Cedente, sacado, CNPJ, solicitante ou nº do lote" value="${esc(ff.q)}" data-fq></label>
      <div class="seg" role="group" aria-label="Tipo"><button data-ff="tipo:todos" aria-pressed="${ff.tipo === 'todos'}">Todos</button>${TIPOS.map(t => `<button data-ff="tipo:${t}" aria-pressed="${ff.tipo === t}">${t}</button>`).join('')}</div>
      <button class="fpill press ${ff.solic !== 'todos' ? 'on' : ''}" data-ff="solic" aria-haspopup="menu">${icon('user')}Solicitante${ff.solic !== 'todos' ? `: <b>${esc(ff.solic)}</b>` : ''}${icon('chev')}</button>
      <button class="fpill press" data-ff="criada" aria-haspopup="menu">${icon('clock')}Criadas hoje${icon('chev')}</button><button class="link" data-ff="hist">Histórico completo</button></div>
    <div class="lots">${l.length ? pg.items.map(x => `
      <article class="lot rv" data-lot="${x.id}">
        <header><div><p class="k">Lote ${x.id} · ${hm(x.criada)} · por ${esc(x.solicitante)}</p><h3>${esc(x.tipo)} · ${x.titulos.length} título${x.titulos.length > 1 ? 's' : ''} · ${esc(x.cedente)}</h3></div><span class="lot-r"><span class="pill ${stTone[x.status]}">${esc(stName[x.status])}</span><button class="btn ghost sm" data-ff="abrir:${x.id}">Abrir ${icon('chevr')}</button></span></header>
        <div class="lot-meta"><span>Total <b class="num">${R$(x.total)}</b></span><span>Custo estimado <b class="num">${R$(x.custo)}</b></span>
          <span class="pill ${x.mercadoria ? 't-green' : 't-amber'}">mercadoria ${x.mercadoria ? 'entregue' : 'não entregue'}</span><span class="pill t-ink">${x.conf === 'oposição' ? 'oposição' : 'confirmado por e-mail'}</span>
          ${x.ccDevedor ? `<span class="pill t-amber" title="O cedente deve esse valor na conta corrente.">${icon('alert')}c/c devedor ${R$(x.ccDevedor)}</span>` : ''}</div>
        <p class="motivo">“${esc(x.motivo)}”</p>
        ${moreBox('lote-' + x.id, x.titulos.length, 3, `<table class="tbl mini"><thead><tr><th>Título</th><th>Status</th><th>Sacado</th><th>Cobrança</th><th class="r">Valor</th><th>Instrução</th></tr></thead>
          <tbody>${x.titulos.map((t, i) => `<tr${mx(i, 3, x.titulos.length, 4)}><td class="num">${t.n}</td><td>${tituloSt(x.status)}</td><td><b>${esc(t.sacado)}</b><small>${t.cnpj}</small></td><td>${t.cobranca}</td><td class="r num">${R$(t.valor)}</td><td>${esc(t.detalhe)}</td></tr>`).join('')}</tbody></table>`, 4)}
      </article>`).join('') + pg.bar : `<div class="empty">${icon('inbox')}<p><b>Nenhum pedido com esses filtros.</b><br>Limpe os filtros ou veja o histórico completo.</p><div class="row-c"><button class="btn ghost sm" data-ff="limpar">Limpar (volta para hoje)</button><button class="btn ghost sm" data-ff="hist">Histórico completo</button></div></div>`}</div>`;
  page.onclick = e => {
    const b = e.target.closest('[data-ff]'); if (!b) return;
    const [k, v] = b.dataset.ff.split(':');
    if (k === 'abrir') { loteDetalhe(LOTES.find(x => x.id === +v), stName, stTone, (id, ap) => {
      // o lote sai da fila e os de baixo sobem (FLIP); nada é gravado
      decididos.set(id, ap); const el = $(`[data-lot="${id}"]`, page), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const done = () => { const before = new Map($$('[data-lot]', page).map(e => [e.dataset.lot, e.getBoundingClientRect().top])); paint();
        if (!still) $$('[data-lot]', page).forEach(e => { const t = before.get(e.dataset.lot); if (t != null) { const dy = t - e.getBoundingClientRect().top; if (dy) e.animate([{ transform: `translateY(${dy}px)` }, { transform: 'none' }], { duration: 240, easing: 'cubic-bezier(.2, .8, .2, 1)' }); } });
        toast(`Lote ${id} ${ap ? 'aprovado' : 'rejeitado'}. Protótipo: saiu só desta tela; nada foi gravado no GER.`); };
      if (el && !still) el.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateX(24px) scale(.98)' }], { duration: 220, easing: 'cubic-bezier(.4, 0, 1, 1)', fill: 'forwards' }).finished.then(done); else done();
    }); return; }
    if (k === 'solic') { popMenu(b, [{ v: 'todos', label: 'Todos os solicitantes' }, ...[...new Set(LOTES.map(x => x.solicitante))].map(n => ({ v: n, label: n, n: LOTES.filter(x => x.solicitante === n).length }))].map(o => ({ ...o, on: ff.solic === o.v })), n => { ff.solic = n; resetPage('fila'); paint(); }); return; }
    if (k === 'criada') { popMenu(b, [{ v: 'hoje', label: 'Criadas hoje', on: true }, { v: '7', label: 'Últimos 7 dias' }, { v: '30', label: 'Últimos 30 dias' }, { v: 'datas', label: 'Escolher datas…' }], n => { if (n !== 'hoje') toast('Protótipo: só há pedidos de hoje. No app real, busca o período.'); }); return; }
    if (k !== 'hist') resetPage('fila');
    if (k === 'status') ff.status = v; else if (k === 'tipo') ff.tipo = v; else if (k === 'limpar') Object.assign(ff, { status: 'todos', tipo: 'todos', q: '', solic: 'todos' });
    else if (k === 'cell') { const [t, s] = v.split('|'); ff.tipo = t; ff.status = s; } else if (k === 'hist') { toast('No app real, mostra todos os dias.'); return; }
    paint();
  };
  const i = $('[data-fq]', page);
  i.addEventListener('input', () => { ff.q = i.value; resetPage('fila'); const pos = i.selectionStart; paint(); const n = $('[data-fq]', page); n.focus(); n.setSelectionRange(pos, pos); });
}

const tituloSt = st => st === 'exec' ? '<span class="pill t-green">executado</span>' : st.startsWith('rej') ? '<span class="pill t-gray">rejeitado</span>' : st === 'diverg' ? '<span class="pill t-amber">divergente</span>' : st === 'simulacao' ? '<span class="pill t-gray">simulação</span>' : '<span class="pill t-ink">aguardando</span>';

// detalhe do lote: por onde passou, títulos e decisão (perfil Administrador)
function loteDetalhe(x, stName, stTone, onDecide) {
  const ordem = ['criada', 'ag_dir', 'ag_cob', 'exec'], idx = x.status === 'exec' ? 3 : x.status === 'ag_cob' || x.status === 'rej_cob' ? 2 : x.status === 'ag_dir' || x.status === 'rej_dir' || x.status === 'diverg' ? 1 : 0;
  const passos = [['Criada', `por ${x.solicitante} · ${hm(x.criada)}`], ['Diretoria', idx > 1 ? 'aprovou' : x.status === 'rej_dir' ? 'rejeitou' : 'decide agora'], ['Cobrança', idx > 2 ? 'executou no GER' : x.status === 'rej_cob' ? 'rejeitou' : idx === 2 ? 'executa agora' : 'depois da Diretoria'], ['Executada', idx > 2 ? 'feito no GER' : '—']];
  const decide = ['ag_dir', 'ag_cob'].includes(x.status);
  const dr = drawer(`<header class="dr-h"><div><p class="k">Lote ${x.id} · ${esc(x.tipo)}</p><h2>${esc(x.cedente)}</h2><p class="meta"><span class="pill ${stTone[x.status]}">${esc(stName[x.status])}</span></p></div><button class="icon-btn press" data-close aria-label="Fechar">${icon('x')}</button></header>
    <div class="dr-b">
      <div class="dr-kpis"><div><span>Total</span><b class="num">${R$(x.total)}</b></div><div><span>Custo estimado</span><b class="num">${R$(x.custo)}</b></div><div><span>Títulos</span><b class="num">${x.titulos.length}</b></div><div><span>c/c devedor</span><b class="num">${x.ccDevedor ? R$(x.ccDevedor) : '—'}</b></div></div>
      <section><h3>Por onde o pedido passou</h3><ol class="tl">${passos.map(([n, d], i) => `<li class="${i === idx ? 'now' : ''} ${i <= idx ? 'st-pago' : ''}"><time>${i < idx || i === 0 ? hm(x.criada) : ''}</time><i></i><div><b>${n}</b><small>${esc(d)}</small></div></li>`).join('')}</ol></section>
      <section><h3>Motivo</h3><p>“${esc(x.motivo)}”</p></section>
      <section><h3>Títulos</h3><div class="tbl-wrap"><table class="tbl mini"><thead><tr><th>Título</th><th>Sacado</th><th class="r">Valor</th><th>Instrução</th></tr></thead><tbody>${x.titulos.map(t => `<tr><td class="num">${t.n}</td><td><b>${esc(t.sacado)}</b><small>${t.cnpj}</small></td><td class="r num">${R$(t.valor)}</td><td>${esc(t.detalhe)}</td></tr>`).join('')}</tbody></table></div></section>
      ${decide ? `<div class="row-end"><button class="btn ghost" data-lx="rejeitar">Rejeitar</button><button class="btn primary" data-lx="aprovar">${icon('check')}Aprovar</button></div>` : ''}
    </div>`, { label: `Lote ${x.id}`, wide: true, onOpen: d => d.addEventListener('click', async e => {
      const b = e.target.closest('[data-lx]'); if (!b) return;
      const ap = b.dataset.lx === 'aprovar';
      if (await ask({ title: ap ? 'Aprovar o pedido?' : 'Rejeitar o pedido?', text: ap ? `O lote ${x.id} segue para a ${x.status === 'ag_dir' ? 'Cobrança' : 'execução no GER'}.` : `O lote ${x.id} volta para ${x.solicitante} com a rejeição.`, yes: ap ? 'Aprovar' : 'Rejeitar', danger: !ap })) { dr.close(); setTimeout(() => onDecide?.(x.id, ap), 160); }
    }) });
}

// ================= Nova solicitação: 4 passos
function novaSol(page, ctx, paint) {
  const s = nova.step;
  const passos = ['Buscar títulos', 'Marcar títulos', 'Instrução', 'Revisar e enviar'];
  const marc = nova.achados.filter(t => nova.marcados.has(t.n)), tot = marc.reduce((a, t) => a + t.valor, 0);
  page.innerHTML = `
    <header class="ph">${ctx.ref === 'resolva' ? `<p class="eyebrow">Previa · Instruções</p>` : ''}<div><h1>${ctx.ref === 'resolva' ? 'Nova instrução de cobrança.' : 'Nova solicitação'}</h1><p class="sub">Depois de enviada, segue para a Diretoria aprovar e para a Cobrança executar no GER.</p></div></header>
    <ol class="steps" aria-label="Passos">${passos.map((p, i) => `<li class="${i + 1 < s ? 'done' : i + 1 === s ? 'now' : ''}" ${i + 1 === s ? 'aria-current="step"' : ''}><span>${i + 1 < s ? icon('check') : i + 1}</span>${p}</li>`).join('')}</ol>
    <section class="panel card glass form-card">
    ${s === 1 ? `
      <h2>1. Buscar títulos no sistema</h2>
      <div class="fgrid">
        <label class="field"><span>Cedente</span><input list="ced-l" value="${esc(nova.cedente)}" placeholder="Digite o nome ou CNPJ" data-n="cedente"><datalist id="ced-l">${Array.from({ length: 8 }, (_, i) => `<option value="Cedente Exemplo ${String(i + 1).padStart(2, '0')}">`).join('')}</datalist></label>
        <label class="field"><span>Sacado <small>opcional</small></span><input placeholder="Nome ou CNPJ" ${nova.cedente ? '' : 'disabled'}></label>
        <label class="field"><span>Título <small>opcional</small></span><input placeholder="Nº do título"></label>
        <label class="field"><span>Vence de</span><input type="date"></label><label class="field"><span>Vence até</span><input type="date"></label>
        <label class="field"><span>Grupo do sacado <small>opcional</small></span><select><option>Nenhum</option><option>Grupo Exemplo S1</option><option>Grupo Exemplo S2</option></select></label>
        <label class="field"><span>Grupo do cedente <small>opcional</small></span><select><option>Nenhum</option><option>Grupo Exemplo A</option></select></label>
      </div>
      <details class="more"><summary>${icon('upload')}Importar a lista do cliente (planilha, PDF ou texto colado)</summary>
        <div class="dropzone sm">${icon('file')}<p><b>Arraste o arquivo</b> ou cole o texto aqui<br><small>.xlsx · .xls · .csv · .txt · .pdf</small></p></div>
        <div class="row-sb"><small class="dim">${nova.cedente ? 'O arquivo é lido aqui; nada vai para o GER.' : 'Escolha o cedente (ou grupo) para habilitar.'}</small><button class="btn ghost sm" data-ns="casar" ${nova.cedente ? '' : 'disabled'}>Ler e casar títulos</button></div></details>
      <div class="row-end"><span class="err" data-err aria-live="polite"></span><button class="btn primary" data-ns="buscar">${icon('search')}Buscar títulos</button></div>` : ''}
    ${s === 2 ? `
      <h2>2. Marque os títulos <small class="dim">${nova.achados.length} encontrados para ${esc(nova.cedente)}</small></h2>
      <table class="tbl"><thead><tr><th><input type="checkbox" aria-label="Marcar todos" data-ns="all" ${marc.length === nova.achados.length ? 'checked' : ''}></th><th>Título</th><th>Sacado</th><th>Vencimento</th><th>Cobrança</th><th class="r">Valor</th></tr></thead>
        <tbody>${nova.achados.map(t => `<tr><td><input type="checkbox" data-mk="${t.n}" ${nova.marcados.has(t.n) ? 'checked' : ''} aria-label="Marcar ${t.n}"></td><td class="num">${t.n}</td><td><b>${esc(t.sacado)}</b></td><td class="num">${dmy(t.venc)}</td><td>${t.cobranca}</td><td class="r num">${R$(t.valor)}</td></tr>`).join('')}</tbody></table>
      <div class="row-end"><span class="dim">${marc.length} marcados · <b class="num">${R$(tot)}</b></span><button class="btn ghost" data-ns="voltar">Voltar</button><button class="btn primary" data-ns="p3" ${marc.length ? '' : 'disabled'}>Continuar</button></div>` : ''}
    ${s === 3 ? `
      <h2>3. Qual instrução?</h2>
      <div class="seg big" role="radiogroup" aria-label="Tipo">${TIPOS.map(t => `<button role="radio" aria-checked="${nova.tipo === t}" data-tipo="${t}">${t}</button>`).join('')}</div>
      <div class="fgrid">
        ${nova.tipo === 'Prorrogação' ? `<label class="field"><span>Novo vencimento</span><input type="date" value="${nova.novoVenc}" data-n="novoVenc"></label><label class="field"><span>Taxa da prorrogação</span><input value="0,45%" inputmode="decimal"></label>` : ''}
        ${nova.tipo === 'Abatimento' ? `<label class="field"><span>Abater</span><input placeholder="% ou R$"></label>` : ''}
        <label class="field wide"><span>Motivo <small>a Diretoria lê isto</small></span><textarea rows="3" data-n="motivo" placeholder="Ex.: cliente pediu mais prazo por atraso na entrega">${esc(nova.motivo)}</textarea></label>
        <label class="chk"><input type="checkbox" checked> Mercadoria entregue</label><label class="chk"><input type="checkbox"> Sacado confirmou por e-mail</label>
      </div>
      <div class="row-end"><span class="err" data-err aria-live="polite"></span><button class="btn ghost" data-ns="voltar">Voltar</button><button class="btn primary" data-ns="p4">Revisar</button></div>` : ''}
    ${s === 4 ? `
      <h2>4. Revise antes de enviar</h2>
      <dl class="kv wide"><div><dt>Cedente</dt><dd>${esc(nova.cedente)}</dd></div><div><dt>Instrução</dt><dd>${esc(nova.tipo)}${nova.novoVenc ? ` · novo venc. ${new Date(nova.novoVenc + 'T12:00').toLocaleDateString('pt-BR')}` : ''}</dd></div>
        <div><dt>Títulos</dt><dd>${marc.length} · ${R$(tot)}</dd></div><div><dt>Custo estimado</dt><dd>${R$(tot * 0.004)}</dd></div><div class="full"><dt>Motivo</dt><dd>${esc(nova.motivo || '—')}</dd></div></dl>
      <p class="callout">${icon('info')}<span>Vai para <b>Aguardando diretoria</b>. Você acompanha na Fila.</span></p>
      <div class="row-end"><button class="btn ghost" data-ns="voltar">Voltar</button><button class="btn primary" data-ns="enviar">${icon('send')}Enviar para aprovação</button></div>` : ''}
    </section>`;
  page.oninput = e => { const k = e.target.dataset.n; if (k) nova[k] = e.target.value; if (k === 'cedente') { const c = $('[data-ns="casar"]', page); if (c) c.disabled = !nova.cedente.trim(); } };
  page.onclick = async e => {
    const t = e.target.closest('[data-tipo]'); if (t) { nova.tipo = t.dataset.tipo; paint(); return; }
    const m = e.target.closest('[data-mk]'); if (m) { m.checked ? nova.marcados.add(m.dataset.mk) : nova.marcados.delete(m.dataset.mk); paint(); return; }
    const b = e.target.closest('[data-ns]'); if (!b) return;
    const a = b.dataset.ns, err = $('[data-err]', page);
    if (a === 'casar') { toast('Protótipo: leria o arquivo e marcaria os títulos encontrados.'); return; }
    if (a === 'buscar') { if (!nova.cedente.trim()) { err.textContent = 'Escolha o cedente.'; $('[data-n="cedente"]', page).focus(); return; } nova.achados = TITULOS_BUSCA; nova.step = 2; }
    if (a === 'all') { nova.marcados = b.checked ? new Set(nova.achados.map(x => x.n)) : new Set(); }
    if (a === 'voltar') nova.step--;
    if (a === 'p3') nova.step = 3;
    if (a === 'p4') { if (!nova.motivo.trim()) { err.textContent = 'Escreva o motivo: a Diretoria decide por ele.'; $('[data-n="motivo"]', page).focus(); return; } if (nova.tipo === 'Prorrogação' && !nova.novoVenc) { err.textContent = 'Falta o novo vencimento.'; $('[data-n="novoVenc"]', page).focus(); return; } nova.step = 4; }
    if (a === 'enviar') {
      if (!(await ask({ title: 'Enviar para aprovação?', text: `${marc.length} título(s) de ${nova.cedente} vão para a Diretoria. Depois de aprovado, a Cobrança executa no GER.`, yes: 'Enviar' }))) return;
      toast('Protótipo: nada foi enviado.'); Object.assign(nova, { step: 1, cedente: '', achados: [], marcados: new Set(), motivo: '', novoVenc: '' });
    }
    paint();
  };
}
