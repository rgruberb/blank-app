# Índice visual — dashboard-ui

Imagens em `../assets/visual-refs/<ID>.jpg`. Cada folha é uma grade 4x3 com 12 quadros do vídeo em ordem
cronológica (ler da esquerda para a direita, linha por linha). Nos reels de @_code_and_chill_ e @code.xr cada quadro
tem a UI em cima e o snippet de código do efeito embaixo; em `DfV39ohhwAC` e nos reels de @felvrabr os quadros são
close-ups da própria UI (mockup num tablet, sem código; abre e fecha com a tela da marca FELVRA).
Hex citados são aproximados (amostrados de JPEG comprimido).

| arquivo | autor | URL | domínio | estilo | o que mostra | quando abrir |
|---|---|---|---|---|---|---|
| `De12lc1vUmr.jpg` | @_code_and_chill_ | https://www.instagram.com/reel/De12lc1vUmr/ | Vendas de varejo ("Cellar Supply Co.": Dashboard, Analytics, campanha "Spring Launch") | light monocromático + dark | Top nav em pílulas, rail preto flutuante. **Dashboard:** 4 KPI cards com visuais diferentes (preto com mini-barras, branco com linha, cinza com anel, cinza com barras), card preto "Sales performance" com gauge 79%, gráfico de barras de receita. **Analytics:** 5 KPIs com sparkline, área + breakdown. **Spring Launch:** kanban de tarefas da campanha. Troca para dark com círculo que se expande (`startViewTransition`) | Dashboard claro minimalista, KPI-mestre invertido, gauge em card preto, toggle dark/light animado |
| `Deoi1WhP83h.jpg` | @_code_and_chill_ | https://www.instagram.com/reel/Deoi1WhP83h/ | Gestão de projetos em equipe (Home, Tasks, By project, Settings) | dark neutro, superfícies glass "tinted" | **Home "Good morning, Lin":** anéis de atividade (Tasks 3/8, Focus 1.1h/2h, Meetings 1/4), "Up next" com evento destacado em azul e botão Join, "My tasks" com checks magenta, timer de foco 24:43, "This week" barras rosa. **Ilha "Focus" no topo** que expande para "25-minute block 24:58" + toast "Focus started — notifications are held". Kanban, donut "By project 333 finished", Settings (wallpapers, accent, Glass Clear/Tinted, Reduce transparency) | Home pessoal, anéis/progresso, kanban, preferências de aparência, ilha dinâmica |
| `DfCWtPgPcfP.jpg` | @_code_and_chill_ | https://www.instagram.com/reel/DfCWtPgPcfP/ | Portal de corretora de seguros marítimos ("Moorly") | dark teal + light teal | **Home "Good morning, Noa":** 4 KPI cards tingidos (teal, marrom, azul, ferrugem) com sparkline, área teal, lista "Waiting on you" com chips. **Pipeline** kanban de 6 estágios. Transição de página = **ondas do mar ocupando a tela**. **Detalhe "Pell Harbor Ferry Co."** (light): stepper-rota, cotação com slider (`$66,104` → `$66,500`) e card "Indicated premium" | Portal B2B: home com KPIs coloridos, pipeline, detalhe com stepper animado, cotador com slider |
| `DffBnb2vlUn.jpg` | @_code_and_chill_ | https://www.instagram.com/reel/DffBnb2vlUn/ | Analytics de receita SaaS (Funnels, Campaigns, Cohorts) | dark azul com glow | Rail de ícones. **Funnels:** lista de funis à esquerda + funil em 5 barras (1ª azul cheia, demais caindo). **Campaigns:** board de colunas e detalhe com funil em barras verdes + `$10,292` + barras finas no tempo. **Cohorts:** 4 KPI cards + **heatmap de retenção em triângulo** em intensidades de azul. Entre páginas o conteúdo some num desfoque azul | Funil, coorte, analytics SaaS escuro; transição de página com blur |
| `DfkNvnePItL.jpg` | @_code_and_chill_ | https://www.instagram.com/reel/DfkNvnePItL/ | App de orçamento familiar (Home, Cards, Insights) | dark verde musgo + menta | Sidebar com pílula ativa menta. **Home "Good morning, Ines":** cartão de crédito 3D verde, saldo `$24,627.72` com área, barras de gastos. **Cards:** cartão grande + toggles e slider de limite. **Insights:** 4 KPIs, barras verdes + linha, **barras horizontais por categoria** e anel de orçamento. Entre páginas: blur verde | Fintech pessoal; pílula ativa elástica vertical; cartão como hero |
| `DfrqAX9v59S.jpg` | @_code_and_chill_ | https://www.instagram.com/reel/DfrqAX9v59S/ | Smart home (Home, Security, Climate) | glass cinza grafite | **Home "Good morning, Noor":** câmera hero com miniaturas, tiles (20 / 9:00), dial de termostato 20.5°, chips de cena. **Security:** grid de câmeras 1 grande + 4. **Climate:** 2 dials de termostato com modos e **grade de agenda semanal** (células brancas = ligado). Item ativo em pílula branca | IoT, dashboards com mídia, controles (dial, agenda) |
| `DfV39ohhwAC.jpg` | @ui.iliasmiah000 | https://www.instagram.com/reel/DfV39ohhwAC/ | Saúde — prior authorization ("Veyra Health", Overview) | dark neutro + mint | Entrada: sidebar aparece, depois o conteúdo. 5 KPIs com chips; "Requests vs decisions" (barras neutras + atual mint → linhas em fita com tooltip); gauge de ticks 92%; **"Open pipeline" em barras de ticks empilhados** por estágio; tabela "Needs attention"; card "Veyra Assistant" com orbe e CTA "Review 4 cases" | **Melhor referência de hierarquia e densidade.** Dashboard operacional escuro, card de IA, gauge |
| `DeoGCPlzKOs.jpg` | @code.xr | https://www.instagram.com/reel/DeoGCPlzKOs/ | Autenticação ("Glassy Login Form V3": Welcome Back ↔ Create Account) | glass dark + cyan | Card de vidro com **cantos superior-esquerdo e inferior-direito chanfrados** e triângulos ciano. Login (email, senha, remember, Sign in) e cadastro (nome, email, senha + confirmar). **Troca entre os dois:** o formulário some, o card vira um quadrado vazio com o logo, um anel de luz pulsa e o outro formulário aparece | Tela de login/cadastro glass e a transição entre elas |
| `DfHrMboTVDZ.jpg` | @code.xr | https://www.instagram.com/reel/DfHrMboTVDZ/ | CRM ("Glassy Dashboard V7 + Crm": Home, Customer Intelligence, Performance & Audit) | glass quente sobre foto | Rail escuro vertical com tooltip. **Home "Hello, ...":** 1º KPI em vidro âmbar, demais escuros (`$99,664`, 35, 45,000, `$59,900`), **barras como pilares de luz** com a selecionada em laranja, donut multicolor. **Customer Intelligence:** perfil com avatar azul, linhas roxo/verde, gauge verde 83–94%, barras horizontais coloridas, tabela. Páginas entram desfocadas | Glass sobre fotografia; StatCard React de referência |
| `DfKPFDwz2aA.jpg` | @code.xr | https://www.instagram.com/reel/DfKPFDwz2aA/ | CRM (legenda "V8"; no vídeo o título é "V18": Home, Leads, Reports, Calendar) | glass dark quente + azul | Abre com a foto limpa, os widgets surgem do desfoque. Sidebar glass, títulos em **serifa** ("Good Afternoon, Sarah", "Leads", "Reports", "Calendar"). **Coluna direita fixa** com 3 widgets (azul com barras brancas, bronze `$2,450`, escuro com área `95,215`) que fica no lugar entre páginas enquanto os números mudam. Reports: barras azuis + donut; Calendar: eventos coloridos | Coluna de widgets persistente, serifa "premium", glass sobre foto |
| `DfMH6YTTcwx.jpg` | @code.xr | https://www.instagram.com/reel/DfMH6YTTcwx/ | Navegação ("Glassy SideBar V5", "Vertix") | glass quente | **Estado recolhido:** rail de ícones com tooltips ("Dashboard", "Projects") e badges. **Expande** ("Collapse" tooltip) para sidebar completa: busca, MAIN/WORKSPACE, badges, sub-itens de Projects, Night mode, usuário. Hover mostra pílula com borda clara que desliza de item em item | Sidebar recolhível (rail ↔ larga), anatomia de navegação, hover em pílula |
| `Dfui4V5BMbz.jpg` | @felvrabr | https://www.instagram.com/reel/Dfui4V5BMbz/ | Gestão agrícola ("Verdan Farm OS": Overview / Irrigation de fazenda) | dark verde-oliva + lima, sobre foto aérea | **Foto aérea da fazenda é o canvas**: talhões como polígonos com pins/rótulos ("Field 03 · Dry" âmbar), toggles de camada NDVI/Moisture/Yield/Pivots. **Popover do talhão** (foto do trigo, chip "Low moisture", 18%) com CTA lima "Start irrigation" → vira "✓ Irrigating · 40 min" e o polígono muda de cor. Painel "Farm Overview" (Ana P., Farm manager): Avg NDVI 0.77 "Healthy", Pivots running 2 (pirulitos, "Max 4"), Soil moisture 27→31% "Rising", **Crop health gauge 33%→92% TODAY**, plano de irrigação com **progresso segmentado "Zones irrigated 3/4"**, Recent Messages. Embaixo: Crop Mix (anéis 1,240: 48/32/20%) e Harvest Forecast (12 barras, Mar em lima "4.2k t") | **Principal referência de progresso e gamificação**; ação → feedback de estado no mapa; gauge que enche; checklist segmentado; mapa/foto como hero operacional |
| `DfpCOjIB1Rb.jpg` | @felvrabr | https://www.instagram.com/reel/DfpCOjIB1Rb/ | Usina solar ("Helion Solar plant OS") | dark azul-ardósia + âmbar, sobre foto aérea | Mesmo template do Verdan: foto dos painéis, blocos A/B/C/Substation, pin "B-12 · 312 kW". Popover "Inverter B-12" com chip "Alert" e CTA âmbar "Dispatch technician" → "Crew 3 · ETA 11:50". "Plant Overview" (Laura M., Site manager): Generation today 47.4→48.6 MWh "On track", Crews on site 2→3, Irradiance 817→842 W/m² "Clear", **Performance ratio 33%→91% TODAY**, work order "Inverter B-12 · fan fault" com **"Pre-job checklist 3/4"**. Energy Mix (anéis 6.4: 62/26/12%), Generation 12 meses (Jul âmbar "1.42 GWh") | Painel de operação de campo; mesmo layout com outro acento (troca de tema por domínio); despacho de equipe com ETA |
| `Dfr9S5yhlvX.jpg` | @felvrabr | https://www.instagram.com/reel/Dfr9S5yhlvX/ | Resort de vilas de praia ("Maren": Overview, Villas, Reservations, Guests, Concierge, Revenue) | dark verde-petróleo + menta e coral, sobre foto aérea | Foto aérea do resort com pins ("Villa 04 · $1,070/night", "V06 · Booked"), chip de clima "29° · Calm sea", **anel de ocupação "5/6 · 83%" → "95%" → 100%**. **Gantt de reservas** (barras coral por hóspede, coluna de hoje "31" destacada) + grade de ocupação 94% (células menta) + área "Revenue per night $5,350 New Year's Eve" com tooltip. **Chat do hóspede** ("Any villa left for New Year's?") com chip de resposta "Send booking · Villa 04" → nova barra menta "E. Hartley · 4 nights · $4,280" e o anel sobe | Reservas/hospitalidade; Gantt; conversa que vira transação; meta de ocupação que se completa |
| `Dfj_FGsTAVB.jpg` | @code.xr | https://www.instagram.com/reel/Dfj_FGsTAVB/ | Admin/CRM genérico ("Glassy Dashboard V30": Overview, Reports, Deals Pipeline, Customers, Products) | glass cinza-mauve claro sobre foto de quarto + azul | Abre só com a foto; painéis surgem do desfoque. **Overview:** avatares da equipe, **dial circular 50°→65°** com toggle, `$19.5k`→`$23.1k` com área, barras com a atual em azul, card de perfil com player. **Reports:** 4 KPIs + donut que entra girando. **Deals Pipeline:** 4 KPIs (`$342.7k`, `$74.7k`, 8%, `$8.9k`) + kanban de 5 colunas. **Customers:** tabela com avatares coloridos. **Products:** grade de cards com **ícones 3D brilhantes** coloridos, barra de estoque verde e toggle. A legenda diz "purple & white", mas no vídeo o acento é azul `~#6888a8`–`#4a8fe0` | Glass claro (não escuro) sobre foto; grade de produtos com ícone 3D; dial que anima |
| `DfXoXVFPBfd.jpg` | @_code_and_chill_ | https://www.instagram.com/reel/DfXoXVFPBfd/ | Campanhas de anúncio de gravadora ("Ad Campaign Dashboard", marca ~"Amplo"; Overview, Reports, Campaigns) | dark quase preto + azul | Top nav em pílulas (ativa azul `~#7088e0`). **Overview "Good morning, Imogen":** gasto `£19,076.74`→`£23,094.80` contando, **anel multicolor (azul, verde, amarelo, vermelho) com orbe azul no centro**, área `75,365`, tabela de campanhas com pílulas, card com 3 números + barra azul. **Reports:** lista de relatórios à esquerda + "Total 140,708" em **barras horizontais coloridas** por canal. **Campaigns:** lista com aprovações pendentes (botões azuis) ↔ **board de 5 colunas**. Snippet `slidePill` (GSAP, clip-path) | Marketing/mídia paga; anel de distribuição de verba; reports por canal; list ↔ board |
| `DfeT74YvQaD.jpg` | @_code_and_chill_ | https://www.instagram.com/reel/DfeT74YvQaD/ | CRM de estúdio de design de interiores (Overview, Pipeline, Schedule, Growth) | dark marrom-sépia quente | Tudo em tons de café `~#261e13`–`#4b3f2f`, ativo em **pílula creme** na top nav, rail de ícones à esquerda com item ativo em quadrado claro. **Overview:** `$41,849.73`→`$48,490.60` com linha, receita com linha + barras fantasma, listas. **Pipeline:** 4 colunas de cards de cliente com avatar e botão circular. **Schedule:** chips de pessoa + **agenda em colunas por dia** com blocos. **Growth:** 4 KPIs, barras creme e **anel de progresso** com %. Snippet `slidePill(... { radius = 12 })` com comentário "the leading edge runs ahead, the trailing edge catches up" | Paleta monocromática quente (alternativa ao preto/azul); CRM de serviços; agenda por pessoa |
| `Dfct0mNvg3f.jpg` | @_code_and_chill_ | https://www.instagram.com/reel/Dfct0mNvg3f/ | Admin de e-commerce de velas (Overview, Products, Analytics) | dark vinho/magenta com glow laranja e azul | Sidebar larga magenta `~#781840` com grupos, badges e card de plano/anel no rodapé; CTA rosa `~#bf6888`. **Overview "Good morning, Noor":** `£9,318.40`, chips de filtro, **área empilhada rosa/amarelo/azul**, coluna direita com "23" + **3 barras de progresso coloridas** + lista + anel, faixa de 4 mini-KPIs com ícone colorido. **Products:** grade de cards com **monograma em pastel** (SF, FL, SC, WR, ST...) ↔ tabela. **Analytics:** 4 KPIs com ícone (rosa, amarelo, azul, laranja) + área empilhada larga. Snippet do `slidePill` cruzando eixos ("stretches like a strap") | E-commerce/loja; área empilhada por canal; placeholder de produto por monograma; grid ↔ tabela |

## Prints únicos da rodada 3 (`<ID>_<n>.jpg`)

Não são folhas de contato: cada arquivo é um slide/print. Descrição completa em `domain-examples.md` §20.

| arquivo | autor | URL | domínio | estilo | o que mostra | quando abrir |
|---|---|---|---|---|---|---|
| `DXeeUP7FKGs_1.jpg` | @rish_designs (collab @ultimateuiux) | https://www.instagram.com/p/DXeeUP7FKGs/?img_index=1 | App de trading "Markets" (iOS) | dark `~#0B0B0D` + verde-limão `~#D4FF3A` | **Lista:** busca, abas Stocks/Crypto/ETFs/Kits, "Today's Movers" em cards, "All Assets" (logo + ticker + nome, preço + pílula de variação), tab bar com pílula limão. **Detalhe "Figma INC":** candles, seletor 1D…ALL, card "AI Report" com selo BEARISH, **Sell vermelho e Buy limão do mesmo tamanho no rodapé** | **Melhor referência para app de investimento** e "design para o momento de decisão"; anatomia do card de ticker |
| `DSIMwtvDluO_1.jpg` | @ramotion (case Borea AI) | https://www.instagram.com/p/DSIMwtvDluO/?img_index=1 | Insights de investimento com IA (mobile) | dark + azul/laranja | Celular sobre rocha: rosca segmentada laranja→azul com score "74", cards de métrica, linha laranja | Score/indicador-resumo em rosca; dashboard mobile de investimento |
| `DSIMwtvDluO_2.jpg` | @ramotion (Borea AI) | https://www.instagram.com/p/DSIMwtvDluO/?img_index=7 | Mesmo produto, web | dark em moldura com gradiente laranja→roxo→azul | "Top Traded Stocks" (AMD selecionado em azul), faixa "Activate Daily Free Predictions", "Top Traded Index ETFs" com variação verde, "Top Daily Movers" Gainers/Losers | Home de mercado em listas prontas; Gainers/Losers em duas colunas |
| `DSIMwtvDluO_3.jpg` | @ramotion (Borea AI) | https://www.instagram.com/p/DSIMwtvDluO/?img_index=9 | Kit de UI | bento escuro | Botão-pílula em gradiente, card "Top Traded Index ETFs", chip "VOO +0.07%", ícone do app, set de ícones, linha com cursor vertical + ponto de leitura + seletor de período | Chip de ticker; gráfico de detalhe com cursor |

Fontes da rodada 3 **sem imagem** (prints PNG não convertidos; use a descrição em `domain-examples.md`):
`Dfz0mLAzsjg` (§14), `Dfjx6Stv3-d` (§15), `Dfo0F0Pvo4Y` (§16; agora com os prints do cross-post `1A3pMvMBW2_1–_3`,
abaixo), `DfuS2Jbzsjt` (§17), `Dfw4gEmz87N` (§18),
`DfrtgFyTmOM` (§19), `DX_bA4rCWf0`, `DVv7OOECewR`, `DYJwy9aCSYP` (§21).

Prints do @noahelhadedy (`De_J0aOl9SJ_2` Kokonut UI, `Df1eAHODjT9_2` Humbleicons) não ficam aqui: estão em
`ui-motion/assets/visual-refs/` e `design-direction/assets/visual-refs/` (ícones de traço fino consistentes servem a
dashboards, complemento).

## Prints da rodada 2 (`<ID>_<n>.jpg`, 18/11/2026)

Prints únicos de carrossel (não folhas de contato). Descrição em `domain-examples.md` §22–26.

| arquivo | autor | URL | domínio | estilo | o que mostra | quando abrir |
|---|---|---|---|---|---|---|
| `DfcdrhgFFMR_1.jpg` | @shohan.designs (Orbix Studio) | https://www.instagram.com/p/DfcdrhgFFMR/?img_index=2 | Fintech "Vaulto" | dark + laranja | Sidebar agrupada com badges, saldo grande + composição, CTA laranja único, cards de moeda granulados, gráfico com tooltip, atividade | **Melhor referência de dashboard fintech web** e ordem de leitura |
| `DfcdrhgFFMR_2.jpg` | @shohan.designs | https://www.instagram.com/p/DfcdrhgFFMR/?img_index=3 | Vaulto (direita) | dark | Card tracejado "Add another currency", barras semanais com só Wed aceso, Sankey de moedas, heatmap de cashflow | Estado vazio que convida; Sankey; heatmap |
| `DfcdrhgFFMR_3.jpg` | @shohan.designs | https://www.instagram.com/p/DfcdrhgFFMR/?img_index=4 | Vaulto | recorte 3D inclinado com desfoque | Gráfico de 2 linhas com tooltip e ponto laranja | Molde de apresentação (recorte em perspectiva) |
| `DftsSH-jnfs_1.jpg` | @webdesignssphere | https://www.instagram.com/p/DftsSH-jnfs/?img_index=1 | Logística "Alpha." | dark + laranja, teal nos dados | 4 KPIs com delta, Income Tracker hachurado, heatmap teal, card de rastreio com timeline e ligar/mensagem, "Create New Request" no topo | Painel de sala de controle; status → ação |
| `DfaQe-CiBfJ_1.jpg` | @uiuxcenter (design @rondesignlab) | https://www.instagram.com/p/DfaQe-CiBfJ/?img_index=2 | Score de crédito "CreditPros" | claro pastel + oliva/rosa-terroso | Score 730 +6 pts Excellent dentro de faixas com marcador, abas com badges, cards de crédito em gradiente | Score financeiro; tema claro com gradiente |
| `DfaQe-CiBfJ_2.jpg` | @uiuxcenter | https://www.instagram.com/p/DfaQe-CiBfJ/?img_index=5 | CreditPros | vidro terroso | Grade mensal de pagamentos ✓ limão / ✕ cinza + "Make a Payment" | Histórico ✓/✕; base de streak |
| `DfUvP_ulPC6_2.jpg` | @shohan.designs | https://www.instagram.com/p/DfUvP_ulPC6/?img_index=3 | Saúde "CareNest" | dark petróleo + teal, bege nos gráficos | KPIs com subtotal, gauge em gradiente, histograma bicolor, risco 12/24/72 com arco de traços "Ai Insight" | Painel clínico escuro; risco em faixas |
| `Dfus5sWFAov_1.jpg` | @orbixdashboard | https://www.instagram.com/p/Dfus5sWFAov/?img_index=2 | Perfil de atleta "Deuce" | claro + verde-oliva único | Win rate, curva por piso, confrontos, tactic map, perfil, área no tempo, donut por piso | Dashboard de perfil (pessoa + números); forma do gráfico pela pergunta |
| `DfUWa0jAed7_1.jpg` | @uiuxsharon | https://www.instagram.com/p/DfUWa0jAed7/?img_index=1 | Saúde "MediCore" | claro + azul | Hero com saudação + resumo do dia e corpo 3D, 4 KPIs com mini-barras, donut, tabela com chips | Saúde claro; **contraexemplo** de delta verde em alerta |

Avaliados e **não copiados**: `DfaQe-CiBfJ_3`, `DfUvP_ulPC6_1`, `Dfus5sWFAov_2/_3`, `DftsSH-jnfs_2`, `DfUWa0jAed7_2`
(redundantes com os acima); `DfRucYFjrac_*` (tipografia → `ux-patterns`); `DfowdSMiPzc_*` (quant → `quant-investing`).
Rodada 1: `DfkBGDyDgqS_2` (BoardUI: donut de anéis, barras lima "$7,462 +14.8%", date range com presets) foi para
`design-direction` como referência de biblioteca; vale como dica de date picker com presets (Today … All time).

## Prints das rodadas 5–7 (`<ID>_<n>.jpg`)

Prints únicos de carrossel/reel. Descrição em `domain-examples.md` §16, §22b e §27–29. Os da @felvrabr e do
Code & Chill são quadros pequenos (≈330–600 px): servem para ver layout, não para ler hex.

| arquivo | autor | URL | domínio | estilo | o que mostra | quando abrir |
|---|---|---|---|---|---|---|
| `Dfr6X8qFPwC_2.jpg` | @shohan.designs (Orbix Studio) | https://www.instagram.com/p/Dfr6X8qFPwC/?img_index=2 | Cripto "Zentra" (metade esquerda) | dark + roxo, linhas laranja/azul | Sidebar MAIN MENU / FINANCE OPS com "Ask AI ⌘D", card de onboarding "Finish Setup 2 of 4 · Skip · Next", faixa de KPIs, Market Trends com 3 linhas sobre barras de volume e tooltip, tabela de transações em 2 colunas | Dashboard cripto web; onboarding dentro da sidebar |
| `Dfr6X8qFPwC_3.jpg` | @shohan.designs | https://www.instagram.com/p/Dfr6X8qFPwC/?img_index=3 | Zentra (metade direita) | dark + roxo | Painel Convert (abas Buy/Sell/Swap/Convert, BTC → ETH, botão roxo), Watchlist com variação, Transaction Status em barras por estado com %, card de QR "Activate QR" com mensagem de erro escrita | Coluna lateral ação + monitor; progresso por estado |
| `1A3pMvMBW2_1.jpg` | Code & Chill (Facebook; = `Dfo0F0Pvo4Y`) | https://www.facebook.com/share/r/1A3pMvMBW2/ | Crédito privado: imóvel "Casa Duna" | marrom-oliva + vidro, acento limão, gauge amarelo | Sidebar larga com pílula limão, foto grande do ativo + miniaturas, gauge semicircular amarelo 63.4%, botões "Record payment" | Página de ativo/detalhe com foto; §16 e §27 |
| `1A3pMvMBW2_2.jpg` | Code & Chill (Facebook) | https://www.facebook.com/share/r/1A3pMvMBW2/ | Crédito privado: Portfolio | idem, sidebar recolhida em rail | KPIs em cards de vidro, área "$14.18m" com botão limão | Portfólio com número grande; sidebar que recolhe entre telas |
| `1A3pMvMBW2_3.jpg` | Code & Chill (Facebook) | https://www.facebook.com/share/r/1A3pMvMBW2/ | Crédito privado: Risk | células terracota, seleção com contorno limão | Matriz de risco em um tom com célula selecionada por contorno + lista de imóveis com miniatura | Heatmap de risco monocromático; §16 |
| `Df4Shdgmafx_1.jpg` | @felvrabr | https://www.instagram.com/p/Df4Shdgmafx/?img_index=1 | Café "Caféra Coffee Farm OS" (capa) | dark verde + laranja, sobre foto aérea | Tablet com o OS inteiro: rail de ícones, talhão com pino "Plot 03 · Harvesting", toggles Ripeness/Moisture/Yield/Crews, Harvest Overview 2x2, Harvest order 3/4 segmentado, Variety Mix, Forecast, mensagens | Canvas operacional verde + laranja; layout geral |
| `Df4Shdgmafx_2.jpg` | @felvrabr | https://www.instagram.com/p/Df4Shdgmafx/?img_index=2 | Caféra: Ripeness map | idem | Talhão laranja "Plot 03 · Ready" + cartão com foto das cerejas, "82% ripe", Brix/Moisture e **CTA único "Start harvest"** | Dado → ação num cartão sobre o mapa |
| `Df4Shdgmafx_4.jpg` | @felvrabr | https://www.instagram.com/p/Df4Shdgmafx/?img_index=4 | Caféra: Harvest overview | vidro escuro + laranja | 4 KPIs com chip (On target, +1 sent, Rising): área, pirulitos "Max 4", linha pontilhada, gauge "Season progress 68% TODAY" | KPI 2x2 cada um com visual próprio; gauge de progresso |
| `DfuhN08lTWN_3.jpg` | @felvrabr | https://www.instagram.com/p/DfuhN08lTWN/?img_index=3 | Agro "Verdan": Field sidebar | vidro escuro sobre foto aérea, acento lima | Sidebar de vidro com Fields ativo em pílula clara e ponto lima em Health; pins "Field 01 · Soy", "Field 03 · Dry" âmbar | Sidebar flutuante sobre mapa/foto |
| `DfuhN08lTWN_5.jpg` | @felvrabr | https://www.instagram.com/p/DfuhN08lTWN/?img_index=5 | Verdan: Crop Mix | vidro escuro + tons de verde | Anéis concêntricos com total "1,240 hectares" e legenda grande em % (48/32/20) | Composição em anéis com legenda legível |
| `Dfr4RMBlaPH_3.jpg` | @felvrabr | https://www.instagram.com/p/Dfr4RMBlaPH/?img_index=3 | Resort "Maren": grade de reservas | dark petróleo, barras terracota/teal | Gantt villa × dia com hoje (31) destacado, barra nova teal com **tooltip "Drag to extend · 4 nights · 29 Dec → 2 Jan · $4,280"**, filtros em pílula, chat da hóspede | Gantt de reservas; tooltip de arraste com resultado |
| `Dfr4RMBlaPH_4.jpg` | @felvrabr | https://www.instagram.com/p/Dfr4RMBlaPH/?img_index=4 | Maren: ocupação e receita | idem | Ocupação "94% ▲ 6 pts" em calendário de quadrados teal; "Revenue per night $6,420" com 2026 teal vs 2025 pontilhado | Comparar ano atual × anterior na mesma curva; calendário-heatmap |
| `DffCenmFASU_1.jpg` | @shohan.designs | https://www.instagram.com/p/DffCenmFASU/?img_index=1 | App fitness (home) | preto + teal, foto desfocada | "Your Body Is Ready" + "Start Workout", 93% e 89% em fonte de matriz de pontos com arco fino, tab bar flutuante + botão teal | Score do dia + 1 ação em app mobile |
| `DffCenmFASU_2.jpg` | @shohan.designs | https://www.instagram.com/p/DffCenmFASU/?img_index=2 | App fitness (treino) | idem | Card-hero "Upper Body Strength", "Workout Progress 68%" em barra com marcador, Exercises 8/12, Workout Time 28:42, lista de exercícios | Barra de progresso segmentada com N/M |
| `DffCenmFASU_4.jpg` | @shohan.designs | https://www.instagram.com/p/DffCenmFASU/?img_index=4 | App fitness (3 telas) | idem | Home, treino e nutrição lado a lado (calorias 1,684, score 88, hidratação 2.3, conquistas em mini-anéis) | Visão do sistema mobile inteiro |
| `DfmwyDclA0Q_2.jpg` | @shohan.designs | https://www.instagram.com/p/DfmwyDclA0Q/?img_index=2 | Finanças pessoais: Cashflow | dark + azul, botão lima | Daily/Weekly/Monthly, barras azuis com tooltip, This week/Last week/Change, Income/Outcome com delta, transações, tab bar flutuante | Cashflow mobile; **conferir a conta** (Change não fecha) |
| `DfmwyDclA0Q_4.jpg` | @shohan.designs | https://www.instagram.com/p/DfmwyDclA0Q/?img_index=4 | Finanças pessoais (3 telas) | dark + azul (ação) e lima (score) | Home "My balance $50,764.00" + Add Money/Send Money + score 74% Excellent!, Cashflow e chat "Lumen AI" com atalhos | Dois acentos com papel fixo; copiloto de IA no app |

Avaliados e **não copiados**: `DfcdrhgFFMR_2–_4` da rodada 7 (mesmos quadros de `DfcdrhgFFMR_1–_3`, resolução menor);
`1CTThcky5H_1–_3` (Code & Chill no Facebook = `DffBnb2vlUn`, já na folha acima); `DfuhN08lTWN_4` (mesmo template de
`Df4Shdgmafx_4`); `Dfr4RMBlaPH_2` (muito pequeno); `DfmwyDclA0Q_3` (no meio da transição). Os prints das curadorias do
@noahelhadedy foram para `ui-motion` (`De_J0aOl9SJ_*`, `Dfo__tSjk9k_*`) e `design-direction` (`Df1eAHODjT9_*`); o
`Dfr6X8qFPwC_1` (tablet nas mãos) para `design-direction`.

## Prints das rodadas 9B e 9C (23/11/2026)

| arquivo | autor | URL | o que mostra | quando abrir |
|---|---|---|---|---|
| `9B_dashboards_linha-e-barras_1.jpg` | NN/g (artigo) | https://www.nngroup.com/articles/dashboards-preattentive/ | "Weekly Statistics" em **linha** com pontos (seg–dom) + "Usage Overview" em **barras horizontais** a–d com trilho cinza | Defender barras/linhas contra gauge/donut (`layout-patterns.md` §11). Obs.: as barras usam 4 cores sem rótulo de texto, o que o próprio critério pede para evitar |
| `ref_dribbble_dashboard-ui_1.jpg` | Dribbble (galeria da tag) | https://dribbble.com/tags/dashboard-ui (URL inferida pelo nome do print) | Grade de shots: "Overview Panel" claro (RonDesignLab) num monitor, painel escuro com grafo e 45% (George Railean), stats de atleta (Nixtio); banner de cookies cobre um canto | Mostrar tendência visual de dashboards; não usar como regra (`domain-examples.md` §30a) |

Avaliados e **não copiados**: `ref_dribbble_dashboard-ui_2` (quase igual ao _1); os prints 9E de @shohan.designs,
@code.xr, @_code_and_chill_, @ui.iliasmiah000 e @designmotionhq (miniaturas 441×244 do Instagram, UI ilegível; posts
descritos em `domain-examples.md` §30b).

## Prints da rodada 11 (`11_<app>_<print>.jpg`, 30/11/2026)

Frames de reel (app gravado em ≈ 1440 px). Relatório completo em `docs/achados/rodada-11.md`; os 61 frames estão em
`referencias/prints/`. Pitchlark, Ventus, Invelo e Frieda (R5-05, R5-07) estão nos visual-index de `segmento-crm` e `segmento-financeiro`.

| arquivo | autor | URL | o que mostra | quando abrir |
|---|---|---|---|---|
| `11_crextio_R2-03.jpg` | @buildindex.dev (Crextio, RH) | reel (sem ID registrado) | top bar só com cápsula de 8 pílulas (sem sidebar); grade de 4 colunas; barras-pílula de métrica; checklist de onboarding como único bloco escuro; fundo creme em degradê | Navegação em top bar para app com áreas planas (`desktop-app-ui` §1); um bloco escuro por tela |
| `11_crextio_R2-05.jpg` | @buildindex.dev (Crextio) | reel | diretório 8/4: busca, chips de time, lista e painel do membro; tela termina em ≈ 55% da altura | Lista → ficha sem trocar de página |
| `11_crextio_R2-06.jpg` | @buildindex.dev (Crextio) | reel | modal de mover candidato: chips de estágio, Cancel / Move to Interview, fundo desfocado | Modal curto de 2 botões (`desktop-app-ui` §1) |
| `11_crextio_R2-08.jpg` | @buildindex.dev (Crextio) | reel | prancha: marcar tarefa → anel de pulso ≈ 450 ms, 2/8→3/8, 18%→32% | Feedback de progresso em checklist (`ui-motion` §19); gamificação leve (`domain-examples.md`) |
| `11_frieda_R5-03.jpg` | @themesbahlab (Frieda, template financeiro escuro) | reel (sem ID registrado) | pilha de telas em perspectiva (Analytics, My cards) e laptop com Documents em grade de 3 colunas; fundo quase preto com vinheta, acento turquesa `#04CACB` | Dashboard escuro com 1 acento; grade de documentos com miniatura clara (`layout-patterns.md` §13) |
| `11_invelo_R4-09.jpg` | @_code_and_chill_ (Invelo) | reel | calendário mensal 8/4 com agenda do dia; dia selecionado com contorno; chips de legenda com contagem | Calendário + agenda lateral; estado vazio "A clear day" está em R4-08 |

## Prints da rodada 12 (01/12/2026; relatório em `docs/achados/rodada-12.md`)

| arquivo | autor | URL | o que mostra | quando abrir |
|---|---|---|---|---|
| `DgXpCLoEo_r_3.jpg` | @juicelab.uiux (Voltera) | https://www.instagram.com/p/DgXpCLoEo_r/ | dashboard escuro de rede de recarga de carros elétricos em tablet; foto do carro como herói; barras de desempenho | Painel de operação com foto de produto como herói |
| `DgFkX4QPZLg.jpg` | @_code_and_chill_ (Raveno) | https://www.instagram.com/reel/DgFkX4QPZLg/ | gestão de avaliações de marketplace: barra lateral, lista longa com estrelas e painel de resposta à direita | Mestre-detalhe escuro (`desktop-app-ui` §1) |
| `DgAZMSyl7H4_1.jpg` | @dailywebdesign (por @sogaso, Domus) | https://www.instagram.com/p/DgAZMSyl7H4/ | casa inteligente em vidro verde: energia em kWh com mini-barras, controle de clima, dispositivos, render 3D da casa | Glass com render 3D como herói (`glassmorphism.md`) |
| `DgWz7i7TRuV.jpg` | @code.xr (Admin V25) | https://www.instagram.com/reel/DgWz7i7TRuV/ | dock lateral flutuante de ícones; três cards de métrica; painel de gráfico | Alternativa à barra lateral fixa |
| `DgN4mqisMGQ.jpg` | @ignat.designer (Bulleon) | https://www.instagram.com/reel/DgN4mqisMGQ/ | kit de 30 telas; modal de verificação em duas etapas com código em caixas; acento verde-limão | Tela de verificação e cobertura de um kit |
| `De_78COzoPO.jpg` | @code.xr (Glassy V5) | https://www.instagram.com/reel/De_78COzoPO/ | janela de dashboard de vidro azul-acinzentado sobre foto de sala ao pôr do sol | Série glass (V5, V7, V8, V58) |

## Vídeo da rodada 13 (03/12/2026; relatório em `docs/achados/rodada-13.md`)

| arquivo | autor | URL | o que mostra | quando abrir |
|---|---|---|---|---|
| `WA20261203a.jpg` | anúncio de @luccas2santos (dashboards possivelmente do @code.xr) | vídeo enviado pelo WhatsApp, sem link | Orbit, analytics escuro: receita com globo decorativo, heatmap de coorte em triângulo, funil com % de conversão entre etapas, tabela de clientes com painel da conta; troca de página com desfoque que resolve em ≈ 500 ms | Coorte e funil (`layout-patterns.md` §14), transição expressiva (`ui-motion` §21) |
| `WA20261203b.jpg` | anúncio de @luccas2santos | vídeo enviado pelo WhatsApp, sem link | Vortix, fintech clara: abas em pílula com a ativa preta, um card laranja entre cards brancos, cartão e toggles de controle, programa de pontos com barra até o próximo nível | Card de destaque e programa de pontos (`layout-patterns.md` §14) |
| `WA20261203c.jpg` | anúncio de @luccas2santos (mesma sala da série Glassy do @code.xr) | vídeo enviado pelo WhatsApp, sem link | vidro sobre foto de sala ao pôr do sol: dock de ícones flutuante, barras cinza com 1 azul, mensagens em 3 colunas, cards salvos tingidos; painéis somem e voltam sobre a foto | Troca de página no vidro (`glassmorphism.md`) |

## Perfis avaliados

Contas lidas nas rodadas 3A/3B/3C avaliadas como fonte para **dashboards e telas de app** (leitura de 18/11/2026).
Nota 1–5 = utilidade para esta skill.

| Handle | Ativo? | Tipo | Nota | O que aproveitar |
|---|---|---|---|---|
| @_code_and_chill_ | sim (~82,1K, 139 posts; também no Facebook como "Code & Chill", 20K) | templates de dashboard em código (reels 5–6 s com snippet) | 4 | Um acento só no dado que importa, pirulitos com meta, barra segmentada, heatmap de quadrados, matriz de risco, kanban de pedidos, `slidePill`. §14–16 + 10 reels antigos |
| @code.xr | sim (~122K) | educador React; UI glass/skeuo com código | 4 | Skeuomorfismo creme, sidebar curva aninhada, coral = urgência; série glass. §17–19 + §8 antigos |
| @rish_designs | (via repost @ultimateuiux) | designer de produto | 4 | App de trading "Markets": momento de decisão, card de ticker, AI Report, Buy/Sell iguais. §20a |
| @ramotion | sim, raro (157K) | agência; cases de marca/produto | 3 | Borea AI: listas prontas, Gainers/Losers, chip de ticker, cursor no gráfico, 404 no sistema. §20b |
| @ui.pixel | sim, irregular (88,2K) | curadoria de telas (repost) | 2 | Fluxos completos: progresso em 4 etapas, rodapé fixo com total, tab bar com ação central, RH com gráfico de pontos. Recentes são de hackathon/patrocínio. §21 |
| @ultimateuiux | sim (120K) | comunidade; ~70% meme | 2 | Só os reposts de @rish_designs |
| @dailywebdesign | sim (581K) | curadoria/repost | 2 | Para painéis: catálogo de 8 loaders (detalhes em `ui-motion`), antes/depois de home de app (paleta única, filtros-pílula com 1 ativo) |
| @uidesignpatterns | sim, raro (413K) | curadoria sem texto | 1 | Pouco para dashboards (404, sites editoriais → `design-direction`) |
| @felvrabr | sim (39 posts, 4,5K; posta quase todo dia) | mockups de "OS" operacional | 4 | Reels indexados acima (`Dfui4V5BMbz` etc.). Rodada 7: carrosséis com 1 componente por slide — Caféra (café, verde + laranja) novo, Verdan e Maren em carrossel; Vinora e Helion só listados. Sem texto explicativo. §28 |
| @noahelhadedy | sim | dicas de bibliotecas de UI | 2 | Listas de bibliotecas de componentes animados e de ícones (prints soltos, não copiados) |
| @gifux | não: 0 posts | — | 1 | Nada |
| @interfacely | não: perfil não existe | — | — | Nada |
| @spruzzo.ui | não: perfil não existe | — | — | Nada |
| @uxmemo | não: perfil não existe | — | — | Nada |
| @twohabitsdesign | não: parado desde 22/11/2022 | — | — | Nada novo |
| @uxdesignmastery | não: parado desde 05/2024 | — | 1 | Nada novo |
| @ui.tips | não: parado desde 02/2023 | — | 1 | Nada novo |
| @nick_buturishvili | não: parado desde 07/2024 | — | 1 | Nada novo |
| @christvizcarra | não: parado desde 11/2024 | — | 1 | Nada novo |

### Perfis novos (rodadas 2, 5, 6 e 7, leitura de 18/11/2026)

| Handle | Ativo? | Tipo | Nota | O que aproveitar |
|---|---|---|---|---|
| @shohan.designs | sim (1.532 posts, 26,4K; CEO do Orbix Studio) | conceitos de fintech, cripto, saúde, fitness em dark | 3 | Vaulto, Zentra, CareNest, fitness, finanças pessoais; legenda curta explica o layout. Mesmo molde de apresentação em todo post. §22, §29 |
| @orbixdashboard | sim (conta de dashboards do Orbix Studio) | conceitos de dashboard | 3 | Deuce (perfil de atleta claro, 1 acento verde). Dados de exemplo quebrados. §24 |
| @webdesignssphere | sim | estúdio; legendas longas com decisões de UX | 4 | Logística "Alpha.": melhor justificativa escrita (acento para tela aberta por horas, status → ação). Já tinha RH (§21c). §25 |
| @uiuxcenter | sim | curadoria (credita autor, ex. @rondesignlab) | 3 | CreditPros: score com faixas, grade ✓/✕. §23 |
| @uiuxsharon | sim | freelancer; mockups | 2 | MediCore: hero com resumo do dia; erros de dado, hashtags aleatórias, imita marca da Amazon. §26 |
| Code & Chill (Facebook) | sim (20K) | mesma pessoa de @_code_and_chill_ | 2 | Só cross-posts dos reels do Instagram; nada novo além de divergências de leitura. §27 |
| @code_and_chill (sem underline) | **não: 0 posts** | — | 1 | Não é @_code_and_chill_. Nada |

### Perfis reconferidos e novos (rodada 9E, leitura de 22–23/11/2026)

Lista geral (foco, risco, Top 15, YouTube/Facebook/newsletters) em `../../design-direction/references/learning-sources.md`.
Aqui só o que importa para **dashboards e telas de app**.

| Handle | Ativo? | Tipo | Nota | O que aproveitar |
|---|---|---|---|---|
| @_code_and_chill_ | sim (84,2K, 143 posts; último 22/11/2026) | templates de dashboard em código | 4 | Planejador de estúdio `Df7dwtMPccu` (agenda), aba que "derrete" `DbfG6fuPE9y`. §30b |
| @code.xr | sim (128K, 124 posts) | demos React | 3 | Admin Dashboard V20 `DgCXLXMTSW7`, Glassy Sidebar V10 `DgC6ruhT2NZ`; legendas de template, "comente Code". §30b |
| @shohan.designs | sim, diário (26,5K, 1.536 posts) | fintech/SaaS | 3 | Finanças em tablet `DgDFfyBFIZN` (lima no escuro), carteira Unipay `Df978CFlMsF`. §30b |
| @ui.iliasmiah000 | sim, várias vezes ao dia (9,3K) | casos SaaS com legenda de decisão | 4 | Metas/limites/alertas do supervisor `DgD79jFhsIf`; papéis e página bloqueada com saída `DgDuN_3h3AU`. Promove serviço. §30b |
| @showcase_ui | sim, vários por dia (28,5K) | curadoria com crédito (destaque "Dashboard") | 2 | Volume de dashboards para tom visual; sem texto |
| @designmotionhq | sim (65,4K) | regras numéricas UI/motion | 3 | Cards de métrica com toque "instantâneo" (`DgCqEFtBmnz`); regras no vídeo. Promove plugin |
| @noahelhadedy | sim, diário (18,4K) | componentes de motion com código | 3 | Medidor de armazenamento em **barra** que anima só a mudança (`DgCpGgjjokC`) |
| @uxbrainy | sim, diário (644K) | agência; carrosséis | 3 | "Your AI screens look junior" (`DgDSue_Ftd-`) como checklist anti-slop |
| @memorisely | sim, diário (198K) | treinamento | 2 | "Cada cor é um sinal" (`Df7SmUBO5x5`); sidebar simples (`DfzRnlsuvfG`) |
| @felvrabr | sim (5,9K, 53 posts) | agência BR | 3 | Reels indexados continuam valendo; posts recentes só comerciais |
| @ramotion | sim, raro (último 18/11/2026) | agência | 2 | Case Isomer (IA), não aberto |
| @ui.pixel | sim, fora do foco (último próprio 21/09/2026) | criador | 1 | 8 posts recentes sobre hackathon/IA; nada de UI |
| @untitledui | sim, diário | kit Figma/React | 1 | Só referência visual de sistema |
| @uidesignpatterns | sim, pouco frequente (último 02/09/2026) | curadoria | 1 | Nada de dashboard |
| @gifux, @uxdesignmastery | **confirmados** inativos (0 posts; último 09/05/2024) | — | 1 | Não reavaliar |
| @ui.designs, @uitrends, @humble_ux, @uxigers, @ux_ui_wireframes, @uigarage, @uiuxgifs, @iamjesseshow | não (parados 2020–2024, privados ou indisponíveis) | — | — | Não reavaliar; detalhes em `../../design-direction/references/learning-sources.md` §1.3 |

Dribbble (9C): autores verificados de dashboard de criador — Chandra Mudha Mahendra/VanguardCX (Kreya), Wolfpixel
(Blenz), Amir Baqian/Ace Design (Invoice/Proposal), Erudite07. Nota 2: shots estáticos sem estados; §30a.


## Prints da rodada 10A (`<ID>_<n>.jpg`, 27/11/2026)
Capturas da tela inteira do navegador (~1200 px de largura; a mídia aparece com ~450 px dentro do post). Nomes de
pessoas na UI são de demonstração.

| arquivo | autor | URL | domínio | estilo | o que mostra | quando abrir |
|---|---|---|---|---|---|---|
| `DgAT3fVBJ8B_1.jpg` | @divan_raj | https://www.instagram.com/reel/DgAT3fVBJ8B/ | Admin de usuários/planos (SaaS) | dark + card hero azul-claro | Contador 2,184 com bolhas de avatar, bolhas por plano (Free/Pro/Team), tabela "All users" com plano, empresa, status e barra de uso 30d, toggle Table/Cards | Contador como objeto; tabela de usuários com uso (`layout-patterns.md` §12) |
| `DfkL5N_H4GK_1.jpg` | @uimunna (com @tamal215529) | https://www.instagram.com/p/DfkL5N_H4GK/?img_index=1 | Analytics de vendas (mobile) | claro cinza + gradiente pêssego | Celular na mão: "Sales Insights", chips de filtro, avatares +6, 4 cards de métrica 2×2, "Sales Trend", tab bar flutuante preta | Dashboard mobile com cards 2×2 e tab bar flutuante |
| `Deq_kvJBI3g_1.jpg` | @designmotionhq | https://www.instagram.com/reel/Deq_kvJBI3g/ | KPI em celular de 375px | dark com grade + verde-água | "FIX 2 · BIG NUMBERS — One line, capped size": €5.3M quebrado a 48px × uma linha; bloco `kpi.css` (`nowrap`, `tabular-nums`, 30px) e régua 16–64px | Número grande que quebra no celular (`layout-patterns.md` §2) |
