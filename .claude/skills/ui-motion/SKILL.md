---
name: ui-motion
description: 'Projeta e implementa micro-interações e motion de UI com valores concretos: press graduado (95–99%), pull-to-refresh (35%), números rolando, ícones que morfam, toasts, drag-and-drop, loaders, card→página, pílula de navegação, durações, easing, springs, um momento animado por página, motion de site e de redes (reel, logo, carrossel), bibliotecas animadas e comparação com Apple HIG, Material 3, Carbon e Atlassian. Use quando o pedido falar em "animar", "micro-interação", "app mais fluido/premium", "spring", "easing", "quanto tempo deve durar a animação", "loader/skeleton", "pull to refresh", "toast", "drag and drop", "transição de página", "scroll reveal", "um momento animado", "biblioteca de componentes", "ícone animado", "polish de motion", "React Bits", "reel", "carrossel", "animar logo", "Material 3 motion", "Carbon", "Apple HIG motion", "Reduce Motion", "MotionConfig" ou "por que o iPhone parece tão suave".'
---

# UI Motion

Motion é metade de como uma interface "parece". Apps premium não são mais rápidos — **se movem melhor**: respondem no toque, usam springs, nunca cortam, e tudo vem de algum lugar.

## Quando usar
- Adicionar ou revisar animações/estados de componentes (botões, listas, ícones, toasts, uploads, loaders).
- Escolher duração, easing ou parâmetros de spring.
- Transições entre telas/rotas, menus, modais.
- "Polish pass" final de um app ou site.
- Reels, vídeo de produto/demo de site, logo animado, carrossel educativo e filme de lançamento com formatos, zona segura 9:16, tamanho do tipo e LUFS (`references/motion-for-social-video.md`, §8).

## Regras centrais (com números das fontes)
1. **Responda no touchdown, 0 ms.** Feedback no `pointerdown`, nunca no release (o "sem" do reel tinha 120 ms de atraso). O press dura **100–160 ms**, mas começa em 0 ms (comparativo 12/2026: antd, Spectrum). **Vale também pelo teclado:** Enter e Espaço no elemento focado dão o mesmo press (`micro-interactions.md` §24; comparativo 12/2026: motion). **Atalho global** (⌘K, toggle por tecla, navegação por setas) **não anima**: a ação acontece na hora (rodada 17, R1, `emil-design-eng`).
2. **Press graduado pelo tamanho.** **0,95** em ícone e botão redondo ≤ 64px; **0,97** em botão comum; **0,99** em card e botão largo (≥ 200px). Volta para `1` em 100–160 ms; o leve overshoot fica só no microelemento. Card largo a 95% "afunda" demais (comparativo 12/2026: Modern, oil, unslop, taste).
3. **Ease-out por padrão; spring onde há física.** Curva padrão: `cubic-bezier(0.22, 1, 0.36, 1)` (`--ease-out`). Spring na **soltura de gesto com velocidade**, no **microelemento com bounce** (press, badge, check) e na **interrupção**. **Overshoot proporcional à área:** painel e tela ≤ 1–2%; badge e check até ~10%; **nunca na saída**. Referência iOS: damping ~0.8, overshoot ~1.5%. Pilha de toasts: **damping 20, stiffness 180** (comparativo 12/2026: oil, unslop, impeccable, transitions-polish).
4. **Toda animação é interrompível.** Se o usuário fecha um painel no meio da abertura, ele inverte de onde está — nunca espere 180 ms terminar.
5. **Resistência na borda.** Pull-to-refresh: dedo 100%, lista **35%**. Rubber band iOS: puxão de **200 px estica 86 px** e volta com spring.
6. **Momentum.** Flick continua deslizando (~**1000 px**, decaimento 0.998/ms) depois que o dedo sai. Sheet, toast e card dispensam pela **velocidade** (> 0,11 px/ms) ou pela distância, o que vier primeiro (`css-recipes.md` §16).
7. **Durações** (theglidestudio): **press ≈ 160 ms** ("um piscar"), **reveal < 1 s (~700 ms)**, **cena completa ≈ 1,2 s**. 2,4 s = lento demais; 0,1 s = rápido demais, você não vê de onde veio. Reveal e cena valem só no momento de vitrine; **UI de trabalho fica ≤ 500 ms** (comparativo 12/2026: plugin87).
8. **Ease-out para entradas/expansões**: rápido no começo, devagar no fim. Card expand = **ease-out 350 ms**.
9. **Cascade, não dump.** Stagger de **70 ms** (linhas de lista, dígitos OTP, emojis); **100 ms** só em lista curta (dígitos rolando, estrelas, ações de speed dial). **Teto total de ~500 ms**: depois disso, o resto entra junto. **A saída não tem cascata**: o grupo sai junto (comparativo 12/2026: antd, transitions-polish, oil).
10. **Morph, não swap.** Ícones e botões mudam de forma (play→pause 300 ms; botão 260→64 px virando spinner em 270 ms; Dynamic Island cresce da pílula). Nada "pisca" para outro desenho. Quando não dá para morfar, troque o ícone com **desfoque curto + fade** (@fabianocarvalhojr `Df5pCOhmYuP`, rodada 10A).
11. **Nada aparece do nada.** Card vira a página e volta exatamente para onde estava; menus nascem do botão que os abriu.
12. **Percepção > velocidade real.** Skeleton em vez de tela vazia, UI otimista (mostre sucesso já), barra de progresso que começa rápida e desacelera.
13. **Respeite `prefers-reduced-motion`.** Troque deslocamentos/escala/bounce por fade curto (≤150 ms) ou corte; mantenha o feedback de estado (cor, ícone, texto) (complemento). Regras da Apple HIG: springs mais firmes (menos bounce), animação segue o gesto, nada de profundidade (z), x/y/z vira fade, sem blur entrando/saindo. Com Motion for React, **`<MotionConfig reducedMotion="user">` na raiz é obrigatório** (o padrão é `"never"`), com `transition={{ type: "spring", bounce: 0.2, visualDuration: 0.35 }}` (o spring padrão do Motion tem ~12% de overshoot). Ver `references/official-motion-guidelines.md` §1.1 e §5.
14. **Título primeiro.** Nunca deixe a tela em branco: "2 s em branco parecem uma hora". O título aparece no primeiro paint e o resto entra em cascata (theglidestudio, Dfy7ig_B-FL).
15. **Texto de reel: ≤ 6 palavras, grande, 1,2 s na tela**; se não dá para ler duas vezes, está rápido. **Logo: ~1 s**, e o tipo de movimento é a personalidade (linha lenta = calmo, encaixe rápido = rápido, crescer de um ponto = amigável) (theglidestudio, DfxpIbfP-SB, Dfzkwu3hSj5).
16. Anime só `transform` e `opacity` sempre que possível; evite animar `width/height/top` em listas grandes. (complemento)
17. **Um momento animado por página/tela** (perfil **Médio**, o padrão). A quantidade de animação segue o **perfil** (Baixo / Médio / Alto / Muito alto) escolhido para cada grupo de tela, **Vitrine** e **Trabalho**, sem nível proibido; sem escolha, vale o sugerido do segmento (FIN/JUR/SAU Baixo/Baixo, CRM Médio/Médio, PUB/MPE Alto/Médio) (`references/animation-profiles.md`). No Médio: Hero **ou** CTA, não os dois; "se tudo mexe, nada é especial" (@noahelhadedy, 2 posts). Feedback funcional (press, hover, sucesso) não conta (complemento). **Também não contam:** o **reveal discreto nas seções-chave**, com entrada que varia conforme o conteúdo (opacidade + deslocamento **≤ 8px**, **≤ 400 ms**, uma vez, **sem stagger/cascata**) e a transição de navegação padrão (fade/slide). **Conta:** cascata (stagger 70–100 ms) em galeria, que só entra se for **o** momento da página, e transição de navegação **expressiva** (shared element, morph, card→página). Decisão do usuário; supera o veto de fade-in no scroll do `design-taste-frontend`, do `frontend-design` (Anthropic) e do `ext-impeccable`. Ao pedir motion de site ao Claude: visuais + cores da marca + descrição do movimento, **um efeito por vez**, testar em desktop e mobile (@mobileeditingclub). Detalhes em `references/scroll-and-screen-transitions.md` §5–6.
18. **Indicador viaja, não pisca.** A pílula do item ativo desliza até o item clicado (GSAP `power3.out`, Code & Chill) em 250–350 ms e a tela troca com transição curta (`references/micro-interactions.md` §13). Menu e navegação do site: **≤ 350 ms** (comparativo 12/2026: oil, taste).
19. **Faixa e frequência** (rodada 10A, @samro_ai `DgI3UF_k_-G`, "19 regras de animação"): a maior parte do motion de componente fica em **100–500 ms** (NN/g) e a resposta chega em **≤ 400 ms** (Doherty); ação repetida **~100×/dia não anima** (Emil Kowalski), só muda de estado. Os tokens desta skill já caem na faixa; `--dur-reveal` (700 ms) e `--dur-scene` (1,2 s) ficam acima porque são de reveal de site e troca de cena, não de componente: **valem os tokens** (heurística × token da skill). Detalhes em `micro-interactions.md` §14.
20. **Motion segue o visitante** (@theglidestudio `DgEyy8nRybB`, "Follow, don't lead"): o efeito ligado ao scroll avança com o polegar e **para quando ele para**. Reforça "sem scroll-jacking" (`scroll-and-screen-transitions.md` §2).
21. **Texto animado < 1 s** (@ale.uiux `DgQYY6OpZMB`): typewriter (notas, busca), word stream (resposta de IA), scramble (senha, código), retype (hero), typing dots (chat), letter rise (boas-vindas). Escolha 1 pelo contexto (`micro-interactions.md` §17).
22. **Hover só com ponteiro fino:** entrada **150 ms**, saída **120 ms**, nunca atrase o hover-out. O card fica parado e um filho sobe **2px** (foto: zoom **1,03**), para não tremer na borda (`micro-interactions.md` §22; comparativo 12/2026: taste, impeccable, transitions.dev, React Aria).
23. **Superfície nasce do gatilho:** pré-escala modal **0,96**, menu **0,97**, tooltip **0,98** (abaixo de 0,9 vira zoom), deslocamento de **4, 8 ou 12px** a partir do lado do gatilho, com `transform-origin` nele. Blur só de 2–3px e nunca em fade simples nem em troca de tema (`micro-interactions.md` §23; comparativo 12/2026: transitions-polish, shadcn, antd).
24. **Loop com mais de 5 s tem botão de pausa** (WCAG 2.2.2). Carrossel e faixa de logos param no foco e no hover; todo loop para fora da tela e com a aba oculta (`animation-profiles.md`, "Valem em qualquer perfil").
25. **Motion também pelo teclado:** reordenar com Espaço, setas, Home/End e Esc; ação irreversível pode pedir **segurar para confirmar** (1–2 s). Detalhes em `micro-interactions.md` §24.

## Tokens de motion recomendados

| Token | Valor | Origem |
|---|---|---|
| `--press-scale-icon` | 0.95 (ícone e botão redondo ≤ 64px) | DfP6EoLBtgg |
| `--press-scale` | 0.97 (botão comum) | comparativo 12/2026: Modern, oil, unslop |
| `--press-scale-wide` | 0.99 (card e botão largo ≥ 200px) | comparativo 12/2026: Modern |
| `--lift-scale` (drag/long press) | 1.05 | DfP6EoLBtgg, DfWjKQPhUbn |
| `--dur-press` | 100–160 ms (início do feedback: 0 ms) | Dfvja0XCyIi, De4B0UxPXIk; antd, Spectrum |
| `--dur-hover-in` / `--dur-hover-out` | 150 ms / 120 ms; só com `(hover: hover) and (pointer: fine)`; nunca atrasar o hover-out | comparativo 12/2026: taste, transitions.dev |
| `--hover-lift` / `--hover-zoom` | 2px (um filho sobe, o card fica parado) / 1,03 (foto) | comparativo 12/2026: taste, impeccable |
| `--dur-toggle` (switch, checkbox) | 100 ms ease-out; sobrescreve os 350 ms com bounce de `ext-transitions-dev` | DgR4kPmCYbk |
| `--dur-overlay` (tooltip, menu, dropdown, popover) | 100–150 ms | comparativo 12/2026: antd, shadcn |
| `--dur-modal` (modal, dialog) | 200–250 ms | comparativo 12/2026: antd, shadcn, transitions.dev; §19 mediu 120–200 |
| `--scale-modal` / `--scale-menu` / `--scale-tooltip` | 0.96 / 0.97 / 0.98 de pré-escala na entrada; abaixo de 0,9 vira zoom; `transform-origin` no gatilho | comparativo 12/2026: transitions-polish |
| `--shift-swap` / `--enter-distance` / `--shift-reveal` | 4px (troca de texto) / 8px (padrão) / 12px (texto revelado no componente; reveal de seção fica ≤ 8px), a partir do lado do gatilho; > 40px só em drawer. Blur 2–3px, nunca em fade simples nem em troca de tema | comparativo 12/2026: transitions-polish, shadcn |
| `--dur-reorder` (outros abrem espaço) | 200 ms | DfP6EoLBtgg (tela) |
| `--dur-morph-icon` | 300–400 ms | DfVOGNnzR_D |
| `--dur-expand` | 350 ms ease-out, só painel grande e card que expande | DfP6EoLBtgg |
| `--dur-exit` (fechar painel, sheet, modal) | ~60% da entrada, **ease-out**; ease-in só no que sai da tela inteira; **sem cascata** e sem overshoot | DgR4kPmCYbk; comparativo 12/2026: transitions.dev, Modern, antd |
| `--dur-success` (círculo → tick) | 470 ms | DfP6EoLBtgg, DfZkZZ4hkuV |
| `--dur-hold-confirm` (segurar para confirmar) | 1–2 s com progresso visível; cancela ao soltar ou mover > 8px. Long press (400–500 ms) é outra coisa | comparativo 12/2026: motion, React Bits |
| teto de UI de trabalho | **≤ 500 ms** | comparativo 12/2026: plugin87 |
| `--dur-nav-site` (menu e navegação do site) | ≤ 350 ms | comparativo 12/2026: oil, taste |
| `--dur-reveal` | ~700 ms (sempre < 1 s), só no momento de vitrine | Dfvja0XCyIi |
| `--dur-scene` | ~1,2 s, só no momento de vitrine | Dfvja0XCyIi |
| `--stagger-tight` / `--stagger` | 70 ms / 100 ms (100 só em lista curta); **teto total ~500 ms**, depois o resto entra junto | DfTr-mwhZT3, DfZkZZ4hkuV, DfP6EoLBtgg; comparativo 12/2026 |
| `--pull-resistance` | 0.35 | DfP6EoLBtgg |
| spring "UI" | damping ratio 0.8 (~1.5% overshoot); só em gesto, microelemento e interrupção | De4B0UxPXIk |
| overshoot | proporcional à área: painel e tela ≤ 1–2%; badge e check até ~10%; nunca na saída | comparativo 12/2026: oil, transitions-polish |
| Motion (lib), raiz | `<MotionConfig reducedMotion="user" transition={{ type: "spring", bounce: 0.2, visualDuration: 0.35 }}>`: o spring padrão do Motion em x/y (500/25, ζ ≈ 0,56) tem ~12% de overshoot | comparativo 12/2026: motion |
| spring "stack/toast" | stiffness 180, damping 20 | DXRpZTTMr9a |
| toast timeout | info **6 s** (mínimo 5 s; +1 s a cada ~120 palavras) · aviso 7 s · erro até reconhecer · **com ação nunca some sozinho**; pausa no hover, no `focusin` e com a janela sem foco | DXRpZTTMr9a; comparativo 12/2026: React Spectrum, Radix |
| `--dur-reel-text` | 1,2 s por tela de texto (≤ 6 palavras) | DfxpIbfP-SB |
| `--dur-logo` | ~1,0 s | Dfzkwu3hSj5 |

Esses tokens têm prioridade sobre os de sistemas oficiais; a comparação com Material 3, Carbon e Atlassian (quase todos caem dentro das faixas oficiais; press e reveal divergem) está em `references/official-motion-guidelines.md` §7.

Curvas CSS equivalentes (complemento): ease-out `cubic-bezier(0.22, 1, 0.36, 1)` (**curva padrão**, entrada e saída de UI); ease-in-out para flips `cubic-bezier(0.65, 0, 0.35, 1)`; spring com overshoot leve `cubic-bezier(0.34, 1.56, 0.64, 1)` ou `linear()` gerado (ver `references/css-recipes.md`).

## Workflow
1. **Inventarie os momentos**: toque, mudança de estado, entrada/saída, espera, navegação, erro/sucesso.
2. **Para cada um, escolha o padrão** em `references/micro-interactions.md` (ou loaders/refresh/transições) e **copie os valores** — não invente durações.
3. **Defina tokens** (`:root` CSS vars ou objeto JS) e use-os em todo lugar.
4. **Implemente** com os snippets de `references/css-recipes.md`; para coreografia complexa use GSAP.
5. **Garanta interrupção** (transitions CSS ou springs que partem do valor atual) e **reduced-motion** (React + Motion: `<MotionConfig reducedMotion="user">`; `css-recipes.md` §13).
6. **Verifique no browser** a 1× e em câmera lenta (DevTools → Animations a 25%, como os reels mostram "¼ speed").

## Quando abrir cada reference
- `references/micro-interactions.md` — catálogo completo (~45 interações: botões, listas, ícones, formulários, toasts, drag/upload, detalhes iOS, tab bar líquida, foco em dashboard) com valores e porquê; §14–18 (rodada 10A): 19 regras de animação, os **42 nomes do "ABC of UI"** como checklist de inventário, linhas arrastáveis, texto animado e componentes "com física" (The Kitchen); §22–24: hover, entrada de superfícies (escala, distância, blur) e motion pelo teclado (press, reordenar, segurar para confirmar). Abra ao implementar qualquer componente específico.
- `references/loaders-and-refresh.md` — 8 loaders, 3 truques de percepção, 8 formas de atualizar página, regras de upload. Abra para estados de espera/feed.
- `references/page-transitions-and-timing.md` — motion spec para medir uma referência antes de recriar; durações, easing vs spring, shared element card→página, menus, side menu, large title. Abra para navegação ou dúvidas de "quanto tempo".
- `references/animation-profiles.md` — **perfis de animação** Baixo / Médio / Alto / Muito alto (o que cada um libera, grupos Vitrine e Trabalho, perfil sugerido por segmento para cada grupo, o que vale em todos). Abra quando o usuário escolher um perfil ou pedir "mais/menos animação".
- `references/scroll-and-screen-transitions.md` — **diretriz do usuário**: scroll e transição de telas para dar vida aos componentes, *avaliando onde faz sentido*. Tem tabela onde sim/onde não, checklist de decisão, implementação (CSS `animation-timeline`, View Transitions, ScrollTrigger), a regra de **um momento animado por página** (§5) e os **5 padrões de motion de site** com o fluxo para pedir ao Claude (§6). Abra sempre que o pedido envolver scroll, reveal, parallax, header que encolhe, troca de tela ou "animar o site".
- `references/motion-for-social-video.md` — texto de reel, logo animado, título primeiro em vídeo de site, scroll-storytelling (RWB Porsche), carrossel educativo (capa com promessa numerada, 1 ideia por slide, CTA), reel de "fixes" e reel de demo com cursor e código. Abra para qualquer motion de marketing/redes sociais.
- `references/css-recipes.md` — snippets CSS/JS prontos (§16: `@starting-style`, clip-path, dispensa por velocidade, performance; press, spring `linear()`, pull-to-refresh, stagger, rolling number, View Transitions, FLIP, toast stack, reduced-motion; §15: guard de hover, superfície com pré-escala e origem, botão de pausa de loop e press no `keydown`).
- `references/react-bits.md` — componentes React animados prontos (React Bits) mapeados para cada padrão desta skill, com comando de instalação, dependências e regras (ajustar valores, WebGL ≤ 1 por página); no fim, **outras bibliotecas** (Bencho, BoardUI, Transitions.dev, Beautiful UI, Skiper UI, Kokonut UI, Cult UI, Animata…), o teste **vazio/carregando/erro/texto longo** antes de adotar e curadorias de ícones e skills de motion. Abra quando o padrão já existir pronto ou o pedido for "qual biblioteca de componentes usar".
- `references/official-motion-guidelines.md` — **Apple HIG** (princípios; não publica ms/curvas; regras de Reduce Motion), **Material 3 Expressive** (springs desde maio/2025, tabela web cubic-bezier + duração, legado não mantido), **Carbon** (70–700 ms, productive/expressive), **Atlassian** (50–150/150–400 ms), **Motion for React** (React 18.2+, defaults, `reducedMotion` padrão `"never"`), GSAP/Lottie, e tabela **tokens da skill × oficiais** (onde batem e divergem, sem mudar os tokens). Abra quando pedirem "o que o Material/Carbon/Apple diz", para calibrar algo que a skill não cobre (saídas, hover) ou para justificar um valor.
- `references/visual-index.md` — qual imagem mostra o quê, e no fim a tabela **Perfis avaliados** (ativo?, nota, o que aproveitar).

## Imagens (`assets/visual-refs/*.jpg`)
Folhas de contato 4×3 dos reels, mais 6 prints únicos (`<ID>_<n>.jpg`: scroll-storytelling, carrossel, motion de site e bibliotecas). **Custam contexto: abra só quando precisar de exemplo visual** (ex.: ver o formato da curva de uma interação, o layout de um toast stack, o antes/depois de um detalhe iOS). Consulte `references/visual-index.md` para escolher **uma** imagem.

## Prioridade entre skills (quando as regras conflitam)

Ordem completa, da mais forte para a mais fraca: **skill de app específico** (ex.: `projetos/marca-pessoal-app/`, copiada para `.claude/skills/` na repo do app) > **skill de SEGMENTO** (`segmento-financeiro`, `segmento-crm`, `segmento-publicidade`, `segmento-marca-pessoal`, `segmento-saude`, `segmento-juridico`) > **plataforma** (`website-ui`, `desktop-app-ui`, `mobile-app-ui`) > **tema** (`design-direction`, `ui-motion`, `ux-patterns`, `dashboard-ui`) > **terceiros** (`ext-*`).
Se o projeto é de um setor, abra primeiro a skill `segmento-*` correspondente.

1. **Valores e decisões de design** (números, quantidade de animação, cor, sombra, tipografia) vêm das **skills do projeto** (app específico → segmento → plataforma → tema, nessa ordem): `website-ui`, `desktop-app-ui`, `mobile-app-ui`, `design-direction`, `ui-motion`, `ux-patterns`, `dashboard-ui`.
2. **Skills de terceiros** (`design-taste-frontend`, `impeccable`, `transitions-*`, `gsap-*`, `playwright-cli`, `extract-design`, `emil-*`) servem para **implementação**: código pronto, APIs, checkers e verificação no browser. Use o código delas, mas com os valores do item 1. Vale o mesmo para qualquer skill de terceiros instalada depois (ex.: skills `expo`, ECC, `karpathy-guidelines`, `mattpocock/skills`). O plugin opcional **ECC** instala só as skills de acessibilidade (`ext-ecc-accessibility`, `ext-ecc-frontend-a11y`): as regras de acessibilidade delas **somam-se** às nossas e, em conflito de número, vale o mais acessível/rigoroso. Regras de **código** de terceiros ("mínimo que resolve", "sem feature não pedida", mudança cirúrgica) valem para a estrutura do código; os estados (vazio, carregando, erro), a acessibilidade e o `prefers-reduced-motion` que as skills do projeto exigem **fazem parte do pedido de UI**, não são feature extra.
3. Se o checker ou a regra de uma skill de terceiros reprovar algo que segue o item 1, **siga o item 1** e diga ao usuário qual regra externa foi ignorada e por quê.
4. Na plataforma, vale a skill da plataforma (`website-ui`, `desktop-app-ui` ou `mobile-app-ui`); nos temas, vale a skill de tema que ela indicar. A skill de segmento ou de app específico só sobrepõe o que ela disser explicitamente (paleta do setor, tom, compliance, telas obrigatórias); no resto valem plataforma e tema.

| Conflito | Vale | Em vez de |
|---|---|---|
| **Quantidade de animação** | Segue o **perfil de animação** de cada grupo de tela (**Vitrine**: site, landing, portfólio, onboarding; **Trabalho**: tabela, formulário, painel, settings). O usuário escolhe qualquer nível para qualquer grupo; sem escolha, vale o sugerido pelo segmento (`ui-motion/references/animation-profiles.md`). No perfil **Médio** (padrão): **1 momento animado por página**: a entrada do hero **ou** um momento no CTA/seção, nunca os dois. Página longa também fica com 1. Não contam: micro-feedback funcional (press, hover, foco, sucesso), o reveal discreto de seção (linha "Scroll reveal") e a transição de navegação padrão (fade/slide). Transição **expressiva** (shared element, morph, card→página) **conta**. Com o gate do `ext-taste-skill` 2.5.1 armado (hook `Stop`, que reprova a página sem hero-enter **e** sem momento), registre no perfil Baixo/Médio um waiver em `.taste-skill/waivers.json` (máx. 5, motivo = perfil do projeto) ou não arme o gate (comparativo 12/2026: a04) | `design-taste-frontend`: entrada do hero + 1 momento por página (2 em página longa, ≥ 8 seções), **obrigatórios** e cobrados pelo gate. Desde a 2.5.0 o taste só faz site de empresa |
| **Durações** | Os tokens de `ui-motion`: press **100–160 ms** graduado (0,95 / 0,97 / 0,99; feedback em 0 ms), overlay pequeno **100–150 ms**, modal **200–250 ms**, card que expande e painel grande **350 ms**, saída ~60% da entrada com ease-out e sem cascata, stagger **70 ms** com teto ~500 ms, toggle **100 ms**, sucesso **470 ms**, UI de trabalho **≤ 500 ms**, reveal do momento de vitrine **≤ 700 ms** (reveal discreto de seção **≤ 400 ms**). Onde `ui-motion` não tem número, use o token de `transitions-dev` (micro 80 ms, quick 150 ms, fast 250 ms) | `transitions-dev`: stagger 40 ms, panel open 400 ms, success check 500 ms, toggle 350 ms com bounce; `emil-design-eng`: modal/drawer até 500 ms e stagger 30–80 ms não uniforme (rodada 17, R2 e R3: vale o nosso); `better-motion`: modal 350–450 ms |
| **Motion em app nativo/RN** | Os mesmos tokens de `ui-motion` (press **0,95 / 0,97 / 0,99 em 100–160 ms**, modal **200–250 ms**, painel **350 ms**, sucesso **470 ms**); as skills `expo` (como `expo-animation`) entram só com a implementação (Reanimated na thread de UI, springs, haptics) | `expo-animation`: press 0,97 em 100–150 ms e tudo < 300 ms; ECC `motion-foundations` (não instalada): fast 180 / normal 350 / slow 600 ms |
| **Scroll reveal** | **Reveal discreto nas seções-chave**, com entrada que varia conforme o conteúdo, é permitido e **não conta** como momento: opacidade + deslocamento **≤ 8px**, **≤ 400 ms**, uma vez, **sem stagger/cascata**. Cascata (stagger **70–100 ms**) em galeria ou lista só quando ela for **o** momento da página. Esta regra supera os vetos (comparativo 12/2026: a01, a05) | `design-taste-frontend`, `frontend-design` (Anthropic) e `ext-impeccable`: nenhum fade-in de card/seção no scroll |
| **Stack de app mobile** | App novo **só de celular** (sem web app ou painel gêmeo) → **Expo/React Native**: a implementação fica com as skills `expo` (plugin opcional), mas os tokens de motion de `ui-motion` e as regras de UX das skills do projeto continuam valendo em RN. Produto com **web app/painel gêmeo** → **PWA → Capacitor** com o mesmo código React DOM. Projeto existente mantém o stack que já tem, e a skill de app específico pode fixar outro (passo 1 do workflow de `mobile-app-ui`). Não migre um web app para Expo por iniciativa própria | `expo-web-to-native`: "transformar site em app" = migrar para Expo/RN |
| **Violeta/lilás** | **Evite como cor padrão** quando o cliente não tem marca: as sugestões padrão de paleta saem sem violeta/lilás, para fugir do visual genérico "de IA". **Permitido** quando vem da marca, do segmento (lilás Linktree em `segmento-marca-pessoal`, roxo Attio/Pipedrive em `segmento-crm`) ou de uma paleta escolhida em `design-direction` (as paletas violeta lá estão marcadas "só com marca/escolha"); nunca em gradiente roxo→azul (`ux-patterns` `dark-patterns.md`) | `design-taste-frontend`: nunca violeta ou lilás na página, nem com marca |

## Skills complementares
- `ext-transitions-dev` / `ext-transitions-polish` — CSS transitions prontas e polish (é a base da biblioteca Transitions.dev citada em `react-bits.md`).
- `ext-gsap-core`, `ext-gsap-scrolltrigger`, `ext-gsap-react` — timelines, scroll-linked (large title encolhendo, reveals), React. Licença do GSAP: gratuita, mas própria ("Standard No Charge", **não MIT**); confira antes de usar em produto construtor de sites/no-code.
- `design-direction` — personalidade de marca, paleta e logo estático antes de animar o logo.
- `ux-patterns` — alvos de toque e escala tipográfica (os componentes que você anima precisam ter ≥ 44px de toque).
- `ext-playwright-cli` — abrir no browser, gravar/capturar e checar estados e `prefers-reduced-motion` (emulação).

## Skills externas (dependências)
Esta skill pode delegar para: `ext-transitions-dev`, `ext-transitions-polish`, `ext-gsap-core`, `ext-gsap-scrolltrigger`, `ext-gsap-react`, `ext-playwright-cli`, `ext-emil-review-animations` (revisar motion), `ext-emil-interrupt-ui` (interromper cada animação no meio e corrigir a que pula) e `ext-emil-design-eng` (polish e clip-path). Nas `ext-emil-*`, os números de duração, stagger e modal são os de `ui-motion` (tabela de conflitos acima, R1–R3). Elas **não** fazem parte da repo; são instaladas por `scripts/install-external-skills.sh`.
1. Antes de delegar, confira se a pasta existe em `.claude/skills/<nome>/` ou `~/.claude/skills/<nome>/`.
2. Se faltar, **pergunte ao usuário** antes de instalar e, com o ok, rode `./scripts/install-external-skills.sh` (ou `--global`). Depois da instalação, o Claude Code normalmente já enxerga as skills novas; se alguma não aparecer, leia o `SKILL.md` instalado com Read e siga as instruções dele.
3. Se o usuário não quiser instalar, siga sem elas usando as references desta skill.

