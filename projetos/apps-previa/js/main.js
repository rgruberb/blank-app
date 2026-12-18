import { $, $$, esc, icon, toast, ask, popMenu, inkTabs, ticks } from './ui.js';
import { SHELLS, APPS, REFS } from './shell.js';
import assertiva from './assertiva.js';
import fluxo from './fluxo.js';
import simulador from './simulador.js';

const MODS = { assertiva, fluxo, simulador };
const root = $('#app');
const store = { get: (k, d) => { try { return localStorage.getItem(k) ?? d; } catch { return d; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };
let cleanup = null, cur = {};

function parse() {
  const [a, r, s] = location.hash.slice(1).split('/');
  const app = MODS[a] ? a : store.get('ap-app', 'fluxo');
  const ref = REFS.some(x => x.id === r) ? r : store.get('ap-ref', 'resolva');
  const screens = MODS[app].screens().filter(x => x.id);
  const screen = screens.some(x => x.id === s) ? s : screens[0].id;
  return { app, ref, screen };
}

function render() {
  const st = parse(), mod = MODS[st.app], app = APPS.find(a => a.id === st.app);
  const shellChanged = st.app !== cur.app || st.ref !== cur.ref;
  store.set('ap-app', st.app); store.set('ap-ref', st.ref);
  const want = `#${st.app}/${st.ref}/${st.screen}`;
  if (location.hash !== want) history.replaceState(null, '', want);
  cleanup?.(); cleanup = null;
  document.documentElement.dataset.ref = st.ref;
  document.documentElement.dataset.theme = store.get(`ap-theme-${st.ref}`, st.ref === 'synthex' ? 'light' : 'dark');
  document.documentElement.classList.toggle('side-mini', store.get('ap-side', 'full') === 'mini');
  document.title = `${mod.title(st.screen)} · ${app.nome} · protótipo`;
  const html = SHELLS[st.ref]({ app, screens: mod.screens(), screen: st.screen, title: mod.title(st.screen), tree: mod.tree?.(st.screen), sideCard: mod.sideCard?.(st.ref) || '' }).replaceAll('{ref}', st.ref);
  const go = () => {
    root.innerHTML = html;
    syncToggle();
    const page = $('[data-page]', root);
    page.classList.add('enter');
    cleanup = mod.render(page, { ref: st.ref, screen: st.screen, rerender: render }) || null;
    requestAnimationFrame(() => page.classList.add('entered'));
    if (!shellChanged) page.focus({ preventScroll: true });
    scrollTo(0, 0); $('.page', root)?.scrollTo?.(0, 0);
  };
  // troca de tela: fade curto da página; troca de app/referência: troca direta
  const old = $('[data-page]', root);
  if (old && !shellChanged && !matchMedia('(prefers-reduced-motion: reduce)').matches) { old.classList.add('leaving'); setTimeout(go, 120); } else go();
  cur = st;
  paintProto(st);
}

// ---------- barra do protótipo
const proto = document.createElement('nav');
proto.className = 'proto'; proto.setAttribute('aria-label', 'Protótipo');
document.body.appendChild(proto);
function paintProto(st) {
  proto.innerHTML = `<span class="tag">Protótipo</span>
    <div role="group" aria-label="App">${APPS.map(a => `<a href="#${a.id}/${st.ref}" aria-current="${a.id === st.app}">${esc(a.curto)}</a>`).join('')}</div>
    <div role="group" aria-label="Referência">${REFS.map((r, i) => `<a href="#${st.app}/${r.id}/${st.screen}" aria-current="${r.id === st.ref}" title="${r.ref}">${i + 1} · ${esc(r.nome)}</a>`).join('')}</div>`;
}

// ---------- ações globais da moldura
document.addEventListener('click', e => {
  const t = e.target.closest('[data-act]'); if (!t) return;
  const a = t.dataset.act;
  if (a === 'hub') { e.preventDefault(); toast('No app real, volta para o Hub Previa.'); }
  else if (a === 'theme') flipTheme();
  else if (a === 'search') openPalette();
  else if (a === 'apps') { e.preventDefault(); openPalette(); }
  else if (a === 'user') userMenu(t);
  else if (a === 'side') toggleSide();
  else if (a === 'feedback') toast('Protótipo: a sugestão iria para o Time IA.');
  else if (a === 'refresh') refresh(t);
  else if (a === 'bell') toast('Sem avisos novos.');
  else if (a === 'help') toast('Ajuda: cada número tem uma explicação ao passar o mouse.');
  else if (a === 'noop') toast('Fora do escopo deste protótipo.');
});

// ---------- Ctrl K: telas e apps
const pal = document.createElement('dialog');
pal.className = 'palette'; pal.setAttribute('aria-label', 'Buscar');
pal.innerHTML = `<div class="pbox"><label class="pfield">${icon('search')}<input type="text" placeholder="Ir para tela ou app" aria-label="Buscar tela ou app"></label><ul role="listbox"></ul></div>`;
document.body.appendChild(pal);
const pin = $('input', pal), pul = $('ul', pal);
function items() {
  return APPS.flatMap(a => MODS[a.id].screens().filter(s => s.id).map(s => ({ href: `#${a.id}/${cur.ref}/${s.id}`, label: `${s.label}`, sub: a.nome, icon: s.icon })));
}
function paintPal() {
  const q = pin.value.trim().toLowerCase();
  const list = items().filter(i => !q || (i.label + ' ' + i.sub).toLowerCase().includes(q));
  pul.innerHTML = list.map((i, k) => `<li><a role="option" href="${i.href}" aria-selected="${k === 0}">${icon(i.icon)}<span><b>${esc(i.label)}</b><small>${esc(i.sub)}</small></span></a></li>`).join('') || '<li class="empty">Nada com esse nome.</li>';
}
function openPalette() { pin.value = ''; paintPal(); pal.showModal(); pin.focus(); }
pin.addEventListener('input', paintPal);
pin.addEventListener('keydown', e => { if (e.key === 'Enter') { $('a', pul)?.click(); } });
pal.addEventListener('click', e => { if (e.target === pal || e.target.closest('a')) pal.close(); });
addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); pal.open ? pal.close() : openPalette(); }
});

addEventListener('hashchange', render);
render();

// Mapa de calor: marca as células fracas (.lo) para o tema claro usar texto escuro nelas.
const tagHeat = () => document.querySelectorAll('.hc:not(.nil)').forEach(c => c.classList.toggle('lo', parseFloat(c.style.getPropertyValue('--a')) < 0.65));
new MutationObserver(() => { tagHeat(); inkTabs(); ticks(); tileOrder(); }).observe(document.getElementById('app'), { childList: true, subtree: true }); tagHeat(); inkTabs(); ticks(); tileOrder();


// ---------- menu lateral recolhível (« / »)
// O menu troca de largura de uma vez; o conteúdo principal desliza da posição antiga para a nova
// (só transform, 240ms) e os rótulos do menu aparecem com fade. Nada de animar largura.
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
function syncToggle() {
  const mini = document.documentElement.classList.contains('side-mini');
  $$('.side-tg').forEach(b => { b.innerHTML = icon(mini ? 'dchevr' : 'dchevl'); b.setAttribute('aria-label', mini ? 'Abrir o menu' : 'Recolher o menu'); b.title = b.getAttribute('aria-label'); b.setAttribute('aria-expanded', !mini); });
}
function toggleSide() {
  const main = $('.main'), side = $('.side'), x0 = main?.getBoundingClientRect().left ?? 0;
  const mini = !document.documentElement.classList.contains('side-mini');
  document.documentElement.classList.toggle('side-mini', mini);
  store.set('ap-side', mini ? 'mini' : 'full'); syncToggle();
  if (reduced() || !main) return;
  const dx = x0 - main.getBoundingClientRect().left;
  main.animate([{ transform: `translateX(${dx}px)` }, { transform: 'none' }], { duration: 240, easing: 'cubic-bezier(.2, .8, .2, 1)' });
  if (!mini) side?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, delay: 60, easing: 'ease-out', fill: 'backwards' });
}
document.addEventListener('keydown', e => { if (e.key === '[' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); toggleSide(); } });

// ---------- Atualizar: o ícone gira uma vez, os painéis mostram um brilho de carregamento e a hora troca
let syncMin = 47;
function refresh(btn) {
  const page = $('[data-page]');
  if (!page || page.classList.contains('refreshing')) return;
  btn.querySelector('.ic')?.animate([{ transform: 'rotate(0)' }, { transform: 'rotate(360deg)' }], { duration: reduced() ? 0 : 600, easing: 'cubic-bezier(.4, 0, .2, 1)' });
  page.classList.add('refreshing'); page.setAttribute('aria-busy', 'true');
  setTimeout(() => {
    page.classList.remove('refreshing'); page.removeAttribute('aria-busy');
    syncMin = Math.min(59, syncMin + 1);
    $$('[data-synced]').forEach(el => { el.textContent = `Atualizado 10:${syncMin}`; el.animate?.([{ opacity: 0 }, { opacity: 1 }], { duration: 150 }); });
    toast(`Espelho do GER atualizado às 10:${syncMin} (exemplo).`);
  }, reduced() ? 200 : 700);
}

function flipTheme() { const n = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light'; document.documentElement.dataset.theme = n; store.set(`ap-theme-${cur.ref}`, n); }

// ---------- menu do usuário (perfil, tema, sair)
function userMenu(anchor) {
  popMenu(anchor, [
    { v: 'perfil', label: 'Usuário Exemplo · Administrador' },
    { v: 'tema', label: document.documentElement.dataset.theme === 'light' ? 'Usar tema escuro' : 'Usar tema claro' },
    { v: 'menu', label: document.documentElement.classList.contains('side-mini') ? 'Abrir o menu lateral' : 'Recolher o menu lateral' },
    { v: 'sair', label: 'Sair' },
  ], async v => {
    if (v === 'perfil') toast('Perfil Administrador · vê todos os gerentes.');
    if (v === 'tema') flipTheme();
    if (v === 'menu') toggleSide();
    if (v === 'sair' && await ask({ title: 'Sair do Hub Previa?', text: 'Você volta para a tela de entrada. Simulações não salvas se perdem.', yes: 'Sair', danger: true })) toast('Protótipo: a sessão não foi encerrada.');
  });
}

// ---------- Névoa: atalhos do menu reordenam arrastando (ou Alt+← / Alt+→), com FLIP; a ordem fica salva por app
function TKEY() { return 'ap-tiles-' + (location.hash.slice(1).split('/')[0] || 'fluxo'); }
function flip(box, fn) {
  const els = [...box.children], before = new Map(els.map(e => [e, e.getBoundingClientRect()]));
  fn();
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  els.forEach(e => { const a = before.get(e), b = e.getBoundingClientRect(), dx = a.left - b.left, dy = a.top - b.top; if (dx || dy) e.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }], { duration: 220, easing: 'cubic-bezier(.2, .8, .2, 1)' }); });
}
function saveTiles(box) { localStorage.setItem(TKEY(), JSON.stringify([...box.children].map(t => t.getAttribute('href').split('/').pop()))); }
function tileOrder() {
  const box = document.querySelector('.tiles'); if (!box || box.dataset.ord) return;
  box.dataset.ord = '1';
  const ord = JSON.parse(localStorage.getItem(TKEY()) || '[]');
  [...box.children].sort((a, b) => ord.indexOf(a.getAttribute('href').split('/').pop()) - ord.indexOf(b.getAttribute('href').split('/').pop())).forEach(t => box.appendChild(t));
  [...box.children].forEach(t => { t.draggable = true; t.title = (t.title || '') .replace(/ · arraste.*$/, '') + ' · arraste para reordenar'; });
}
let dragT = null;
document.addEventListener('dragstart', e => { const t = e.target.closest?.('.tiles .tile'); if (!t) return; dragT = t; t.classList.add('dragging'); e.dataTransfer.effectAllowed = 'move'; });
document.addEventListener('dragover', e => {
  const t = e.target.closest?.('.tiles .tile'); if (!dragT || !t || t === dragT) { if (dragT) e.preventDefault(); return; }
  e.preventDefault(); const box = t.parentElement, after = [...box.children].indexOf(dragT) < [...box.children].indexOf(t);
  flip(box, () => box.insertBefore(dragT, after ? t.nextSibling : t));
});
document.addEventListener('dragend', () => { if (!dragT) return; dragT.classList.remove('dragging'); saveTiles(dragT.parentElement); dragT = null; });
document.addEventListener('keydown', e => {
  const t = e.target.closest?.('.tiles .tile'); if (!t || !e.altKey || !['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
  e.preventDefault(); const box = t.parentElement, sib = e.key === 'ArrowLeft' ? t.previousElementSibling : t.nextElementSibling; if (!sib) return;
  flip(box, () => box.insertBefore(t, e.key === 'ArrowLeft' ? sib : sib.nextSibling)); saveTiles(box); t.focus();
});
