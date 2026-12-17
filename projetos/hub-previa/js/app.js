import { MODULES, CATEGORIES, USER, HUB_BASE, icon } from './data.js';
import { createLogo3D } from './logo3d.js';
import { initGestao } from './gestao.js';

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const byId = Object.fromEntries(MODULES.map(m => [m.id, m]));
const cat = Object.fromEntries(CATEGORIES.map(c => [c.id, c]));
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// ---------------- estado
let favs = store.get('hub-favs', MODULES.filter(m => m.fav).map(m => m.id));
const auto = store.get('hub-auto', { whatsapp: true, risco: true });
const hashLayout = () => { const h = location.hash.slice(1).toLowerCase(); return h === 'gestao' ? 'G' : h.toUpperCase(); };
let layout = hashLayout() || store.get('hub-layout', 'A');
if (!'ABCDG'.includes(layout) || layout.length !== 1) layout = 'A';
let portal = layout === 'G' ? store.get('hub-portal', 'A') : layout; // último layout do portal, para "Automações"
if (!'ABCD'.includes(portal) || portal.length !== 1) portal = 'A';
const numB = {};
let cFilter = 'todas', cQuery = '', dCat = 'risco';

// ---------------- textos do dia
const now = new Date();
const dateTxt = now.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
const hello = now.getHours() < 12 ? 'Bom dia' : now.getHours() < 18 ? 'Boa tarde' : 'Boa noite';
$$('[data-slot="date"]').forEach(el => (el.textContent = dateTxt[0].toUpperCase() + dateTxt.slice(1)));
$$('[data-slot="greet"]').forEach(el => (el.textContent = `${hello}, ${USER.nome}.`));
$$('[data-icon]').forEach(el => el.outerHTML = icon(el.dataset.icon));

// ---------------- peças reutilizáveis
const glyph = m => `<span class="glyph">${icon(m.icon)}</span>`;
const starBtn = m => `<button class="star press" data-star="${m.id}" aria-pressed="${favs.includes(m.id)}" aria-label="${favs.includes(m.id) ? 'Desafixar' : 'Fixar'} ${esc(m.nome)}">${icon('star')}</button>`;
const card = (m, i = 0, extra = '') => `
  <article class="mod enter" style="--i:${i}" data-mod="${m.id}" ${extra}>
    <div class="top">${glyph(m)}<span class="top-r">${m.nota ? `<span class="badge-note">${esc(m.nota)}</span>` : ''}${starBtn(m)}</span></div>
    <h3><a href="${m.href}" target="_blank" rel="noopener" data-open="${m.id}">${esc(m.nome)}</a></h3>
    ${extra.includes('draggable') ? `<span class="cat">${esc(cat[m.cat].nome)}</span>` : ''}
    <p>${esc(m.desc)}</p>
    <span class="go">Abrir em nova aba ${icon('arrow')}</span>
  </article>`;
const pin = m => `<a class="pin press" href="${m.href}" target="_blank" rel="noopener" data-mod="${m.id}">${glyph(m)}<span>${esc(m.nome)}<br><small>${esc(cat[m.cat].nome)}</small></span>${icon('arrow', 'arrow')}</a>`;
const switches = () => `
  <button class="switch press" role="switch" data-auto="whatsapp" aria-checked="${auto.whatsapp}" title="Mensagens automáticas do Fluxo">
    <span class="track"></span><span class="lbl">WhatsApp</span> <b>${auto.whatsapp ? 'ligado' : 'desligado'}</b></button>
  <button class="switch press" role="switch" data-auto="risco" aria-checked="${auto.risco}" title="Reloginho da coluna Risco no Fluxo">
    <span class="track"></span><span class="lbl">Risco</span> <b>${auto.risco ? 'ligado' : 'desligado'}</b></button>`;
const userBtn = () => `<button class="avatar press" data-act="menu" aria-haspopup="menu"><i>${USER.iniciais}</i><span><strong>${USER.nome}</strong><small>${USER.perfil} · ${USER.setor}</small></span></button>`;
const themeBtn = () => `<button class="icon-btn press" data-act="theme" aria-label="Trocar tema">${icon(document.documentElement.dataset.theme === 'light' ? 'moon' : 'sun')}</button>`;
const searchBtn = () => `<button class="search-btn" data-act="palette">${icon('search')}<span>Buscar módulo</span><kbd>Ctrl K</kbd></button>`;
const topbar = (g = false) => `
  <header class="topbar">
    <a class="brand" href="#"><img src="assets/logo-previa.png" alt=""><span>Hub <b>Previa</b></span></a>
    <nav class="nav" aria-label="Principal"><a href="#" data-act="portal" ${g ? '' : 'aria-current="page"'}>Automações</a><a href="#gestao" data-act="gestao" ${g ? 'aria-current="page"' : ''}>Painel de Gestão</a></nav>
    <span class="spacer"></span>
    ${searchBtn()}
    <div class="switches">${switches()}</div>
    ${themeBtn()}
    ${userBtn()}
  </header>`;

// ---------------- render
function renderAll() {
  $$('[data-slot="topbar"]').forEach(el => (el.innerHTML = topbar(!!el.closest('.G'))));
  renderPins();
  // A
  $('[data-slot="areas"]').innerHTML = CATEGORIES.map(c => `
    <section class="area" aria-label="${esc(c.nome)}">
      <h3 class="lbl">${esc(c.nome)}</h3>
      <div class="grid">${MODULES.filter(m => m.cat === c.id).map((m, i) => card(m, i + 2)).join('')}</div>
    </section>`).join('');
  // B
  let n = 0;
  const grp = c => `<div class="group enter" data-cat="${c.id}" style="--i:${n}"><h2>${esc(c.nome)}</h2><ol>${MODULES.filter(m => m.cat === c.id)
    .map(m => `<li class="brow"><a class="row" href="${m.href}" target="_blank" rel="noopener" data-mod="${m.id}" aria-keyshortcuts="F"><span class="n">${String(++n).padStart(2, '0')}</span><span class="nm">${esc(m.nome)}</span></a><button class="bstar press" data-star="${m.id}" data-mod="${m.id}" aria-pressed="${favs.includes(m.id)}" aria-label="${favs.includes(m.id) ? 'Desafixar' : 'Fixar'} ${esc(m.nome)}" title="Fixar (tecla F)">${icon('star')}</button></li>`).join('')}</ol></div>`;
  $('[data-slot="colL"]').innerHTML = ['risco', 'operacao', 'comercial'].map(id => grp(cat[id])).join('');
  $('[data-slot="colR"]').innerHTML = ['cobranca', 'lastro'].map(id => grp(cat[id])).join('');
  $$('.B .row').forEach(r => (numB[r.dataset.mod] = r.querySelector('.n').textContent));
  markBFavs();
  // C
  $('[data-slot="switches"]').innerHTML = switches();
  renderC();
  // D
  $('[data-slot="dbar"]').innerHTML = `<a class="brand" href="#"><img src="assets/logo-previa.png" alt=""><span>Hub <b>Previa</b></span></a>
    <span class="spacer"></span>${searchBtn()}<div class="switches">${switches()}</div>${themeBtn()}${userBtn()}`;
  $('[data-slot="rail"]').innerHTML = CATEGORIES.map(c => `<button class="press" data-dcat="${c.id}" aria-pressed="${c.id === dCat}" aria-label="${esc(c.nome)}">${icon(MODULES.find(m => m.cat === c.id).icon)}<span class="tip">${esc(c.nome)}</span></button>`).join('');
  renderD();
}
function markBFavs() {
  $$('.B .bstar').forEach(el => { const on = favs.includes(el.dataset.star); el.setAttribute('aria-pressed', on); el.setAttribute('aria-label', `${on ? 'Desafixar' : 'Fixar'} ${byId[el.dataset.star].nome}`); });
}
function renderPins() {
  const list = favs.map(id => byId[id]).filter(Boolean);
  $('[data-slot="pins"]').innerHTML = list.length ? list.map(pin).join('') : '<small style="color:var(--text-3)">Fixe um módulo pela estrela do card.</small>';
  const dock = $('[data-slot="dock"]');
  dock.innerHTML = (list.length ? list.map(pin).join('') : '') +
    `<span class="hint">${list.length ? 'Arraste mais um card para cá ou use a estrela.' : 'Arraste um card para cá para fixar, ou use a estrela.'}</span>`;
}
function renderC() {
  const q = cQuery.trim().toLowerCase();
  const list = MODULES.filter(m => (cFilter === 'todas' || m.cat === cFilter) &&
    (!q || (m.nome + ' ' + m.desc + ' ' + cat[m.cat].nome).toLowerCase().includes(q)));
  $('[data-slot="cgrid"]').innerHTML = list.length ? list.map((m, i) => card(m, i, 'draggable="true"')).join('')
    : `<p class="empty">Nenhum módulo com “${esc(cQuery)}”. Tente pelo que ele faz, como “boleto” ou “lastro”.</p>`;
  const opts = [{ id: 'todas', nome: 'Todas', n: MODULES.length }, ...CATEGORIES.map(c => ({ id: c.id, nome: c.curto, full: c.nome, n: MODULES.filter(m => m.cat === c.id).length }))];
  $('[data-slot="cfilters"]').innerHTML = opts.map(o => `<button class="press" data-cf="${o.id}" aria-pressed="${o.id === cFilter}">${esc(o.nome)}</button>`).join('');
  $('[data-slot="ctree"]').innerHTML = opts.map(o => `<button data-cf="${o.id}" aria-pressed="${o.id === cFilter}"><span>${esc(o.full || o.nome)}</span><span class="count num">${o.n}</span></button>`).join('');
  const el = $('.C'); if (el.classList.contains('entered')) requestAnimationFrame(() => $$('.C .grid .enter').forEach(e => e.classList.remove('enter')));
}
function renderD() {
  const c = cat[dCat], list = MODULES.filter(m => m.cat === dCat);
  $('[data-slot="dtitle"]').textContent = c.nome;
  $('[data-slot="dsub"]').textContent = `${list.length} ${list.length > 1 ? 'módulos' : 'módulo'} · passe o mouse para ver detalhes`;
  $('[data-slot="dlist"]').innerHTML = list.map((m, i) => `<a class="item enter" style="--i:${i}" role="listitem" href="${m.href}" target="_blank" rel="noopener" data-mod="${m.id}">${glyph(m)}<span><b>${esc(m.nome)}</b><small>${esc(m.desc)}</small></span></a>`).join('');
  $$('[data-dcat]').forEach(b => b.setAttribute('aria-pressed', b.dataset.dcat === dCat));
  showDetail(null);
  const v = $('.D'); if (v.classList.contains('entered')) { v.classList.remove('entered'); requestAnimationFrame(() => requestAnimationFrame(() => v.classList.add('entered'))); }
}
function showDetail(m) {
  const c = cat[dCat], ro = k => $(`.D [data-ro="${k}"]`);
  ro('k').textContent = m ? cat[m.cat].nome : 'Área';
  ro('v').textContent = m ? m.nome : c.nome;
  ro('d').textContent = m ? m.desc : `Escolha um módulo da lista. O logo muda de pose para cada um.`;
  ro('quem').textContent = m ? m.quem : '—';
  ro('onde').textContent = m ? (m.nota ? `nova aba · ${m.nota.toLowerCase()}` : 'nova aba') : 'nova aba';
  const o = ro('open'); if (m) { o.href = m.href; o.removeAttribute('aria-disabled'); o.textContent = `Abrir ${m.nome}`; } else { o.removeAttribute('href'); o.setAttribute('aria-disabled', 'true'); o.textContent = 'Abrir módulo'; }
}

// ---------------- logo 3D (um só por página; muda de palco)
const logo = createLogo3D();
const FRAMING = { A: { fit: .8, x: -.06, y: 0 }, B: { fit: .62, x: 0, y: .1 }, C: { fit: .82, x: 0, y: 0 }, D: { fit: .56, x: .34, y: .2 } };
function mountLogo() {
  const stage = $(`[data-stage="${layout}"]`); if (stage) logo.mount(stage, FRAMING[layout]);
  logo.setTheme(document.documentElement.dataset.theme !== 'light');
}

// ---------------- hover / foco → pose + leituras
let hot = null, leaveT = 0;
function setHot(id) {
  clearTimeout(leaveT);
  if (id === hot) return; hot = id;
  const m = id && byId[id];
  $$('.is-hot').forEach(el => el.classList.remove('is-hot'));
  if (m) $$(`.view.active [data-mod="${id}"]`).forEach(el => el.classList.add('is-hot'));
  logo.setPose(m ? m.pose : (layout === 'D' ? catPose(dCat) : null));
  // A
  const A = k => $(`.A [data-ro="${k}"]`);
  A('k').textContent = m ? cat[m.cat].nome : 'Hub Previa';
  A('v').textContent = m ? m.nome : '17 automações, 5 áreas';
  A('d').textContent = m ? m.desc : 'Passe o mouse sobre um módulo para ver o que ele faz.';
  A('n').textContent = m ? String(MODULES.indexOf(m) + 1).padStart(2, '0') : '17';
  A('nl').textContent = m ? 'de 17' : 'liberados';
  // B
  const B = k => $(`.B [data-ro="${k}"]`);
  B('k').textContent = m ? `${numB[m.id]} · ${cat[m.cat].nome}` : 'Aponte para um módulo';
  B('v').textContent = m ? m.nome : 'Hub Previa';
  B('d').textContent = m ? m.desc : 'Cada área gira o logo para um lado e muda a cor do brilho.';
  const o = B('open'); if (m) { o.href = m.href; o.classList.add('show'); } else o.classList.remove('show');
  const hud = $('[data-hud]'); hud.classList.remove('swap'); void hud.offsetWidth; hud.classList.add('swap');   // troca com deslize
  $('.B .scope').classList.toggle('has-hot', !!m);
  $$('.B .group').forEach(g => g.classList.toggle('hot', !!m && g.dataset.cat === m.cat));
  aimB(m);
  // C
  $('.C [data-ro="cap"]').innerHTML = m ? `<b>${esc(m.nome)}</b> · ${esc(cat[m.cat].curto)}` : '<b>Hub Previa</b> · 17 módulos';
  // D
  if (layout === 'D' && (!m || m.cat === dCat)) showDetail(m);
}
const catPose = id => MODULES.find(m => m.cat === id).pose;
// B: ponto ao lado do módulo, com uma onda ao entrar
function aimB(m) {
  const dot = $('[data-bdot]');
  const row = m && layout === 'B' && $(`.B .row[data-mod="${m.id}"]`);
  if (!row) { dot.classList.remove('on'); return; }
  const box = $('.B .scope').getBoundingClientRect(), r = row.getBoundingClientRect();
  const right = row.closest('.col').classList.contains('right');
  const grow = row.querySelector('.nm').offsetWidth * 0.2;          // o nome cresce 20% no hover
  row.parentElement.style.setProperty('--grow', `${right ? -grow : grow}px`);
  const star = row.parentElement.querySelector('.bstar').offsetWidth + 6;   // o ponto fica depois da estrela
  const x = (right ? r.left - grow - star - 12 : r.right + grow + star + 12) - box.left, y = r.top + r.height / 2 - box.top;
  dot.style.transform = `translate(${x}px, ${y}px)`;
  dot.classList.remove('on', 'ping'); void dot.offsetWidth; dot.classList.add('on', 'ping');
}
const modOf = e => e.target.closest?.('[data-mod]');
document.addEventListener('pointerover', e => { const el = modOf(e); if (el) setHot(el.dataset.mod); });
document.addEventListener('pointerout', e => {
  const el = modOf(e); if (!el || el.contains(e.relatedTarget)) return;
  leaveT = setTimeout(() => setHot(null), 90);
});
document.addEventListener('focusin', e => { const el = modOf(e); if (el) setHot(el.dataset.mod); });
document.addEventListener('focusout', e => { if (modOf(e) && !e.relatedTarget?.closest?.('[data-mod]')) leaveT = setTimeout(() => setHot(null), 90); });
// card inteiro clica (o link do título é o alvo acessível)
document.addEventListener('click', e => {
  const c = e.target.closest('article.mod');
  if (c && !e.target.closest('a,button')) $(`a[data-open]`, c).click();
});
// paralaxe do cursor (só ponteiro fino)
if (matchMedia('(pointer: fine)').matches) {
  addEventListener('pointermove', e => logo.setPointer((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1), { passive: true });
}

// ---------------- ações
const toastEl = $('.toast'); let toastT;
function toast(msg) { toastEl.textContent = msg; toastEl.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('show'), 2600); }

function toggleTheme() {
  const root = document.documentElement, next = root.dataset.theme === 'light' ? 'dark' : 'light';
  root.dataset.theme = next; try { localStorage.setItem('hub-theme', next); } catch {}
  $$('[data-act="theme"].icon-btn').forEach(b => (b.innerHTML = icon(next === 'light' ? 'moon' : 'sun')));
  logo.setTheme(next !== 'light');
}

function toggleFav(id) {
  favs = favs.includes(id) ? favs.filter(f => f !== id) : [...favs, id];
  store.set('hub-favs', favs);
  $$(`[data-star="${id}"]`).forEach(b => { b.setAttribute('aria-pressed', favs.includes(id)); b.setAttribute('aria-label', `${favs.includes(id) ? 'Desafixar' : 'Fixar'} ${byId[id].nome}`); });
  renderPins(); markBFavs();
  toast(favs.includes(id) ? `${byId[id].nome} fixado` : `${byId[id].nome} saiu dos fixados`);
}

const confirmDlg = $('#confirm');
function askSwitch(key) {
  const on = auto[key];
  const t = { whatsapp: ['WhatsApp do Fluxo', 'as mensagens automáticas do Fluxo para clientes'], risco: ['Risco no Fluxo', 'o reloginho da coluna Risco no Fluxo'] }[key];
  $('[data-c="t"]', confirmDlg).textContent = `${on ? 'Desligar' : 'Ligar'} ${t[0]}?`;
  $('[data-c="p"]', confirmDlg).textContent = on
    ? `Isso para ${t[1]} para todo o time até alguém ligar de novo.`
    : `Isso volta a ativar ${t[1]} para todo o time.`;
  $('[data-c="yes"]', confirmDlg).textContent = on ? 'Desligar' : 'Ligar';
  confirmDlg.onclose = () => {
    if (confirmDlg.returnValue !== 'yes') return;
    auto[key] = !on; store.set('hub-auto', auto);
    $$(`[data-auto="${key}"]`).forEach(b => { b.setAttribute('aria-checked', auto[key]); $('b', b).textContent = auto[key] ? 'ligado' : 'desligado'; });
    toast(`Protótipo: ${t[0]} ${auto[key] ? 'ligado' : 'desligado'} só nesta tela`);
  };
  confirmDlg.returnValue = ''; confirmDlg.showModal(); $('[data-c="no"]', confirmDlg).focus();
}
$('[data-c="yes"]', confirmDlg).addEventListener('click', () => confirmDlg.close('yes'));
$('[data-c="no"]', confirmDlg).addEventListener('click', () => confirmDlg.close('cancel'));

// confirmação genérica (usada pela gestão)
function ask(title, text, yes) {
  return new Promise(res => {
    $('[data-c="t"]', confirmDlg).textContent = title; $('[data-c="p"]', confirmDlg).textContent = text; $('[data-c="yes"]', confirmDlg).textContent = yes;
    confirmDlg.onclose = () => res(confirmDlg.returnValue === 'yes');
    confirmDlg.returnValue = ''; confirmDlg.showModal(); $('[data-c="no"]', confirmDlg).focus();
  });
}

const menu = $('#usermenu');
menu.innerHTML = `<header><strong>${USER.nome}</strong><br><small>Logado no Hub Previa</small><br><span class="tag">${USER.perfil}</span><span class="tag">${USER.setor}</span></header>
  <a role="menuitem" href="${HUB_BASE}/conta">${icon('users')}Minha conta</a>
  <a role="menuitem" href="#gestao" data-act="gestao">${icon('gear')}Painel de Gestão</a>
  <a role="menuitem" class="danger" href="${HUB_BASE}/logout">${icon('logout')}Sair</a>`;
function openMenu(btn) {
  const r = btn.getBoundingClientRect();
  const left = Math.min(innerWidth - 256, r.left);
  menu.style.top = (r.bottom + 8 > innerHeight - 220 ? r.top - 230 : r.bottom + 8) + 'px'; menu.style.left = left + 'px';
  menu.classList.add('open'); $('a', menu).focus();
}
const closeMenu = () => menu.classList.remove('open');

document.addEventListener('click', e => {
  const t = e.target.closest('[data-act],[data-star],[data-auto],[data-cf],[data-dcat],[data-go]');
  if (!menu.contains(e.target) && !t?.matches('[data-act="menu"]')) closeMenu();
  if (!t) return;
  if (t.dataset.star) { e.preventDefault(); toggleFav(t.dataset.star); }
  else if (t.dataset.auto) askSwitch(t.dataset.auto);
  else if (t.dataset.cf) { cFilter = t.dataset.cf; renderC(); }
  else if (t.dataset.dcat) { dCat = t.dataset.dcat; renderD(); setHot(null); logo.setPose(catPose(dCat)); }
  else if (t.dataset.go) go(t.dataset.go);
  else if (t.dataset.act === 'theme') toggleTheme();
  else if (t.dataset.act === 'menu') { e.preventDefault(); menu.classList.contains('open') ? closeMenu() : openMenu(t); }
  else if (t.dataset.act === 'palette') openPalette();
  else if (t.dataset.act === 'gestao') { e.preventDefault(); closeMenu(); if (layout !== 'G') go('G'); }
  else if (t.dataset.act === 'portal') { e.preventDefault(); if (layout !== portal) go(portal); }
});
$('[data-slot="csearch"]').addEventListener('input', e => { cQuery = e.target.value; renderC(); });

// arrastar para fixar (C) — a estrela é o caminho por teclado
document.addEventListener('dragstart', e => { const c = e.target.closest?.('.C article.mod'); if (c) { e.dataTransfer.setData('text/plain', c.dataset.mod); e.dataTransfer.effectAllowed = 'copy'; } });
const dock = $('[data-slot="dock"]');
dock.addEventListener('dragover', e => { e.preventDefault(); dock.classList.add('drop'); });
dock.addEventListener('dragleave', () => dock.classList.remove('drop'));
dock.addEventListener('drop', e => { e.preventDefault(); dock.classList.remove('drop'); const id = e.dataTransfer.getData('text/plain'); if (byId[id] && !favs.includes(id)) toggleFav(id); });

// ---------------- paleta Ctrl K
const pal = $('#palette'), pin_ = $('input', pal), plist = $('ul', pal); let pSel = 0, pItems = [];
function renderPalette() {
  const q = pin_.value.trim().toLowerCase();
  pItems = MODULES.filter(m => !q || (m.nome + ' ' + m.desc + ' ' + cat[m.cat].nome).toLowerCase().includes(q));
  pSel = Math.min(pSel, Math.max(0, pItems.length - 1));
  plist.innerHTML = pItems.length ? pItems.map((m, i) => `<li><a role="option" id="po-${m.id}" aria-selected="${i === pSel}" href="${m.href}" target="_blank" rel="noopener" data-mod="${m.id}">${glyph(m)}<span><b>${esc(m.nome)}</b><small>${esc(cat[m.cat].nome)} · ${esc(m.desc)}</small></span></a></li>`).join('')
    : `<li style="padding:16px;color:var(--text-3)">Nada encontrado. Tente “boleto”, “risco” ou “lastro”.</li>`;
  pin_.setAttribute('aria-activedescendant', pItems[pSel] ? `po-${pItems[pSel].id}` : '');
}
function openPalette() { pin_.value = ''; pSel = 0; renderPalette(); pal.showModal(); pin_.focus(); }
pin_.addEventListener('input', () => { pSel = 0; renderPalette(); });
pin_.addEventListener('keydown', e => {
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); pSel = (pSel + (e.key === 'ArrowDown' ? 1 : -1) + pItems.length) % pItems.length; renderPalette(); $('[aria-selected="true"]', plist)?.scrollIntoView({ block: 'nearest' }); }
  if (e.key === 'Enter' && pItems[pSel]) { e.preventDefault(); $(`#po-${pItems[pSel].id}`)?.click(); pal.close(); }
});
pal.addEventListener('click', e => { if (e.target === pal) pal.close(); if (e.target.closest('a')) pal.close(); });

addEventListener('keydown', e => {
  const typing = e.target.matches('input, textarea, [contenteditable]');
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); pal.open ? pal.close() : openPalette(); return; }
  if (e.key === 'Escape') closeMenu();
  if (!typing && !e.ctrlKey && !e.metaKey && !e.altKey && e.key.toLowerCase() === 'f' && e.target.matches?.('.B .row')) { e.preventDefault(); toggleFav(e.target.dataset.mod); return; }
  if (!typing && !e.ctrlKey && !e.metaKey && !e.altKey && /^[1-5]$/.test(e.key) && !$('dialog[open]')) go('ABCDG'[+e.key - 1]);
});

// ---------------- troca de layout (transição de navegação principal)
function go(next, first = false) {
  const prev = $('.view.active');
  const show = () => {
    $$('.view').forEach(v => v.classList.remove('active', 'leaving', 'arriving', 'entered'));
    const v = $(`.view[data-layout="${next}"]`);
    layout = next; store.set('hub-layout', next); history.replaceState(null, '', '#' + (next === 'G' ? 'gestao' : next));
    if (next !== 'G') { portal = next; store.set('hub-portal', next); }
    v.classList.add('active'); if (!first) v.classList.add('arriving');
    $$('.proto [data-go]').forEach(b => b.setAttribute('aria-pressed', b.dataset.go === next));
    hot = null; setHot(null); mountLogo(); if (next === 'D') logo.setPose(catPose(dCat));
    requestAnimationFrame(() => requestAnimationFrame(() => v.classList.add('entered')));
    logo.intro(); scrollTo(0, 0);
  };
  if (prev && !first && !matchMedia('(prefers-reduced-motion: reduce)').matches) { prev.classList.add('leaving'); setTimeout(show, 120); } else show();
}

renderAll();
initGestao($('[data-slot="gestao"]'), { toast, ask });
go(layout, true);
addEventListener('resize', () => hot && aimB(byId[hot]));
