import { $, $$, esc, icon, R$, R$k, N, pct, dec, dmy, hm, toast, ask, reveal, popMenu, initials, mx, moreBox, pager, tab, tabBar, tabCls } from './ui.js';
import { lineChart, donut, gauge, miniBars, sparkline, globe } from './charts.js';
import { SIM_PADRAO, SIM_TITULOS, SIM_SALVAS, CEDENTES_BUSCA, NOW, FERIADOS } from './data.js';
import { simular } from './calc.js';

const isoD = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const S = {
  data: isoD(NOW), cedente: '', prospect: false, criterio: '17', tipo: 'Duplicata', modo: 'digitar',
  titulos: SIM_TITULOS.map(t => ({ valor: t.valor, venc: isoD(new Date(NOW.getTime() + t.dias * 864e5)), sacado: t.sacado })),
  cen: { A: { ...SIM_PADRAO } }, ver: 'A',
};
const res = k => simular({ data: S.data + 'T12:00', titulos: S.titulos, c: S.cen[k] });
const temB = () => !!S.cen.B;

// ---------------- peças de entrada
const cedenteForm = () => `
  <div class="fgrid one">
    <div class="seg sm" role="group" aria-label="Tipo de cliente"><button data-sx="prospect:0" aria-pressed="${!S.prospect}">Já opera</button><button data-sx="prospect:1" aria-pressed="${S.prospect}">É um prospect</button></div>
    <label class="field"><span>${S.prospect ? 'Nome do prospect' : 'Cedente'} <small>${S.prospect ? 'livre, não precisa existir no GER' : 'apelido, nome ou CNPJ'}</small></span>
      <input ${S.prospect ? '' : 'list="sim-ced"'} value="${esc(S.cedente)}" placeholder="${S.prospect ? 'Nome da empresa' : 'Clique para abrir a lista'}" data-s="cedente">
      <datalist id="sim-ced">${CEDENTES_BUSCA.map(c => `<option value="${c.nome}">`).join('')}</datalist></label>
  </div>
  <div class="fgrid three">
    <label class="field"><span>Data da operação</span><input type="date" value="${S.data}" data-s="data"></label>
    <label class="field"><span>Critério</span><select data-s="criterio"><option value="17" ${S.criterio === '17' ? 'selected' : ''}>17 (padrão)</option><option value="1" ${S.criterio === '1' ? 'selected' : ''}>1</option></select></label>
    <label class="field"><span>Tipo de título</span><select data-s="tipo"><option>Duplicata</option><option ${S.tipo === 'Cheque' ? 'selected' : ''}>Cheque</option></select></label>
  </div>`;

const titulosForm = () => `
  <div class="tabs sm" role="tablist" aria-label="Como trazer os títulos">${[['digitar', 'Digitar'], ['ger', 'Proposta do GER'], ['cnab', 'CNAB / XML'], ['hipo', 'Valor hipotético']].map(([v, l]) => `<button role="tab" aria-selected="${S.modo === v}" data-sx="modo:${v}">${l}</button>`).join('')}</div>
  ${S.modo === 'digitar' ? `
  <div class="trows" role="table" aria-label="Títulos">
    <div class="tr th" role="row"><span>#</span><span>Valor (R$)</span><span>Vencimento</span><span>Sacado <small>opcional</small></span><span></span></div>
    ${S.titulos.map((t, i) => `<div class="tr" role="row"><span class="num dim">${i + 1}</span>
      <input inputmode="decimal" value="${t.valor ? dec(t.valor) : ''}" placeholder="0,00" data-t="${i}:valor" aria-label="Valor do título ${i + 1}">
      <input type="date" value="${t.venc}" data-t="${i}:venc" aria-label="Vencimento do título ${i + 1}">
      <input value="${esc(t.sacado)}" placeholder="Sacado" data-t="${i}:sacado" aria-label="Sacado do título ${i + 1}">
      <button class="icon-btn sm" data-sx="del:${i}" aria-label="Remover título ${i + 1}">${icon('x')}</button></div>`).join('')}
  </div>
  <div class="row-sb"><button class="btn ghost sm" data-sx="add">${icon('plus')}Título</button><button class="link" data-sx="limpar">Limpar títulos</button></div>`
  : S.modo === 'hipo' ? `
  <div class="fgrid">
    <label class="field"><span>Valor total</span><input inputmode="decimal" placeholder="45.000,00" data-h="valor"></label><label class="field"><span>Parcelas</span><input inputmode="numeric" value="3" data-h="n"></label>
    <label class="field"><span>Intervalo (dias)</span><input inputmode="numeric" value="30" data-h="int"></label><label class="field"><span>1º vencimento</span><input type="date" data-h="v1" value="${isoD(new Date(NOW.getTime() + 30 * 864e5))}"></label>
  </div><div class="row-end"><button class="btn ghost sm" data-sx="gerar">Gerar títulos</button></div>`
  : `<div class="dropzone sm">${icon(S.modo === 'ger' ? 'db' : 'file')}<p><b>${S.modo === 'ger' ? 'Digite o nº da proposta no GER' : 'Arraste o arquivo CNAB ou XML'}</b><br><small>${S.modo === 'ger' ? 'os títulos vêm da proposta; nada muda no GER' : '.rem · .txt · .xml'}</small></p></div>`}`;

const CONDS = [['taxa', 'Taxa', '% a.m.'], ['dplus', 'D+', 'dias úteis'], ['custoTitulo', 'Custo por título', 'R$'], ['ted', 'TED/DOC', 'R$'], ['nTed', 'Nº de TEDs', ''], ['serasa', 'Serasa', 'R$ por consulta'], ['tacAte', 'TAC até R$ 4.999,99', 'R$'], ['tacAcima', 'TAC acima', 'R$'], ['outros', 'Outros custos', 'R$']];
const MAIS = [['servico', 'Taxa de serviço', '% do bruto'], ['iss', 'ISS', '% da taxa de serviço'], ['iof', 'IOF ao dia', '0,0041%/dia + 0,38%'], ['ccNeg', 'c/c negativa', 'R$ abatido do líquido']];
const condForm = (cols = Object.keys(S.cen)) => `
  <div class="conds" style="--n:${cols.length}">
    <span></span>${cols.map(k => `<b class="ch ${k === 'B' && S.justB ? 'in-b' : ''}">${k === 'A' ? '<i class="tagA">A</i>' : '<i class="tagB">B</i>'}Cenário ${k}</b>`).join('')}
    ${CONDS.map(([key, l, u]) => `<span class="cl">${l}<small>${u}</small></span>${cols.map(k => `<input inputmode="decimal" value="${dec(S.cen[k][key], ['dplus', 'nTed'].includes(key) ? 0 : 2)}" data-c="${k}:${key}" aria-label="${l}, cenário ${k}">`).join('')}`).join('')}
  </div>
  <details class="more-c" ${S.maisC ? 'open' : ''} data-mc><summary>${icon('chev')}Mais condições <small>taxa de serviço, ISS, IOF, c/c negativa</small></summary>
    <div class="conds" style="--n:${cols.length}"><span></span>${cols.map(() => '<span></span>').join('')}
    ${MAIS.map(([key, l, u]) => `<span class="cl">${l}<small>${u}</small></span>${cols.map(k => key === 'iof' ? `<label class="sw"><input type="checkbox" ${S.cen[k].iof ? 'checked' : ''} data-c="${k}:iof" aria-label="${l}, cenário ${k}"><span>${S.cen[k].iof ? 'cobrar' : 'não cobrar'}</span></label>` : `<input inputmode="decimal" value="${dec(S.cen[k][key], 2)}" data-c="${k}:${key}" aria-label="${l}, cenário ${k}">`).join('')}`).join('')}</div></details>
  <div class="row-sb"><div class="btns">${temB() ? `<button class="btn ghost sm" data-sx="igualar">Igualar B ao A</button><button class="btn ghost sm" data-sx="semB">Tirar o B</button>` : `<button class="btn ghost sm" data-sx="addB">${icon('plus')}Cenário B para comparar</button>`}</div>
    <details class="how"><summary>${icon('info')}Como a conta é feita</summary><p>Taxa por título, “por fora”: valor × taxa × dias ÷ 30. Os dias contam da data da operação até a cobrança (dia útil seguinte, se cair em fim de semana ou feriado), mais o D+ em dias úteis. Serasa: uma consulta por sacado. TAC de tabela. É a mesma conta do GER.</p></details></div>
  <p class="fer">${icon('check')}Feriados nacionais de ${NOW.getFullYear()} e ${NOW.getFullYear() + 1} carregados (${FERIADOS.length})</p>`;

const custosList = r => {
  const rows = [['Custo por título', r.custos.titulo], ['TED/DOC', r.custos.ted], ['Serasa', r.custos.serasa], ['TAC', r.custos.tac], ['Outros', r.custos.outros], ['Taxa de serviço', r.custos.servico], ['ISS', r.custos.iss], ['IOF', r.custos.iof]].filter(([l, x], i) => i < 5 || x.v > 0);
  const max = Math.max(...rows.map(x => x[1].v)) || 1;
  return `<ul class="hbars">${rows.map(([l, x]) => `<li><span>${l}${x.qtd != null ? ` <small>${x.qtd} × ${R$(x.un)}</small>` : ''}</span><span class="hb"><i style="--w:${(x.v / max) * 100}%"></i></span><b class="num">${R$(x.v)}</b></li>`).join('')}
    <li class="tot"><span>Total de custos fixos <small>entra no líquido como DB no GER</small></span><span></span><b class="num">${R$(r.fixos)}</b></li>${r.cc ? `<li class="tot"><span>c/c negativa <small>abatida do líquido</small></span><span></span><b class="num">${R$(r.cc)}</b></li>` : ''}</ul>`;
};

const tituloTabela = r => r.ok.length ? `<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>#</th><th class="c-doc">Doc.</th><th>Sacado</th><th class="r">Valor</th><th>Vencimento</th><th class="c-cob">Cobrança</th><th class="r">Dias</th><th class="r">Deságio</th><th class="r">Líquido</th></tr></thead>
  <tbody>${r.ok.map(l => `<tr><td class="num">${l.i + 1}</td><td class="num dim c-doc">${String(55100 + l.i * 7)}-${(l.i % 3) + 1}</td><td>${esc(l.sacado || '—')}</td><td class="r num">${R$(l.valor)}</td><td class="num">${dmy(l.venc)}${l.naoUtil ? ' <span class="pill t-amber">não útil</span>' : ''}</td><td class="num c-cob">${dmy(l.cob)}</td><td class="r num">${l.dias}</td><td class="r num">${R$(l.desagio)}</td><td class="r num">${R$(l.liquido)}</td></tr>`).join('')}</tbody>
  <tfoot><tr><td>Somas</td><td class="c-doc"></td><td></td><td class="r num">${R$(r.bruto)}</td><td></td><td class="c-cob"></td><td class="r num">${dec(r.prazo, 1)}</td><td class="r num">${R$(r.desagio)}</td><td class="r num">${R$(r.bruto - r.desagio)}</td></tr></tfoot></table></div>
  <div class="row-end"><button class="btn ghost sm" data-sx="copiar">${icon('copy')}Copiar resumo</button><button class="btn ghost sm" data-sx="imprimir">${icon('print')}Imprimir proposta</button></div>`
  : `<div class="empty">${icon('calc')}<p><b>Digite pelo menos um título com valor e vencimento.</b><br>O resultado aparece na hora.</p></div>`;

const avisos = r => r.avisos.length ? `<div class="callout warn">${icon('alert')}<span>${r.avisos.map(esc).join('<br>')}</span></div>` : '';

const kpis = (r, cls = 'kpi') => [
  ['Bruto (VTT)', R$(r.bruto), `${r.ok.length} título(s)`, 'Soma do valor de face dos títulos.'],
  ['Deságio', R$(r.desagio), `${pct(r.pctDesagio, 2)} do bruto`, 'Juros cobrados por fora em cada título.'],
  ['Custos fixos', R$(r.fixos), 'título, TED, Serasa, TAC', 'Custos por operação, detalhados abaixo.'],
  ['Prazo médio', `${dec(r.prazo, 1)} dias`, `sem o D+: ${dec(r.prazoSemD, 1)}`, 'Média dos dias ponderada pelo valor.'],
  ['Taxa cheia', `${pct(r.taxaCheia, 2)} a.m.`, 'deságio + custos no prazo médio', 'Quanto a operação custa ao mês, com tudo.'],
  ['Custo total', pct(r.pctCusto, 2), R$(r.custoTotal), 'Deságio + custos fixos sobre o bruto.'],
].map(([l, v, s, h]) => `<div class="${cls}" title="${h}"><span class="l">${l}</span><b class="v num">${v}</b><span class="s">${s}</span></div>`).join('');

const salvas = (n = 3) => moreBox('sim-salvas', SIM_SALVAS.length, n, `<ul class="saved">${SIM_SALVAS.map((s, i) => `<li${mx(i, n, SIM_SALVAS.length)}><button data-sx="abrir:${s.id}"><span class="av sm">${initials(s.cedente)}</span><span><b>${esc(s.cedente)}</b><small>${dmy(s.quando)} · ${esc(s.por)} · ${s.titulos} títulos</small></span><span class="r"><b class="num">${R$k(s.liquido)}</b><small>${pct(s.taxa, 2)} a.m.</small></span></button></li>`).join('')}</ul>`);

const comp = () => { const a = res('A'); return a.bruto ? `<div class="donut-row">${donut([{ v: a.liquido, cls: 'c3' }, { v: a.desagio, cls: 'c1' }, { v: a.fixos, cls: 'c2' }], { size: 112, stroke: 10, center: pct(a.pctLiquido, 0), sub: 'fica com o cliente' })}<ul class="lgd">${[['Líquido', a.liquido, 'c3'], ['Deságio', a.desagio, 'c1'], ['Custos fixos', a.fixos, 'c2']].map(([l, v, c]) => `<li><span><i class="${c}"></i>${l}<b class="num">${R$(v)}</b><small>${pct(v / a.bruto * 100, 1)}</small></span></li>`).join('')}</ul></div>` : '<p class="dim">Sem títulos ainda.</p>'; };

// painel com 3 abas: detalhe da conta (o repaint é o update da tela)
let repaintSim = () => {};
const detalhe = () => { const a = res('A'), cur = tab('sim', 'tabela'); return `${tabBar('sim', [{ v: 'tabela', label: 'Título a título', n: a.ok.length }, { v: 'custos', label: 'Custos fixos', n: null }, { v: 'comp', label: 'Composição do bruto', n: null }], 'tabela', () => repaintSim())}
  <div class="${tabCls('sim')}" role="tabpanel">${cur === 'custos' ? custosList(a) : cur === 'comp' ? comp() : tituloTabela(a)}</div>`; };

// curva: líquido em função da taxa (para os gráficos de Névoa)
const curva = () => { const xs = [2.4, 2.6, 2.8, 3.0, 3.2, 3.4, 3.6, 3.8, 4.0]; return { xs, ys: xs.map(t => simular({ data: S.data + 'T12:00', titulos: S.titulos, c: { ...S.cen.A, taxa: t } }).liquido) }; };

// ================= saídas por referência (redesenhadas a cada digitação)
const OUT = {
  resolva: {
    hero: () => { const a = res('A'), b = temB() ? res('B') : null; return `
      <div class="res-h"><div><p class="k"><i class="tagA">A</i>Líquido a pagar</p><p class="hero-n num">${R$(a.liquido)}</p><p class="dim">${pct(a.pctLiquido, 2)} do bruto · custo total ${R$(a.custoTotal)}</p></div>
        ${b ? `<div class="vsB"><p class="k"><i class="tagB">B</i>Líquido no cenário B</p><p class="num vb-n">${R$(b.liquido)}</p><p class="${b.liquido >= a.liquido ? 'up' : 'down'}">${b.liquido >= a.liquido ? '+' : ''}${R$(b.liquido - a.liquido)} vs A</p></div>` : ''}
        ${gauge(a.pctCusto, 15, { size: 150, stroke: 10, center: pct(a.pctCusto, 1), sub: 'custo do bruto' })}</div>
      <div class="kpis6">${kpis(a)}</div>`; },
    avisos: () => avisos(res('A')), detalhe,
  },
  synthex: {
    hero: () => { const a = res('A'), b = temB() ? res('B') : null, c = curva(); return `
      <div class="big-l"><h2>Líquido a pagar</h2><small>cenário A · ${a.ok.length} título(s)</small>
        <p class="hero-n num">${dec(a.liquido)}<small>R$ · ${pct(a.pctLiquido, 1)} do bruto</small></p>
        <dl class="mets"><div><dt>Bruto</dt><dd class="num">${R$k(a.bruto)}</dd></div><div><dt>Deságio</dt><dd class="num">${R$k(a.desagio)}</dd></div><div><dt>Prazo médio</dt><dd class="num">${dec(a.prazo, 1)} d</dd></div><div><dt>Taxa cheia</dt><dd class="num">${pct(a.taxaCheia, 2)}</dd></div></dl></div>
      <div class="big-r"><p class="chart-t">Líquido conforme a taxa <small>o ponto escuro é a taxa de agora</small></p>
        ${lineChart({ w: 720, h: 220, series: [{ values: c.ys, cls: 'a' }], labels: c.xs.map(x => pct(x, 1)), fmt: v => R$k(v).replace('R$ ', ''), dots: true, hatch: true, marker: c.xs.findIndex(x => Math.abs(x - S.cen.A.taxa) < 0.05) })}
        ${b ? `<div class="float-delta"><b>${b.liquido >= a.liquido ? '+' : ''}${R$k(b.liquido - a.liquido)}</b><small>cenário B vs A</small></div>` : ''}</div>`; },
    kpis: () => kpis(res('A'), 'mkpi'), avisos: () => avisos(res('A')), detalhe,
    tabs: () => { const a = res('A'), b = temB() ? res('B') : null; return `
      <button class="stk add" data-sx="addB" aria-label="Adicionar cenário B">${icon('plus')}</button>
      <div class="stk on"><div class="peek">${sparkline([3, 4, 3.5, 5, 4.6, 6])}<b class="num">${R$k(a.liquido)}</b></div><b>Cenário A</b><small>${pct(S.cen.A.taxa, 2)} · D+${S.cen.A.dplus}</small></div>
      ${b ? `<div class="stk"><div class="peek">${miniBars([2, 3, 5, 4, 6, 5], { hi: 4 })}<b class="num">${R$k(b.liquido)}</b></div><b>Cenário B</b><small>${pct(S.cen.B.taxa, 2)} · D+${S.cen.B.dplus}</small><button class="icon-btn sm" data-sx="semB" aria-label="Tirar o cenário B">${icon('x')}</button></div>`
        : `<button class="stk drop" data-sx="addB"><span>${icon('layers')}Compare com outro cenário (clique)</span></button>`}`; },
  },
  orbit: {
    hero: () => { const a = res('A'); return `<p class="k">${icon('wallet')}Líquido a pagar <span class="pill t-brand">${pct(a.pctLiquido, 1)} do bruto</span></p><p class="hero-n num">${R$(a.liquido)}</p><p class="dim">custo total ${R$(a.custoTotal)} · taxa cheia ${pct(a.taxaCheia, 2)} a.m.</p>`; },
    kpis: () => { const a = res('A'), b = temB() ? res('B') : null; return [
      ['Bruto (VTT)', R$k(a.bruto), `${a.ok.length} título(s)`], ['Deságio', R$k(a.desagio), pct(a.pctDesagio, 2)], ['Custos fixos', R$k(a.fixos), 'detalhados abaixo'], ['Prazo médio', `${dec(a.prazo, 1)} d`, `D+ soma ${dec(a.prazo - a.prazoSemD, 1)}`],
      b ? ['Líquido no B', R$k(b.liquido), `${b.liquido >= a.liquido ? '+' : ''}${R$k(b.liquido - a.liquido)} vs A`, true] : ['Taxa cheia', pct(a.taxaCheia, 2), 'ao mês, com tudo', true],
    ].map(([l, v, s, hi]) => `<div class="card kpi ${hi ? 'hi' : ''}"><span class="l">${l}</span><b class="v num">${v}</b><span class="s">${s}</span></div>`).join(''); },
    funnel: () => { const a = res('A'); const steps = [['Bruto', a.bruto], ['Depois do deságio', a.bruto - a.desagio], ['Líquido (depois dos custos)', a.liquido]]; const m = a.bruto || 1; return `<div class="funnel">${steps.map(([l, v], i) => `<div class="fn ${i === 2 ? 'on' : ''}"><span class="fn-h"><small>${l}</small><b class="num">${R$(v)}</b><small class="dim">${pct(v / m * 100, 1)}</small></span><span class="fn-bar" style="--h:${(v / m) * 100}%"><i></i></span></div>${i < 2 ? `<span class="fn-conv">−${R$(steps[i][1] - steps[i + 1][1])}</span>` : ''}`).join('')}</div>`; },
    heat: () => { const taxas = [2.6, 2.8, 3.0, 3.2, 3.4, 3.6, 3.8], ds = [1, 2, 3, 4, 5]; const a = res('A'); return `<div class="heat" style="--cols:${taxas.length}"><span></span>${taxas.map(t => `<small class="hx">${pct(t, 1)}</small>`).join('')}
      ${ds.map(d => `<small class="hy">D+${d}</small>${taxas.map(t => { const r = simular({ data: S.data + 'T12:00', titulos: S.titulos, c: { ...S.cen.A, taxa: t, dplus: d } }); const cur = Math.abs(t - S.cen.A.taxa) < 0.05 && d === S.cen.A.dplus; return `<button class="hc ${cur ? 'cur' : ''}" style="--a:${a.bruto ? Math.max(0.12, (100 - r.pctCusto - 85) / 15) : 0}" data-sx="aplicar:${t}|${d}" title="Taxa ${pct(t, 1)} · D+${d}: líquido ${R$(r.liquido)}">${a.bruto ? pct(r.pctLiquido, 1) : ''}</button>`; }).join('')}`).join('')}</div>`; },
    avisos: () => avisos(res('A')), detalhe,
  },
};

// ================= páginas
const PAGE = {
  resolva: () => `
    <header class="ph"><p class="eyebrow">Previa · Comercial · simulação</p><h1>Quanto o cliente recebe.</h1>
      <p class="sub">Taxa, D+, custo de título, TED, Serasa e TAC livres. O cedente pode ainda não existir. Não cria proposta nem borderô no GER.</p>
      <div class="ph-actions"><button class="btn ghost sm" data-sx="novo">${icon('refresh')}Recomeçar</button><button class="btn primary sm" data-sx="salvar">${icon('save')}Salvar simulação</button></div></header>
    <div class="sim-grid">
      <div class="sim-in">
        <section class="panel rv"><div class="panel-h"><h2>Cliente</h2></div>${cedenteForm()}</section>
        <section class="panel rv"><div class="panel-h"><h2>Títulos</h2><span class="pill t-ink" data-o="ntit"></span></div>${titulosForm()}</section>
        <section class="panel rv"><div class="panel-h"><h2>Simulações salvas</h2><span class="meta">${SIM_SALVAS.length}</span></div>${salvas()}</section>
      </div>
      <div class="sim-out">
        <section class="panel hero moment" data-o="hero"></section>
        <div data-o="avisos"></div>
        <section class="panel rv"><div class="panel-h"><h2>Condições</h2><span class="meta">mexa aqui · o resultado muda na hora</span></div>${condForm()}</section>
      </div>
    </div>
    <section class="panel rv"><div class="panel-h"><h2>Detalhe da conta</h2><span class="meta">dia útil de cobrança, dias, deságio e custos</span></div><div data-o="detalhe"></div></section>`,
  synthex: () => `
    <div class="dropline"><label class="qline">${icon('search')}<span class="sr">Cedente</span><input ${S.prospect ? '' : 'list="sim-ced2"'} value="${esc(S.cedente)}" placeholder="${S.prospect ? 'Nome do prospect' : 'Cedente: digite o nome, apelido ou CNPJ'}" data-s="cedente"><datalist id="sim-ced2">${CEDENTES_BUSCA.map(c => `<option value="${c.nome}">`).join('')}</datalist></label>
      <button class="datechip press" data-sx="prospect:${S.prospect ? 0 : 1}">${S.prospect ? 'Prospect' : 'Já opera'}${icon('chev')}</button></div>
    <div class="stack moment" data-o="tabs"></div>
    <section class="glass big rv" data-o="hero"></section>
    <div class="fpills"><button class="fpill press" data-sx="pop:criterio">Critério: <b>${S.criterio}</b>${icon('chev')}</button><button class="fpill press" data-sx="pop:tipo">Tipo: <b>${S.tipo}</b>${icon('chev')}</button><label class="fpill">Data <input type="date" value="${S.data}" data-s="data" aria-label="Data da operação"></label></div>
    <div class="mkpis" data-o="kpis"></div>
    <div data-o="avisos"></div>
    <div class="grid g2">
      <section class="glass rv"><div class="panel-h"><div><h2>Títulos</h2><small data-o="ntit"></small></div></div>${titulosForm()}</section>
      <section class="glass rv"><div class="panel-h"><div><h2>Condições</h2><small>o resultado muda na hora</small></div></div>${condForm()}</section>
    </div>
    <section class="glass rv"><div class="panel-h"><div><h2>Detalhe da conta</h2><small>dia útil de cobrança, dias, deságio e custos</small></div></div><div data-o="detalhe"></div></section>
    <section class="glass rv"><div class="panel-h"><div><h2>Simulações salvas</h2><small>${SIM_SALVAS.length} do time</small></div></div>${salvas()}</section>
    <div class="dock" role="group" aria-label="Ações"><button class="press" data-sx="novo" title="Recomeçar" aria-label="Recomeçar">${icon('refresh')}</button><button class="press" data-sx="copiar" title="Copiar resumo" aria-label="Copiar resumo">${icon('copy')}</button><button class="press" data-sx="imprimir" title="Imprimir proposta" aria-label="Imprimir proposta">${icon('print')}</button><button class="press on" data-sx="salvar" title="Salvar simulação" aria-label="Salvar simulação">${icon('save')}</button></div>`,
  orbit: () => `
    <header class="ph"><div><h1>Simulação de operação</h1><p class="sub">A conta é a mesma do GER. Não cria proposta nem borderô e não grava nada no WinFact.</p></div>
      <div class="ph-actions"><button class="btn ghost sm" data-sx="novo">Recomeçar</button><button class="btn primary sm" data-sx="salvar">${icon('save')}Salvar</button></div></header>
    <div class="og-top">
      <section class="card globe-card moment"><canvas data-globe aria-hidden="true"></canvas><div class="gc-in" data-o="hero"></div></section>
      <section class="card rv"><div class="panel-h"><h2>Cliente e operação</h2></div>${cedenteForm()}</section>
    </div>
    <div class="kpis5" data-o="kpis"></div>
    <div data-o="avisos"></div>
    <section class="card rv"><div class="panel-h"><div><h2>Do bruto ao líquido</h2><small>quanto sai em cada etapa da conta</small></div></div><div data-o="funnel"></div></section>
    <div class="grid g-heat">
      <section class="card rv"><div class="panel-h"><div><h2>Líquido por taxa e D+</h2><small>% do bruto que o cliente recebe · clique para usar</small></div><span class="scale"><small>menos</small><i></i><small>mais</small></span></div><div data-o="heat"></div></section>
      <section class="card rv"><div class="panel-h"><div><h2>Simulações salvas</h2><small>${SIM_SALVAS.length} do time · clique para abrir</small></div></div>${salvas()}</section>
    </div>
    <div class="grid g2">
      <section class="card rv"><div class="panel-h"><div><h2>Títulos</h2><small data-o="ntit"></small></div></div>${titulosForm()}</section>
      <section class="card rv"><div class="panel-h"><div><h2>Condições</h2></div></div>${condForm()}</section>
    </div>
    <section class="card rv"><div class="panel-h"><div><h2>Detalhe da conta</h2><small>dia útil de cobrança, dias, deságio e custos</small></div></div><div data-o="detalhe"></div></section>`,
};

export default {
  screens: () => [{ group: 'Comercial' }, { id: 'simular', label: 'Simular operação', short: 'Simular', icon: 'calc' }, { id: 'salvas', label: 'Simulações salvas', short: 'Salvas', icon: 'save', badge: SIM_SALVAS.length }],
  title: s => s === 'salvas' ? 'Simulações salvas' : 'Simular operação',
  tree: () => [{ label: 'Cenários', icon: 'layers', items: [{ v: 'A', label: 'Cenário A', on: true }, ...(temB() ? [{ v: 'B', label: 'Cenário B' }] : [])] }],
  sideCard: ref => ref !== 'orbit' ? '' : `<div class="side-card"><p><span>Simulações no mês</span><b class="pill t-green">+4</b></p><b class="num sc-v">${SIM_SALVAS.filter(s => s.quando.getMonth() === NOW.getMonth()).length}</b>${miniBars([1, 2, 1, 3, 2, 2, 4, 1, 3, 2, 3, 4], { hi: 11 })}</div>`,
  render(page, ctx) {
    if (ctx.screen === 'salvas') { return salvasPage(page, ctx); }
    const out = OUT[ctx.ref];
    let stopGlobe = null;
    const paintAll = () => { page.innerHTML = PAGE[ctx.ref](); stopGlobe?.(); stopGlobe = ctx.ref === 'orbit' ? globe($('[data-globe]', page)) : null; update(); reveal(page); };
    const update = () => {
      $$('[data-o]', page).forEach(el => {
        const k = el.dataset.o;
        if (k === 'ntit') { const n = res('A').ok.length; el.textContent = `${n} título${n === 1 ? '' : 's'} · ${R$(res('A').bruto)}`; return; }
        if (out[k]) el.innerHTML = out[k]();
      });
    };
    repaintSim = update;
    paintAll();
    const num = v => parseFloat(String(v).replace(/\./g, '').replace(',', '.')) || 0;
    page.oninput = e => {
      const t = e.target;
      if (t.dataset.s) { S[t.dataset.s] = t.value; if (t.dataset.s === 'cedente') { const c = CEDENTES_BUSCA.find(x => x.nome === t.value); if (c) { S.cen.A.taxa = c.taxa; S.cen.A.dplus = c.dplus; paintAll(); toast(`Condições que ${c.nome} já pratica: ${pct(c.taxa, 2)} · D+${c.dplus}`); return; } } update(); }
      else if (t.dataset.t) { const [i, k] = t.dataset.t.split(':'); S.titulos[+i][k] = k === 'valor' ? num(t.value) : t.value; update(); }
      else if (t.dataset.c) { const [c, k] = t.dataset.c.split(':'); S.cen[c][k] = k === 'iof' ? t.checked : num(t.value); if (k === 'iof') t.nextElementSibling.textContent = t.checked ? 'cobrar' : 'não cobrar'; update(); }
    };
    page.addEventListener('toggle', e => { if (e.target.matches?.('[data-mc]')) S.maisC = e.target.open; }, true);
    page.onchange = e => { if (e.target.dataset.s) { S[e.target.dataset.s] = e.target.value; update(); } };
    page.onclick = async e => {
      const b = e.target.closest('[data-sx]'); if (!b) return;
      const [k, v] = b.dataset.sx.split(':');
      if (k === 'prospect') { S.prospect = v === '1'; S.cedente = ''; paintAll(); }
      else if (k === 'modo') { S.modo = v; paintAll(); }
      else if (k === 'add') { S.titulos.push({ valor: 0, venc: '', sacado: '' }); paintAll(); $$('[data-t$=":valor"]', page).at(-1)?.focus(); }
      else if (k === 'del') { S.titulos.splice(+v, 1); if (!S.titulos.length) S.titulos.push({ valor: 0, venc: '', sacado: '' }); paintAll(); }
      else if (k === 'limpar') { S.titulos = [{ valor: 0, venc: '', sacado: '' }]; paintAll(); }
      else if (k === 'gerar') {
        const tot = num($('[data-h="valor"]', page).value), n = Math.max(1, parseInt($('[data-h="n"]', page).value) || 1), int = parseInt($('[data-h="int"]', page).value) || 30, v1 = new Date($('[data-h="v1"]', page).value + 'T12:00');
        if (!tot) { toast('Informe o valor total.'); $('[data-h="valor"]', page).focus(); return; }
        S.titulos = Array.from({ length: n }, (_, i) => ({ valor: Math.round(tot / n * 100) / 100, venc: isoD(new Date(v1.getTime() + i * int * 864e5)), sacado: '' })); S.modo = 'digitar'; paintAll();
      }
      else if (k === 'addB') { if (!temB()) { S.cen.B = { ...S.cen.A, taxa: Math.round((S.cen.A.taxa - 0.3) * 100) / 100 }; S.justB = true; paintAll(); S.justB = false; } }
      else if (k === 'semB') { delete S.cen.B; paintAll(); }
      else if (k === 'igualar') { S.cen.B = { ...S.cen.A }; paintAll(); }
      else if (k === 'aplicar') { const [t, d] = v.split('|'); S.cen.A.taxa = +t; S.cen.A.dplus = +d; paintAll(); toast(`Cenário A agora com ${pct(+t, 1)} e D+${d}.`); }
      else if (k === 'pop') popMenu(b, v === 'criterio' ? [{ v: '17', label: '17 (o que a casa opera)' }, { v: '1', label: '1' }].map(o => ({ ...o, on: S.criterio === o.v })) : ['Duplicata', 'Cheque'].map(x => ({ v: x, label: x, on: S.tipo === x })), x => { S[v] = x; paintAll(); });
      else if (k === 'copiar') { const a = res('A'); const txt = `Simulação ${S.cedente || 'sem cedente'} · bruto ${R$(a.bruto)} · líquido ${R$(a.liquido)} · taxa ${pct(S.cen.A.taxa, 2)} a.m. D+${S.cen.A.dplus}`; try { await navigator.clipboard.writeText(txt); toast('Resumo copiado.'); } catch { toast('Não deu para copiar aqui.'); } }
      else if (k === 'imprimir') toast('No app real, abre a proposta pronta para imprimir ou salvar em PDF.');
      else if (k === 'novo') { if (await ask({ title: 'Recomeçar a simulação?', text: 'Os títulos e as condições voltam ao padrão. Simulações salvas não mudam.', yes: 'Recomeçar' })) { S.titulos = [{ valor: 0, venc: '', sacado: '' }]; S.cen = { A: { ...SIM_PADRAO } }; S.cedente = ''; paintAll(); } }
      else if (k === 'salvar') { if (!res('A').ok.length) { toast('Digite pelo menos um título antes de salvar.'); return; } if (await ask({ title: 'Salvar para o time?', text: 'A simulação fica na lista de salvas e todo o comercial pode abrir.', yes: 'Salvar' })) toast('Protótipo: nada foi salvo.'); }
      else if (k === 'abrir') { const s = SIM_SALVAS.find(x => x.id === +v); toast(`No app real, abre a simulação de ${s.cedente}.`); }
    };
    return () => stopGlobe?.();
  },
};

// tela de simulações salvas (comum às 3)
function salvasPage(page, ctx) {
  const paint = () => {
    const { items, bar } = pager('sim-salvas', SIM_SALVAS, 10, paint);
    page.innerHTML = `<header class="ph">${ctx.ref === 'resolva' ? '<p class="eyebrow">Previa · Comercial</p>' : ''}<div><h1>${ctx.ref === 'resolva' ? 'O que o time já simulou.' : 'Simulações salvas'}</h1><p class="sub">${SIM_SALVAS.length} simulações de ${dmy(SIM_SALVAS.at(-1).quando)} a ${dmy(SIM_SALVAS[0].quando)}.</p></div>
    <div class="ph-actions"><a class="btn primary sm" href="#simulador/${ctx.ref}/simular">${icon('plus')}Nova simulação</a></div></header>
    <section class="${ctx.ref === 'synthex' ? 'glass' : ctx.ref === 'orbit' ? 'card' : 'panel'}"><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Cedente</th><th>Quando</th><th class="c-por">Por</th><th class="r c-nt">Títulos</th><th class="r">Bruto</th><th class="r">Taxa</th><th class="r">Líquido</th><th></th></tr></thead>
    <tbody>${items.map(s => `<tr><td><b>${esc(s.cedente)}</b></td><td class="num">${dmy(s.quando)} ${hm(s.quando)}</td><td class="c-por">${esc(s.por)}</td><td class="r num c-nt">${s.titulos}</td><td class="r num">${R$(s.bruto)}</td><td class="r num">${pct(s.taxa, 2)}</td><td class="r num">${R$(s.liquido)}</td><td><button class="btn ghost sm" data-ab="${s.id}">Abrir</button></td></tr>`).join('')}</tbody></table></div>${bar}</section>`;
    reveal(page);
  };
  paint();
  page.onclick = e => { const b = e.target.closest('[data-ab]'); if (b) toast('No app real, abre a simulação salva.'); };
}
