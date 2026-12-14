---
name: desktop-app-ui
description: 'UI/UX específica de app desktop — tela grande, mouse e teclado: web apps SaaS, dashboards, painel admin, CRM e sistemas internos no navegador do desktop, e apps nativos/Electron/Tauri para macOS e Windows. Traz app shell (sidebar, topbar, conteúdo, painel lateral) com larguras e colapso, densidade (escala 1,2), tabela de dados, hover/foco/estados, atalhos e ⌘K, breakpoints de app 1024/1280/1440/1920, breakpoints Material 3 (compact→extra-large) e navigation rail, tabela e dashboard pelo NN/g, métricas CASTLE, menu de contexto, drag-and-drop, multi-seleção, convenções macOS vs Windows, motion contido e acento só em alerta e ação, apontando para as references e imagens de dashboard-ui, ux-patterns, ui-motion e design-direction. Use quando falarem em "app desktop", "web app", "SaaS", "painel admin", "sistema interno", "back-office", "Electron", "Tauri", "app para Mac/Windows", "tela com sidebar", "atalhos de teclado", "tabela de dados", "data grid", "split view" ou "menu de contexto".'
---

# desktop-app-ui

Skill de **plataforma**: o que muda quando a interface é usada horas por dia, em tela ≥ 1024px, com mouse, trackpad e
teclado. As skills de **tema** continuam sendo a base (`dashboard-ui`, `ux-patterns`, `ui-motion`, `design-direction`);
aqui ficam só as regras específicas de desktop e os ponteiros para o resto. Não copie conteúdo delas: abra o arquivo
indicado na tabela "Onde está o resto".

## Escopo e fronteiras
- **Entra:** web apps SaaS, dashboards, admin, CRM, ERP, ferramentas internas e back-office usados no navegador do
  desktop; apps nativos ou Electron/Tauri para macOS e Windows; editores e ferramentas de produtividade.
- **Não entra:** site de marketing, landing page, portfólio e blog → **`website-ui`**. App de celular (iOS/Android,
  PWA mobile) → **`mobile-app-ui`**. Se o mesmo produto tem as três frentes, use a skill de cada superfície.
- Regra de origem: números com autor/ID vêm das fontes das skills de tema; Material 3, Carbon e NN/g lidos nas páginas
  oficiais (pesquisa 9A/9B, nov/2026) vêm com a fonte citada; o que for conhecimento geral (Apple HIG macOS,
  Fluent/Windows, WCAG, prática de mercado) está marcado **(complemento)**.

## Prioridade entre skills (quando as regras conflitam)

Ordem completa, da mais forte para a mais fraca: **skill de app específico** (ex.: `projetos/marca-pessoal-app/`, copiada para `.claude/skills/` na repo do app) > **skill de SEGMENTO** (`segmento-financeiro`, `segmento-crm`, `segmento-publicidade`, `segmento-marca-pessoal`, `segmento-saude`, `segmento-juridico`) > **plataforma** (`website-ui`, `desktop-app-ui`, `mobile-app-ui`) > **tema** (`design-direction`, `ui-motion`, `ux-patterns`, `dashboard-ui`) > **terceiros** (`ext-*`).
Se o projeto é de um setor, abra primeiro a skill `segmento-*` correspondente.

1. **Valores e decisões de design** (números, quantidade de animação, cor, sombra, tipografia) vêm das **skills do projeto** (app específico → segmento → plataforma → tema, nessa ordem): `website-ui`, `desktop-app-ui`, `mobile-app-ui`, `design-direction`, `ui-motion`, `ux-patterns`, `dashboard-ui`.
2. **Skills de terceiros** (`design-taste-frontend`, `impeccable`, `transitions-*`, `gsap-*`, `playwright-cli`, `extract-design`, `emil-*`) servem para **implementação**: código pronto, APIs, checkers e verificação no browser. Use o código delas, mas com os valores do item 1. Vale o mesmo para qualquer skill de terceiros instalada depois (ex.: skills `expo`, ECC, `karpathy-guidelines`, `mattpocock/skills`). O plugin opcional **ECC** instala só as skills de acessibilidade (`ext-ecc-accessibility`, `ext-ecc-frontend-a11y`): as regras de acessibilidade delas **somam-se** às nossas e, em conflito de número, vale o mais acessível/rigoroso. Regras de **código** de terceiros ("mínimo que resolve", "sem feature não pedida", mudança cirúrgica) valem para a estrutura do código; os estados (vazio, carregando, erro), a acessibilidade e o `prefers-reduced-motion` que as skills do projeto exigem **fazem parte do pedido de UI**, não são feature extra.
3. Se o checker ou a regra de uma skill de terceiros reprovar algo que segue o item 1, **siga o item 1** e diga ao usuário qual regra externa foi ignorada e por quê.
4. Na plataforma, vale a skill da plataforma (`website-ui`, `desktop-app-ui` ou `mobile-app-ui`); nos temas, vale a skill de tema que ela indicar. A skill de segmento ou de app específico só sobrepõe o que ela disser explicitamente (paleta do setor, tom, compliance, telas obrigatórias); no resto valem plataforma e tema.

| Conflito | Vale | Em vez de |
|---|---|---|
| **Quantidade de animação** | Segue o **perfil de animação** de cada grupo de tela (**Vitrine**: site, landing, portfólio, onboarding; **Trabalho**: tabela, formulário, painel, settings). O usuário escolhe qualquer nível para qualquer grupo; sem escolha, vale o sugerido pelo segmento (`ui-motion/references/animation-profiles.md`). No perfil **Médio** (padrão): **1 momento animado por página**: a entrada do hero **ou** um momento no CTA/seção, nunca os dois. Página longa também fica com 1. Não contam: micro-feedback funcional (press, hover, foco, sucesso), o reveal discreto de seção (linha "Scroll reveal") e a transição de navegação padrão (fade/slide). Transição **expressiva** (shared element, morph, card→página) **conta** | `design-taste-frontend` 2.5.1: entrada do hero **e** 1 momento por página (2 em página longa = ≥ 8 seções), obrigatórios: o hook `Stop` do gate reprova a página sem hero-enter **e** sem momento. No perfil Baixo/Médio, registre waiver em `.taste-skill/waivers.json` (máx. 5, motivo = perfil) ou não arme o gate. Desde a 2.5.0 o taste só faz site de empresa (comparativo 12/2026: a04) |
| **Durações** | Os tokens de `ui-motion`: press **graduado** (0,95 em ícone e botão redondo ≤ 64px, 0,97 em botão comum, 0,99 em card e botão largo ≥ 200px; **100–160 ms**, feedback em 0 ms), stagger **70 ms** (100 só em lista curta) com **teto total ~500 ms**, overlay pequeno (tooltip, menu, dropdown, popover) **100–150 ms**, modal e dialog **200–250 ms**, **350 ms** só em painel grande e card que expande, saída **~60% da entrada**, ease-out e sem cascata, sucesso **470 ms**, toggle **100 ms**. UI de trabalho **≤ 500 ms**; reveal do momento **≤ 700 ms** só em vitrine (reveal discreto de seção **≤ 400 ms**). Onde `ui-motion` não tem número, use o token de `transitions-dev` (micro 80 ms, quick 150 ms, fast 250 ms) (comparativo 12/2026: antd, shadcn, Spectrum) | `transitions-dev`: stagger 40 ms, panel open 400 ms, success check 500 ms, toggle 350 ms com bounce |
| **Sombras** | Seções e blocos se separam por **espaço ou mudança de fundo**, sem sombra (as duas fontes concordam). **Sombra tingida** (cor do fundo, blur = 2× Y, ~8%) **só em elementos que flutuam**: dropdown, popover, modal, card arrastável, toast | `design-taste-frontend`: sem sombra em seção, botão, nav e foto; sombra suave só no hover de card (tech: também na janela de app); e sombra preta genérica |
| **Motion em app nativo/RN** | Os mesmos tokens de `ui-motion` (press **graduado** 0,95 / 0,97 / 0,99 em **100–160 ms**, modal **200–250 ms**, painel **350 ms**, sucesso **470 ms**; spring na soltura de gesto com velocidade, em microelemento com bounce e em interrupção); as skills `expo` (como `expo-animation`) entram só com a implementação (Reanimated na thread de UI, springs, haptics) | `expo-animation`: press 0,97 em tudo e tudo < 300 ms; ECC `motion-foundations` (não instalada): fast 180 / normal 350 / slow 600 ms |
| **Scroll reveal** | Reveal discreto **nas seções-chave**, com entrada que varia conforme o conteúdo, é permitido e **não conta** como momento: opacidade + deslocamento **≤ 8px**, **≤ 400 ms**, uma vez, **sem stagger/cascata**; nunca o mesmo efeito em todas as seções. Cascata (stagger **70 ms**, teto ~500 ms) em galeria ou lista só quando ela for **o** momento da página. Esta regra supera o veto de fade-in no scroll | `design-taste-frontend`, Anthropic `frontend-design` e `ext-impeccable`: nenhum fade-in de card/seção no scroll (a crítica deles vai apontar isso; vale esta linha) |
| **Stack de app mobile** | App novo **só de celular** (sem web app ou painel gêmeo) → **Expo/React Native**: a implementação fica com as skills `expo` (plugin opcional), mas os tokens de motion de `ui-motion` e as regras de UX das skills do projeto continuam valendo em RN. Produto com **web app/painel gêmeo** → **PWA → Capacitor** com o mesmo código React DOM. Projeto existente mantém o stack que já tem, e a skill de app específico pode fixar outro (passo 1 do workflow de `mobile-app-ui`). Não migre um web app para Expo por iniciativa própria | `expo-web-to-native`: "transformar site em app" = migrar para Expo/RN |
| **Violeta/lilás** | **Evite como cor padrão** quando o cliente não tem marca: as sugestões padrão de paleta saem sem violeta/lilás, para fugir do visual genérico "de IA". **Permitido** quando vem da marca, do segmento (lilás Linktree em `segmento-marca-pessoal`, roxo Attio/Pipedrive em `segmento-crm`) ou de uma paleta escolhida em `design-direction` (as paletas violeta lá estão marcadas "só com marca/escolha"); nunca em gradiente roxo→azul (`ux-patterns` `dark-patterns.md`) | `design-taste-frontend`: nunca violeta ou lilás na página, nem na paleta da marca (logos reais mantêm as cores) |

## Regras específicas de desktop

**1. App shell: navegação + topbar + conteúdo (+ painel lateral)**
- Duas variantes vistas nas referências (`dashboard-ui` `layout-patterns.md` §1A/§1B):
  - *Rail de ícones* **56–64px** + top nav em pílulas (varejo `De12lc1vUmr`, SaaS `DffBnb2vlUn`).
  - *Sidebar larga* **220–260px**: logo + workspace, busca com `⌘K`, grupos com rótulo em sentence case e tracking 0 (caixa-alta só como assinatura de marca), ícone 16–18px + label +
    badge, usuário no rodapé (saúde `DfV39ohhwAC`, Vaulto `DfcdrhgFFMR_1`).
  - *Top bar sem sidebar* (rodada 11): uma **cápsula de pílulas com rótulo** (Crextio, 8 áreas,
    `11_crextio_R2-03`) ou uma **cápsula de ícones em que só o ativo expande e mostra o rótulo** (Invelo,
    `11_invelo_R4-03`). Só serve quando as áreas são **planas (sem subníveis) e cabem numa linha a 1280px**: até ~8
    com rótulo, até ~6 só com ícone. Na cápsula de ícones, cada ícone precisa de tooltip e `aria-label`, porque o
    rótulo some **(complemento)**. Com subníveis, contadores por área ou "visões salvas", use a sidebar larga
    (Pitchlark, `11_pitchlark_R1-03`).
- **Tela de trabalho em 3 colunas** (rodada 11, Pitchlark Inbox `11_pitchlark_R1-06`): **lista ≈ 25% | detalhe ≈ 40%
  | contexto ≈ 25%**. A linha selecionada leva fundo tingido + barra de 2–3px à esquerda (2 indicadores, §4). Abaixo de
  1440px, o contexto vira painel lateral recolhível (breakpoints abaixo). **Master-detail** (Invelo `11_invelo_R4-12`)
  é a versão de 2 colunas: lista ≈ 1/3 e o documento editável ≈ 2/3, sem sair da lista.
- **Modal só para decisão curta** (escolher 1 de N, confirmar 1 ação, 1 campo): ≈ 440–480px, 2 botões (cancelar +
  ação). Tudo o que dá para fazer na tela fica na tela (Pitchlark, Crextio, Ventus). Foco, `inert`, Esc e título do
  modal seguem `../ux-patterns/references/components-checklists.md` § "Overlays acessíveis".
- **Colapso**: sidebar larga ↔ rail com tooltip em cada ícone e badges preservados (`DfMH6YTTcwx`). Lembre a escolha
  do usuário entre sessões **(complemento)**.
- Topbar: título da página + subtítulo de contexto à esquerda; filtros, período e **um** CTA à direita; busca/comando
  com atalho visível ("Search or type command ⌘ Space" no Vaulto).
- Painel lateral de detalhe (inspector/drawer) à direita, **320–400px** **(complemento)**; coluna direita fixa que
  persiste entre páginas aparece no CRM V8 `DfKPFDwz2aA`.
- A ação mais comum fica fixa no topo ("+ Create New Request", logística `DftsSH-jnfs_1`).
- **Navigation rail (Material 3, 9A)** é o equivalente oficial do rail de ícones: a barra inferior do celular **vira
  rail** a partir de 600dp e **rail expandida** (≈ sidebar) a partir de 840dp. Troque só componentes equivalentes
  (bar ↔ rail ↔ sidebar; bottom sheet ↔ menu; nunca botão ↔ chip). Apple faz o mesmo por size class: tab bar → sidebar
  no espaço regular.

**2. Breakpoints de app (complemento)**
- **1024** mínimo útil: sidebar vira rail, painel lateral vira overlay. **1280** padrão de notebook: sidebar larga +
  conteúdo. **1440** cabe painel lateral fixo. **1920+**: limite a largura de texto e formulários (`max-width` por
  bloco, linha de 45–75 caracteres de `ux-patterns`), deixe tabelas e gráficos crescerem.
- Abaixo de 1024 não é desktop: aplique `mobile-app-ui` ou uma visão reduzida, sem espremer a tabela.
- **Mapeamento com os breakpoints do Material 3 (9A, largura da janela em dp ≈ px CSS — equivalência é inferência):**

| Material 3 | Faixa | Navegação M3 | Painéis M3 | Nesta skill |
|---|---|---|---|---|
| compact | < 600 | navigation bar inferior | 1 | não é desktop → `mobile-app-ui` |
| medium | 600–839 | bar ou rail | 1 (2 só se pouco denso) | tablet / janela estreita → `mobile-app-ui` + alvos daqui |
| expanded | 840–1199 | rail expandida | 1–2 (recom. 2) | **1024** cai aqui: rail, painel lateral em overlay |
| large | 1200–1599 | rail expandida/sidebar | 1–2 (recom. 2) | **1280** e **1440**: sidebar larga; painel fixo a partir de 1440 |
| extra-large | ≥ 1600 | sidebar | 1–3 | **1920**: até 3 painéis; limitar texto e formulários |

  **Divergência registrada:** o Material corta em 840 e 1200, esta skill em 1024 e 1280. Mantenha **1024/1280/1440/1920**
  como pontos de **teste** (larguras reais de notebook/monitor) e use os cortes do Material para decidir **quantos
  painéis e qual navegação**: entre 840 e 1023 a janela já é "expanded" — não quebre para layout de celular, use rail
  + 1 painel. Linha de texto: Material pede **40–60 caracteres**; regra das skills: 45–75 no texto corrido e **45–60
  em formulários**, token `--measure: 50ch` (`ux-patterns` `typography-and-touch.md` §2b).

**3. Densidade**
- **Corpo 14px** no grupo Trabalho e em painel denso (STY-04/05, back-office); **16px** em formulário longo e leitura.
  Escala **× 1,2** a partir do corpo (14, 17, 20, 24, 29, 35; com corpo 16: 16, 19, 23, 28, 33, 40, 48); 1,25 fica
  para site/editorial (`ux-patterns` `typography-and-touch.md` §2). Labels e células **12–14px**. Pesos **400/500/600**,
  hierarquia por tamanho e cor; 700+ só quando a marca exige (comparativo 12/2026: antd v6, shadcn).
- Painel operacional: padding de card **16–20px**, gap **12–16px**, 5 KPIs + 2 gráficos + tabela na 1ª dobra;
  executivo: padding ~24px (`dashboard-ui` `layout-patterns.md` §4). Espaçamento na grade de 8, 4 só em micro.
- **Controle 32px** (compacto **28**, confortável **36**) em botão, input e select da mesma linha. Área de clique
  **nunca < 24px** (WCAG 2.5.8). **44px** só na ação principal isolada, no toque e no site
  (`typography-and-touch.md` §1); ícones de toolbar crescem por padding (20 + 6 + 6 = 32).
- **Toque:** escala **× 1,25** quando o ponteiro não é fino, com `@media not ((hover: hover) and (pointer: fine))`
  (controle 32 → 40, ação principal ≥ 44) (Spectrum, SAP Fiori).
- **Compacto** = controle −4px, padding −1 degrau na escala de 4, fonte −2px (mín. 12), linha de tabela −8px. Ofereça
  *compacto/regular* em tabelas e listas (comparativo 12/2026: antd v6 controle 32, fonte 14, compacto 28; shadcn
  36/32/28).

**4. Tabelas e listas grandes**
- Cabeçalho fixo, dígitos tabulares e números alinhados à direita, chips de status com texto e não só cor
  **(complemento)**. Altura de linha (tabela única das skills): compacta **36–40px**, regular **44–48**, espaçosa
  **52–56**, cabeçalho **40** (comparativo 12/2026: antd ≈ 55/47/39, shadcn ≈ 37 + cabeçalho 40).
- Só **linhas horizontais** (sem verticais entre colunas) e até **3 ações frequentes visíveis** como ícone com tooltip,
  o resto em `⋯`; nunca uma fileira de botões com rótulo empurrando as colunas (`ux-patterns` §15.1 e §15.3, rodada 17).
- Paginação contada ("Page 3 of 48 · 1,187 results"), estado em `?page=&sort=` e back que restaura scroll e linha
  (`ux-patterns` `components-checklists.md` §4). Acima de alguns milhares de linhas: **virtualização** (item 23 de
  `perceived-performance.md`). Detalhes e escolha paginação × virtualização em `references/desktop-patterns.md` §3.

- **NN/g, Data Tables (9B):** tabela vence cards para **comparar e escalar**; desenhe para as **4 tarefas**: achar
  registro, comparar, ver/editar linha, agir. **1ª coluna = identificador legível**; cabeçalho **e** 1ª coluna fixos;
  ocultar/reordenar colunas com estado visível; editar em **painel lateral não modal** (modal cobre as linhas
  vizinhas que a pessoa quer consultar — print `../ux-patterns/assets/visual-refs/9B_tabelas_painel-lateral-crm_1.jpg`); ações em lote com "selecionar
  todos" + barra contextual.

**5. Hover, foco e estados**
- Hover é sinal de clicável e lugar de ações secundárias da linha, **nunca o único caminho** para uma ação
  **(complemento)**. Tooltips em ícones sem label; tempo, teclado e toque do tooltip em
  `components-checklists.md` § "Overlays acessíveis".
- **Focus ring sempre visível**, nunca `outline: none` (`components-checklists.md` §2); use `:focus-visible`
  **(complemento)**. Disabled explica o porquê.
- Todo componente com estados vazio, carregando (skeleton), erro, texto longo e "nenhum resultado"
  (`dashboard-ui`, anti-padrões).

**6. Teclado**
- **⌘K / Ctrl+K**: input 44 → **68px**, grupos Actions/Pages/Recent, letras destacadas, 1º resultado selecionado,
  atalho na linha, abre em **150ms** (`components-checklists.md` §6).
- Atalhos para experts nas ações frequentes, mostrados no tooltip e no menu ("clicks teach the keys") — `§6–7`.
- Tab order segue a ordem visual; `Esc` fecha o que estiver por cima; `Enter` confirma; setas navegam listas e
  menus; `?` abre a lista de atalhos **(complemento)**. Não roube atalhos do sistema/navegador (⌘W, ⌘T, Ctrl+F)
  **(complemento)**.

### Teclado por widget
Cada widget composto é **1 tab stop**: Tab entra e sai do widget, as setas andam dentro dele. Use **roving
tabindex** (o item ativo tem `tabindex="0"`, os outros `-1`) ou `aria-activedescendant`. Typeahead: digitar leva ao
item que começa com as letras e o buffer **zera depois de 1 s** sem tecla. `Esc` fecha o que abriu e devolve o foco ao
gatilho (comparativo 12/2026: a07 L4, Radix, padrões APG do plugin87).

| Widget | Setas | Home/End | Typeahead | Enter/Espaço | Esc |
|---|---|---|---|---|---|
| **Tabs** | ←/→ trocam a aba; **ativação automática** por padrão, com loop do fim ao início. **Ativação manual** (seta só move o foco) quando o painel é caro de carregar | 1ª / última aba | — | ativa a aba no modo manual | — |
| **Menu** | ↑/↓ entre itens com loop; → abre submenu, ← fecha | 1º / último (PageUp/PageDown também) | sim | executa o item | fecha e volta ao gatilho |
| **Listbox / Select** | ↑/↓ movem a opção | 1ª / última | sim | escolhe a opção | fecha sem mudar (Select) |
| **Combobox** | o foco fica no input; ↓ abre a lista e move, ↑ volta | no input, movem o cursor do texto | é o próprio texto digitado | escolhe a opção | fecha a lista |
| **Toolbar** | ←/→ entre os controles | 1º / último | — | aciona o controle | — |
| **Tree** | ↑/↓ entre nós visíveis; → expande ou entra no filho, ← recolhe ou sobe ao pai | 1º / último nó visível | sim | ativa o nó | — |
| **Grid / tabela** | setas entre células | início / fim da linha | — | ativa ou edita a célula | sai da edição |
| **Slider** | ±1 passo; **Shift+seta ou PageUp/PageDown = 10×** | mínimo / máximo | — | — | — |
| **Radio** | setas movem **e** marcam; o grupo é 1 tab stop | — | — | Espaço marca | — |

**7. Menus de contexto, drag-and-drop, multi-seleção**
- Clique direito replica ações que já existem em outro lugar (botão `⋯` na linha) **(complemento)**.
- Drag-and-drop: drop zone reage antes do drop (borda, glow, "Release to upload"), progresso honesto com % e tempo,
  fila independente, retry inline (`ui-motion` `micro-interactions.md` §10). Arraste que muda valor mostra o
  resultado em tempo real ("Drag to extend · 4 nights") (`components-checklists.md` §8). Sempre com alternativa por
  teclado/menu, como "Mover para cima/baixo" no menu da linha (WCAG 2.2 AA 2.5.7; comparativo 12/2026: a07 L12).
- Multi-seleção: checkbox na linha, Shift+clique para intervalo, ⌘/Ctrl+clique para alternar, barra de ações em
  massa com contagem ("3 selected") e desfazer **(complemento)**.

**8. macOS vs Windows (complemento)**
- Modificador: ⌘ no Mac, Ctrl no Windows; mostre o símbolo certo por SO. Botões de janela: semáforo à esquerda no Mac,
  minimizar/maximizar/fechar à direita no Windows; em Electron/Tauri com barra customizada, reserve essa área e
  mantenha a região arrastável.
- Ordem de botões em diálogo: Mac = primário à direita; Windows = primário à esquerda do Cancelar. Menu do app na
  barra global (Mac) vs menu na janela/hambúrguer (Windows). Preferências: ⌘, no Mac; "Settings" no Windows.
- Respeite tema, acento e `prefers-reduced-motion` do SO; fontes do sistema (SF Pro / Segoe UI Variable) só se não
  houver fonte de marca (`ux-patterns` `dark-patterns.md` §C pede fonte do mundo do produto).

**9. Motion contido em tela aberta por horas**
- Anime troca de página, item ativo, troca de tema e o elemento-assunto; **nunca loops decorativos**
  (`dashboard-ui` anti-padrões). Pílula ativa que desliza **250–350ms** ease-out (`micro-interactions.md` §13).
- Latência do botão: resposta em **≤ 100ms** e estado final/spinner em **≤ 300ms** (prazo do sistema, não duração
  de animação); Doherty **< 400ms** (`ux-patterns` `components-checklists.md` §1).
- Web app e ferramenta de trabalho usam **os mesmos tokens e a mesma curva de `ui-motion`** do app mobile; onde
  `ui-motion` não tem número, micro = **80 ms** de `transitions-dev`. Carbon (9A) fica só como referência
  comparativa: productive por padrão, expressive raro, microinteração 90–120 ms, painel lateral que fica "por perto"
  usa curva standard, não exit (`../ui-motion/references/official-motion-guidelines.md`).
- Telas de trabalho repetitivo (tabela, formulário, settings): só feedback de estado, sem scroll reveal
  (`ui-motion` `scroll-and-screen-transitions.md` §2, complemento). Toasts: canto **inferior direito** no desktop,
  info **6 s** (mín. 5 s; +1 s a cada ~120 palavras), aviso 7 s, erro até reconhecer; **com ação nunca some
  sozinho**; máx. 3 visíveis e o 4º entra em fila; pausa no hover, no foco (`focusin`) e com a janela sem foco
  (`blur`) (`micro-interactions.md` §9; comparativo 12/2026: React Spectrum, Radix).

**10. Cor: acento só para alerta e ação**
- Tela de sala de controle aberta por horas: dark + **um** acento para alertas, botões e pontos de status
  (logística `DftsSH-jnfs_1`, `dashboard-ui` padrão 15). Histórico neutro, acento no "agora" ou no que pede ação
  (padrão 11). Cor do delta pelo sentido bom/ruim, não pelo sinal (padrão 16).

**11. Dark mode**
- Web app de uso diário: os dois temas com seletor **Claro / Escuro / Sistema** (padrão = Sistema). App nativo/PWA
  segue o tema do sistema, sem seletor (`mobile-app-ui` §14). Sem `#000` (ex.: `#0C1424` ou `#0b0c0e`),
  texto a **87%**, accent clareado, elevação por luminosidade, borda 1px `rgba(255,255,255,.06)`
  (`typography-and-touch.md` §4).

**12. Performance percebida**
- Skeleton no lugar de tela vazia, optimistic UI, streaming de IA token a token, debounce na busca, virtualização,
  code splitting por rota (`ux-patterns` `perceived-performance.md`). Título no primeiro paint.
- Em Electron/Tauri: janela aparece já com o shell desenhado e o conteúdo entra depois; nunca janela branca
  **(complemento)**.

**13. Dashboards e abas (NN/g, 9B)**
- Defina se o painel é **operacional** (decisão imediata, uma tela) ou **analítico** (exploração).
- Valor por **comprimento (barras)** e **posição 2D (linhas, dispersão)**; **sem gauge, pizza, donut, treemap e 3D**
  em painel operacional de uso diário (anel de meta só fora dele, critério em `dashboard-ui` padrão 17) (print `../ux-patterns/assets/visual-refs/9B_dashboards_linha-e-barras_1.jpg`). Cor para **categoria**, não magnitude; nunca o único
  sinal (~8% dos homens têm daltonismo). Gráficos com a skill `dataviz`; padrões em `dashboard-ui`.
- Abas: separe **abas de navegação** de **abas internas** e não misture; 1 nível; rótulos de 1–2 palavras, sem caixa-alta;
  **≥ 2 indicadores** de seleção (linha + negrito/fundo); não selecionadas legíveis; mais usada primeiro; teclado e ARIA.
- Empty state em app complexo: diz o estado ("nenhum registro no período"), ensina a função, dá o botão da 1ª tarefa;
  **nunca "Sem registros" enquanto carrega** (corrói confiança).

**14. Medir: CASTLE, não HEART (NN/g, 9B)**
- Para ferramenta de trabalho (admin, CRM, painel do gestor) use **CASTLE**: **C**ognitive load (NASA-TLX), **A**dvanced
  feature usage (uso de atalhos, filtros salvos, ações em lote), **S**atisfaction (SEQ por tarefa), **T**ask efficiency
  (tempo na tarefa), **L**earnability (tempo até proficiência), **E**rrors (erros de validação, desfazer). HEART fica
  para o app de consumo. Cada dimensão → meta, sinal e medida; pareie com pesquisa qualitativa (métrica diz *se*, não *por quê*).
- Instrumente desde o início **(complemento)**: uso de ⌘K e atalhos (A), erros de validação por campo (E), tempo das
  3 tarefas principais (T).

**15. Padrões de painel e tabela da rodada 10A** (1 frame + legenda por post)
- Tabela de usuários com **alternância Table / Cards**, seleção por linha, chip de plano e barra de uso 30d
  (`DgAT3fVBJ8B`, print em `dashboard-ui`). **Linha expansível só se revelar algo novo** (crítica nos comentários do
  mesmo post) — complemento.
- Fluxo com agente: **o agente propõe com o ganho em número, a pessoa aprova uma vez no painel lateral, o sistema
  notifica** (Wayline `Df1WDAnhbtx`); **prévia do impacto antes de aprovar** (Threshold `DfxspuNBjye`); fila como KPI
  "X de Y prontos, N precisam de você" (Linden `DgH6J4mgMM4`). Detalhes: `dashboard-ui` → `layout-patterns.md` §12.
- Lista reordenável: alça que aparece no hover, cursor `grab`, linha erguida e espaço aberto (`DgM5twdsInO`; regra 7).
- Sidebar/tabs de vidro (@code.xr V15, V20): só sobre foto/conteúdo e com "Reduce transparency"
  (`dashboard-ui/references/glassmorphism.md`); em app aberto por horas, prefira superfície sólida (complemento).

## Checklist (desktop)
- [ ] Shell definido: rail 56–64 ou sidebar 220–260, colapso com tooltip, topbar com 1 CTA e busca/⌘K.
- [ ] Testado em 1024, 1280, 1440 e 1920; nada de scroll horizontal da página (só dentro da tabela).
- [ ] Uma escala tipográfica (1,2), corpo 14 e controle 32 no Trabalho (×1,25 no toque), espaçamento na grade de 8,
      densidade coerente com o uso.
- [ ] Tabela: cabeçalho fixo, total visível, estado na URL, back restaura posição, virtualização se precisar.
- [ ] Tudo alcançável por Tab, 1 tab stop por widget com setas dentro (§6 "Teclado por widget"), foco visível,
      `Esc` fecha, ⌘K funciona, atalhos aparecem no tooltip.
- [ ] Ações de hover e de clique direito também existem num botão visível.
- [ ] Vazio, carregando, erro, texto longo e "nenhum resultado" desenhados.
- [ ] Cobertura completa (kit de 30 telas, rodada 14 `14_fieldnote`): 404 dentro do shell, modal, menu de contexto,
      tooltip, toast, ⌘K e o fluxo de conta (entrar, 2 etapas, recuperar e criar senha), além das telas principais.
- [ ] Um acento; alertas com cor + ícone + texto; delta pelo sentido bom/ruim.
- [ ] Motion só funcional; `prefers-reduced-motion` respeitado; toasts no canto inferior direito.
- [ ] Dark e light revisados; contraste 4,5:1 texto, 3:1 bordas e ícones.
- [ ] Nativo: atalhos ⌘/Ctrl por SO, área dos botões de janela reservada, ordem de botões de diálogo do SO.
- [ ] Entre 840 e 1023px a tela ainda é "expanded": rail + 1 painel, sem cair para layout de celular.
- [ ] Tabela: 1ª coluna identificadora fixa, edição em painel lateral não modal, ações em lote.
- [ ] Gráficos de barras/linhas (sem gauge/pizza/donut no painel operacional); abas com 2 indicadores.
- [ ] Metas CASTLE definidas (tempo de tarefa, erros, uso de recursos avançados).

## Workflow
1. **Defina o uso**: quem abre, por quanto tempo, qual a pergunta principal da tela (`dashboard-ui` Workflow §1) e se
   é web no navegador ou nativo (Electron/Tauri, macOS/Windows).
2. **Escolha o shell e a densidade** pelas regras 1–3; abra **uma** imagem de `references/visual-index.md`.
3. **Desenhe os padrões da tela** com `references/desktop-patterns.md` (tabela, formulário, settings, ⌘K, split view,
   toasts, estados, onboarding, multi-janela).
4. **Tokens e paleta**: `design-direction` (2 base + 1 acento) e `dashboard-ui` "Paleta"; gráficos com a skill
   `dataviz`.
5. **Motion**: só o funcional, valores de `ui-motion`.
6. **Verifique** no navegador com `ext-playwright-cli` nos 4 breakpoints, navegando só por teclado; auditoria com
   `ux-patterns` (Workflow) e `design:accessibility-review`; polish com `ext-impeccable`.

## Onde está o resto
| Preciso de… | Abra |
|---|---|
| Esqueletos rail + top nav, sidebar larga, kanban, detalhe, Gantt | `../dashboard-ui/references/layout-patterns.md` §1 |
| KPI cards, gráficos, densidade, card de IA | `../dashboard-ui/references/layout-patterns.md` §2–5 |
| Movimento de dashboard (tema em círculo, pílula elástica, troca de página com blur) | `../dashboard-ui/references/layout-patterns.md` §6 |
| Paletas de painel escuro/claro/glass e anti-padrões | `../dashboard-ui/SKILL.md` "Paleta" e "Anti-padrões" |
| Exemplo por domínio (saúde, CRM, logística, fintech, RH) | `../dashboard-ui/references/domain-examples.md` §1–13, §21c, §22–26 |
| Glassmorphism (login, sidebar, cards) | `../dashboard-ui/references/glassmorphism.md` |
| Botão, settings, paginação, ⌘K, toolbar, tooltip de arraste | `../ux-patterns/references/components-checklists.md` §1–8 |
| Escala 1,2 vs 1,25, alvo 24/44, grade de 8, contraste, dark mode | `../ux-patterns/references/typography-and-touch.md` §1–6 |
| Leis (Fitts, Hick, Doherty, Proximity, Von Restorff, Tesler) | `../ux-patterns/references/ux-laws.md` |
| Dashboard com cara de IA e fonte genérica | `../ux-patterns/references/dark-patterns.md` §B–C |
| 31 itens de performance | `../ux-patterns/references/perceived-performance.md` |
| Toasts, drag/upload, pílula que desliza, foco em gráfico | `../ui-motion/references/micro-interactions.md` §9, §10, §12, §13 |
| Skeleton, loaders, progresso | `../ui-motion/references/loaders-and-refresh.md` |
| Onde motion não faz sentido; um momento animado por tela | `../ui-motion/references/scroll-and-screen-transitions.md` §2, §5 |
| Tokens CSS (toast stack, reorder, reduced-motion) | `../ui-motion/references/css-recipes.md` §0, §9–11 |
| Paleta 2 + 1, 60/30/10, rampa de tons, sombra tingida | `../design-direction/references/color-palettes.md`, `layers-and-trust-layout.md` §4 |
| Par tipográfico | `../design-direction/references/typography-pairing.md` |
| Padrões detalhados desta skill | `references/desktop-patterns.md` |
| Pesquisa NN/g completa (tabelas, dashboards, abas, empty state, CASTLE) | `../ux-patterns/references/nng-research.md` |
| Bibliotecas (shadcn, Radix, React Aria, Mantine, HeroUI…): critérios e recomendação condicionada ao stack | `references/component-libraries.md` |
| Onde buscar inspiração (Dribbble, Behance, kits Figma, shadcn blocks) e prints da pesquisa 9 | `references/benchmark-sources.md` |
| Quais imagens abrir | `references/visual-index.md` |

## Imagens
Esta skill **não tem imagens próprias**: o índice aponta para as das skills de tema. Cada uma custa contexto; abra
1–2 escolhidas pela coluna "quando abrir". Atalhos: shell com sidebar larga `DfV39ohhwAC`, rail + top nav
`De12lc1vUmr`, sidebar recolhível `DfMH6YTTcwx`, ⌘K `DeUr5-AhdvQ`, settings `DdRneVWhBSY`, paginação `DdtzWoMhLtW`,
toasts `DXRpZTTMr9a`, kit de 30 telas de app (estados, settings, login) `referencias/prints/14_fieldnote_S*.jpg`.

## Skills externas (dependências)
Pode delegar para `ext-impeccable`, `ext-playwright-cli` e `ext-transitions-dev`. Elas **não** fazem parte da repo;
são instaladas por `scripts/install-external-skills.sh`. Confira se a pasta existe em `.claude/skills/<nome>/` ou
`~/.claude/skills/<nome>/`; se faltar, **pergunte ao usuário** antes de rodar o script. Sem elas, siga com as
references das skills de tema.
