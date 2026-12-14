# Receitas CSS/JS

Código próprio implementando os padrões das fontes. Os valores vêm das fontes; as escolhas de implementação (curvas `cubic-bezier`, nomes de vars) são (complemento).

## 0. Tokens
```css
:root {
  /* press graduado (comparativo 12/2026: Modern, oil, unslop) */
  --press-scale-icon: 0.95;       /* ícone e botão redondo ≤ 64px; DfP6EoLBtgg */
  --press-scale: 0.97;            /* botão comum */
  --press-scale-wide: 0.99;       /* card e botão largo ≥ 200px */
  --lift-scale: 1.05;             /* drag / long press */
  --dur-press: 160ms;             /* 100–160 ms; feedback em 0 ms; Dfvja0XCyIi */
  --dur-hover-in: 150ms;          /* hover: entrada; só com ponteiro fino (§15) */
  --dur-hover-out: 120ms;         /* hover: saída; nunca atrasar */
  --hover-lift: -2px;             /* um filho sobe 2px; o card fica parado */
  --hover-zoom: 1.03;             /* foto dentro de overflow: hidden */
  --dur-toggle: 100ms;            /* switch/checkbox; sobrescreve os 350 ms com bounce de ext-transitions-dev */
  --dur-overlay: 150ms;           /* tooltip, menu, dropdown, popover: 100–150 ms */
  --dur-modal: 220ms;             /* modal e dialog: 200–250 ms */
  --dur-exit: 130ms;              /* ~60% da entrada, ease-out, sem cascata (modal 220 → 130) */
  --dur-reorder: 200ms;
  --dur-icon: 300ms;
  --dur-expand: 350ms;            /* ease-out; só painel grande e card que expande */
  --dur-success: 470ms;
  --dur-hold-confirm: 2000ms;     /* segurar para confirmar: 1–2 s (HoldButton 2000); cancela ao soltar ou mover > 8px */
  --dur-nav-site: 350ms;          /* menu e navegação do site: teto */
  --dur-reveal: 700ms;            /* só o momento de vitrine; UI de trabalho ≤ 500 ms */
  --stagger-tight: 70ms;
  --stagger: 100ms;               /* só lista curta */
  --stagger-max: 7;               /* teto ~500 ms: 7 × 70 ms; o resto entra junto */
  --scale-modal: 0.96;            /* pré-escala de entrada; < 0,9 vira zoom (comparativo 12/2026: transitions-polish) */
  --scale-menu: 0.97;             /* menu, dropdown, popover */
  --scale-tooltip: 0.98;
  --shift-swap: 4px;              /* troca de texto */
  --enter-distance: 8px;          /* padrão; reveal de seção ≤ 8px */
  --shift-reveal: 12px;           /* texto revelado dentro de componente; > 40px só drawer */
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);       /* curva padrão, entrada e saída */
  --ease-in: cubic-bezier(0.55, 0, 1, 0.45);        /* só o que sai da tela inteira (complemento) */
  --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1); /* overshoot leve: só microelemento, nunca na saída */
}
@media (prefers-reduced-motion: reduce) {
  /* Zere deslocamento, escala e loops; mantenha só a opacidade em ≤ 150 ms (comparativo 12/2026: oil-motion).
     Não use `animation-duration: 1ms !important` + `transition-duration: 120ms !important` em `*`:
     o transform continua animando em 120 ms e o fade some. */
  :root { --press-scale-icon: 1; --press-scale: 1; --press-scale-wide: 1; --lift-scale: 1;
          --enter-distance: 0px; --stagger: 0ms; --stagger-tight: 0ms;
          --hover-lift: 0px; --hover-zoom: 1; --scale-modal: 1; --scale-menu: 1; --scale-tooltip: 1;
          --shift-swap: 0px; --shift-reveal: 0px; }
  *, *::before, *::after { animation-iteration-count: 1 !important; scroll-behavior: auto !important; }
}
@keyframes fade-in { from { opacity: 0; } }
```
Com reduced motion, componente com `@keyframes` de deslocamento ou escala troca a própria animação por `fade-in 150ms`
dentro do `@media` (exemplo em `micro-interactions.md` §21). Ao zerar `scale`/`translate` individuais, use `none`, não `1`.

## 1. Press / squish (0 ms no touchdown, graduado pelo tamanho)
```css
.btn { --s: var(--press-scale); transition: transform var(--dur-press) var(--ease-out); touch-action: manipulation; }
.btn--icon { --s: var(--press-scale-icon); transition-timing-function: var(--ease-spring); } /* ≤ 64px: overshoot leve */
.btn--wide, .card-press { --s: var(--press-scale-wide); }                                    /* ≥ 200px */
.btn:active, .btn.is-pressed { transform: scale(var(--s)); transition-duration: 0ms; }
```
`:active` atrasa em alguns browsers mobile; garanta com `pointerdown`:
```js
btn.addEventListener('pointerdown', () => btn.classList.add('is-pressed'));
['pointerup','pointercancel','pointerleave'].forEach(e =>
  btn.addEventListener(e, () => btn.classList.remove('is-pressed')));
```

## 2. Spring real em CSS via `linear()`
Gera a curva de um spring (massa 1) para usar como timing function. Damping ratio 0.8 ≈ overshoot pequeno (iOS); stiffness 180 / damping 20 = toasts.
```js
function springEasing({ stiffness = 180, damping = 20, mass = 1, samples = 60 } = {}) {
  const w0 = Math.sqrt(stiffness / mass), zeta = damping / (2 * Math.sqrt(stiffness * mass));
  const wd = w0 * Math.sqrt(Math.max(0, 1 - zeta * zeta));
  const x = t => zeta < 1
    ? 1 - Math.exp(-zeta * w0 * t) * (Math.cos(wd * t) + (zeta * w0 / wd) * Math.sin(wd * t))
    : 1 - Math.exp(-w0 * t) * (1 + w0 * t);
  let dur = 0; // tempo até assentar (|1-x| < 0.001 por um tempo)
  for (let t = 0, still = 0; t < 10 && still < 0.1; t += 0.001) { dur = t; still = Math.abs(1 - x(t)) < 0.001 ? still + 0.001 : 0; }
  const pts = Array.from({ length: samples + 1 }, (_, i) => +x((i / samples) * dur).toFixed(4));
  return { easing: `linear(${pts.join(', ')})`, duration: Math.round(dur * 1000) };
}
const { easing, duration } = springEasing();          // toast stack
el.animate([{ transform: 'translateY(16px)' }, { transform: 'none' }], { duration, easing });
```
Os springs do Material 3 já convertidos para este formato estão em `official-motion-guidelines.md` §2.
Springs CSS não são interrompíveis com velocidade preservada; para drag/fling use uma lib de spring (Motion/Framer Motion, react-spring) ou GSAP. (complemento)

## 3. Pull-to-refresh com resistência (dedo 100% → lista 35%)
```js
const RESIST = 0.35, TRIGGER = 72; // TRIGGER: complemento
let startY = null, offset = 0;
list.addEventListener('pointerdown', e => { if (list.scrollTop === 0) startY = e.clientY; });
list.addEventListener('pointermove', e => {
  if (startY == null) return;
  offset = Math.max(0, (e.clientY - startY) * RESIST);
  list.style.transition = 'none';
  list.style.transform = `translateY(${offset}px)`;
  indicator.classList.toggle('ready', offset >= TRIGGER);   // release cue
});
list.addEventListener('pointerup', async () => {
  if (startY == null) return; startY = null;
  list.style.transition = 'transform 400ms var(--ease-spring)';
  if (offset >= TRIGGER) { list.style.transform = `translateY(${TRIGGER}px)`; await refresh(); }
  list.style.transform = 'none'; offset = 0;
});
```
Rubber band estilo iOS (overscroll): `f(x) = (1 - 1 / (x * 0.55 / d + 1)) * d`. Com `d = 400`, puxar 200 px dá ≈ 86 px — o valor do reel De4B0UxPXIk.

## 4. Cascade / stagger (70 ms)
```css
.list > * { opacity: 0; transform: translateY(var(--enter-distance));
  animation: rise var(--dur-expand) var(--ease-out) forwards;
  animation-delay: calc(min(var(--i), var(--stagger-max)) * var(--stagger-tight)); }  /* teto ~500 ms */
/* saída sem cascata: o grupo sai junto, em --dur-exit com ease-out */
@media (prefers-reduced-motion: reduce) { .list > * { animation-duration: 150ms; } }  /* só fade, ≤ 150 ms */
@keyframes rise { to { opacity: 1; transform: none; } }
```
```js
[...list.children].forEach((el, i) => el.style.setProperty('--i', i));
```

## 5. Número rolando (dígitos 100 ms separados)
```css
.roll { display: inline-flex; height: 1em; line-height: 1em; overflow: hidden; font-variant-numeric: tabular-nums; }
.roll .col { display: flex; flex-direction: column;
  transform: translateY(calc(var(--v) * -1em));
  transition: transform 600ms var(--ease-spring) calc(var(--i) * var(--stagger)); }
```
```js
function renderRoll(el, value) {            // value: string, ex. "529"
  el.setAttribute('aria-label', value);
  const digits = [...value];
  while (el.children.length < digits.length) {
    const col = document.createElement('span'); col.className = 'col'; col.setAttribute('aria-hidden', 'true');
    col.innerHTML = '0123456789'.split('').map(d => `<span>${d}</span>`).join('');
    el.append(col);
  }
  digits.forEach((d, i) => { const c = el.children[i]; c.style.setProperty('--i', i); c.style.setProperty('--v', d); });
}
```
A curva do reel tem leve overshoot ao assentar cada dígito.

## 6. Card expand / shared element (card → página)
View Transitions (mesmo documento):
```css
.card img { view-transition-name: var(--vt); }        /* defina --vt só no card clicado */
::view-transition-group(*) { animation-duration: var(--dur-expand); animation-timing-function: var(--ease-out); }
@media (prefers-reduced-motion: reduce) { ::view-transition-group(*) { animation: none; } }
```
```js
card.style.setProperty('--vt', 'hero');
document.startViewTransition(() => renderDetail(item));   // a página de detalhe usa view-transition-name: hero
```
Fallback FLIP:
```js
function flip(el, mutate) {
  const a = el.getBoundingClientRect(); mutate(); const b = el.getBoundingClientRect();
  el.animate([{ transform: `translate(${a.left-b.left}px,${a.top-b.top}px) scale(${a.width/b.width},${a.height/b.height})`, transformOrigin: 'top left' },
              { transform: 'none', transformOrigin: 'top left' }], { duration: 350, easing: 'cubic-bezier(0.22,1,0.36,1)' });
}
```
Voltar deve fazer o inverso até a posição original do card.

## 7. Morph de botão (pílula → spinner → tick)
```css
.submit { width: 260px; height: 64px; border-radius: 999px;
  transition: width 270ms var(--ease-in-out); }
.submit.loading { width: 64px; }          /* 260 → 64 px */
.submit .tick path { stroke-dasharray: 24; stroke-dashoffset: 24; }
.submit.done .tick path { stroke-dashoffset: 0; transition: stroke-dashoffset 470ms var(--ease-in-out); }
```
(Para listas grandes prefira animar `transform: scaleX` num pseudo-elemento em vez de `width`.)

## 8. Success: círculo, depois tick (470 ms)
```css
.ok circle { stroke-dasharray: 151; stroke-dashoffset: 151; animation: draw 280ms var(--ease-in-out) forwards; }
.ok path   { stroke-dasharray: 30;  stroke-dashoffset: 30;  animation: draw 190ms var(--ease-out) 280ms forwards; }
@keyframes draw { to { stroke-dashoffset: 0; } }
```
(280 + 190 = 470 ms; a divisão é complemento.)

## 9. Toast stack (máx. 3 + fila, spring 180/20, pausa no hover, no foco e com a janela sem foco)
Comparativo 12/2026 (React Spectrum, Radix, impeccable): info 6 s, ação nunca some sozinha, `role="status"` sempre.
```html
<div class="toast-stack" role="region" aria-label="Notificações (F8)" tabindex="-1"></div>
```
```js
const LIMITS = { info: 6000, warning: 7000, error: Infinity };    // info: +1 s a cada ~120 palavras
const MAX = 3, queue = [];
addEventListener('keydown', e => { if (e.key === 'F8') stack.focus(); });
function toast(type, msg, action) {                                // action: <button> com alternativa fora do toast
  if (stack.children.length >= MAX) { queue.push([type, msg, action]); return; }  // o 4º espera; nada é apagado
  const el = Object.assign(document.createElement('div'), { className: `toast toast--${type}`, role: 'status', textContent: msg });
  el.setAttribute('aria-live', type === 'error' ? 'assertive' : 'polite');        // role="alert" só em banner inline
  const x = Object.assign(document.createElement('button'), { type: 'button', className: 'toast-close', textContent: '×' });
  x.setAttribute('aria-label', 'Fechar');
  if (action) el.append(action);
  el.append(x);
  stack.prepend(el);
  el.animate([{ transform: 'translateY(-100%)', opacity: 0 }, { transform: 'none', opacity: 1 }], springEasing({ stiffness: 180, damping: 20 }));
  const words = msg.trim().split(/\s+/).length;
  let left = action ? Infinity : type === 'info' ? LIMITS.info + Math.floor(words / 120) * 1000 : LIMITS[type];
  let t0, id; const paused = new Set();
  const run = () => { t0 = Date.now(); if (left !== Infinity) id = setTimeout(close, left); };
  const pause = why => { if (!paused.size) { clearTimeout(id); left -= Date.now() - t0; } paused.add(why); };
  const resume = why => { if (paused.delete(why) && !paused.size) run(); };
  const onBlur = () => pause('window'), onFocus = () => resume('window');
  function close() {
    clearTimeout(id); removeEventListener('blur', onBlur); removeEventListener('focus', onFocus);
    if (el.contains(document.activeElement)) stack.focus();       // o foco não se perde
    el.remove();
    if (queue.length) toast(...queue.shift());
  }
  x.onclick = close;
  el.addEventListener('mouseenter', () => pause('hover'));
  el.addEventListener('mouseleave', () => resume('hover'));
  el.addEventListener('focusin', () => pause('focus'));
  el.addEventListener('focusout', e => { if (!el.contains(e.relatedTarget)) resume('focus'); });
  addEventListener('blur', onBlur); addEventListener('focus', onFocus);
  run();
  if (!document.hasFocus()) pause('window');
}
```
```css
/* ícone + rótulo por tipo, com borda inteira ou fundo tingido; sem barra num lado só (o ext-impeccable reprova) */
.toast { border: 1px solid var(--c); background: color-mix(in oklch, var(--c) 8%, var(--surface, #fff)); }
.toast-stack { position: fixed; right: 16px; bottom: 16px; }
@media (max-width: 640px) { .toast-stack { top: 16px; bottom: auto; left: 16px; } }
```
(Para animar os toasts antigos subindo, aplique FLIP nos irmãos ao inserir.)

## 10. Drag para reordenar (lift 105%, outros 200 ms)
```css
.row { transition: transform var(--dur-reorder) var(--ease-out); }
.row.dragging { transform: scale(var(--lift-scale)); box-shadow: 0 16px 32px hsl(var(--shadow-hue, 222 60% 18%) / .10); transition: none; z-index: 1; }
/* sombra tingida (matiz do fundo, blur = 2× Y), não preta: design-direction → layers-and-trust-layout.md §4 */
```

## 11. Interrupção
Prefira `transition` (CSS reverte a partir do valor atual) a `@keyframes` para estados abre/fecha. Com WAAPI/GSAP, não espere `finished`: chame `reverse()` ou crie a nova animação a partir do estilo computado atual.

## 12. Cantos contínuos (squircle)
`border-radius` é arco circular. Aproximação: `corner-shape: squircle` (onde suportado) ou `clip-path`/máscara SVG de superellipse. Cantos concêntricos: `inner-radius = outer-radius - padding` (36 − 12 = 24).
Reforço da rodada 10A: **@metic.studio_official** (`DgHo3AxIw75`) explica o porquê — o `border-radius` "cola uma reta num círculo" e a curvatura salta de 0 para 1/R; a Apple usa cantos contínuos **G²** (superelipse). Cheat sheet do reel: **Figma → Corner Smoothing 60%**; CSS → `border-radius: 32px; corner-shape: squircle;` (mantenha o `border-radius` como fallback onde `corner-shape` não existe — complemento). A fórmula concêntrica aparece de novo em @fabianocarvalhojr (`Df5pCOhmYuP`, "raio concêntrico"), @wejustclick.me (`DfzcornCO73`: 24 − 8 = 16) e @uiuxaadi (`DfkIW6XFJYu`).
```css
.card  { --r: 24px; --pad: 8px; border-radius: var(--r); corner-shape: squircle; padding: var(--pad); }
.card > .inner { border-radius: calc(var(--r) - var(--pad)); corner-shape: squircle; }
```

## 13. Reduce Motion de verdade (regras Apple + Motion for React)
Regras da Apple HIG (Accessibility) e da doc do Motion; detalhes em `official-motion-guidelines.md` §1.1 e §5.

**Motion for React: obrigatório.** `MotionConfig reducedMotion` tem padrão `"never"` (ignora a preferência do sistema). Envolva a raiz:
```jsx
import { MotionConfig } from "motion/react";   // exige React 18.2+
export function App({ children }) {
  return (
    <MotionConfig
      reducedMotion="user"                                        // desliga transform/layout, mantém opacity e cor
      transition={{ type: "spring", bounce: 0.2, visualDuration: 0.35 }}  // bounce 0,2 = ζ 0,8 = spring "UI"
    >
      {children}
    </MotionConfig>
  );
}
```
O `transition` na raiz é obrigatório também: sem ele, o spring padrão do Motion em x/y (stiffness 500, damping 25,
ζ ≈ 0,56) dá ~12% de overshoot, 8 vezes o nosso (comparativo 12/2026: motion `default-transitions.ts`).
Onde precisar de lógica própria (complemento):
```jsx
const reduce = useReducedMotion();
const enter = reduce ? { opacity: 1 } : { opacity: 1, y: 0 };                 // x/y/z → fade
const spring = reduce ? { type: "spring", bounce: 0 }                           // spring mais firme, sem bounce
                      : { type: "spring", visualDuration: 0.35, bounce: 0.2 };
// sem filter: blur() animado, sem scale de profundidade, sem autoplay/parallax
```
**CSS:** além do §0, nada de `filter: blur()` animado, `translateZ`/`perspective` ou zoom de fundo dentro de `prefers-reduced-motion: reduce`; drag/swipe continua 1:1 com o dedo, mas sem inércia nem rubber band (complemento).
**GSAP:** no ramo reduzido, `autoAlpha` em 0,15 s, sem `x`/`y`/`scale`. Não use o `duration: 0` de `ext-gsap-core`
(comparativo 12/2026):
```js
const mm = gsap.matchMedia();
mm.add({ reduce: "(prefers-reduced-motion: reduce)", full: "(prefers-reduced-motion: no-preference)" }, ({ conditions }) => {
  if (conditions.reduce) gsap.from(".reveal", { autoAlpha: 0, duration: 0.15 });           // só opacidade
  else gsap.from(".reveal", { autoAlpha: 0, y: 8, duration: 0.4, ease: "power4.out", stagger: 0.07 });
});
```

## 14. Ajustes finos de CSS (rodada 10A: `Df5pCOhmYuP` @fabianocarvalhojr, `Deq_kvJBI3g` @designmotionhq)
Itens da legenda "10 ajustes finos de design"; valores entre parênteses são complemento.
```css
/* número grande em card: 1 linha, dígitos de largura fixa, teto ~30px no celular de 375px (Deq_kvJBI3g, "FIX 2 · BIG NUMBERS") */
.kpi-value { white-space: nowrap; font-variant-numeric: tabular-nums; font-size: clamp(22px, 7vw, 30px); }
/* altura de tela no celular: dvh no lugar de 100vh (a barra do navegador não corta o rodapé) */
.screen { min-height: 100dvh; }
/* borda com transparência em vez de hex sólido: funciona sobre qualquer superfície */
.card { border: 1px solid rgb(0 0 0 / .08); }
/* degradê sem "cinza no meio": interpolar em OKLCH (De16ULetFoR, Df5pCOhmYuP) */
.hero { background: linear-gradient(in oklch 90deg, oklch(70% .2 30), oklch(70% .2 250)); }
/* foto de produto com fundo branco sobre superfície clara */
.product img { mix-blend-mode: multiply; }
/* carrossel com máscara nas bordas (o próximo item "some" em vez de ser cortado seco) */
.carousel { mask-image: linear-gradient(90deg, transparent, #000 24px, #000 calc(100% - 24px), transparent); }
```
Outros itens da mesma lista, sem código: espessura do traço do ícone combinando com o peso da fonte; desfoque curto na troca de ícone (SKILL regra 10); superfícies **mais claras** para elevar no modo escuro (igual a `ux-patterns` → `typography-and-touch.md` §4).

## 15. Hover, superfície, loop e teclado (comparativo 12/2026)
Regras em `micro-interactions.md` §22–24 e `animation-profiles.md` ("Valem em qualquer perfil").

**Guard de hover:** o card fica parado e o filho se move; entrada 150 ms, saída 120 ms, sem atraso na saída.
```css
.card__surface { transition: transform var(--dur-hover-out) var(--ease-out); }   /* saída: estado base */
.card__media img { transition: transform var(--dur-hover-out) var(--ease-out); }
@media (hover: hover) and (pointer: fine) {
  .card:hover .card__surface { transform: translateY(var(--hover-lift)); transition-duration: var(--dur-hover-in); }
  .card:hover .card__media img { transform: scale(var(--hover-zoom)); transition-duration: var(--dur-hover-in); }
}
.card__media { overflow: hidden; }
```
A media query falha em notebook com toque e iPad com trackpad; no React, `useHover` do React Aria (`pointerType === 'mouse'`).
Atraso de intenção, se houver, só dentro do `:hover` (`transition-delay`), nunca no estado base.

**Superfície com pré-escala e origem:** entra do lado do gatilho. `data-side` é o lado em que a superfície abriu
(Radix e Floating UI expõem algo assim).
```css
.menu    { --s: var(--scale-menu);    --d: var(--enter-distance); --t: var(--dur-overlay); }
.tooltip { --s: var(--scale-tooltip); --d: var(--shift-swap);     --t: var(--dur-overlay); }
.modal   { --s: var(--scale-modal);   --d: 0px;                   --t: var(--dur-modal); transform-origin: center; }
.menu, .tooltip, .modal {
  opacity: 0; transform: translate(var(--x, 0), var(--y, 0)) scale(var(--s));
  transition: opacity var(--dur-exit) var(--ease-out), transform var(--dur-exit) var(--ease-out);
}
[data-side="bottom"] { --y: calc(var(--d) * -1); transform-origin: top; }    /* abaixo do gatilho: desce */
[data-side="top"]    { --y: var(--d);            transform-origin: bottom; } /* acima: sobe */
[data-side="right"]  { --x: calc(var(--d) * -1); transform-origin: left; }
[data-side="left"]   { --x: var(--d);            transform-origin: right; }
.is-open { opacity: 1; transform: none; transition-duration: var(--t); }
```
Para alinhar ao canto do botão, combine (`transform-origin: top left`). Sem blur aqui: blur de 2–3px só em troca de
conteúdo, nunca em fade simples nem em troca de tema.

**Botão de pausa e loop que para:** loop > 5 s com botão (≥ 32px, WCAG 2.2.2); para no foco e no hover
(carrossel, faixa de logos), fora da tela e com a aba oculta; parado com reduced motion.
```html
<div class="marquee" data-loop>
  <button class="loop-toggle" type="button" aria-pressed="false">Pausar</button>
  <div class="marquee__track">…</div>
</div>
```
```css
.marquee__track { animation: marquee 30s linear infinite; }
.marquee[data-paused] .marquee__track,
.marquee:hover .marquee__track, .marquee:focus-within .marquee__track { animation-play-state: paused; }
@media (prefers-reduced-motion: reduce) { .marquee__track { animation: none; } }
.loop-toggle { min-width: 32px; min-height: 32px; }   /* no toque, o alvo de ux-patterns (44pt/48dp) */
```
```js
document.querySelectorAll('[data-loop]').forEach(el => {
  let user = false, visible = true;
  const btn = el.querySelector('.loop-toggle');
  const sync = () => el.toggleAttribute('data-paused', user || !visible || document.hidden);
  btn.addEventListener('click', () => {
    user = !user; btn.setAttribute('aria-pressed', user); btn.textContent = user ? 'Continuar' : 'Pausar'; sync();
  });
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); }).observe(el);   // fora da tela
  document.addEventListener('visibilitychange', sync);                                       // aba oculta
});
```
Em WebGL, o mesmo `sync` para o `requestAnimationFrame`, e `renderer.setPixelRatio(Math.min(devicePixelRatio, 2))`.

**Press no `keydown`:** Enter e Espaço dão o mesmo press do §1.
```js
const KEYS = ['Enter', ' '];
btn.addEventListener('keydown', e => { if (KEYS.includes(e.key) && !e.repeat) btn.classList.add('is-pressed'); });
['keyup', 'blur'].forEach(t => btn.addEventListener(t, () => btn.classList.remove('is-pressed')));
```
No Motion, `whileTap` já responde a Enter e torna o elemento focável. Em `<div role="button">`, o clique pelo teclado é
com você (complemento).

## 16. Entrada sem JS, clip-path, gesto e performance (rodada 17; `emil-design-eng`, MIT, trechos traduzidos)

Os números de duração aqui são os da skill (tokens de `SKILL.md`); os do Emil ficam como exemplo.

**Entrada com `@starting-style`** (substitui o `useEffect(() => setMounted(true))`):
```css
.toast {
  opacity: 1; transform: translateY(0);
  transition: opacity var(--dur-overlay) var(--ease-out), transform var(--dur-overlay) var(--ease-out);
  @starting-style { opacity: 0; transform: translateY(8px); }
}
```
Sem suporte no navegador-alvo, use o padrão antigo com `data-mounted`.

**Clip-path como ferramenta**
- **Aba com troca de cor perfeita**: duplique a lista de abas, estilize a cópia como ativa e recorte a cópia com
  `clip-path: inset()` para mostrar só a aba ativa; anime o recorte na troca. Fica melhor que animar a cor de cada aba.
- **Segurar para excluir**: camada colorida de `clip-path: inset(0 100% 0 0)` → `inset(0 0 0 0)` em ~2 s linear no
  `:active`; ao soltar, volta em ~200 ms ease-out; botão com press de 0,97.
- **Revelar imagem no scroll**: `inset(0 0 100% 0)` → `inset(0 0 0 0)` uma vez ao entrar na tela (conta como o momento
  da página se for expressivo; o reveal discreto continua sendo opacidade + ≤ 8px).
- **Slider de comparação**: duas imagens sobrepostas; a de cima com `clip-path: inset(0 50% 0 0)` e o inset direito
  seguindo o arrasto. Sem elemento extra.

**Gesto e arrasto**
- **Dispensar pela velocidade**: dispense se passou da distância **ou** se `|deslocamento| / tempo > 0,11 px/ms`. Um
  flick rápido basta.
  ```js
  const v = Math.abs(dy) / (performance.now() - dragStart);
  if (Math.abs(dy) >= LIMIAR || v > 0.11) dismiss();
  ```
- **Amortecimento no limite**: além da borda, o elemento anda cada vez menos (atrito), em vez de parar numa parede.
- **`setPointerCapture`** quando o arrasto começa, para continuar mesmo se o ponteiro sair do elemento.
- **Um dedo só**: ignore toques extras depois que o arrasto começou (trocar de dedo faz o elemento pular).

**Performance**
- Variável CSS mudada no pai recalcula o estilo de **todos os filhos**: num drawer com muitos itens, escreva
  `transform` direto no elemento, não `--swipe-amount` no container.
- Motion (Framer) **antes da 14.2**: `x`/`y`/`scale` rodam na thread principal; use a string `transform`. Em qualquer
  versão, `layout`/`layoutId`, `onUpdate`, inércia e valores dirigidos por frame rodam na thread principal.
- Animação predeterminada (abre/fecha, aba) em **CSS** (`transform`/`opacity` no compositor) não perde quadros enquanto a
  página carrega; JS fica para o que é dinâmico e interrompível. Blur abaixo de 20px (caro no Safari).
- Para conferir se cada animação aguenta ser interrompida no meio, use `ext-emil-interrupt-ui`.
