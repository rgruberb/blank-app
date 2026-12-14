# React Bits e outras bibliotecas de componentes animados

> Outras bibliotecas (Bencho, BoardUI, Transitions.dev, Beautiful UI, Skiper UI, Animata…), o teste vazio/carregando/erro/texto longo e curadorias de ícones e skills de motion estão no fim do arquivo.

[React Bits](https://reactbits.dev) ([repo](https://github.com/DavidHDev/react-bits)) é uma biblioteca com mais de 215 componentes React animados (comparativo 12/2026: README), divididos em 5 categorias: TextAnimations, Animations, Backgrounds, Components e Micro. **Não é uma skill.** Você instala componente por componente, e o código-fonte fica dentro do seu projeto, onde dá para editar.

Use quando o projeto for **React/Next.js** e o padrão de motion já existir pronto. Há ports oficiais para **Vue** (vue-bits.dev), **Svelte** (sveltebits.xyz) e **Solid** (solid-bits.dev); não descarte a biblioteca nesses projetos. Antes de instalar, ajuste o componente aos valores desta skill (durações, springs, `prefers-reduced-motion`).

Licença: MIT + Commons Clause. Pode usar em projetos, inclusive comerciais. Não pode revender a biblioteca em si.

## Instalação

Cada componente tem 4 variantes, escolhidas pelo sufixo: `JS` ou `TS`, combinado com `CSS` (CSS puro) ou `TW` (Tailwind).

```bash
# shadcn CLI (registry @react-bits)
npx shadcn@latest add @react-bits/SplitText-TS-TW

# ou jsrepo
npx jsrepo@latest add https://reactbits.dev/r/SplitText-TS-TW
```

Para o Claude Code achar e instalar componentes sozinho, registre o registry no `components.json` e conecte o MCP do shadcn:

```json
{ "registries": { "@react-bits": "https://reactbits.dev/r/{name}.json" } }
```

```bash
npx shadcn@latest mcp init --client claude
```

**Dependências:** alguns componentes puxam `gsap` + `@gsap/react` ou `motion` (Framer Motion), e alguns trazem ícones do `@hugeicons`. Os Backgrounds e os componentes de vidro usam **WebGL puro**, sem lib, mas pesam na GPU (ver regras abaixo). A CLI instala as dependências declaradas; confira o `package.json` depois.

## Quais usar, por necessidade desta skill

Na tabela, os nomes estão como aparecem no registry. Quando a dependência foi conferida no código, ela aparece entre parênteses.

| Necessidade (ver `micro-interactions.md` / `SKILL.md`) | Componentes React Bits | Observações |
|---|---|---|
| **Press/squish, toggle, checkbox** | `SquishSwitch` (motion), `SpringCheck` (motion), `HoldButton`, `RubberSegment` (motion), `JellyRadio` | Ajuste a escala do press pelo tamanho (0,95 ícone ≤ 64px, 0,97 botão, 0,99 card largo) e o toggle para 100 ms, sem overshoot exagerado |
| **Toasts e linhas com swipe** | `SwipeToast` (motion), `SwipeRow` (motion) | Siga as regras de toast desta skill (`micro-interactions.md` §9: info 6 s, fila no 4º, pausa no hover, no foco e com a janela sem foco, `role="status"`, origem fixa) |
| **Números que mudam** | `CountUp` (motion), `Counter`, `CodeSlots` | Use para KPIs e totais; a contagem roda uma vez, quando o elemento entra na tela |
| **Estado de IA, loaders e espera** | `ThoughtLine` (motion), `LatticeLoader`, `PromptBar` (motion), `ShinyText` | Spinner só para esperas < 3 s; acima disso use skeleton ou progresso (`loaders-and-refresh.md`) |
| **Status e feedback** | `StatusMark` (motion), `PulseHeart`, `BellToggle`, `WarmTooltip` (motion) | Sucesso em ~470 ms (círculo→tick) |
| **Seleção e menus** | `GlideSelect`, `PillNav`, `StaggeredMenu` (gsap; sem reduced motion, envolva com `matchMedia`), `CardNav`, `Dock`, `FlowingMenu` | Menus nascem do botão que os abre, com stagger de 70–100 ms |
| **Títulos e texto** | `SplitText` (gsap), `BlurText` (motion), `RotatingText` (motion), `TextType` (gsap), `DecryptedText` (motion), `GradientText`, `ShinyText` | Reveal ≤ 700 ms, uma vez; em app de uso diário, prefira não animar texto |
| **Reveal no scroll** | `AnimatedContent` (gsap), `FadeContent` (gsap), `ScrollReveal` (gsap), `ScrollFloat` (gsap), `ScrollStack`, `ScrollExpand` | Antes, passe pelo checklist de `scroll-and-screen-transitions.md` |
| **Cards e grids** | `SpotlightCard`, `TiltedCard`, `MagicBento`, `BorderGlow` (sem reduced motion, envolva com `matchMedia`), `AnimatedList` | Hover sutil; tilt e glow só em landing ou vitrine, nunca em tabelas de trabalho |
| **Vidro (glassmorphism)** | `GlassSurface` (sem reduced motion, envolva com `matchMedia`), `FluidGlass`, `GlassIcons` | WebGL; precisa de fundo rico por trás (ver `dashboard-ui/references/glassmorphism.md`) |
| **Fundos de hero** | `Aurora`, `SoftAurora`, `Silk`, `Grainient`, `DarkVeil`, `LightRays`, `DotGrid`, `Particles`, `Iridescence` | WebGL; **no máximo 1 por página**, só em hero ou landing |
| **Cursor e efeitos de clique** | `ClickSpark`, `Magnet`, `GlareHover`, `StarBorder`, `GradualBlur` (sem reduced motion, envolva com `matchMedia`) | Decorativo; use com parcimônia e desligue em touch |

Lista completa por categoria: os nomes ficam nas pastas `src/content/<Categoria>/` do repo, e as demos em reactbits.dev.

## Regras ao usar React Bits

1. **Cada componente cumpre uma função.** Escolha pelo que o motion comunica (feedback, origem, progresso, mudança de valor), não pelo efeito. Se o componente for só "bonito", corte.
2. **Ajuste os valores aos desta skill.** Os defaults da biblioteca costumam ser mais longos e chamativos. Troque `duration`/`delay`/`stiffness`/`damping` pelos tokens da tabela do `SKILL.md`.
3. **Use `prefers-reduced-motion` sempre.** Quase todos os componentes já tratam (~227 de ~240 pastas, com `useReducedMotion` ou `matchMedia`) (comparativo 12/2026). **Faltam 13:** `GradualBlur`*, `PixelTrail`, `Ribbons` (Animations); `ColorBends`, `EvilEye` (Backgrounds); `BorderGlow`*, `BubbleMenu`, `CurvedInput`, `DomeGallery`, `GlassSurface`*, `LineSidebar`, `OptionWheel`, `StaggeredMenu`* (Components). * = está na tabela acima. Nesses, envolva o componente ou passe props estáticas quando `matchMedia('(prefers-reduced-motion: reduce)')` for verdadeiro, ou troque por outro.
   - Componentes em `motion`: **envolva o app em `<MotionConfig reducedMotion="user">`**. O padrão do Motion é `"never"`, ou seja, sem isso o Reduce Motion do sistema é ignorado (rodada 9D; `css-recipes.md` §13). O Motion exige **React 18.2+** e tem defaults próprios (spring em `x`/`scale`, tween de **0,3 s** em `opacity`; em x/y, spring 500/25 com ~12% de overshoot): sobrescreva com os tokens da skill, de preferência na raiz: `<MotionConfig reducedMotion="user" transition={{ type: "spring", bounce: 0.2, visualDuration: 0.35 }}>`.
   - Componentes em `gsap`: use `gsap.matchMedia()` com `(prefers-reduced-motion: reduce)`. Licença do GSAP: gratuita, mas própria (**"Standard No Charge"**, não MIT; proíbe uso em ferramenta no-code concorrente do Webflow).
4. **WebGL tem orçamento.** Os componentes Backgrounds, Glass e os 3D usam canvas WebGL. Regras:
   - no máximo 1 canvas por página;
   - pausar quando sair da tela (`IntersectionObserver`) e com a aba oculta (`visibilitychange`); com loop > 5 s, botão de pausa (`animation-profiles.md`);
   - DPR ≤ 2: `renderer.setPixelRatio(Math.min(devicePixelRatio, 2))` (58 de 68 Backgrounds já limitam; comparativo 12/2026);
   - fallback estático (gradiente CSS) em mobile fraco;
   - medir o FPS com `ext-playwright-cli` ou com o DevTools.
5. **Não misture libs de animação à toa.** Se o projeto já usa `motion`, prefira componentes em `motion`; se usa GSAP, use os que dependem de `gsap` e siga `ext-gsap-react`.
6. **Prefira o componente da React Bits a escrever do zero** quando ele já faz o padrão. Escreva o seu (`css-recipes.md`) quando o projeto não for React ou quando precisar de controle fino dos valores.

## Outras bibliotecas de componentes e curadorias (rodadas 1 e 5)
Nomes e URLs vieram de posts de terceiros e **não foram instalados nem auditados** (licença, dependências, manutenção). Confira antes de adotar.

**Por que usar uma biblioteca** (`DfkBGDyDgqS`, @griffinwooldridge1): "pare de fazer a IA desenhar cada UI do zero; dê a ela bons componentes". O resultado fica consistente e polido. Escolha pelo tipo de produto:

| Biblioteca | Para quê (segundo o post) | O que os slides mostram |
|---|---|---|
| Bencho (bencho.dev) | Micro-interações lúdicas | Timer circular 25:00 com ticks e +5/play/reset, card 72 BPM, seletor "Playback speed" 0.5×–2× em pílulas |
| BoardUI (boardui.com) | Dashboards densos e ferramentas de agente | Donut de anéis, input de agente com abas, barras "Earned so far" com Weekly/Monthly/Yearly, seletor de intervalo com presets |
| Transitions.dev (transitions.dev) | Transições suaves entre estados | Chat estilo iMessage, "Token spend", timer "Focus time", agenda "Thursday". **É a mesma base das skills `ext-transitions-dev` / `ext-transitions-polish`**: use-as primeiro |
| Beautiful UI (beautifului.dev) | Chat de agente, aprovações e workflows | Insights com variação colorida, tabela com tags, painel "Proposed menu cleanup" com diff vermelho/verde e "Apply 3 changes" |

**Teste antes de adotar** (de um comentário no post, a regra mais útil): a biblioteca cobre os estados **vazio, carregando, erro e texto longo**? É aí que UI feita por IA quebra. **(complemento)** Monte uma página de teste com os 4 estados de cada componente escolhido (string de 80+ caracteres, lista vazia, skeleton, erro com retry) e confira também `prefers-reduced-motion`, foco por Tab e alvos ≥ 44 px (`ux-patterns`).

**Curadorias de UI animada** (@noahelhadedy, rodada 5; todas React, copiar e colar):
- `De_J0aOl9SJ`, 7 bibliotecas: **Skiper UI** (componentes incomuns para shadcn), **Kokonut UI** (cards e widgets polidos), **Cult UI** (blocos shadcn "com um twist", MIT), **SmoothUI** (micro-interações), **Animata** (150+ animações, MIT), **Eldora UI** (efeitos de landing), **Hover.dev** (botões e seções chamativos). Prints: `De_J0aOl9SJ_1.jpg` (Skiper UI: hero "UN-COMMON COMPONENTS" sobre fumaça WebGL azul-ciano, comando de instalação + "Get Started"), `_2` (Kokonut UI "Animated React components": AI Input Selector, Dynamic Dial 21.0°, AI State Loading, toast "Delete workspace" com desfazer, Shape Background, "Good vibrations"), `_3` (Animata: "Ship faster. Look better.", bento com 152 componentes, selo "MIT Licensed + free forever"). Cada slide usa a mesma moldura: rótulo "UI Libraries" no topo, gravação de tela no meio, URL embaixo.
- `Dfo__tSjk9k`, 7 componentes de motion grátis (designbookmark.com/motion): pull cord, goo menu, jelly slider, swipe deck, glass lens, parallax ticket e **hold to publish** (segurar para confirmar evita clique acidental em ação irreversível). A legenda diz que cada um vem com o código **e um botão de copiar direto para Claude ou Codex**. Prints: `Dfo__tSjk9k_1.jpg` (pull cord: luminária em palco claro, cordão com puxador), `_2` (swipe deck: card "Kalypso · Portfolio kit · 12 pages · $49" com chips Figma/Framer em pilha), `_3` (parallax ticket "Motion Night · Oct 30 · 20:00 · Lisbon · No. 0042" inclinado em 3D).
- `Df1eAHODjT9`, 8 sets de ícones: Neat Icons (do próprio autor: 1.162 ícones em 4 estilos numa grade só, 201 grátis), Doo Icons, Majesticons (line/solid/duotone numa grade 24×24, com seletor de estilo, traço e cor), Gravity UI, Pictogrammers (Material Design Icons), Humbleicons (284 ícones neutros, por categoria), Bootstrap Icons, Vectopus. Critérios do post: **mesma grade (24×24)**, estilos disponíveis, licença, arquivo Figma e volume. Prints em `design-direction/assets/visual-refs/Df1eAHODjT9_1.jpg`, `Df1eAHODjT9_2.jpg`, `Df1eAHODjT9_3.jpg`. Para ícone animado, morph de `micro-interactions.md` §7.

**Skills de motion para agentes** (`DfKaOBqjUr4`, @craftwork.design, "Design skills Part 2", "Ten more skills… motion, 3D and the final polish"): Craftwork (fontes, ícones e referências reais em vez de defaults; antes/depois de landing), Design Engineering de Emil Kowalski (easing, durações, springs, auditoria de animações), GSAP ScrollTrigger ("official guide to pinning, scrub and cleanup"; já coberto por `ext-gsap-scrolltrigger`), Motion Design da LottieFiles (tabelas de duração e easing), Shader Dev (36 técnicas do ShaderToy, de SDFs a fluidos), Three.js Scroll Worlds (um mundo 3D guiado pelo scroll nativo), **Diagram Design** (44 tipos de diagrama editorial em HTML e SVG; faltava nesta lista), Frontend Slides, Refactoring UI e Web Interface Guidelines da Vercel. Comandos e repositórios não verificados. Print do slide GSAP (`DfKaOBqjUr4_3.jpg`): título + 1 frase, janela de navegador com o site (fita 3D em gradiente azul→rosa) e "Direct link → gsap.com/scroll" manuscrito; capa e antes/depois em `design-direction`.

Regras para todas **(complemento)**: as mesmas de React Bits acima (cada componente cumpre uma função, ajuste aos tokens, reduced-motion, 1 WebGL por página, não misture libs de animação) e a regra de **um momento animado por página** (`scroll-and-screen-transitions.md` §5). Visual: `DfkBGDyDgqS_1.jpg` (mosaico das 4) e `DfkBGDyDgqS_3.jpg` (Transitions.dev).

## Sites de UI animada e catálogos (rodada 10A)
Lidos só no slide/legenda; **nenhum foi aberto, instalado ou auditado**. Mesmas regras acima (4 estados, tokens, reduced-motion, 1 WebGL por página).
- **5 sites do `DgAOxJbjWZs`** (@techinsixty, "5 websites to make your AI-generated UI look insane"; tese: UI feita por IA fica igual porque o agente recebe referências pobres):
  - **Snapblocks** (snapblocks.site): ~136–138 componentes React com animação de scroll e **prompt pronto para agente de código** em cada um.
  - **Scroll Shaders** (scrollshaders.com): shaders reativos ao cursor, luz e pixel; como código ou vídeo. Só em página de tecnologia/produto; pesado.
  - **Audiocn** (audiocn.dev): mixers, medidores de volume e faders. Nicho (app de áudio).
  - **Animata** (animata.design): 157+ componentes animados, open source (já listado acima com 150+, MIT).
  - **ScrollTide** (scrolltide.co): catálogo de sites e componentes com scroll + prompts para recriar com IA.
- **The Kitchen** (dqnamo, `Df5J3c6EabL`): componentes com personalidade física (fita cassete, hold-to-delete, recibo impresso); ver `micro-interactions.md` §18.
- **designeer.xyz**: catálogo curado (Finds, Inspiration, Resources, Tools, Portfolios; filtros Interface, Motion, 3D) com cards patrocinados (BoardUI, curso de Emil Kowalski). Fonte de descoberta, não de valores.
- Templates de dashboard animado (@buildindex.dev: Undertow, Switchboard, Conduit; @code.xr: Glassy Dashboard V43, Sidebar V15, Navigation Tabs V20, Admin V2): referência visual em `dashboard-ui`; código vendido por CTA.
- **Rodada 12 (listas de bibliotecas e ferramentas; nada instalado nem auditado, nomes como aparecem nos posts):**
  horizonx.so (kits, shaders, mockups), beui.dev (componentes animados React/React Native), **boardui.com** (design
  system React para interfaces financeiras), originkit.dev (800+ componentes animados), bencho.dev, transitions.dev,
  affectui.com (UI para agentes de IA) (`DgPhdl4liTC`); Magic UI, Hero UI, COSS UI (sobre Base UI + Tailwind), Nextra,
  Preline UI (`DgSjO30iHnG`); Cue Design Space, Beautiful UI (blocos para shadcn/ui), Neuform (prompt → HTML e design
  system), UI Skills (`Df2Ppf2DMQF`); Slidshift (decks reais), Typogram, Shotreel, Neat Icons, Fudge (referências reais
  para o agente), MotionSites, DesignBookmark, DjectStudio (`DgE2u_KjiC_`); Spline, Remotion, HyperFrames e Mobbin para
  3D, vídeo e referência real (`DgCfkfij01Y`); iconly.pro (ícones outline e animados, `DgFmNWaitX9`). Use o mesmo teste
  de "vazio, carregando, erro e texto longo" antes de adotar.
- **Rodada 17 (14/12/2026; só slides e legendas, nada instalado nem auditado):** 11 bibliotecas de `Dg0AJ-iCKMu`
  (@motresku.kosta, "UI libraries you gotta try"), as novas para nós: **Design Minis** (designminis.com: 12 componentes
  ajustáveis, copiados como código ou como prompt), **Motion Primitives** (motion-primitives.com: texto animado,
  carrossel, diálogo), **Animate UI** (animate-ui.com: troca o import de Radix, Base UI ou React Aria por versões
  animadas), **Aceternity UI** (ui.aceternity.com: feixes, spotlight e cards 3D para landing), **Fancy Components**
  (fancycomponents.dev: componentes "divertidos") e **Meltkit** (meltkit.com: fundos animados); as outras 5 (React Bits,
  coss ui, Magic UI, Cult UI, SmoothUI) já estavam aqui. De `Dg0mIEvtMoC` (@griffinwooldridge1, 9 bibliotecas) a única
  nova é **OrbUI** (orbes de voz para assistente de IA); Osmo, Originkit, beUI, Transitions.dev, Bencho, affectUI,
  BoardUI e HorizonX já estavam listados. Aceternity e Fancy são de Vitrine (landing); em app de trabalho, Animate UI e
  Motion Primitives são as que respeitam primitivas acessíveis.
Uso com o Claude (complemento): mande **1 componente + o prompt dele + os tokens desta skill**, não o site inteiro.
