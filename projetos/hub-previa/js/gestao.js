// Painel de Gestão (protótipo). Dados FICTÍCIOS: nenhum nome, e-mail ou telefone real.
// Os totais batem com o levantamento de 17/12/2026: 39 usuários, 6 admins, 38 ativos, 7 setores em uso, 22 módulos.
import { MODULES, CATEGORIES, USER, icon } from './data.js';

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

// ---------- catálogo de apps: os 17 do portal + 5 que só aparecem na gestão
const EXTRA = [
  { id: 'escrow', nome: 'Gestão de Escrow', cat: 'adm' },
  { id: 'relatorios', nome: 'Gerador de Relatórios', cat: 'adm' },
  { id: 'leitor-msg', nome: 'Leitor de E-mails (.msg)', cat: 'adm' },
  { id: 'reembolso', nome: 'Reembolso de Despesas', cat: 'adm' },
  { id: 'dp-rh', nome: 'Controle DP / RH', cat: 'adm' },
];
const APPS = [...MODULES.map(m => ({ id: m.id, nome: m.nome, cat: m.cat })), ...EXTRA];
const AREAS = [...CATEGORIES.map(c => ({ id: c.id, nome: c.nome })), { id: 'adm', nome: 'Administrativo' }];
const appName = Object.fromEntries(APPS.map(a => [a.id, a.nome]));

const SETORES = ['Diretoria', 'Gerente', 'Cobrança', 'Assistente (comercial)', 'Tesouraria', 'Contratos', 'Crédito', 'Time IA'];
const SETOR_TONE = { 'Diretoria': 'gold', 'Gerente': 'blue', 'Cobrança': 'orange', 'Assistente (comercial)': 'teal', 'Tesouraria': 'violet', 'Contratos': 'slate', 'Crédito': 'slate', 'Time IA': 'red' };
const SETOR_APPS = {
  'Diretoria': ['red-flags', 'atrasos', 'riskai', 'serasa', 'fluxo', 'oposicao', 'simulador', 'bi-winfact', 'bi-cedentes', 'carteira', 'crm', 'relatorios'],
  'Gerente': ['fluxo', 'oposicao', 'conferencia', 'carteira', 'simulador'],
  'Cobrança': ['cobranca', 'fluxo', 'boletos-hr', 'boletos-prev', 'conferencia', 'renomeador', 'escrow', 'leitor-msg'],
  'Assistente (comercial)': ['simulador', 'conferencia', 'carteira', 'oposicao', 'fluxo'],
  'Tesouraria': ['fluxo', 'simulador', 'carteira', 'escrow', 'reembolso'],
  'Contratos': ['red-flags', 'serasa', 'fluxo', 'conferencia', 'leitor-msg'],
  'Time IA': APPS.map(a => a.id),
};
export const CARTEIRAS = Array.from({ length: 27 }, (_, i) => `Carteira ${String(i + 1).padStart(2, '0')}`);

// nome, perfil (A = administrador), setor, login no GER diferente?, carteiras (* = todas), ativo
const RAW = [
  ['Rafael', 'A', 'Time IA', '', '*'],
  ['Beatriz Nogueira', 'A', 'Diretoria', '', '*'], ['Caio Martins', 'A', 'Diretoria', 'CAIO M', '*'],
  ['Daniela Prado', 'A', 'Time IA', '', '*'], ['Eduardo Lins', 'A', 'Tesouraria', '', '*'], ['Fernanda Couto', 'A', 'Time IA', '', '*'],
  ['Gabriel Rocha', '', 'Gerente', 'GABRIEL R', '1,2'], ['Helena Duarte', '', 'Gerente', '', '3'], ['Igor Teles', '', 'Gerente', '', '4,5'],
  ['Joana Ribas', '', 'Gerente', 'JOANA', '6'], ['Lucas Amaral', '', 'Gerente', '', '7,8,9'], ['Marina Soares', '', 'Gerente', '', '10'],
  ['Nicolas Faria', '', 'Gerente', '', '11,12'], ['Olívia Brandão', '', 'Gerente', '', '13'], ['Paulo Viana', '', 'Gerente', 'PAULO V', '14,15'],
  ['Renata Moura', '', 'Cobrança', '', '*'], ['Sérgio Leal', '', 'Cobrança', 'SERGIO', '*'], ['Tatiana Pires', '', 'Cobrança', '', '*'],
  ['Vinícius Ramos', '', 'Cobrança', '', '*'], ['Yara Campos', '', 'Cobrança', '', '*'],
  ['André Lopes', '', 'Assistente (comercial)', '', '1,2,3'], ['Bruna Teixeira', '', 'Assistente (comercial)', '', '4,5,6'],
  ['Carla Menezes', '', 'Assistente (comercial)', 'CARLA M', '7,8'], ['Diego Barros', '', 'Assistente (comercial)', '', '9,10,11'],
  ['Elisa Freitas', '', 'Assistente (comercial)', '', '12,13'], ['Felipe Arantes', '', 'Assistente (comercial)', '', '14,15,16'],
  ['Gisele Andrade', '', 'Tesouraria', '', '*'], ['Henrique Sales', '', 'Tesouraria', '', '*'],
  ['Isabela Cunha', '', 'Contratos', '', '*'], ['João Pedro Lima', '', 'Contratos', 'JP LIMA', '*'], ['Karina Dias', '', 'Contratos', '', '*'],
  ['Leonardo Tavares', '', 'Diretoria', '', '*'], ['Mariana Quintela', '', 'Diretoria', '', '*'],
  ['Natália Reis', '', 'Gerente', '', '17,18'], ['Otávio Mendes', '', 'Gerente', '', '19,20,21'], ['Priscila Matos', '', 'Gerente', '', '22,23'],
  ['Rodrigo Siqueira', '', 'Gerente', '', '24,25'], ['Sabrina Fontes', '', 'Gerente', '', '26,27'],
  ['Thiago Correia', '', 'Gerente', '', '17', false],
];
const slug = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z]+/g, '.').replace(/^\.|\.$/g, '');
const now = Date.now(), H = 3600e3;
export const USERS = RAW.map(([nome, p, setor, ger, cart, ativo = true], i) => ({
  id: i + 1, nome, perfil: p ? 'Administrador' : 'Operador', setor, ger,
  email: `${slug(nome)}@exemplo.com.br`, tel: `(21) 90000-${String(1000 + i * 37).slice(-4)}`,
  apps: [...(SETOR_APPS[setor] || [])], todas: cart === '*', cart: cart === '*' ? [] : cart.split(',').map(n => CARTEIRAS[+n - 1]),
  ativo, gmail: i % 3 !== 1, you: i === 0,
  last: ativo ? now - ((i * 7919) % 70) * H - (i % 5) * 9e5 : now - 41 * 24 * H,
}));

// ---------- helpers de formato
const initials = n => n.split(' ').filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase();
const hue = n => [...n].reduce((a, c) => a + c.charCodeAt(0), 0) % 6;
function rel(t) {
  const m = Math.round((now - t) / 60e3);
  if (m < 60) return `há ${Math.max(1, m)} min`;
  const h = Math.round(m / 60); if (h < 24) return `há ${h} h`;
  const d = Math.round(h / 24); return d === 1 ? 'ontem' : `há ${d} dias`;
}
const dayLabel = t => {
  const d = new Date(t), today = new Date(now); today.setHours(0, 0, 0, 0);
  const diff = Math.round((today - new Date(d.getFullYear(), d.getMonth(), d.getDate())) / 864e5);
  return diff === 0 ? 'Hoje' : diff === 1 ? 'Ontem' : d.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'short' });
};
const hhmm = t => new Date(t).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

// ---------- estado da tela
const st = { q: '', status: 'todos', perfil: 'todos', setor: 'todos', sort: 'nome', dir: 1 };

export function initGestao(root, { toast, ask }) {
  const kpis = () => {
    const ativos = USERS.filter(u => u.ativo).length;
    return [
      { k: 'usuarios', n: USERS.length, l: 'Usuários', s: 'cadastrados no Hub', f: { status: 'todos', perfil: 'todos' } },
      { k: 'admins', n: USERS.filter(u => u.perfil === 'Administrador').length, l: 'Administradores', s: 'podem gerir usuários', f: { perfil: 'Administrador' } },
      { k: 'ativos', n: ativos, l: 'Ativos', s: `${USERS.length - ativos} inativo${USERS.length - ativos === 1 ? '' : 's'}`, f: { status: 'ativos' } },
      { k: 'setores', n: new Set(USERS.map(u => u.setor)).size, l: 'Setores em uso', s: `de ${SETORES.length} cadastrados`, f: null },
      { k: 'modulos', n: APPS.length, l: 'Módulos', s: `${MODULES.length} no portal · ${EXTRA.length} internos`, f: null },
    ];
  };

  root.innerHTML = `
    <main class="g-main">
      <header class="g-head enter" style="--i:0">
        <div><h1>Painel de Gestão</h1><p>Usuários, permissões e carteiras do Hub. Dados de exemplo.</p></div>
        <button class="btn-primary press" data-g="new">${icon('users')}Novo usuário</button>
      </header>
      <section class="g-kpis" data-g-kpis aria-label="Resumo"></section>
      <section class="g-panel enter" style="--i:3" aria-labelledby="g-users-t">
        <div class="g-tools">
          <h2 id="g-users-t">Usuários</h2>
          <label class="g-search">${icon('search')}<span class="sr">Buscar usuário</span><input type="search" placeholder="Buscar por nome, e-mail, setor ou login GER" data-g-q></label>
          <div class="seg" role="group" aria-label="Status" data-g-seg="status">
            <button data-v="todos">Todos</button><button data-v="ativos">Ativos</button><button data-v="inativos">Inativos</button>
          </div>
          <label class="g-select"><span class="sr">Perfil</span><select data-g-sel="perfil"><option value="todos">Todos os perfis</option><option>Administrador</option><option>Operador</option></select></label>
          <label class="g-select"><span class="sr">Setor</span><select data-g-sel="setor"><option value="todos">Todos os setores</option>${SETORES.map(s => `<option>${esc(s)}</option>`).join('')}</select></label>
        </div>
        <div class="g-table-wrap"><table class="g-table" data-g-table>
          <thead><tr>
            <th data-sort="nome" aria-sort="ascending"><button>Usuário</button></th>
            <th data-sort="perfil"><button>Perfil</button></th>
            <th data-sort="setor"><button>Setor</button></th>
            <th>Login no GER</th>
            <th data-sort="apps"><button>Apps</button></th>
            <th>Carteiras</th>
            <th data-sort="last"><button>Último acesso</button></th>
            <th>Status</th>
            <th><span class="sr">Ações</span></th>
          </tr></thead>
          <tbody></tbody>
        </table></div>
        <p class="g-count" data-g-count aria-live="polite"></p>
      </section>
      <div class="g-split">
        <section class="g-panel enter" style="--i:4" aria-labelledby="g-acc-t"><h2 id="g-acc-t">Últimos acessos</h2><div data-g-access></div></section>
        <section class="g-panel enter" style="--i:5" aria-labelledby="g-set-t"><h2 id="g-set-t">Pessoas por setor</h2><div data-g-setores class="g-bars"></div></section>
      </div>
    </main>
    <div class="g-pop" data-g-pop role="tooltip"></div>
    <div class="menu" data-g-menu role="menu"></div>
    <dialog class="drawer" data-g-drawer aria-labelledby="g-dr-t"></dialog>`;

  const tbody = $('tbody', root), pop = $('[data-g-pop]', root), rmenu = $('[data-g-menu]', root), drawer = $('[data-g-drawer]', root);

  function renderKpis() {
    $('[data-g-kpis]', root).innerHTML = kpis().map((k, i) => `
      <${k.f ? 'button' : 'div'} class="g-kpi enter${k.f && k.k !== 'usuarios' && isActive(k.f) ? ' on' : ''}" style="--i:${i + 1}" ${k.f ? `data-kpi="${k.k}"` : ''}>
        <span class="l">${esc(k.l)}</span><b class="num">${k.n}</b><span class="s">${esc(k.s)}</span>
        ${k.f ? `<span class="hint">${k.k === 'usuarios' ? 'Mostrar todos' : isActive(k.f) ? 'Filtrando · clique para limpar' : 'Filtrar a tabela'}</span>` : ''}
      </${k.f ? 'button' : 'div'}>`).join('');
  }
  const isActive = f => Object.entries(f).every(([k, v]) => st[k] === v);

  function rows() {
    const q = st.q.trim().toLowerCase();
    return USERS.filter(u =>
      (st.status === 'todos' || (st.status === 'ativos') === u.ativo) &&
      (st.perfil === 'todos' || u.perfil === st.perfil) &&
      (st.setor === 'todos' || u.setor === st.setor) &&
      (!q || [u.nome, u.email, u.setor, u.ger].join(' ').toLowerCase().includes(q)))
      .sort((a, b) => {
        const v = st.sort === 'apps' ? a.apps.length - b.apps.length : st.sort === 'last' ? b.last - a.last
          : String(a[st.sort]).localeCompare(String(b[st.sort]), 'pt-BR');
        return (v || a.nome.localeCompare(b.nome, 'pt-BR')) * st.dir;
      });
  }
  function renderTable() {
    const list = rows();
    tbody.innerHTML = list.length ? list.map((u, i) => `
      <tr class="${u.ativo ? '' : 'off'}" data-u="${u.id}" style="--i:${Math.min(i, 8)}">
        <td><button class="who" data-g="edit" data-id="${u.id}"><i class="av h${hue(u.nome)}">${initials(u.nome)}</i><span><b>${esc(u.nome)}${u.you ? ' <em>você</em>' : ''}</b><small>${esc(u.email)}</small></span></button></td>
        <td><span class="pill ${u.perfil === 'Administrador' ? 'gold' : 'muted'}">${u.perfil === 'Administrador' ? 'Admin' : 'Operador'}</span></td>
        <td><span class="pill ${SETOR_TONE[u.setor]}">${esc(u.setor)}</span></td>
        <td>${u.ger ? `<span class="mono">${esc(u.ger)}</span>` : '<span class="dim">igual ao Hub</span>'}</td>
        <td><button class="chip" data-apps="${u.id}" aria-describedby="g-pop">${u.apps.length} de ${APPS.length}</button></td>
        <td>${u.todas ? '<span class="dim">Todas</span>' : `<span title="${esc(u.cart.join(', '))}">${u.cart.length} carteira${u.cart.length > 1 ? 's' : ''}</span>`}</td>
        <td class="num">${rel(u.last)}</td>
        <td><span class="state ${u.ativo ? 'ok' : 'off'}">${u.ativo ? 'Ativo' : 'Inativo'}</span></td>
        <td class="act"><button class="btn-ghost sm press" data-g="edit" data-id="${u.id}">Editar</button>${u.you ? '' : `<button class="icon-btn sm press" data-g="more" data-id="${u.id}" aria-haspopup="menu" aria-label="Mais ações para ${esc(u.nome)}">⋯</button>`}</td>
      </tr>`).join('') : `<tr><td colspan="9" class="empty">Ninguém com esses filtros. <button class="link" data-g="clear">Limpar filtros</button></td></tr>`;
    $('[data-g-count]', root).textContent = `${list.length} de ${USERS.length} usuários`;
    $$('[data-sort]', root).forEach(th => th.setAttribute('aria-sort', th.dataset.sort === st.sort ? (st.dir > 0 ? 'ascending' : 'descending') : 'none'));
    $$('[data-g-seg="status"] button', root).forEach(b => b.setAttribute('aria-pressed', b.dataset.v === st.status));
    $('[data-g-sel="perfil"]', root).value = st.perfil; $('[data-g-sel="setor"]', root).value = st.setor;
    tbody.classList.remove('in'); void tbody.offsetWidth; tbody.classList.add('in');
    renderKpis();
  }
  function renderSide() {
    const recent = [...USERS].filter(u => u.ativo).sort((a, b) => b.last - a.last).slice(0, 12);
    let day = '';
    $('[data-g-access]', root).innerHTML = '<ol class="g-acc">' + recent.map(u => {
      const d = dayLabel(u.last), head = d !== day ? `<li class="day">${esc(d[0].toUpperCase() + d.slice(1))}</li>` : ''; day = d;
      return `${head}<li><i class="av sm h${hue(u.nome)}">${initials(u.nome)}</i><span>${esc(u.nome)}</span><span class="dim num">${hhmm(u.last)}</span></li>`;
    }).join('') + '</ol>';
    const counts = SETORES.map(s => [s, USERS.filter(u => u.setor === s).length]).filter(([, n]) => n).sort((a, b) => b[1] - a[1]);
    const max = counts[0][1];
    $('[data-g-setores]', root).innerHTML = counts.map(([s, n]) => `
      <button class="bar" data-setor="${esc(s)}"><span class="lbl">${esc(s)}</span><span class="track"><span class="fill ${SETOR_TONE[s]}" style="--w:${(n / max) * 100}%"></span></span><span class="num">${n}</span></button>`).join('');
  }

  // ---------- painel lateral: criar / editar
  let editing = null;
  function openDrawer(u) {
    editing = u || null;
    const d = u || { nome: '', perfil: 'Operador', setor: '', ger: '', email: '', tel: '', apps: [], todas: false, cart: [], gmail: false };
    drawer.innerHTML = `
      <form class="dr" method="dialog" novalidate>
        <header><div><p class="k">${u ? 'Editar usuário' : 'Novo usuário'}</p><h2 id="g-dr-t">${u ? esc(u.nome) : 'Cadastrar no Hub'}</h2></div>
          <button type="button" class="icon-btn press" data-dr="close" aria-label="Fechar">✕</button></header>
        <nav class="dr-tabs" aria-label="Seções">
          <a href="#dr-dados">Dados</a><a href="#dr-acesso">Apps <span class="num" data-dr-napps>${d.apps.length}</span></a><a href="#dr-cart">Carteiras</a><a href="#dr-mail">E-mail</a>
        </nav>
        <div class="dr-body">
          <section id="dr-dados"><h3>Dados</h3>
            <div class="f2">
              <label class="fld"><span>Usuário</span><input id="dr-nome" required value="${esc(d.nome)}" autocomplete="off"></label>
              ${u ? '' : `<label class="fld"><span>Senha inicial</span><span class="pw"><input id="dr-pw" type="password" autocomplete="new-password" required><button type="button" class="link" data-dr="show">Mostrar</button><button type="button" class="link" data-dr="gen">Gerar</button></span><small>A pessoa troca no primeiro acesso.</small></label>`}
              <label class="fld"><span>Perfil</span><select id="dr-perfil"><option ${d.perfil === 'Operador' ? 'selected' : ''}>Operador</option><option ${d.perfil === 'Administrador' ? 'selected' : ''}>Administrador</option></select><small>Administrador vê este painel.</small></label>
              <label class="fld"><span>Setor</span><select id="dr-setor"><option value="">Escolha o setor</option>${SETORES.map(s => `<option ${d.setor === s ? 'selected' : ''}>${esc(s)}</option>`).join('')}</select><small>Libera os botões de cada função nos apps (ex.: Diretoria aprova, Cobrança executa no GER).</small></label>
              <label class="fld"><span>Login no GER</span><input id="dr-ger" value="${esc(d.ger)}" placeholder="Igual ao do Hub"><small>Preencha só se for diferente. O robô confere se quem está no GER é quem armou o lote.</small></label>
              <label class="fld"><span>E-mail</span><input id="dr-email" type="email" value="${esc(d.email)}" placeholder="nome@exemplo.com.br" autocomplete="off"></label>
              <label class="fld"><span>Telefone</span><input id="dr-tel" inputmode="tel" value="${esc(d.tel)}" placeholder="(21) 9xxxx-xxxx"></label>
              <label class="fld"><span>CPF</span><input id="dr-cpf" inputmode="numeric" placeholder="000.000.000-00"></label>
            </div>
          </section>
          <section id="dr-acesso"><h3>Apps que a pessoa vê</h3>
            <p class="help">Ao escolher o setor, sugerimos os apps dele. Ajuste à vontade.</p>
            ${AREAS.map(a => { const list = APPS.filter(x => x.cat === a.id); return `
              <fieldset class="area-f"><legend><label class="chk"><input type="checkbox" data-area="${a.id}" ${list.every(x => d.apps.includes(x.id)) ? 'checked' : ''}><span>${esc(a.nome)}</span></label></legend>
                <div class="chips">${list.map(x => `<label class="tg"><input type="checkbox" name="app" value="${x.id}" data-cat="${a.id}" ${d.apps.includes(x.id) ? 'checked' : ''}><span>${esc(x.nome)}</span></label>`).join('')}</div>
              </fieldset>`; }).join('')}
          </section>
          <section id="dr-cart"><h3>Carteiras</h3>
            <label class="sw-row"><input type="checkbox" id="dr-todas" role="switch" ${d.todas ? 'checked' : ''}><span><b>Vê todas as carteiras</b><small>Backoffice e diretoria.</small></span></label>
            <div class="cart-pick" ${d.todas ? 'hidden' : ''}>
              <label class="g-search sm">${icon('search')}<span class="sr">Buscar carteira</span><input type="search" placeholder="Buscar carteira" data-dr-cq></label>
              <div class="chips" data-dr-carts>${CARTEIRAS.map(c => `<label class="tg"><input type="checkbox" name="cart" value="${esc(c)}" ${d.cart.includes(c) ? 'checked' : ''}><span>${esc(c)}</span></label>`).join('')}</div>
            </div>
          </section>
          <section id="dr-mail"><h3>E-mail automático</h3>
            <p class="help">É por onde as automações escrevem em nome da pessoa. ${d.gmail ? '<span class="state ok">Configurado</span>' : '<span class="state warn">Não configurado</span>'}</p>
            <label class="fld"><span>Senha de app do Gmail</span><input id="dr-gmail" type="password" autocomplete="off" placeholder="16 letras geradas pelo Google"><small>Não é a senha do e-mail: é um código só de envio, que a pessoa pode revogar. O ideal é ela mesma cadastrar em Minha conta.</small></label>
            <details class="how"><summary>Como a pessoa gera (2 minutos)</summary>
              <ol><li>Na conta Google dela, ligar a verificação em duas etapas.</li><li>Abrir a página de senhas de app do Google.</li><li>Dar o nome “Hub Previa” e clicar em Criar.</li><li>O Google mostra 16 letras em 4 blocos, uma única vez.</li><li>Colar aqui ou em Minha conta e salvar.</li></ol>
            </details>
          </section>
        </div>
        <footer><span class="dim" data-dr-err aria-live="polite"></span><button type="button" class="btn-ghost press" data-dr="close">Cancelar</button><button type="submit" class="btn-primary press">${u ? 'Salvar alterações' : 'Criar usuário'}</button></footer>
      </form>`;
    drawer.showModal();
    drawer.querySelector('#dr-nome').focus();
  }
  const syncAreas = () => {
    AREAS.forEach(a => { const all = $$(`input[name="app"][data-cat="${a.id}"]`, drawer), on = all.filter(i => i.checked).length;
      const box = $(`[data-area="${a.id}"]`, drawer); box.checked = on === all.length; box.indeterminate = on > 0 && on < all.length; });
    const n = $('[data-dr-napps]', drawer); if (n) n.textContent = $$('input[name="app"]:checked', drawer).length;
  };
  drawer.addEventListener('change', e => {
    const t = e.target;
    if (t.dataset.area) { $$(`input[name="app"][data-cat="${t.dataset.area}"]`, drawer).forEach(i => (i.checked = t.checked)); syncAreas(); }
    else if (t.name === 'app') syncAreas();
    else if (t.id === 'dr-todas') $('.cart-pick', drawer).hidden = t.checked;
    else if (t.id === 'dr-setor' && t.value && SETOR_APPS[t.value]) {
      $$('input[name="app"]', drawer).forEach(i => (i.checked = SETOR_APPS[t.value].includes(i.value))); syncAreas();
      if (['Diretoria', 'Cobrança', 'Tesouraria', 'Contratos', 'Time IA'].includes(t.value)) { $('#dr-todas', drawer).checked = true; $('.cart-pick', drawer).hidden = true; }
    }
  });
  drawer.addEventListener('input', e => {
    if (e.target.matches('[data-dr-cq]')) { const q = e.target.value.toLowerCase(); $$('[data-dr-carts] .tg', drawer).forEach(l => (l.hidden = !l.textContent.toLowerCase().includes(q))); }
  });
  drawer.addEventListener('click', e => {
    const b = e.target.closest('[data-dr]'); if (e.target === drawer) return closeDrawer();
    if (!b) return;
    if (b.dataset.dr === 'close') closeDrawer();
    if (b.dataset.dr === 'show') { const i = $('#dr-pw', drawer); i.type = i.type === 'password' ? 'text' : 'password'; b.textContent = i.type === 'password' ? 'Mostrar' : 'Ocultar'; }
    if (b.dataset.dr === 'gen') { const a = 'abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789', r = crypto.getRandomValues(new Uint32Array(12)); const i = $('#dr-pw', drawer); i.value = [...r].map(x => a[x % a.length]).join(''); i.type = 'text'; $('[data-dr="show"]', drawer).textContent = 'Ocultar'; }
  });
  drawer.addEventListener('submit', e => {
    e.preventDefault();
    const v = id => $(id, drawer)?.value.trim() ?? '';
    const err = $('[data-dr-err]', drawer);
    if (!v('#dr-nome')) { err.textContent = 'Falta o nome de usuário.'; $('#dr-nome', drawer).focus(); return; }
    if (!editing && !v('#dr-pw')) { err.textContent = 'Defina a senha inicial ou clique em Gerar.'; $('#dr-pw', drawer).focus(); return; }
    if (!v('#dr-setor')) { err.textContent = 'Escolha o setor.'; $('#dr-setor', drawer).focus(); return; }
    const data = {
      nome: v('#dr-nome'), perfil: v('#dr-perfil'), setor: v('#dr-setor'), ger: v('#dr-ger').toUpperCase(), email: v('#dr-email'), tel: v('#dr-tel'),
      apps: $$('input[name="app"]:checked', drawer).map(i => i.value), todas: $('#dr-todas', drawer).checked,
      cart: $$('input[name="cart"]:checked', drawer).map(i => i.value),
    };
    if (editing) Object.assign(editing, data);
    else USERS.push({ id: USERS.length + 1, ativo: true, gmail: false, last: Date.now(), ...data, email: data.email || `${slug(data.nome)}@exemplo.com.br` });
    closeDrawer(); renderTable(); renderSide();
    toast(`Protótipo: ${editing ? 'alterações salvas' : 'usuário criado'} só nesta tela`);
  });
  function closeDrawer() { drawer.classList.add('closing'); setTimeout(() => { drawer.classList.remove('closing'); drawer.close(); }, 140); }

  // ---------- popover dos apps, menu da linha
  let popT;
  root.addEventListener('pointerover', e => { const c = e.target.closest('[data-apps]'); if (c) showPop(c); });
  root.addEventListener('pointerout', e => { if (e.target.closest('[data-apps]')) popT = setTimeout(() => pop.classList.remove('on'), 80); });
  root.addEventListener('focusin', e => { const c = e.target.closest('[data-apps]'); if (c) showPop(c); });
  root.addEventListener('focusout', e => { if (e.target.closest('[data-apps]')) pop.classList.remove('on'); });
  function showPop(c) {
    clearTimeout(popT);
    const u = USERS.find(x => x.id === +c.dataset.apps);
    pop.id = 'g-pop';
    pop.innerHTML = `<b>${u.apps.length} apps liberados</b><ul>${AREAS.map(a => { const l = u.apps.filter(id => APPS.find(x => x.id === id).cat === a.id); return l.length ? `<li><span>${esc(a.nome)}</span>${l.map(id => esc(appName[id])).join(' · ')}</li>` : ''; }).join('')}</ul>`;
    const r = c.getBoundingClientRect();
    pop.style.left = Math.min(innerWidth - 340, r.left) + 'px';
    pop.style.top = (r.bottom + 8 + 240 > innerHeight ? r.top - 8 - pop.offsetHeight : r.bottom + 8) + 'px';
    pop.classList.add('on');
  }
  function openRowMenu(btn) {
    const u = USERS.find(x => x.id === +btn.dataset.id);
    rmenu.innerHTML = `<button role="menuitem" data-g="edit" data-id="${u.id}">${icon('gear')}Editar</button>
      <button role="menuitem" data-g="reset" data-id="${u.id}">${icon('flow')}Redefinir senha</button>
      <button role="menuitem" class="danger" data-g="toggle" data-id="${u.id}">${icon('logout')}${u.ativo ? 'Desativar acesso' : 'Reativar acesso'}</button>`;
    const r = btn.getBoundingClientRect();
    rmenu.style.left = Math.max(8, r.right - 240) + 'px'; rmenu.style.top = (r.bottom + 180 > innerHeight ? r.top - 150 : r.bottom + 6) + 'px';
    rmenu.classList.add('open'); $('button', rmenu).focus();
  }

  root.addEventListener('click', async e => {
    const t = e.target.closest('[data-g],[data-kpi],[data-sort] button,[data-g-seg] button,[data-setor]');
    if (!rmenu.contains(e.target) && !e.target.closest('[data-g="more"]')) rmenu.classList.remove('open');
    if (!t) return;
    if (t.dataset.kpi) {
      const f = kpis().find(k => k.k === t.dataset.kpi).f;
      if (isActive(f) && t.dataset.kpi !== 'usuarios') Object.keys(f).forEach(k => (st[k] = 'todos')); else { st.status = 'todos'; st.perfil = 'todos'; Object.assign(st, f); }
      renderTable(); return;
    }
    if (t.dataset.setor) { st.setor = st.setor === t.dataset.setor ? 'todos' : t.dataset.setor; renderTable(); $('[data-g-table]', root).scrollIntoView({ block: 'nearest' }); return; }
    if (t.closest('[data-g-seg]')) { st.status = t.dataset.v; renderTable(); return; }
    if (t.closest('[data-sort]')) { const k = t.closest('[data-sort]').dataset.sort; st.dir = st.sort === k ? -st.dir : 1; st.sort = k; renderTable(); return; }
    const g = t.dataset.g, u = USERS.find(x => x.id === +t.dataset.id);
    if (g === 'new') openDrawer();
    if (g === 'edit') { rmenu.classList.remove('open'); openDrawer(u); }
    if (g === 'more') { rmenu.classList.contains('open') ? rmenu.classList.remove('open') : openRowMenu(t); }
    if (g === 'clear') { Object.assign(st, { q: '', status: 'todos', perfil: 'todos', setor: 'todos' }); $('[data-g-q]', root).value = ''; renderTable(); }
    if (g === 'reset') { rmenu.classList.remove('open'); toast(`Protótipo: um link de nova senha iria para ${u.email}`); }
    if (g === 'toggle') {
      rmenu.classList.remove('open');
      const ok = await ask(u.ativo ? `Desativar o acesso de ${u.nome}?` : `Reativar o acesso de ${u.nome}?`,
        u.ativo ? 'A pessoa sai do Hub na hora e não abre mais nenhum app. Dá para reativar depois, com as mesmas permissões.' : 'A pessoa volta a entrar no Hub com as permissões que tinha.',
        u.ativo ? 'Desativar' : 'Reativar');
      if (!ok) return;
      u.ativo = !u.ativo; renderTable(); renderSide();
      toast(`Protótipo: ${u.nome} ${u.ativo ? 'reativado' : 'desativado'} só nesta tela`);
    }
  });
  $('[data-g-q]', root).addEventListener('input', e => { st.q = e.target.value; renderTable(); });
  $$('[data-g-sel]', root).forEach(s => s.addEventListener('change', () => { st[s.dataset.gSel] = s.value; renderTable(); }));
  addEventListener('keydown', e => { if (e.key === 'Escape') { rmenu.classList.remove('open'); pop.classList.remove('on'); } });

  renderTable(); renderSide();
}
