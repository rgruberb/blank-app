// Peças comuns: formato, ícones, toast, confirmação, painel lateral.
export const $ = (s, el = document) => el.querySelector(s);
export const $$ = (s, el = document) => [...el.querySelectorAll(s)];
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const num = new Intl.NumberFormat('pt-BR');
export const R$ = v => brl.format(v || 0);
export const R$k = v => v >= 1e6 ? `R$ ${(v / 1e6).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} mi` : v >= 1e3 ? `R$ ${(v / 1e3).toLocaleString('pt-BR', { maximumFractionDigits: 0 })} mil` : R$(v);
export const N = v => num.format(v || 0);
export const pct = (v, d = 1) => `${(v || 0).toLocaleString('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d })}%`;
export const dec = (v, d = 2) => (v || 0).toLocaleString('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d });
export const dmy = d => d.toLocaleDateString('pt-BR');
export const dm = d => d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
export const hm = d => d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
export const dur = min => min < 60 ? `${Math.round(min)}min` : `${Math.floor(min / 60)}h${String(Math.round(min % 60)).padStart(2, '0')}`;
export const initials = n => n.split(' ').filter(w => w.length > 2 || /\d/.test(w)).slice(0, 2).map(w => w[0]).join('').toUpperCase();

const P = {
  home: '<path d="M4 11.5 12 5l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5h-5v5H5a1 1 0 0 1-1-1Z"/>',
  grid: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r=".8"/><circle cx="4.5" cy="12" r=".8"/><circle cx="4.5" cy="18" r=".8"/>',
  table: '<rect x="3.5" y="5" width="17" height="14" rx="2"/><path d="M3.5 10h17M3.5 14.5h17M9.5 10v9"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/>',
  flow: '<path d="M4 7h10M4 12h16M4 17h7"/><circle cx="17" cy="7" r="2"/><circle cx="14" cy="17" r="2"/>',
  inbox: '<path d="M4 13.5 6.5 5h11l2.5 8.5V19a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1Z"/><path d="M4 13.5h4.5l1 2h5l1-2H20"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  upload: '<path d="M12 15V4M7.5 8.5 12 4l4.5 4.5"/><path d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>',
  download: '<path d="M12 4v11M7.5 10.5 12 15l4.5-4.5"/><path d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>',
  file: '<path d="M14 3.5H7a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8.5Z"/><path d="M14 3.5v5h5M8.5 13h7M8.5 16.5h5"/>',
  calc: '<rect x="5" y="3.5" width="14" height="17" rx="2.5"/><path d="M8.5 7.5h7M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 15.5h.01M12 15.5h.01M15.5 15.5h.01"/>',
  clock: '<circle cx="12" cy="12" r="8"/><path d="M12 7.5V12l3 2"/>',
  user: '<circle cx="12" cy="8.5" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/>',
  users: '<circle cx="9" cy="8.5" r="3.2"/><path d="M3.5 19.5a5.6 5.6 0 0 1 11 0"/><path d="M15.5 5.6a3.2 3.2 0 0 1 0 6.1M17.5 14.2a5.6 5.6 0 0 1 3 5.3"/>',
  cog: '<circle cx="12" cy="12" r="3"/><path d="M12 3.5v2.2M12 18.3v2.2M3.5 12h2.2M18.3 12h2.2M6 6l1.6 1.6M16.4 16.4 18 18M6 18l1.6-1.6M16.4 7.6 18 6"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  chev: '<path d="m6 9 6 6 6-6"/>',
  chevr: '<path d="m9 6 6 6-6 6"/>',
  chevl: '<path d="m15 6-6 6 6 6"/>',
  dchevl: '<path d="m11 17-5-5 5-5"/><path d="m18 17-5-5 5-5"/>',
  dchevr: '<path d="m6 17 5-5-5-5"/><path d="m13 17 5-5-5-5"/>',
  back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  ext: '<path d="M7 17 17 7"/><path d="M9 7h8v8"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/>',
  filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
  refresh: '<path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3"/><path d="M19.5 4.5v4h-4"/>',
  copy: '<rect x="8.5" y="8.5" width="11" height="11" rx="2"/><path d="M15.5 8.5V6.5a2 2 0 0 0-2-2h-7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h2"/>',
  print: '<path d="M7 9V4h10v5"/><rect x="4" y="9" width="16" height="7.5" rx="2"/><path d="M7 14h10v6H7Z"/>',
  save: '<path d="M5 4h11l3 3v12a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1Z"/><path d="M8 4v5h7V4M8 20v-6h8v6"/>',
  send: '<path d="M20 4 10.5 13.5M20 4l-6 16-3.5-6.5L4 10Z"/>',
  clip: '<path d="m20 11.5-7.8 7.8a5 5 0 0 1-7.1-7.1l8.5-8.5a3.3 3.3 0 0 1 4.7 4.7l-8.5 8.5a1.7 1.7 0 0 1-2.4-2.4l7.8-7.8"/>',
  alert: '<path d="M12 4 21 19.5H3Z"/><path d="M12 10v4.5M12 17.2v.01"/>',
  info: '<circle cx="12" cy="12" r="8"/><path d="M12 11v5M12 8v.01"/>',
  bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15Z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
  dots: '<circle cx="6" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="18" cy="12" r="1"/>',
  layers: '<path d="m12 4 8.5 4.5L12 13 3.5 8.5Z"/><path d="m3.5 12.5 8.5 4.5 8.5-4.5M3.5 16.5 12 21l8.5-4.5"/>',
  wallet: '<path d="M4 7.5A2.5 2.5 0 0 1 6.5 5H18v3"/><rect x="4" y="8" width="16" height="11" rx="2"/><path d="M16 13.5h1.5"/>',
  shield: '<path d="M12 3.5 19 6v6c0 4.5-3 7.5-7 8.5-4-1-7-4-7-8.5V6Z"/>',
  bolt: '<path d="M13 3 5 13.5h6L10 21l8-10.5h-6Z"/>',
  scale: '<path d="M12 4v16M7 20h10M5 8h14M5 8l-2.5 6a3 3 0 0 0 5 0Zm14 0-2.5 6a3 3 0 0 0 5 0Z"/>',
  logout: '<path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4"/><path d="M10 16.5 5.5 12 10 7.5"/><path d="M5.5 12H15"/>',
  doc: '<path d="M7 3.5h10a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2Z"/><path d="M8.5 8h7M8.5 12h7M8.5 16h4"/>',
  play: '<path d="M8 5.5v13l10-6.5Z"/>',
  feedback: '<path d="M5 5h14v10H9l-4 4Z"/>',
  gauge: '<path d="M4.5 17a8.5 8.5 0 1 1 15 0"/><path d="m12 13 3.5-4"/><circle cx="12" cy="13.5" r="1.2"/>',
  db: '<ellipse cx="12" cy="6" rx="7" ry="2.5"/><path d="M5 6v12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V6M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5"/>',
};
export const icon = (n, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || ''}</svg>`;

// ---------- toast
let toastEl, toastT;
export function toast(msg) {
  toastEl ??= Object.assign(document.body.appendChild(document.createElement('div')), { className: 'toast', role: 'status' });
  toastEl.setAttribute('aria-live', 'polite');
  toastEl.textContent = msg; toastEl.classList.add('show');
  clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('show'), 2800);
}

// ---------- confirmação (ações que gravam ou enviam)
export function ask({ title, text, yes, danger = false }) {
  const d = document.createElement('dialog');
  d.className = 'ask';
  d.innerHTML = `<form method="dialog" class="ask-box"><h2>${esc(title)}</h2><p>${esc(text)}</p>
    <div class="row-end"><button class="btn ghost" value="no">Cancelar</button><button class="btn ${danger ? 'danger' : 'primary'}" value="yes">${esc(yes)}</button></div></form>`;
  document.body.appendChild(d);
  return new Promise(res => {
    d.addEventListener('close', () => { res(d.returnValue === 'yes'); d.remove(); });
    d.addEventListener('click', e => { if (e.target === d) d.close('no'); });
    d.showModal(); d.querySelector('[value="no"]').focus();
  });
}

// ---------- painel lateral
export function drawer(html, { label, wide = false, onOpen } = {}) {
  const d = document.createElement('dialog');
  d.className = 'drawer' + (wide ? ' wide' : '');
  d.setAttribute('aria-label', label || 'Detalhe');
  d.innerHTML = `<div class="dr">${html}</div>`;
  document.body.appendChild(d);
  const close = () => { d.classList.add('closing'); setTimeout(() => d.close(), matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 140); };
  d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-close]')) close(); });
  d.addEventListener('cancel', e => { e.preventDefault(); close(); });
  d.addEventListener('close', () => d.remove());
  d.showModal(); onOpen?.(d);
  return { el: d, close };
}

// ---------- reveal discreto: uma vez por seção, sem cascata
let io;
export function reveal(root) {
  // Repintura da mesma tela (filtro, aba, página): nada de reveal nem momento de novo, só aparece.
  const again = root.dataset.seen === location.hash;
  root.dataset.seen = location.hash;
  root.classList.toggle('quiet', again);
  if (again || matchMedia('(prefers-reduced-motion: reduce)').matches) { $$('.rv', root).forEach(el => el.classList.add('in')); return; }
  io ??= new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.08 });
  $$('.rv', root).forEach(el => io.observe(el));
}

// ---------- "Mostrar mais" com fade, paginação e abas (estado guardado por chave)
const MW = new Set(), PG = {}, TB = {}, RP = {};
export const MORE_MIN = 6; // a partir de quantos itens entra o "Mostrar mais"
/** marca o item i como extra (escondido enquanto o bloco está fechado) */
export const mx = (i, n, total, min = MORE_MIN) => total >= min && i >= n ? ' data-mx' : '';
/** envolve uma lista: mostra n itens, fade embaixo e o botão. Sem efeito se total < MORE_MIN. */
export function moreBox(key, total, n, inner, min = MORE_MIN) {
  if (total < min) return inner;
  const open = MW.has(key), rest = total - n;
  return `<div class="mw ${open ? 'open' : ''}" data-mw="${key}" data-rest="${rest}"><div class="mw-body">${inner}</div>
    <button type="button" class="mw-btn" data-mw-btn aria-expanded="${open}">${open ? 'Mostrar menos' : `Mostrar mais (${rest})`}${icon('chev')}</button></div>`;
}
/** paginação: devolve a fatia da página atual e a barra "1–10 de 20 · ‹ 1 2 ›" */
export function pager(key, list, per, repaint) {
  RP['pg:' + key] = repaint;
  const pages = Math.max(1, Math.ceil(list.length / per));
  const cur = Math.min(PG[key] || 1, pages); PG[key] = cur;
  const a = (cur - 1) * per, b = Math.min(list.length, a + per);
  const bar = list.length <= per ? '' : `<nav class="pager" aria-label="Páginas" data-pgbox="${key}">
    <span class="pg-info num">${a + 1}–${b} de ${list.length}</span>
    <button class="icon-btn sm press" data-pg="${key}:${cur - 1}" ${cur === 1 ? 'disabled' : ''} aria-label="Página anterior">${icon('chevl')}</button>
    ${Array.from({ length: pages }, (_, i) => `<button class="pg press" data-pg="${key}:${i + 1}" ${i + 1 === cur ? 'aria-current="page"' : ''}>${i + 1}</button>`).join('')}
    <button class="icon-btn sm press" data-pg="${key}:${cur + 1}" ${cur === pages ? 'disabled' : ''} aria-label="Próxima página">${icon('chevr')}</button></nav>`;
  return { items: list.slice(a, b), bar };
}
export const resetPage = key => { PG[key] = 1; };
/** abas: estado por chave; a troca repinta a tela e o conteúdo entra com fade de 150ms */
export const tab = (key, def) => TB[key] ?? def;
export const setTab = (key, v) => { TB[key] = v; };
let FRESH = null;
/** classe do painel da aba: fade de 150ms só na troca de aba */
export const tabCls = key => `tabp ${FRESH === key ? 'fade' : ''}`;
// contagem que muda com um filtro rola para o novo valor (só contagens, nunca valor em reais)
const TK = new Map();
export function ticks(root = document) {
  root.querySelectorAll('[data-tick]').forEach(el => {
    const k = el.dataset.tick, v = el.textContent.trim();
    if (TK.has(k) && TK.get(k) !== v && !el.classList.contains('tick')) { el.classList.add('tick'); if (TK.get(k) !== undefined) el.dataset.dir = +v < +TK.get(k) ? 'down' : 'up'; }
    TK.set(k, v);
  });
}
export function tabBar(key, items, def, repaint) {
  RP['tb:' + key] = repaint;
  const cur = tab(key, def);
  return `<div class="tabs ptabs" role="tablist">${items.map(t => `<button role="tab" aria-selected="${cur === t.v}" tabindex="${cur === t.v ? 0 : -1}" data-tab="${key}:${t.v}">${esc(t.label)}${t.n != null ? ` <small class="num" data-tick="tb:${key}:${t.v}">${t.n}</small>` : ''}</button>`).join('')}</div>`;
}
document.addEventListener('click', e => {
  const m = e.target.closest('[data-mw-btn]');
  if (m) {
    const box = m.closest('[data-mw]'), key = box.dataset.mw, open = !box.classList.contains('open');
    box.classList.toggle('open', open); open ? MW.add(key) : MW.delete(key);
    m.setAttribute('aria-expanded', open);
    m.innerHTML = (open ? 'Mostrar menos' : `Mostrar mais (${box.dataset.rest})`) + icon('chev');
    if (!open && box.getBoundingClientRect().top < 0) box.scrollIntoView({ block: 'start' });
    e.stopPropagation(); return;
  }
  const g = e.target.closest('[data-pg]');
  if (g && !g.disabled) {
    const [key, n] = g.dataset.pg.split(':'); const dir = +n > (PG[key] || 1) ? 1 : -1; PG[key] = +n; e.stopPropagation();
    RP['pg:' + key]?.();
    const nav = document.querySelector(`[data-pgbox="${key}"]`), host = nav?.parentElement;
    const tgt = host?.querySelector('tbody') || host?.querySelector('.pcards') || (host?.classList.contains('lots') ? host : null);
    if (tgt && !matchMedia('(prefers-reduced-motion: reduce)').matches) tgt.animate([{ opacity: 0, transform: `translateX(${dir * 12}px)` }, { opacity: 1, transform: 'none' }], { duration: 200, easing: 'cubic-bezier(.2, .8, .2, 1)' });
    const box = document.querySelector(`[data-pgbox="${key}"]`)?.closest('section, .panel, .card, .glass');
    if (box && box.getBoundingClientRect().top < 0) box.scrollIntoView({ block: 'start' });
    return;
  }
  const t = e.target.closest('[data-tab]');
  if (t) { const [key, v] = t.dataset.tab.split(':'); if (TB[key] !== v) { TB[key] = v; FRESH = key; RP['tb:' + key]?.(); FRESH = null; } e.stopPropagation(); }
}, true);
document.addEventListener('keydown', e => {
  // setas trocam de aba, como num tablist
  const t = e.target.closest?.('[data-tab]'); if (!t || !['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
  const all = [...t.parentElement.querySelectorAll('[data-tab]')], i = all.indexOf(t) + (e.key === 'ArrowRight' ? 1 : -1);
  const nx = all[(i + all.length) % all.length]; nx.click();
  document.querySelector(`[data-tab="${nx.dataset.tab}"]`)?.focus();
});

// ---------- menu suspenso simples (filtros em pílula)
export function popMenu(anchor, items, onPick) {
  document.querySelector('.pmenu')?.remove();
  const m = document.createElement('div');
  m.className = 'pmenu'; m.setAttribute('role', 'menu');
  m.innerHTML = items.map(i => `<button role="menuitemradio" aria-checked="${!!i.on}" data-v="${esc(i.v)}">${i.on ? icon('check') : '<span class="ic"></span>'}${esc(i.label)}${i.n != null ? `<small>${i.n}</small>` : ''}</button>`).join('');
  document.body.appendChild(m);
  const r = anchor.getBoundingClientRect();
  m.style.left = Math.min(innerWidth - m.offsetWidth - 8, r.left) + 'px';
  m.style.top = (r.bottom + 6 + m.offsetHeight > innerHeight ? r.top - 6 - m.offsetHeight : r.bottom + 6) + 'px';
  requestAnimationFrame(() => m.classList.add('open'));
  m.querySelector('button')?.focus();
  const off = e => { if (!m.contains(e.target) && e.target !== anchor) done(); };
  const key = e => { if (e.key === 'Escape') { done(); anchor.focus(); } };
  const done = () => { m.remove(); removeEventListener('pointerdown', off, true); removeEventListener('keydown', key); };
  m.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { onPick(b.dataset.v); done(); } });
  addEventListener('pointerdown', off, true); addEventListener('keydown', key);
}


// ---------- sublinhado das abas que desliza entre a aba antiga e a nova (transform: translateX + scaleX)
const INK = new Map();
const tabKey = el => el.dataset.inkKey || el.getAttribute('aria-label') || el.querySelector('[data-tab]')?.dataset.tab.split(':')[0] || el.querySelector('[data-sx]')?.dataset.sx.split(':')[0] || 'tabs';
function placeInk(el, animate) {
  const on = el.querySelector('[aria-selected="true"]'); let ink = el.querySelector(':scope > .tab-ink');
  if (!on) { ink?.remove(); return; }
  if (!ink) { ink = document.createElement('i'); ink.className = 'tab-ink'; ink.setAttribute('aria-hidden', 'true'); el.appendChild(ink); el.classList.add('has-ink'); }
  const x = on.offsetLeft, w = on.offsetWidth, y = on.offsetTop + on.offsetHeight - 2, key = tabKey(el), prev = INK.get(key);
  const to = `translate(${x}px, ${y}px) scaleX(${w})`;
  ink.style.top = '0'; ink.style.bottom = 'auto';
  if (animate && prev && prev !== to && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    ink.classList.remove('go'); ink.style.transform = prev;
    requestAnimationFrame(() => requestAnimationFrame(() => { ink.classList.add('go'); ink.style.transform = to; }));
  } else ink.style.transform = to;
  INK.set(key, to);
}
export function inkTabs(root = document) {
  root.querySelectorAll('.tabs').forEach(el => { if (el.dataset.inked) return; el.dataset.inked = '1'; placeInk(el, true); });
}
addEventListener('resize', () => document.querySelectorAll('.tabs').forEach(el => placeInk(el, false)));
