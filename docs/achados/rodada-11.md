# Rodada 11 — 5 apps desktop em reels (@buildindex.dev, @_code_and_chill_ e @themesbahlab)

Coleta com a extensão Claude in Chrome, enviada em 30/11/2026 (zips `prints.zip` com R1–R3, `prints_R4.zip` com R4 e `prints_R5.zip` com R5).
O pedido de origem era "CRM para assessoria de investimentos (desktop web)". Por isso, **as seções "9. Para o nosso
CRM de assessoria" são sugestões para aquele app** e ficam em `projetos/crm-assessoria-app/`. O que vale para qualquer
app entrou nas skills gerais:

| Onde | O que entrou |
|---|---|
| `desktop-app-ui` §1 e §4 | top bar sem sidebar (cápsula de pílulas; cápsula de ícones com ativo expandido); 3 colunas lista → detalhe → contexto; modal só para decisão curta |
| `ui-motion` `micro-interactions.md` §19 | tempos medidos nos 4 apps (corte de aba, modal, reordenação, recomposição da masonry, pílula de filtro) |
| `segmento-crm` | CMP-CRM-17 a 19 (caixa de respostas em 3 colunas, ranking com abas, horários no fuso do contato) + 4 imagens |
| `segmento-financeiro` | CMP-FIN-15 a 18 (envelhecimento de recebíveis, fatura com etapas, extrato pesquisável, cartão de aprovação) + 7 imagens; "nunca animar" ampliado para valor contando na entrada da tela |
| `dashboard-ui` | Crextio (RH), calendário do Invelo e pilha de telas do Frieda: 6 imagens; ranking por luminosidade do mesmo matiz e valor em chip sem eixo Y (`layout-patterns.md`) |
| `segmento-financeiro` (R5) | CMP-FIN-19 e 20 (orçamento previsto × realizado; histórico com estado em 3 níveis) + 2 imagens |
| `ui-motion` `motion-for-social-video.md` | reel de produto em cenas de 3,5–4 s, dissolve pelo escuro e 1 push-in na tela de maior valor (R5) |

Os arquivos têm o nome `11_<app>_<print>.jpg` (ex.: `11_pitchlark_R1-03.jpg`). Todos os 72 estão em
`referencias/prints/`, e a tabela do fim deste arquivo descreve cada um. Os nomes de pessoas, empresas e valores nos
apps são fictícios dos demos.

---

# Relatório de referências visuais — CRM para assessoria de investimentos (desktop web)

## Notas de método (leia antes)
- Os 3 reels são do perfil @buildindex.dev e usam o mesmo template: card preto 1080×1920 com a gravação do app no meio. Cada reel tem 8,1 s (8,107 s). Trabalhei na aba atual, que estava em branco. Não fiz login nem curti, comentei ou segui. Também não cliquei em link da bio nem baixei template. Fechei o pop-up de login no X nos três reels.
- Os vídeos tocam em loop. Parei cada um e percorri os quadros por JavaScript: desenhei o frame do `<video>` num `<canvas>` e li `getImageData`. O canvas não deu erro de segurança, então as cores são lidas do pixel.
- **"Exato*"** = pixel lido (mediana de uma região). O vídeo é comprimido, então a tolerância é ≈ ±4 níveis por canal. **"≈ estimado"** = não consegui medir com segurança. Alguns quadros, principalmente no começo de cada reel, estão borrados pela compressão. Texto ilegível está como "não visível".
- Tempos de animação: medi a diferença entre quadros com passo de 40 a 50 ms (resolução ≈ ±40 ms). Curvas de easing não são mensuráveis com essa amostra. Quando escrevo a curva, é "aparência", não medição.
- Medidas em px do app: assumi que o app foi gravado em ≈ 1440 px de largura (≈ estimado). Todo px de layout, raio e fonte vem dessa suposição e está marcado "≈".
- **GIFs: não consegui.** O gravador de GIF capturou 0 quadros. Em vez dele, entreguei sequências de quadros em passo curto: R1-GIF-f01…f08 e as pranchas de animação (R1-08…11, R2-08…11, R3-07…11).

---

## Referência R1 — Pitchlark (@buildindex.dev)
**Resumo em 2 linhas:** console de vendas outbound com agentes de IA (campanhas, caixa de respostas, reuniões). Claro e técnico: base branco-lavanda, painéis escuros "ilhados" com brilho e um único laranja de ação.
**Tempo total do vídeo:** 8,1 s · **Telas distintas mostradas:** 4 telas (Command, Sequences, Inbox, Meetings) + 1 modal (Book with…)

### 1. Prints
| Print | Tempo (mm:ss) | Tela / momento | O que observar |
|---|---|---|---|
| R1-01 | 00:00–00:08 (9 quadros) | Mapa 3×3 de todas as telas | Ordem: Command → Sequences → Inbox+modal → Inbox → Meetings |
| R1-02 | 00:00 / 00:03 / 00:06 | Card completo do reel | Marca, título laranja, gravação, bloco de código, rodapé "Command / Sequences / Inbox / Meetings" |
| R1-03 | 00:00.1 | Command | Mapa pontilhado escuro, KPI laranja, sidebar |
| R1-04 | 00:03.0 | Sequences | 3 colunas, painel escuro de e-mail IA |
| R1-05 | 00:04.5 | Modal "Book with…" sobre Inbox | Fundo desfocado, slots no fuso do prospect |
| R1-06 | 00:05.9 | Inbox | Lista, thread, raciocínio da IA, painel "Their time", toast |
| R1-07 | 00:07.9 | Meetings | Calendário, donut de pipeline, heatmap, leaderboard |
| R1-08 | 00:00.1–00:02.0 | Varredura do mapa (6 quadros) | Faixa de horário comercial andando |
| R1-09 | 00:02.4–00:03.6 | E-mail IA sendo digitado | Texto limpa e reaparece |
| R1-10 | 00:04.03–00:04.47 | Abertura do modal | Cena troca, modal nasce com fundo desfocado |
| R1-11 | 00:07.10–00:07.60 | Reordenação do leaderboard | Linhas trocam de lugar |
| R1-GIF-f01…f08 | 00:07.0–00:07.6 (passo 40 ms) | Quadros no lugar do GIF | Clique na aba "Written" e reordenação |

### 2. Estrutura e composição (por tela)
**Command (R1-03)**
- Navegação: sidebar larga, ≈ 245 px (≈ estimado), em card branco flutuante. Itens: Command, Sequences, Inbox, Meetings, com contador à direita ("3 live", 5, 13, 17). Seções em caixa-alta espaçada (CONSOLE, SAVED VIEWS, TODAY). Ativo = pílula escura #24212B, texto branco, ponto laranja. Bloco escuro "Sending now" fixo no rodapé.
- Grade: 12 colunas (≈ estimado). Topo 8/4 (mapa + coluna de KPIs). Base 3 cards (AI agents, Intent signals, Send windows+Live activity empilhados). Gutter ≈ 16 px, margem ≈ 20 px, área útil ≈ 1140 px.
- Área principal: o mapa escuro pesa mais. Apoio: KPI laranja, mini-KPIs com sparkline, listas.
- Cards: alturas iguais na mesma linha: sim. Aninhados: sim, 1 nível (mini-KPIs e caixas tingidas dentro de cards).
- Densidade: alta.

**Sequences (R1-04)**
- Navegação: igual. Grade: 3 colunas desiguais — Campaigns ≈ 23%, passos da sequência ≈ 33%, coluna direita ≈ 33% (KPI laranja "14.9" + painel escuro "AI email preview" + A/B split). Item ativo da lista = linha escura. Densidade: alta.

**Inbox (R1-06)**
- 3 colunas: lista de respostas ≈ 25% | thread ≈ 40% | painel escuro "Their time" ≈ 25%. Linha selecionada = tinta pêssego + barra laranja à esquerda. Toast escuro "Meeting booked · Undo" centralizado embaixo. Densidade: alta.

**Meetings (R1-07)**
- Topo 7/5 (calendário semanal + donut de pipeline escuro). Base 4/4/4 (heatmap persona×etapa, leaderboard, deliverability). Gutter ≈ 16 px. Alturas iguais por linha: sim. Aninhado: sim (caixas "Bounce rate / Spam" dentro de Deliverability). Densidade: alta.

**Modal (R1-05)**
- ≈ 480 px de largura (≈ estimado), centralizado. Lista de 5 slots com horário no fuso do prospect e botão laranja pílula. Fundo: desfoque + véu claro.

### 3. Paleta
| Papel | Hex | Exato/≈ | Onde (print) |
|---|---|---|---|
| Fundo da página | #EFF0F6 | Exato* | R1-07 |
| Superfície (card) | #FDFFFF | Exato* | R1-07 |
| Superfície 2 (sidebar / caixa interna) | #FAFAFC / #F3F3F5 | Exato* | R1-07 |
| Superfície escura (nav ativo, painéis, toast) | #24212B / #251F29 / #1F1F21 | Exato* | R1-03, R1-06 |
| Gradiente dos painéis escuros | #4B4166 (canto sup. esq.) → #41292B (canto inf. dir.) | Exato* | R1-07 |
| Texto | #050509 | Exato* | R1-07 |
| Texto secundário | #5A5A60 | Exato* | R1-07 |
| Borda / linha | não visível como linha dura; separação por tom e sombra | — | — |
| Ação primária | #F45A3A (botão "New campaign"); #EF5838 (CTA Inbox) | Exato* | R1-07, R1-06 |
| Ação secundária | pílula branca / item ativo escuro #24212B | Exato* | R1-07 |
| Sucesso | #2BB88B (barra); fundo de chip #D3F3ED | Exato* | R1-07, R1-06 |
| Atenção | #E9D383 (gauge) | Exato* | R1-07 |
| Erro | não visível como cor própria (o laranja #F45A3A faz esse papel) | — | R1-07 |
| Destaque 1 — rampa do heatmap | #FDE1DD → #FAA696 → #E4654B → #E34C2C | Exato* | R1-07 |
| Destaque 2 — IA/agente (roxo) | #7A63CA (barra); chip #E2D9F2 | Exato* | R1-06 |
| Destaque 3 — mapa | #302D39 base; brilho #C96C56 | Exato* | R1-03 |
| Moldura do reel | fundo #000000; título #FD7025; bloco de código #191F24 | Exato* | R1-02 |
- Proporção (≈ estimado): 55% fundo claro / 25% cards brancos / 10% painéis escuros / 10% laranja e roxo.
- Tema: claro com painéis escuros ilhados (os dois ao mesmo tempo).
- Gradiente: sim, nos painéis escuros e no KPI laranja. Vidro/blur: só no fundo do modal. Glow: sim, nos pontos do mapa e no canto dos painéis escuros. Textura: pontilhado do mapa.

### 4. Tipografia
- Sans grotesca/neutra (provável Inter ou Geist). Mono para relógio e código (provável Geist Mono / JetBrains Mono). Pesos 400/500/600/700.
- Escala (≈ estimado): título de página 24–26 px bold; título de card 14–15 px semibold; KPI grande 28 px ("$949k"), KPI de destaque do card laranja 48–56 px, relógio "08:22" ≈ 40 px mono; corpo 12–13 px; legenda 10–11 px.
- Números tabulares: sim (colunas alinhadas à direita, relógio mono). Rótulos em caixa-alta espaçada: sim (CONSOLE, SAVED VIEWS, TODAY, SIMULATED CLOCK).

### 5. Forma e profundidade
- Raios (≈ estimado): botão = pílula; card ≈ 20 px; chip/selo = pílula; campo de busca = pílula; item de nav ativo ≈ 14 px; modal ≈ 24 px.
- Bordas: sem borda dura nos cards; só hairline cinza ≈ 1 px em campos. Seleção por contorno de 1,5–2 px (célula do heatmap, evento do calendário). Sombras: leves e difusas nos cards; mais forte sob modal e toast.
- Ícones: traço fino (≈ 1,5 px) com pontas arredondadas. Avatares ilustrados em orbes degradê.

### 6. Componentes característicos
| Componente | Print | Anatomia | Estados vistos | Por que é marcante |
|---|---|---|---|---|
| Mapa-múndi pontilhado com faixa de horário | R1-03, R1-08 | Mapa escuro, faixa clara móvel, pontos laranja, popover, legenda, barra de tempo | animando em loop; popover aberto | Mostra "quem está em horário comercial agora" num relance |
| KPI laranja com anel | R1-03 | Número grande "16/24", anel 67%, mini-barras | normal | Único bloco de cor cheia na tela |
| Linha de agente com toggle | R1-03 | Orbe, nome, tarefa atual, métricas, toggle | on | Liga e desliga automação na própria linha |
| Lista de campanhas com barra por linha | R1-04 | Título, status, barra colorida, meta | ativo (linha escura) / normal | Progresso legível sem abrir a campanha |
| Painel escuro "AI email preview" | R1-04, R1-09 | Abas, destinatário, texto digitando, botão pílula | digitando | Contraste claro/escuro marca o "lado da IA" |
| Resposta com chip de intenção + confiança | R1-06 | Avatar, nome, trecho, chip "Meeting request 94%" | normal / selecionado | Triagem rápida, a IA mostra o raciocínio |
| Raciocínio "Echo · intent reasoning" | R1-06 | Evidências em chips, barra roxa de confiança 91% | normal | Explicabilidade dentro do fluxo |
| Modal de agendamento por fuso | R1-05 | 5 slots (horário dele / seu), botão laranja | slot selecionado | Decisão curta, uma ação |
| Calendário semanal com evento destacado | R1-07 | Dias Mon–Fri, cards compactos, contorno vermelho no novo | normal | Confirma visualmente onde caiu a reunião |
| Leaderboard com abas | R1-07, R1-11 | Abas Sourced/Written/Booked, posição, avatar, barra, valor | trocando de aba | Reordena ao trocar o critério |

### 7. Animações e micro-interações
| # | Print/GIF | Gatilho | O que se move | Duração ≈ ms | Curva | Atraso/escalonamento | Propósito |
|---|---|---|---|---|---|---|---|
| 1 | R1-08 | Carregar tela (loop) | Faixa clara se desloca sobre o mapa; pontos laranja pulsam (opacidade/brilho) | ciclo ≈ 800 (picos de movimento em 0,4 s e 1,2 s) | aparência linear | — | Mostrar tempo real e fuso |
| 2 | R1-01 | Troca de aba (Command→Sequences) | Cena inteira | ≈ 80 (corte seco, 2 quadros) | corte | — | Navegação sem espera |
| 3 | R1-09 | Dado chegando (e-mail IA) | Texto limpa (2,7 s) e reaparece letra a letra (2,8–3,6 s); caret | ≈ 900 | linear | por letra | Mostrar a IA escrevendo |
| 4 | R1-10 | Clique em "Book meeting" | Modal nasce: opacidade + escala leve; fundo desfoca e escurece | ≈ 200 | aparência ease-out | — | Foco na decisão |
| 5 | R1-06 | Confirmar slot | Modal some; toast sobe | ≈ 200 | aparência ease-out | — | Confirmação com "Undo" |
| 6 | R1-01 | Troca de aba (Inbox→Meetings) | Cena inteira | ≈ 80 | corte | — | idem #2 |
| 7 | R1-11, R1-GIF | Clique na aba "Written" (anel de clique no cursor) | Pílula da aba desliza; linhas trocam de posição (translação em Y, com cross-fade no trânsito); barras mudam de largura; valor ($411k→$502k) e contagem (11→15) trocam | ≈ 280 (7,20–7,48 s) | aparência ease-in-out, sem overshoot | ≤ 40 por linha (≈ estimado) | Explica "quem subiu e por quê" |
| 8 | R1-06, R1-07 | Dados ao vivo | "Sending now" 23→24→27→26→30; relógio 08:19→08:22 | troca a cada ≈ 1–2 s | troca direta (contagem não resolvida) | — | Sensação de sistema vivo |
- **Momento principal (animação-assinatura):** a cadeia resposta → agendamento (modal) → evento no calendário → leaderboard reordenando (4,1–7,5 s). A imagem mais marcante do reel é o mapa com a faixa.
- Contagem de números: não resolvida (troca direta). Transição de tela: corte seco de ≈ 80 ms. Lista que reordena: sim, a do leaderboard.

### 8. Regras de design inferidas
- Uma única cor de ação (laranja #F45A3A), usada em CTA e no KPI de destaque.
- Cards brancos sem borda; separação por tom e sombra leve.
- Escuro só para "o que a IA faz" ou "o que é ao vivo" (painel de e-mail, relógio, mapa, toast).
- Toda linha de lista leva um chip de status e um número de confiança.
- Item ativo de navegação é o único bloco escuro da sidebar.
- Rótulos de seção em caixa-alta espaçada; números em mono/tabulares.
- Ação reversível mostra toast com "Undo".
- Modal só para decisão curta (escolher 1 de N); o resto fica na tela.
- Layout em 3 colunas de apoio (lista | detalhe | contexto) nas telas de trabalho.
- Cada tela fecha com linhas de resumo (KPI) antes do detalhe.

### 9. Para o nosso CRM de assessoria
- **Adaptar:** (a) a estrutura 3 colunas da Inbox (lista | detalhe | contexto) na **Meu dia** e na **Ficha do cliente**; (b) o modal de slots na **Agenda**; (c) heatmap pessoa×etapa na **Régua 12-4-1**; (d) donut + barras por sequência no **Funil**; (e) toast com Desfazer em qualquer registro.
- **Evitar:** gradiente e glow nos painéis, mapa pontilhado, relógio simulado, contadores "ao vivo", e digitação letra a letra — tudo isso lê como "demo de IA" e não como produto financeiro sóbrio.
- **Gesto característico (1 frase):** ao registrar um aporte ou agendar, a linha desliza para a nova posição (≈ 250 ms) e aparece um toast com "Desfazer".

---

## Referência R2 — Crextio (@buildindex.dev)
**Resumo em 2 linhas:** workspace de RH (pessoas, contratação, calendário, onboarding). Claro e editorial/macio: fundo creme com degradê, cards brancos translúcidos, tipografia fina, amarelo + carvão.
**Tempo total do vídeo:** 8,1 s · **Telas distintas mostradas:** 4 telas (Dashboard, People, Hiring, Calendar) + 2 modais (mover Cleo Flores; Weekly Team Sync)

### 1. Prints
| Print | Tempo (mm:ss) | Tela / momento | O que observar |
|---|---|---|---|
| R2-01 | 00:00–00:08 (9 quadros) | Mapa 3×3 | Ordem das telas |
| R2-02 | 00:00 / 00:02 / 00:05 / 00:07 | Card completo do reel | Composição e rodapé "Dashboard / People / Hiring / Calendar" |
| R2-03 | 00:00.1 | Dashboard | Top bar em pílulas, 4 cards, checklist escuro (2/8, 18%) |
| R2-04 | 00:01.5 | Dashboard depois da ação | Checklist 3/8, 32% |
| R2-05 | 00:03.8 | People | Busca "Maya", 1 pessoa, painel de perfil |
| R2-06 | 00:05.6 | Hiring + modal Cleo Flores | Fundo desfocado, chips de estágio |
| R2-07 | 00:07.8 | Calendar + modal Weekly Team Sync | idem |
| R2-08 | 00:00.1–00:01.5 | Onboarding marcando tarefa (4 quadros) | Anel de pulso, 2/8→3/8 |
| R2-09 | 00:04.40–00:04.68 | Transição para Hiring + modal | Modal nasce |
| R2-10 | 00:06.43–00:06.63 | Calendar: modal abrindo | idem |
| R2-11 | 00:02.2–00:04.2 | People: busca filtrando e troca de perfil | Lista 6→1, painel troca |

### 2. Estrutura e composição (por tela)
**Dashboard (R2-03)**
- Navegação: **top bar, sem sidebar.** Logo "Crextio" em pílula com contorno à esquerda; cápsula branca com 8 pílulas (Dashboard, People, Hiring, Devices, Apps, Salary, Calendar, Reviews) ≈ 630 px de largura; à direita "Setting" (pílula) + sino + avatar em círculos ≈ 36 px. Ativo = pílula preta #2A2A29 com texto branco.
- Grade: 4 colunas iguais (≈ 330 px cada), gutter ≈ 10 px, margem lateral ≈ 46 px, área útil ≈ 1350 px (≈ estimado). Linha 1: saudação + barras de métrica + 3 números. Linha 2: foto, Progress, Time tracker, Onboarding. Linha 3: acordeão (1 col) + calendário (2 col); Onboarding ocupa 2 linhas.
- Área principal: o checklist escuro de Onboarding e o retrato grande. Apoio: métricas e calendário.
- Cards: alturas iguais na mesma linha: sim (exceto Onboarding, que ocupa 2). Aninhados: sim (pilha escura dentro do card, pílulas dentro de barras).
- Densidade: média.

**People (R2-05):** top bar igual; título ≈ 36 px light. Grade 8/4: "Team directory" (busca, chips de time, linhas) + "Team member". Alturas iguais: sim. Aninhados: não. Densidade: baixa (conteúdo termina em ≈ 55% da altura).
**Hiring (R2-09):** faixa "September pipeline · 6 candidates" com 4 pílulas de estágio (Applied 2, Interview 2, Offer 1, Hired 1) + 4 colunas kanban iguais. Densidade: baixa/média.
**Calendar (R2-10):** 8/4 — grade semanal de 7 colunas (hoje em amarelo) + "Day agenda". Legenda Team/Onboarding/Hiring. Densidade: baixa/média.
**Modais (R2-06/07):** ≈ 440 px de largura (≈ estimado), centralizados; fundo desfocado e escurecido (cinza-bege).

### 3. Paleta
| Papel | Hex | Exato/≈ | Onde (print) |
|---|---|---|---|
| Fundo (degradê diagonal) | #E8E8E6 (esq.) → #F9EDC6 (dir./baixo) | Exato* | R2-03 |
| Superfície (card) | #F6F6F4 (translúcido); #FFFFFF em eventos | Exato* | R2-03 |
| Superfície 2 (linha selecionada / painel) | #F9F3DA / #F7EDCE | Exato* | R2-05 |
| Superfície escura (nav ativo, checklist, botões) | #2A2A29 / #303030 / #2F2F2B | Exato* | R2-03, R2-06 |
| Texto | #0E0C0C | Exato* | R2-03 |
| Texto secundário | #727270 | Exato* | R2-03 |
| Borda / linha | #BFC2C1 (contorno da logo); hairline #F8F0D9 | Exato* | R2-03, R2-05 |
| Ação primária | botão pílula escuro #2F2E2F ("Invite teammate", "Move to Interview") | Exato* | R2-05, R2-06 |
| Ação secundária | pílula branca #FFFDF3 ("Cancel") | Exato* | R2-06 |
| Sucesso | selo "Active" #CCD1BA (verde-sálvia, texto escuro) | Exato* | R2-05 |
| Atenção | amarelo é o acento (#FFD869); não há âmbar separado | — | — |
| Erro | não visível | — | — |
| Destaque 1 — amarelo | #FFD869 (pílula/ring), #FCD971 (chip), #FDD869 (barra) | Exato* | R2-03, R2-06 |
| Destaque 2 — laranja do clique | #F3B883 | Exato* | R2-05 |
| Destaque 3 — avatares pastel (verde/roxo) | não medido | ≈ estimado | R2-09 |
- Proporção (≈ estimado): 55% fundo creme / 25% cards claros / 12% carvão / 8% amarelo.
- Tema: claro. Gradiente: sim (fundo, diagonal). Vidro/blur: sim, cards translúcidos e fundo do modal (blur forte). Glow: não. Textura: hachura diagonal na barra "Project time".

### 4. Tipografia
- Sans geométrica de traço fino (provável Outfit). Pesos: 300 (saudação, números grandes e títulos), 400/500 (corpo), 600 (botões).
- Escala (≈ estimado): título de página ≈ 36 px light; números grandes ("78 56 203") ≈ 48–52 px light; título de card ≈ 20 px; "6.1 h" ≈ 32 px; relógio "02:35" ≈ 30 px; corpo 12–13 px; legenda ≈ 10 px.
- Números tabulares: não confirmados (os grandes são proporcionais finos). Caixa-alta espaçada: não usada.

### 5. Forma e profundidade
- Raios (≈ estimado): botão/chip/campo/nav = pílula; card ≈ 24–28 px; modal ≈ 28–32 px; janela externa ≈ 46 px.
- Bordas: contornos de ≈ 1 px só em pílulas "vazias" (Output, logo); cards sem borda. Sombras: nenhuma nos cards, difusa leve no modal.
- Ícones: traço fino ≈ 1,5 px, dentro de círculos brancos ou cinza escuro.

### 6. Componentes característicos
| Componente | Print | Anatomia | Estados vistos | Por que é marcante |
|---|---|---|---|---|
| Nav em cápsula de pílulas | R2-03, R2-05 | Cápsula branca, 8 pílulas, ativa preta | ativo / inativo | Navega sem sidebar |
| Barras-pílula de métrica | R2-03 | Rótulo + pílula preta/amarela/hachurada/vazada | normal | Números como formas |
| Cartão de perfil com foto | R2-03 | Retrato, nome, cargo, pílula "$1,200" | normal | Peso humano |
| Barras finas com tooltip amarelo | R2-03 | 7 barras arredondadas, dia ativo amarelo | normal | Gráfico minimalista |
| Time tracker em anel tracejado | R2-03 | Anel de ticks, relógio, play/pause | rodando | Visual leve |
| Onboarding: barra segmentada + pilha escura com checklist | R2-03, R2-08 | % grande, barra de 3 trechos, card escuro "2/8" com carta atrás | tarefa marcada com anel | O único bloco escuro da tela |
| Diretório + painel de perfil | R2-05, R2-11 | Busca, chips de time, linha, painel 8/4 | filtrando, selecionado | Lista → ficha sem trocar de página |
| Pipeline de contratação | R2-09 | Faixa com 4 estágios + kanban de 4 colunas | normal | Funil resumido em 1 faixa |
| Modal de confirmação | R2-06 | Nome, cargo, chips de estágio, "Cancel / Move to Interview" | aberto (fundo desfocado) | Ação reversível em 1 clique |
| Calendário semanal + agenda do dia | R2-10 | 7 colunas, hoje amarelo, eventos preto/amarelo/cinza | normal | Cor = tipo de evento |

### 7. Animações e micro-interações
| # | Print/GIF | Gatilho | O que se move | Duração ≈ ms | Curva | Atraso/escalonamento | Propósito |
|---|---|---|---|---|---|---|---|
| 1 | R2-08 | Clique em tarefa do checklist (0,4–0,9 s) | Anel de pulso + check amarelo; texto riscado; contador 2/8→3/8; "18%→32%" e barra segmentada mudam | ≈ 450 (anel pulsa de 0,45 a 0,9 s; ≈ estimado) | aparência ease-out | — | Feedback de progresso |
| 2 | R2-01 | Troca de aba (Dashboard→People) | Cena inteira; marcador de clique laranja | ≈ 80 (2,07–2,15 s) | corte | — | Navegação sem espera |
| 3 | R2-11 | Digitar "Maya" na busca (2,4–2,8 s) | Campo foca com contorno; lista filtra 6→1; painel direito troca Lora→Maya (cross-fade) | ≈ 150 por troca (≈ estimado) | aparência ease-out | — | Filtro ao vivo + ficha |
| 4 | R2-09 | Clique em "Hiring" + candidato | Modal nasce (opacidade + escala), fundo desfoca e escurece | ≈ 200 (4,48–4,68 s) | aparência ease-out | — | Foco na decisão |
| 5 | R2-01 | Troca de aba (Hiring→Calendar) | Cena inteira | ≈ 80 (6,07–6,15 s) | corte | — | idem #2 |
| 6 | R2-10 | Clique no evento | Modal nasce (igual ao #4) | ≈ 160 (6,47–6,63 s) | aparência ease-out | — | idem #4 |
| 7 | R2-03/04 | Relógio rodando | "02:35"→"02:36" | troca a ≈ 1,9 s | troca direta | — | Dado vivo |
- **Momento principal:** marcar a tarefa no checklist escuro (anel + contador + %). Contagem de números: o contador do checklist e o % trocam; não vi contagem animada. Transição de tela: corte de ≈ 80 ms. Lista que reordena: não (a lista filtra).

### 8. Regras de design inferidas
- Uma cor de acento (amarelo) + carvão; nada mais.
- Pílula é a forma de tudo que clica (nav, botão, chip, campo).
- Cards sem borda, brancos translúcidos sobre degradê quente.
- Títulos e números grandes em peso 300; negrito só em botões.
- Um único bloco escuro por tela (o checklist, a nav ativa, os botões).
- Navegação no topo, uma linha, sem hierarquia.
- Modal só confirma uma ação e tem 2 botões (cancelar / ação).
- Telas de lista têm muito espaço vazio abaixo; respiro é regra.
- Cor de evento indica tipo (preto = equipe, amarelo = onboarding, cinza = contratação).
- Feedback de clique em tudo (ripple laranja no demo).

### 9. Para o nosso CRM de assessoria
- **Adaptar:** (a) top bar em pílulas — nosso app tem exatamente 8 áreas (Meu dia, Aportes, Lista de clientes, Funil, Agenda, Régua 12-4-1, Configurações…), cabe numa linha; (b) 8/4 lista + painel na **Lista de clientes** → **Ficha**; (c) modal de confirmação com chips de estágio no **Funil** ("Mover para…"); (d) checklist escuro com contador na **Meu dia**; (e) calendário semanal na **Agenda**.
- **Evitar:** degradê diagonal cinza→amarelo no fundo e cards translúcidos (cara de template de IA); amarelo saturado como acento (conflita com "atenção"); números gigantes em peso 300 (leitura de valores financeiros pede mais peso); foto grande de pessoa em card; fundo desfocado forte no modal.
- **Gesto característico (1 frase):** ao concluir uma tarefa de "Meu dia", pulsa um anel no check e o contador do card sobe (ex.: 2/8→3/8).

---

## Referência R3 — Ventus (@buildindex.dev)
**Resumo em 2 linhas:** painel de finanças pessoais (tarefas + fluxo de caixa). Escuro e técnico, com um único acento verde-limão, sobre foto de gramado em moldura de vidro.
**Tempo total do vídeo:** 8,1 s · **Telas distintas mostradas:** 4 telas (Overview, Wallet, Transactions, Analytics) + 1 modal (Send money)

### 1. Prints
| Print | Tempo (mm:ss) | Tela / momento | O que observar |
|---|---|---|---|
| R3-01 | 00:00–00:08 (9 quadros) | Mapa 3×3 | Ordem das telas |
| R3-02 | 00:00.1 | Overview | Rail, nav, KPIs, Cash Flow |
| R3-03 | 00:01.6 | Overview (barra 19th) | Tooltip e marcador de clique |
| R3-04 | 00:03.6 | Wallet + modal Send money | Campo em foco |
| R3-05 | 00:05.6 | Transactions (busca "Studio North") | Tabela filtrada |
| R3-06 | 00:07.8 | Analytics | Linha dupla, donut, ranking |
| R3-07 | 00:00.1–00:01.4 | Barra do Cash Flow trocando | Tooltip viaja |
| R3-08 | 00:02.0–00:02.4 | Overview→Wallet | Números contam |
| R3-09 | 00:02.72–00:02.95 | Modal abrindo | Fundo desfocado |
| R3-10 | 00:04.0–00:04.4 | Modal fecha → Transactions | Linhas entram |
| R3-11 | 00:06.0–00:06.6 | Analytics desenhando | Linha, donut, barras |
| R3-12 | 00:00–00:07 (6 quadros) | Card completo do reel | Composição |

### 2. Estrutura e composição (por tela)
**Overview (R3-02)**
- Navegação: **rail de ícones** à esquerda (≈ 72–80 px, ≈ estimado), botões circulares ≈ 44 px, ativo = círculo lime. **Top bar**: logo, cápsula central de pílulas (Overview, Wallet, Transactions, Analytics, ícone de grade), busca/sino/avatar à direita. Ativo = pílula lime #DEF170 com texto escuro.
- Grade: 12 colunas (≈ estimado). Esquerda 4 col (Overall Tasks Progress + My Tasks empilhados); direita 8 col: 3 KPIs iguais (≈ 4 col cada), Cash Flow (8 col), base 3 + 5 (Income Breakdown + Recent Transactions). Gutter ≈ 12 px, margem ≈ 24 px.
- Área principal: Cash Flow (barras). Apoio: KPIs, tarefas, tabela.
- Cards: alturas iguais por linha: sim. Aninhados: sim (itens de tarefa em linhas-card dentro do card).
- Densidade: alta.
**Wallet (R3-08/09):** 2 colunas (cartões físicos inclinados + saldo disponível) e base com contas vinculadas e metas. Densidade: média.
**Transactions (R3-05):** 3 KPIs com mini-barras + card "Activity" com abas All/Income/Expenses, filtro e busca; tabela com cabeçalho em maiúsculas espaçadas. Densidade: média/alta.
**Analytics (R3-06):** 3 KPIs, linha 8/4 (Cash flow trend + Spending mix), base cheia (By category, ranking com barras). Densidade: alta.
**Modal (R3-04):** ≈ 460 px (≈ estimado), fundo desfocado + escurecido (a grama aparece borrada).

### 3. Paleta
| Papel | Hex | Exato/≈ | Onde (print) |
|---|---|---|---|
| Fundo do app | #0E100A | Exato* | R3-02 |
| Superfície (card) | #111111–#151515 | Exato* | R3-02, R3-05 |
| Superfície 2 (linha/pílula inativa) | #222221 / #1F201D | Exato* | R3-02 |
| Texto | #FEFEFE | Exato* | R3-02 |
| Texto secundário / apagado | #959595 / #767976 | Exato* | R3-02 |
| Borda / linha | branco ≈ 8% sobre escuro (≈ estimado); contorno do campo #323423 | ≈ estimado / Exato* | R3-04 |
| Ação primária | lime #E0F573 (botão "Send"), #E1F570 ("Add transaction") | Exato* | R3-04, R3-05 |
| Ação secundária | pílula cinza escura #1F201D | Exato* | R3-02 |
| Sucesso | o próprio lime (valores positivos "+$4,000") | ≈ estimado | R3-02, R3-05 |
| Atenção | âmbar #FFE07A / #F8DB7E | Exato* | R3-06, R3-02 |
| Erro | vermelho-salmão (valores negativos) ≈ #E8605F | ≈ estimado | R3-02 |
| Destaque 1 — lime | #DEF170 (pílula), #E5FC81 (gauge), #EAFC86 (barra) | Exato* | R3-02, R3-06 |
| Destaque 2 — âmbar | #FFE07A | Exato* | R3-06 |
| Destaque 3 — fundo de grama (fora do painel) | #5E830E | Exato* | R3-02 |
- Proporção (≈ estimado): 85% preto/cinza-escuro / 10% lime e âmbar / 5% branco de texto; a grama ocupa a moldura externa do reel.
- Tema: escuro. Gradiente: sim, nas barras de gráfico (lime que escurece para baixo) e nos cartões. Vidro/blur: sim, moldura externa e fundo do modal. Glow: leve no lime. Textura: "código de barras" nas barras de progresso.

### 4. Tipografia
- Títulos de página e do modal: serifada condensada de alto contraste (provável Instrument Serif). Corpo e números: grotesca (provável Inter/Geist), pesos 400/500/600.
- Escala (≈ estimado): título de página ≈ 36–40 px; KPI ≈ 24–26 px semibold; título de card ≈ 16–18 px semibold; corpo ≈ 14 px; legenda ≈ 12 px; cabeçalho de tabela ≈ 12 px.
- Números tabulares: sim (colunas de valores alinhadas à direita). Caixa-alta espaçada: sim, nos cabeçalhos da tabela (DATE, DESCRIPTION, CATEGORY…).

### 5. Forma e profundidade
- Raios (≈ estimado): botão/chip/campo = pílula; card ≈ 20 px; modal ≈ 22 px; moldura externa ≈ 50 px; painel interno do app quase reto.
- Bordas: hairline ≈ 1 px escura (cards); contorno lime ≈ 1,5 px em foco. Sombras: nenhuma explícita; profundidade por tom e blur.
- Ícones: traço ≈ 1,5 px, pontas arredondadas, dentro de círculos cinza escuros.

### 6. Componentes característicos
| Componente | Print | Anatomia | Estados vistos | Por que é marcante |
|---|---|---|---|---|
| Nav de pílulas + rail circular | R3-02 | Cápsula central + coluna de círculos | ativo lime / inativo | Duas navegações sem sidebar larga |
| Barras "código de barras" | R3-02 | Rótulo %, tracinhos verticais, parte preenchida clara | normal | Progresso com textura |
| KPI com sparkline | R3-02 | Rótulo, valor, variação, mini-linha | normal | Resume tendência sem abrir |
| Cash Flow com barra em destaque | R3-02, R3-07 | 10 barras, a ativa com degradê lime, tooltip, abas Income/Expense/Saving | hover/clique em outra barra | Foco numa barra só |
| Gauge semicircular | R3-02 | Arco lime + âmbar, valor central, legenda | normal | Composição de receita em 1 forma |
| Cartões físicos inclinados (Wallet) | R3-08, R3-09 | Dois cartões, saldo, botões Send/Receive | normal | Marca visual da tela |
| Extrato pesquisável | R3-05 | Abas, filtro, busca, tabela com status | busca ativa, 2 de 21 | Filtro ao vivo, rodapé "Showing 1–2 of 2" |
| Modal "Send money" | R3-04 | Título serifado, conta, valor, Cancel/Send | campo em foco | Uma tarefa, um botão lime |
| Ranking por categoria | R3-06 | Ícone, nome, barra pontilhada, %, valor | linha 1 realçada | Barras pontilhadas elegantes |
| Linha dupla + donut | R3-06 | Linhas lime/âmbar com pontos, donut central | desenhando | Momento forte do reel |

### 7. Animações e micro-interações
| # | Print/GIF | Gatilho | O que se move | Duração ≈ ms | Curva | Atraso/escalonamento | Propósito |
|---|---|---|---|---|---|---|---|
| 1 | R3-07 | Clique em barra (marcador de clique laranja) | Destaque lime passa da 18th para a 19th; tooltip desliza e troca ($5,849.21→$4,620.00) | ≈ 300–400 (≈ estimado) | aparência ease-in-out | — | Mostrar qual período |
| 2 | R3-08 | Troca de aba (Overview→Wallet) | Página em cross-fade (elementos "fantasma" por ≈ 100 ms); cartão entra; valor sobe $21,315.65→$24,167.95→$24,848.79→$24,850.22 | ≈ 400 (página) / ≈ 600 (contagem) | aparência ease-out | — | Continuidade entre telas |
| 3 | R3-09 | Clique em "Send" | Modal nasce (opacidade + escala), fundo desfoca e escurece; campo em foco | ≈ 120 (2,76–2,88 s) | aparência ease-out | — | Foco na ação |
| 4 | R3-10 | Fechar modal → Transactions | Modal some; página entra; linhas da tabela entram (as últimas ainda translúcidas em 4,2 s); KPIs sobem $10,338.33→$10,848.21→$10,930.00 | modal ≈ 100; página ≈ 300 | aparência ease-out | ≈ 40–60 por linha (≈ estimado) | Dar sensação de dado novo chegando |
| 5 | R3-05 | Digitar "Studio North" (4,65–5,0 s) | Tabela filtra de 8 para 2 linhas | ≈ 350 (digitação) | linear | — | Busca ao vivo |
| 6 | R3-11 | Troca de aba (Transactions→Analytics) | Linha desenha esquerda→direita; área preenche; donut varre; barras por categoria crescem em largura; KPIs sobem $8,116.07→$8,444.37→$8,446.41 | ≈ 450 (página) + ≈ 250 (desenho até 6,75 s) | aparência ease-out | barras escalonadas ≈ 50 (≈ estimado) | Mostrar o dado "se formando" |
- **Momento principal:** Analytics — linha desenhando, donut varrendo e números subindo (6,05–6,75 s). Há contagem em valores (Wallet, Transactions e Analytics). Transição de tela: ≈ 300–450 ms, mais lenta que nos outros dois reels. Lista que reordena: não.

### 8. Regras de design inferidas
- Um acento só (lime), que serve também de sucesso; âmbar só como segunda série de gráfico.
- Cards pretos sem sombra, separados por tom e hairline.
- Títulos em serifada condensada, todo o resto em sans.
- Tudo que clica é pílula ou círculo.
- Cabeçalho de tabela em maiúsculas espaçadas, valores tabulares à direita.
- Cada tela abre com 3 KPIs e a linha de baixo traz o detalhe.
- Modal com um campo, Cancel + botão lime; fundo desfocado e escurecido.
- Gráfico mostra uma série em destaque; as outras ficam em cinza.
- Toda página nova faz cross-fade; números sobem até o valor final.
- Estado de busca mostra "Showing 1–2 of 2".

### 9. Para o nosso CRM de assessoria
- **Adaptar:** (a) extrato pesquisável com filtro, abas e rodapé de contagem em **Aportes**; (b) ranking com barras pontilhadas por classe/categoria na **Ficha do cliente** (alocação); (c) modal "Registrar aporte" com um campo e um botão; (d) rail de ícones como alternativa de navegação (sem texto) em **Configurações**/telas secundárias.
- **Evitar:** foto de gramado e moldura de vidro; lime neon como acento (cara de fintech de cripto/IA); contagem animada de valores em dinheiro (fere confiança); sparklines decorativas; barras com textura de "código de barras"; o lime também como cor de sucesso (precisamos de um verde próprio de status).
- **Gesto característico (1 frase):** ao confirmar o modal de aporte, o extrato recebe a nova linha por cima com um leve cross-fade (≈ 200 ms), sem contagem de números.

---

## Comparativo (R1–R3)
| | R1 Pitchlark | R2 Crextio | R3 Ventus |
|---|---|---|---|
| Tema | Claro, com painéis escuros "ilhados" | Claro, creme com degradê | Escuro |
| Navegação | Sidebar larga ≈ 245 px com seções e contadores | Top bar em cápsula de 8 pílulas, sem sidebar | Rail de ícones circulares + cápsula de pílulas no topo |
| Grade | 12 col; telas de 3 colunas (lista/detalhe/contexto); 7/5 e 4/4/4 | 4 col iguais; 8/4 em People e Calendar | 12 col; 4/8; KPIs 4/4/4; 8/4 |
| Acento | Laranja #F45A3A (+ roxo para IA) | Amarelo #FFD869 + carvão #2A2A29 | Lime #DEF170 (+ âmbar #FFE07A) |
| Raio típico | Card ≈ 20 px; botões em pílula | Card ≈ 24–28 px; tudo em pílula | Card ≈ 20 px; pílula e círculo |
| Densidade | Alta | Baixa/média | Alta |
| Momento principal de animação | Reordenação do leaderboard + cadeia resposta→agenda | Check do onboarding (anel + contador) | Gráfico desenhando + números subindo |
| Melhor encaixe no nosso CRM | Meu dia, Agenda, Régua 12-4-1 | Navegação, Lista de clientes → Ficha, Funil | Aportes e Ficha (alocação) |

---

## Notas de método (R4)
- Este reel é de outro autor (@_code_and_chill_) e é diferente dos três anteriores:
  - tem 15,05 s e resolução intrínseca de 1440×2560;
  - é uma gravação em tela cheia, sem o card preto do template @buildindex.dev;
  - traz marca d'água "@_code_and_chill_" no canto inferior direito;
  - o app aparece numa janela vertical alta (a página rola para baixo).
- Fechei o pop-up de login no X. Não fiz login, não curti, não comentei, não segui, não cliquei na bio nem baixei nada. O link tinha o parâmetro `?gwpx=…` (rastreio), que removi ao abrir.
- Cores: pixel lido via canvas (`getImageData`). "Exato*" = mediana de uma região, com tolerância ≈ ±4 níveis. "≈ estimado" = não medido com segurança. Os tempos têm resolução ≈ ±50 ms. Nas faixas de 4,0–4,4 s, 5,4 s, 9,6–10,2 s e 11,2–11,8 s a câmera dá zoom e pan. Isso é pós-produção, não animação do app.
- Medidas em px: assumi viewport de 1440 px de largura (≈ estimado). Fiz isso porque a largura intrínseca do vídeo é 1440.
- GIF: o gravador de GIF falhou no reel anterior (0 quadros), então não repeti. Entreguei pranchas de quadros: R4-13 a R4-18.

---

## Referência R4 — Invelo (@_code_and_chill_)
**Resumo em 2 linhas:** painel de faturas e pagamentos (visão geral, aprovações, calendário, faturas). Claro e "macio": fundo cinza-azulado, cards off-white elevados, um laranja de ação e uma cápsula escura de navegação no topo.
**Tempo total do vídeo:** 15,0 s · **Telas distintas mostradas:** 4 (Overview, Approvals, Calendar, Invoices). Não há modal. Há 1 toast ("Reminder sent for INV-2126 · Undo").

### 1. Prints
| Print | Tempo (mm:ss) | Tela / momento | O que observar |
|---|---|---|---|
| R4-01 | 00:00–00:14 (8 quadros) | Mapa de telas | Overview → carregando → Approvals → Calendar → Invoices |
| R4-02 | 00:00.1 | Overview no começo | Gráfico vazio, tooltip, número $83,782.65 |
| R4-03 | 00:01.4 | Overview completa (parte alta) | Nav, saudação, gráfico, "Receivables health" |
| R4-04 | 00:01.9 | Overview (parte baixa) | Tiles pastel, "Top clients", "Coming in/Activity" |
| R4-05 | 00:03.0 | Approvals | 3 KPIs, chips de filtro, cards em masonry |
| R4-06 | 00:05.4 | Approvals com zoom de câmera | Card de aprovação em detalhe |
| R4-07 | 00:03.4 | Approvals (parte baixa) | Fim da lista, muito espaço vazio |
| R4-08 | 00:08.0 | Calendar | Grade mensal + painel "Today" vazio |
| R4-09 | 00:12.0 | Calendar com dia 15 selecionado | Contorno laranja, agenda do dia |
| R4-10 | 00:13.8 | Invoices (parte alta) | Barra empilhada de envelhecimento, 3 KPIs |
| R4-11 | 00:14.9 | Invoices com "Drafts" | Pílula laranja no filtro |
| R4-12 | 00:14.9 | Invoices (parte baixa) | Fatura aberta, stepper, itens, toast |
| R4-13 | 00:00.1–00:01.4 | Gráfico desenhando (4 quadros) | Linhas e número contando |
| R4-14 | 00:01.9–00:02.8 | Overview → Approvals (6 quadros) | Corte, entrada do conteúdo, KPIs contando |
| R4-15 | 00:04.0–00:06.4 | Zoom da câmera e "Approve" | Card sai, contadores caem |
| R4-16 | 00:07.0–00:08.0 | Approvals → Calendar | Tooltip, grade revelada por linhas |
| R4-17 | 00:09.2–00:11.8 | Calendar: dia 15, "Remind" | Painel lateral troca, contador 1→2 |
| R4-18 | 00:12.6–00:14.8 | Calendar → Invoices | Valores contando, barra crescendo, chip "Drafts" |
| R4-19 | 00:00–00:07 (6 quadros) | Quadros de altura inteira | Mostra a página alta, sem recorte |

### 2. Estrutura e composição (por tela)
**Layout comum (todas as telas)**
- Navegação: **top bar, sem sidebar**, em duas partes.
  - Esquerda: logo (quadrado laranja ≈ 48 px) + nome + selo de "health score" (81) com ponto verde.
  - Centro: cápsula escura (≈ 300 px; só ícones, e o item ativo expande e mostra o rótulo, ex. "Overview", "Invoices"). O ativo vira pílula laranja.
  - Direita: cluster de 7 botões de ícone (≈ 48 px) com badge numérico (4 ou 5) e um ponto vermelho no sino, mais avatar. O ativo vira quadrado escuro.
- Largura útil ≈ 1260 px, centralizada, margens ≈ 90 px (≈ estimado). Gutter entre cards ≈ 24 px.
- Cabeçalho de página: título ≈ 36 px + subtítulo cinza + ações à direita (botão fantasma + botão laranja pílula).

**Overview (R4-03, R4-04)**
- Coluna única empilhada:
  1. Card do gráfico em largura total (número hero, toggle 6/12 meses, 2 séries).
  2. Linha de 2 cards (≈ 50/50): "Receivables health" (anel 81/100 + 3 métricas) e "Next up" (3 ações com seta).
  3. Grade 2×2 de **tiles pastel** de ação.
  4. "Top clients" (barras horizontais), largura total.
  5. Linha de 2 cards: "Coming in" e "Activity".
- Área principal: o gráfico (maior peso visual). Apoio: tiles e listas.
- Cards: alturas iguais por linha: sim. Aninhados: sim, 1 nível (caixas internas e chips).
- Densidade: média.

**Approvals (R4-05, R4-07)**
- Abas com sublinhado laranja (Waiting 5 | Decided). 3 KPIs de largura igual (3 col). Chips de filtro com contagem. Depois uma **masonry de 3 colunas**: cada card tem altura própria (conforme o texto) e começa logo abaixo do anterior da sua coluna.
- Cards: alturas iguais: **não** (masonry). Aninhados: sim (caixa de nota cinza dentro do card).
- Densidade: média; a tela termina cedo e deixa ≈ 40% da altura vazia.

**Calendar (R4-08, R4-09)**
- Título + toggle "Month | Agenda" (pílula laranja no ativo). Chips de legenda com ponto colorido e contagem. Grade **≈ 8/4 (70/30)**: calendário mensal (7 colunas, cada dia é uma célula arredondada) + card lateral "Today / Sunday, November 15" com lista de eventos e legenda.
- Estado vazio do painel: ícone + "A clear day" + frase explicativa.
- Densidade: baixa/média.

**Invoices (R4-10, R4-11, R4-12)**
- Abas (Invoice desk | Aging 3 | Reminders). Card "OUTSTANDING" com valor grande + barra empilhada por faixa de atraso + legenda com valores. Linha de 3 KPIs com ícone tintado e mini-gráfico. Abaixo, um **card escuro** (master-detail): lista de faturas à esquerda (≈ 1/3, tema escuro) e a "folha" da fatura à direita (clara, ≈ 2/3).
- Cards: alturas iguais na linha de KPIs: sim. Aninhados: sim, 2 níveis (folha clara dentro do card escuro).
- Densidade: alta no card escuro; média no resto.

### 3. Paleta
| Papel | Hex | Exato/≈ | Onde (print) |
|---|---|---|---|
| Fundo da página | #E8EAEC | Exato* | R4-05 |
| Superfície (card) | #F6F8F8 | Exato* | R4-05 |
| Superfície 2 (caixa de nota / célula) | #EEF0F0 | Exato* | R4-05 |
| Superfície escura (cápsula, card "Unpaid", toast, tooltip) | #131A23 / #121B24 / #121A24 | Exato* | R4-05, R4-11 |
| Linha selecionada no escuro | #262F41 | Exato* | R4-11 |
| Folha da fatura | #F9FAF5 | Exato* | R4-11 |
| Texto | #0E121D | Exato* | R4-05 |
| Texto secundário | #717378 | Exato* | R4-05 |
| Borda / linha | hairline cinza claro ≈ 1 px em chips e botão "Reject" (não medido) | ≈ estimado | R4-05 |
| Ação primária | #EB6329 (botão "Approve"), #EB632B, #E2612B (aba) | Exato* | R4-05 |
| Ação secundária | pílula off-white com hairline (#F6F8F8) | Exato* | R4-05 |
| Sucesso | #24A467 (ponto de status "online") | Exato* | R4-05 |
| Atenção | âmbar do tile e do chip "Discount" #EAD9B0 | Exato* | R4-04 |
| Erro / atraso | vermelho ≈ #C0394B (texto "27 days late"); fundo de chip #F1E4E4 | ≈ estimado / Exato* | R4-04, R4-10 |
| Destaque 1 — tiles pastel | pêssego #F7D0B6, azul #B7D9F0, âmbar #EAD9B0, verde-água #ACDFDA | Exato* | R4-04 |
| Destaque 2 — chips de tipo | Refund #ACDFD9, Expense #B6D8EE, Write-off #F0C5BE | Exato* | R4-05 |
| Destaque 3 — barras "Top clients" | marrom #A25C17, azul #1F6B94, verde-azulado #15716D, verde #41713B, oliva #8B7022 | Exato* | R4-04 |
| Faixas de envelhecimento | azul #275F99, âmbar-escuro #845502 | Exato* | R4-10 |
- Proporção (≈ estimado): 80% neutros claros (fundo + cards) / 8% navy / 5% laranja / 7% pastéis e cores de dado.
- Tema: claro com ilhas escuras (cápsula de nav, card "Unpaid invoices", toast, tooltip).
- Gradiente: não (cores chapadas). Vidro/blur: não. Glow: não. Textura: não. Sombra: sim, suave e difusa nos cards.

### 4. Tipografia
- Sans geométrica de traço limpo (provável Outfit, a mesma família do R2). Pesos 400/500/600.
- Escala (≈ estimado): título de página ≈ 36 px / 500; número hero ≈ 34 px / 500 ("$115,097.40"); KPI ≈ 24–26 px; título de card ≈ 18–20 px; corpo ≈ 14–15 px; legenda ≈ 12–13 px; rótulos em caixa-alta ≈ 11–12 px com espaçamento largo ("COLLECTED IN NOVEMBER", "OUTSTANDING", "BILL TO", "PROJECT").
- Números: valores alinhados à direita nas listas. Tabulares não confirmados. Caixa-alta espaçada: sim, nos rótulos de seção.

### 5. Forma e profundidade
- Raios (≈ estimado): card ≈ 24 px; caixa de nota ≈ 12 px; célula do calendário ≈ 12 px; botão/chip/campo/aba = pílula; botão de ícone ≈ 16 px (quadrado arredondado); folha da fatura ≈ 18 px.
- Bordas: card sem borda; hairline ≈ 1 px só em chips e botão secundário; contorno laranja ≈ 2 px na seleção (dia 15).
- Sombras: leves e difusas nos cards (elevação); mais forte sob o card escuro.
- Ícones: traço ≈ 1,5 px com pontas arredondadas, dentro de tiles tintados (vermelho = atrasado, azul = a vencer, verde = dias para receber).

### 6. Componentes característicos
| Componente | Print | Anatomia | Estados vistos | Por que é marcante |
|---|---|---|---|---|
| Nav em cápsula escura com ativo expandido | R4-03, R4-10 | Cápsula, ícones, ativo vira pílula laranja com rótulo | ativo / inativo / hover (tooltip "Calendar") | Navegação compacta de 6 áreas |
| Gráfico hero com tooltip | R4-02, R4-03 | Rótulo caixa-alta, valor, badge de variação, toggle, 2 séries (cheia e tracejada), tooltip escuro | desenhando, tooltip aberto | O número principal vive dentro do gráfico |
| Anel "Receivables health" | R4-03 | Anel 81/100, 3 métricas com chip | normal | Resume saúde da carteira em 1 número |
| Tiles pastel de ação | R4-04 | Ícone, rótulo, valor, botão "Pay out →" | normal | Cada tile = 1 ação; cor = categoria |
| Top clients (barras) | R4-04 | Avatar, nome, barra colorida, valor | normal | Ranking legível sem eixo |
| Card de aprovação | R4-05, R4-06 | Chip de tipo, id/data, título, valor, nota, pessoa + cliente, Reject / Approve | normal, saindo | Decisão em 1 clique no próprio card |
| Chips de filtro com contagem | R4-05 | Ícone, rótulo, contagem; ativo laranja | ativo (All 5) / 0 | Contagem muda ao aprovar |
| Calendário mensal + agenda do dia | R4-08, R4-09 | Células arredondadas, tags de evento com barra de cor, hoje em círculo laranja | dia selecionado, vazio ("A clear day") | Estado vazio com texto útil |
| Barra de envelhecimento | R4-10 | Valor grande, barra empilhada, legenda por faixa | animando | Mostra a distribuição do atraso |
| Master-detail com folha de fatura | R4-11, R4-12 | Lista escura + folha clara: stepper Draft→Sent→Viewed→Paid, linhas com stepper de quantidade, totais, "Send invoice" | rascunho, em atraso | Edita sem sair da lista |
| Toast com Undo | R4-12 | Pílula escura, texto, "Undo" | visível | Ação reversível |

### 7. Animações e micro-interações
| # | Print/GIF | Gatilho | O que se move | Duração ≈ ms | Curva | Atraso/escalonamento | Propósito |
|---|---|---|---|---|---|---|---|
| 1 | R4-13 | Carregar a tela | Linhas desenham da esquerda p/ direita; área preenche; número hero conta $83,782.65 → $112,464.90 → $115,097.40 | ≈ 1100 (0,1–1,2 s) | aparência ease-out (a variação cai de 3,4 para 0,5) | séries quase juntas | Mostrar o dado "se formando" |
| 2 | R4-14 | Clique na nav (Overview→Approvals) | Corte para página em branco (≈ 1 quadro) e conteúdo entra: opacidade + deslocamento vertical leve | ≈ 350 (2,2–2,55 s) | aparência ease-out | cards entram em cascata (3º por último; ≈ 100, ≈ estimado) | Continuidade |
| 3 | R4-14 | Mesmo clique | KPIs contam: 3→4→5 e $1,948 → $3,188 → $3,688 → $3,762 | ≈ 600–800 (até ≈ 2,8 s) | aparência ease-out | — | Dado chegando |
| 4 | R4-14, R4-16 | Mesmo clique | Item da cápsula: o ativo expande mostrando o rótulo e os outros viram só ícone | ≈ 300 (≈ estimado) | aparência ease-out | — | Mostrar onde estou |
| 5 | R4-15 | Clique em "Approve" (5,75–6,25 s) | Card some (opacidade + colapso), cards vizinhos reposicionam (masonry), contadores caem (All 5→4, Discount 1→0) | ≈ 500 total; pico ≈ 100 (6,05–6,15 s) | aparência ease-in-out | — | Feedback imediato |
| 6 | R4-16 | Clique no ícone "Calendar" (tooltip antes, anel no cursor) | Título aparece; grade do mês é revelada por linha: 1ª linha em 7,6 s, 2ª em 7,8 s, 3ª em 8,0 s | ≈ 800 (7,15–8,0 s) | aparência ease-out | ≈ 150–200 por linha (≈ estimado) | Orientar a leitura |
| 7 | R4-17 | Clique no dia 15 | Contorno laranja aparece no dia; painel lateral troca de "Today · A clear day" para "Sunday, Nov 15" com 2 eventos | ≈ 200 (≈ estimado) | aparência ease-out | — | Selecionar e detalhar |
| 8 | R4-17 | Clique em "Remind" | Rótulo troca "Remind (1)" → "Remind (2)" | troca direta | — | — | Confirmar a ação |
| 9 | R4-18 | Clique em "Invoices" (12,7–13,2 s) | Página entra; barra empilhada cresce da esquerda p/ direita; valores contam $20,417.84 → $121,482.06 → $175,103.43 → $190,456.38 → $191,597.10 | página ≈ 500; contagem chega a 99% em ≈ 600 e termina ≈ 1,5 s depois (cauda longa) | ease-out forte | — | Dado chegando |
| 10 | R4-18 | Clique no chip "Drafts" (14,55–14,8 s) | Pílula laranja desliza de "Unpaid" para "Drafts"; lista e folha da fatura trocam (cross-fade); título do card muda | ≈ 250 | aparência ease-out | — | Filtro com feedback |
| 11 | todos | Cada clique | Anel cinza no cursor (indicador de clique do demo) | ≈ 250 (≈ estimado) | — | — | Mostrar onde foi o clique |
| 12 | R4-15, R4-17 | Pós-produção | Câmera virtual: zoom ≈ 1,5–2× e pan para o detalhe | ≈ 600 (4,0–4,4 s; 9,6–10,0 s; 11,2–11,8 s) | aparência ease-in-out | — | Destacar um detalhe no reel (não é do app) |
- **Momento principal (animação-assinatura):** a entrada de cada tela, com o gráfico ou a barra crescendo e os números contando (itens 1, 3 e 9). Depois vem o "Approve" que recompõe a masonry (item 5).
- Contagem de números: sim, em valores monetários (tela inicial e Invoices). Transição de tela: corte + fade-in de ≈ 350–500 ms. Lista que reordena: sim, a masonry de Approvals ao aprovar.

### 8. Regras de design inferidas
- Uma única cor de ação (laranja #EB6329). O ativo da nav, o filtro ativo e o CTA usam a mesma cor.
- Escuro só para navegação e para o bloco de trabalho denso (cápsula, lista de faturas, toast).
- Cards off-white sobre fundo cinza-azulado, sem borda; separação por sombra suave.
- Cor de categoria vem de uma família pastel + uma versão escura para barras (Refund = verde-água, Expense = azul, Write-off = rosa).
- Toda lista tem estado vazio com ícone e frase ("A clear day").
- Todo número de topo vem com contexto na linha de baixo (variação, contagem, prazo).
- Ícone vive em tile tintado: vermelho = atraso, azul = a vencer, verde = bom.
- Filtros mostram contagem e ela muda na hora quando o dado muda.
- Ação reversível mostra toast com "Undo".
- Detalhe abre ao lado da lista (master-detail), não em outra página.
- Tela de decisão (Approvals) deixa 1 botão primário por card e um secundário com hairline.

### 9. Para o nosso CRM de assessoria
- **Adaptar:**
  - Navegação em top bar com cápsula e item ativo expandido, para as 8 áreas do app.
  - Cards de aprovação (Reject/Approve) na **Meu dia**, para pendências do assessor.
  - Barra empilhada por faixa na **Funil**, e no **Aportes** como distribuição por prazo ou classe.
  - Master-detail com folha clara dentro de lista escura na **Aportes** e na **Ficha do cliente**.
  - Calendário mensal com agenda do dia e estado "A clear day" na **Agenda**.
  - Stepper Draft→Sent→Viewed→Paid como modelo da **Régua 12-4-1** (etapas ordenadas).
- **Evitar:**
  - Tiles pastel grandes (peach/blue/amber/teal). Ficam "colorido de template" e brigam com cor de status.
  - Contagem animada de valores em dinheiro (≈ 1,5 s de cauda). Em produto financeiro sóbrio, troque o valor por cross-fade curto.
  - "Health score 81/100" gamificado.
  - Câmera com zoom (só serve em vídeo).
  - Laranja saturado como acento em produto de investimento (lembra alerta).
- **Gesto característico (1 frase):** ao decidir um item, o card sai, os vizinhos se reacomodam (≈ 500 ms) e os contadores dos filtros descem junto.

---

## Comparativo (R1–R4)
| | R1 Pitchlark | R2 Crextio | R3 Ventus | R4 Invelo |
|---|---|---|---|---|
| Tema | Claro, painéis escuros ilhados | Claro, creme com degradê | Escuro | Claro, cinza-azulado, ilhas escuras |
| Navegação | Sidebar ≈ 245 px | Top bar em cápsula de pílulas | Rail circular + cápsula | Top bar: cápsula escura (ativo expande) + cluster de ícones |
| Grade | 12 col; 3 colunas de trabalho | 4 col iguais; 8/4 | 12 col; 4/8 | Coluna única empilhada; 3 col; 8/4; master-detail 1/3 + 2/3 |
| Acento | Laranja #F45A3A | Amarelo #FFD869 | Lime #DEF170 | Laranja #EB6329 |
| Raio típico | Card ≈ 20 px | Card ≈ 24–28 px | Card ≈ 20 px | Card ≈ 24 px |
| Densidade | Alta | Baixa/média | Alta | Média |
| Momento principal de animação | Reordenação do leaderboard | Check do onboarding | Gráfico desenhando + números | Gráfico/barra crescendo + números contando; "Approve" recompondo a masonry |
| Melhor encaixe no nosso CRM | Meu dia, Agenda, Régua | Navegação, Lista → Ficha, Funil | Aportes e Ficha | Meu dia, Aportes, Agenda, Régua 12-4-1 |

---

## Referência R5 — Frieda, template de dashboard financeiro escuro (@themesbahlab)

Recebida em 30/11/2026 (`prints_R5.zip`), depois de R1–R4.

Vídeo promocional de um template gratuito de dashboard financeiro (tema escuro, acento turquesa) mostrado em mockups 3D de monitor, laptop e celular.
A UI inteira só fica legível no "push-in" de 12,2–14,8 s; nas demais cenas as telas aparecem pequenas (muito do texto é "não visível").
**Tempo total:** 24,1 s · **Cenas distintas:** 7 (Dashboard em monitor, pilha de telas, Documents, Wallet, Budget, laptop+celular com CTA, cartão final) · **Telas de app distintas:** 6 (Dashboard, My cards, Analytics, Documents, Wallet, Budget) + versão mobile do Dashboard.

### 1. Prints

| Print | Tempo mm:ss | Tela/momento | O que observar |
|---|---|---|---|
| R5-01 | 00:00,1–00:01,5 | Abertura: pílula "Meet", logo FRIEDA, monitor com Dashboard | Monitor entra inclinado e esmaecido e se endireita; hierarquia pílula → logo → subtítulo → produto |
| R5-02 | 00:03,2–00:04,6 | Saída do monitor, fundo vazio e entrada da pilha de telas | Dissolve passando pelo fundo escuro (3,8 s); legenda "BUILT FOR FINANCE SAAS TEAMS" embaixo |
| R5-03 | 00:06,0–00:07,8 | Pilha de telas (Analytics, My cards) ampliada e depois laptop com Documents | Camadas mais espalhadas que em 4,6 s; legenda troca de base para topo |
| R5-04 | 00:10,6–00:11,4 | Documents dissolvendo para Wallet | Mistura das duas cenas em 11,0 s |
| R5-05 | 00:12,4–00:13,4 | Wallet em push-in (recorte da UI) | Total Balance, Top spenders, Top earners, Top recipients; ponto de legibilidade máxima |
| R5-06 | 00:14,2–00:15,0 | Fim do pan no Wallet, dissolve, entrada do Budget com legenda nova | Saída em 14,6 s; Budget já em perspectiva em 15,0 s |
| R5-07 | 00:16,0–00:17,8 | Budget (barra mensal, pizza, histórico empilhado) | Balanço lento de perspectiva entre os três frames |
| R5-08 | 00:18,0–00:20,0 | Budget → laptop+celular, logo, "DOWNLOAD TODAY FOR FREE", pílula de URL | Título em cinza (meia opacidade) em 18,3 s e branco em 20,0 s |
| R5-09 | 00:21,6–00:22,2 | Dissolve para o cartão final com logo "M" | "LIKE & SHARE FOR MORE" |
| R5-10 | 00:00–00:07,5 | Visão geral das 6 primeiras amostras | Ritmo de cenas |
| R5-11 | 00:08–00:24 | Visão geral das 12 amostras restantes | Ritmo de cenas |

### 2. Estrutura e composição

**Reel (formato vertical):** coluna única centralizada. Legenda em caixa alta, no máximo 2 linhas, alternando base → topo → base → topo a cada cena. O produto fica no terço central. Cada cena dura ≈ 3,5–4 s.

**App dentro dos mockups:**
- **Navegação:** sidebar esquerda (≈ 15% da largura da tela, ≈ estimado) com logo, itens de ícone+texto, item ativo com fundo um degrau acima e, na pilha, marca turquesa à esquerda. Grupo utilitário (Rewards / Help center / Settings) separado no rodapé. Topbar com setas voltar/avançar, busca, ícones e pílula de usuário.
- **Cabeçalho de página:** breadcrumb + saudação ("Hi, Ismail") ou título, chip de data "Today 11/2/2024" e botões de ação turquesa (um preenchido, outro em contorno).
- **Grade:**
  - Wallet: 2 colunas assimétricas (≈ 60/40, ≈ estimado). Esquerda: Total Balance e Top earners. Direita: Top spenders e Top recipients.
  - Dashboard: 3 colunas na linha 1 (Balance, Activity, Quick links) e Goals / My cards / Recent transactions embaixo.
- **Área principal × apoio:** o gráfico ou número-herói é o principal; listas e atalhos ficam na coluna de apoio.
- **Cards de mesma altura:** sim, por linha (Wallet e Budget).
- **Cards aninhados:** sim, 2 níveis (Income/Expense dentro de Balance; os 4 mini-cards de Top spenders; pílulas de ranking).
- **Densidade:** média-alta; o espaço entre cards é pequeno.

### 3. Paleta

| Papel | Hex | Exato ou ≈ estimado | Onde |
|---|---|---|---|
| Fundo (cantos) | #09090B / #060606 | Exato (pixel, ±4) | Vinheta do reel |
| Fundo (topo / atrás do produto) | #121214 → #1D1D21 | Exato | Gradiente radial |
| Superfície de card/tela | #1D1D1D / #262626 | Exato, mas mistura reflexo do mockup | Telas do app |
| Superfícies profundas | #151517 / #0F0F11 / #0D0D0D | Exato | Budget, CTA |
| Borda / trilho de barra | #343434 / #464647 | Exato | Linhas de card, trilhos |
| Texto secundário | #575758 / #676767 / #888888 | Exato | Rótulos pequenos |
| Texto primário | #FBFBFD / #F7F7F8 | Exato | Títulos, legendas |
| Texto atenuado | #C7C7C9 | Exato | Pílula "Meet" |
| Acento turquesa | #04CACB (logo #00C3C4, barra #06CBCB) | Exato | Gráfico de área, barras, botões, logo |
| Turquesa claro | #B5EDEC | Exato | 1ª barra do ranking |
| Turquesa escuro (tint) | #265758 / #153637 / #182527 | Exato | Barras finais do ranking, chips, tiles |
| Coral | #FF7B82 | Exato (pizza) | Pizza; barras vermelhas do Activity ≈ estimado |
| Amarelo | #FEC955 | Exato | Pizza, tampas de barra |
| Lavanda→violeta | hex não amostrado | ≈ estimado | Barras Top earners, tile violeta |
| Cartão bancário azul→ciano | hex não amostrado | ≈ estimado | My cards |
| Logo "M" final | branco | ≈ estimado (não amostrado) | Cartão final |

- **Proporção:** ≈ 90% neutros escuros. O turquesa ocupa 8% da região do Wallet, 3,4% do Budget e 1,2% da pilha (medido). Coral 1,2% e amarelo 0,5% no Budget.
- **Tema:** escuro.
- **Gradiente / vidro / brilho / textura:**
  - vinheta radial no fundo;
  - brilho diagonal "de vidro" sobre os cards (reflexo do mockup, visível em 13,4 s);
  - preenchimento do gráfico de área com borda esmaecida;
  - barras com gradiente (lavanda→violeta; turquesa claro→escuro);
  - granulação sutil no fundo (≈ estimado; a compressão pode simulá-la).

### 4. Tipografia
- Sans geométrica arredondada, parecida com Poppins (≈ estimado). Mesma família no reel e na UI.
- Legendas em caixa alta, peso médio, centralizadas, ≈ 76% da largura do quadro na linha mais longa (medido). Wordmark FRIEDA em caixa alta, grande, peso médio.
- Número-herói ("$ 338,654"): peso regular, ≈ 3× a altura do rótulo "Total Balance"; símbolo "$" menor e cinza (≈ estimado).
- Rótulos de gráfico em chips pequenos sobre as barras ("$25,6k"); os demais textos da UI são "não visível" fora do push-in.

### 5. Forma e profundidade
- **Raios (≈ estimado, app a 1440 px):** cards ≈ 12–16 px; botões ≈ 8 px; pílulas, chips e barras de progresso totalmente arredondados; topo das barras verticais ≈ 4–6 px.
- **Bordas:** hairline cinza (#343434 – #464647); a pílula "Meet" e a pílula de URL são só contorno.
- **Sombras:** não visíveis como drop-shadow. A profundidade vem de degraus de cinza, do reflexo e do mockup (corpo preto com sombra suave no chão).
- **Ícones:** contorno fino, dentro de tiles quadrados arredondados com fundo tingido do mesmo matiz (turquesa escuro, coral, amarelo, violeta). Avatares ilustrados em círculo. Anéis finos (donut) com percentual no centro.

### 6. Componentes característicos

| Componente | Print | Anatomia | Estados vistos | Por que é marcante |
|---|---|---|---|---|
| Total Balance | R5-05 | Título + menu "…", número-herói, chip delta "+2%", gráfico de área turquesa com meses no eixo | Único estado | Hierarquia de um número só e área sólida de acento |
| Top spenders | R5-05 | 4 mini-cards com anel de % (coral, violeta, amarelo, turquesa) + rótulo + valor | Único estado | Resumo em 4 pílulas sem tabela |
| Top recipients | R5-05, R5-06 | Avatar + barra horizontal arredondada com valor; luminosidade cai do claro ao escuro por posição | Ranking de 5 | Ordem por gradiente do mesmo matiz |
| Top earners | R5-05, R5-06 | Barras verticais lavanda→violeta com chip de valor flutuante | Primeira barra mais clara | Sem eixo Y; valor no próprio chip |
| Card budget | R5-03 | Barra turquesa grossa com trilho escuro, "$5,654" grande, chip de saldo | Único estado | Progresso lido de relance |
| My cards | R5-01, R5-03 | Cartões com gradiente (coral, azul→ciano, violeta) + pontos de paginação + 5 atalhos em tiles | Ponto ativo | Cor concentrada em um carrossel pequeno |
| Budget this month | R5-07 | Título, "$16,654 /$20,000", barra turquesa preenchida ≈ 85%, chip "$3,346 left" | Único estado | Realizado e restante juntos |
| Spending (pizza + legenda) | R5-07 | Pizza coral/amarela/turquesa/violeta + lista com tile de ícone, valor e categoria | Único estado | Legenda como lista com ícone |
| Budget history | R5-07 | Barras turquesa com tampas amarela ("Alarming") e coral ("Over budget") + legenda de 3 níveis | 3 níveis de estado | Estado codificado na própria barra |
| Documents grid | R5-03, R5-04 | Grade 3 colunas, miniatura branca, título e tamanho | Único estado | Miniaturas claras contra o fundo escuro |
| Sidebar + topbar | R5-05 | Itens de contorno, ativo com fundo mais claro; busca; chips de data e botões turquesa | Ativo × inativo | Casca limpa e consistente |

### 7. Animações

Resolução de medição: 0,2 s, então durações são ≈ estimado.

| # | Print/GIF | Gatilho | O que se move | Duração ≈ ms | Curva | Atraso/escalonamento | Propósito |
|---|---|---|---|---|---|---|---|
| 1 | R5-01 | Início (0 s) | Monitor inclinado e esmaecido se endireita; pílula, logo e títulos aparecem | ≈ 1200–1400 | ease-out ≈ estimado | Pílula aparece primeiro (só ela em 0,1 s); resto até 0,6 s | Apresentar o produto |
| 2 | R5-02 | ≈ 3,0 s | Conteúdo some para o fundo vazio (pico em 3,8 s) | ≈ 800 | ease-in ≈ estimado | — | Troca de assunto |
| 3 | R5-02/03 | ≈ 3,8 s | Pilha de telas entra compacta + legenda | ≈ 800 | não medido | — | Mostrar variedade de telas |
| 4 | R5-03 | 4,0–6,6 s | Camadas da pilha se afastam e ampliam | ≈ 2600 | quase linear | Contínuo | Sugerir profundidade e quantidade |
| 5 | R5-03 | ≈ 6,8 s | Dissolve da pilha para laptop com Documents (pico em 7,8 s) | ≈ 1200 | não medido | — | Troca de cena |
| 6 | R5-03/04 | 8,4–10,2 s | Deriva lenta do laptop | ≈ 1800 | quase linear | — | Evitar imagem estática |
| 7 | R5-04 | ≈ 10,2 s | Dissolve de Documents para Wallet (pico em 11,0 s) | ≈ 1400 | não medido | — | Troca de cena |
| 8 | R5-05 | 12,2 s | **Push-in** na tela Wallet: zoom + pan até cortar a borda direita (pico de movimento em 12,8 s) | ≈ 1400 | ease-out ≈ estimado (pico no início) | — | Mostrar a UI legível |
| 9 | R5-06 | 14,0–15,2 s | Pan continua e dissolve para o fundo (pico em 14,6 s) | ≈ 1200 | não medido | — | Saída da cena |
| 10 | R5-06/07 | ≈ 15,0 s | Budget entra em perspectiva e assenta | ≈ 800 | ease-out ≈ estimado | — | Entrada |
| 11 | R5-07 | 16,0–17,8 s | Balanço lento da perspectiva do Budget | ≈ 1800 | ease-in-out ≈ estimado | Movimento abaixo do limiar de detecção | Dar vida à tela |
| 12 | R5-08 | ≈ 17,6 s | Dissolve para logo + laptop + celular (pico em 18,2 s); título em meia opacidade antes do branco | ≈ 1200 | não medido | — | Fechamento |
| 13 | R5-08 | até ≈ 19,6 s | Pílula de URL surge em fade (instante exato não medido) | ≈ 1000 ≈ estimado | não medido | Depois do título | Chamada para ação |
| 14 | R5-09 | ≈ 21,2 s | Saída para o cartão com logo "M" (pico em 21,8 s; M a ≈ 25% de opacidade) | ≈ 600 | não medido | — | Encerramento |

- **Momento-assinatura:** o push-in do Wallet (12,2–13,6 s). A câmera entra na tela e mostra a UI inteira em tamanho legível, enquanto o resto do reel exibe mockups pequenos.
- **Contagem de números:** não. "$ 338,654" é idêntico em 12,4, 12,8, 13,4 e 14,2 s.
- **Transições de tela:** sim, dissolve passando pelo escuro a cada ≈ 3,5–4 s.
- **Reordenação de listas:** não.

### 8. Regras de design inferidas
1. Fundo quase preto (#09090B–#121214) com vinheta radial; cards um degrau acima (#1D1D1D–#262626). Nunca preto puro nem cinza médio.
2. Um único acento saturado (turquesa ≈ #04CACB) para dado principal, botão e estado ativo. Coral, amarelo e violeta só em categoria ou estado.
3. Ranking com gradiente de luminosidade do mesmo matiz (claro→escuro), não com cores diferentes.
4. Número-herói grande, peso regular, símbolo da moeda menor e cinza, chip de variação em turquesa escuro.
5. Grade de 2 colunas assimétricas (≈ 60/40), cards de mesma altura por linha, mini-cards aninhados.
6. Orçamento em 3 níveis (seguro = turquesa, alerta = amarelo, estourou = coral), codificado em tampas arredondadas nas barras e explicado numa legenda.
7. Valor em chip flutuante sobre a barra, sem eixo Y.
8. Cabeçalho de página fixo: breadcrumb + saudação/título + chip de data + 2 botões (um preenchido, um em contorno).
9. Ícones de contorno fino dentro de tiles com fundo tingido do matiz.
10. Sidebar com item ativo em fundo mais claro e grupo utilitário (ajuda, configurações) separado no rodapé.
11. No reel: uma mensagem por cena, legenda em caixa alta de até 2 linhas, alternando topo e base; cenas de ≈ 3,5–4 s.
12. Dissolve passando pelo escuro entre cenas; um único push-in na cena de maior valor.

### 9. Para o nosso CRM

**ADAPTAR**
- **Meu dia:** cabeçalho "saudação + data + 2 botões de ação" e 4 mini-cards com anel de % (contatos do dia, reuniões, tarefas, pendências), no padrão do Top spenders.
- **Aportes:** barra de progresso "previsto × realizado + chip de restante" (Budget this month) e histórico mensal em barras empilhadas com tampas de estado (no prazo / atenção / atrasado).
- **Ficha do cliente:** card-herói com patrimônio grande + chip de variação + gráfico de área (Total Balance); grade de documentos com miniatura, nome e tamanho (Documents).
- **Lista de clientes:** ranking de clientes por patrimônio com barra em gradiente turquesa claro→escuro (Top recipients), e lista agrupada por dia com tile de ícone + valor à direita para o histórico de interações (Recent transactions).
- **Funil:** barras verticais por etapa com chip de valor flutuante e gradiente por posição (Top earners).
- **Agenda:** só o chip de data do cabeçalho ("Today 11/2/2024"); o reel não mostra calendário ("não visível").
- **Régua de relacionamento 12-4-1:** barras empilhadas por mês com tampas de 3 estados e legenda (Budget history).
- **Configurações:** só o padrão de grupo utilitário no rodapé da sidebar; a tela de configurações não aparece ("não visível").

**EVITAR**
- Texto secundário #575758 sobre #1D1D1D: contraste calculado ≈ 2,3:1, abaixo de 4,5:1.
- Mockups inclinados em perspectiva e brilho de reflexo: recurso de vitrine, não de uso diário.
- Avatares ilustrados coloridos e pizza de 4 cores: destoam de um produto de assessoria de investimento; preferir barras.
- Tipografia minúscula: a UI só ficou legível no push-in.

**Gesto-assinatura:** ao abrir a ficha do cliente, o card de patrimônio ocupa o centro por ≈ 1,4 s (zoom-in ease-out) e depois assenta na grade com os demais cards.

## Comparativo (R1–R5)

| | R1 Pitchlark | R2 Crextio | R3 Ventus | R4 Invelo | R5 Frieda |
|---|---|---|---|---|---|
| Tema | Claro com ilhas escuras | Gradiente creme | Escuro | Claro cinza-azulado (#E8EAEC) | Escuro quase preto (#09090B–#262626) |
| Navegação | Sidebar ≈ 245 px | Top bar em cápsula de pílulas | Rail circular + cápsula | Barra superior em cápsula | Sidebar esquerda + topbar com busca |
| Grade | 12 col; 3 colunas de trabalho | 4 col iguais; 8/4 | 12 col; 4/8 | Cards em masonry (aprovações) | 2 colunas ≈ 60/40, altura igual por linha, cards aninhados |
| Acento | Laranja #F45A3A | Amarelo #FFD869 + grafite | Lima #DEF170 | Laranja #EB6329 + marinho #131A23 | Turquesa #04CACB |
| Raio típico | Card ≈ 20 px | Card ≈ 24–28 px | Card ≈ 20 px | Card ≈ 24 px | ≈ 12–16 px; pílulas totalmente arredondadas |
| Densidade | Alta | Baixa/média | Alta | Média | Média-alta |
| Momento principal de animação | Reordenação do leaderboard | Check do onboarding | Gráfico desenhando + números | Contagem de números; "Approve" recompondo a masonry | Push-in na tela Wallet (12,2–13,6 s) |
| Melhor encaixe no nosso CRM | Meu dia, Agenda, Régua | Navegação, Lista → Ficha, Funil | Aportes e Ficha | Meu dia, Aportes, Agenda, Régua 12-4-1 | Ficha do cliente, Aportes e Funil |

---

## Arquivos desta rodada (72)

Imagens em `referencias/prints/`. Plataforma de todas: app desktop (web app gravado em ≈ 1440 px). Segmento GER = sem segmento próprio (RH).

| arquivo | nome | autor | plataforma | segmento | o que observar |
|---|---|---|---|---|---|
| `11_pitchlark_R1-01.jpg` | Pitchlark — console de vendas outbound com IA | @buildindex.dev | app desktop | CRM | Mapa 3×3 de todas as telas (00:00–00:08 (9 quadros)): Ordem: Command → Sequences → Inbox+modal → Inbox → Meetings |
| `11_pitchlark_R1-02.jpg` | Pitchlark — console de vendas outbound com IA | @buildindex.dev | app desktop | CRM | Card completo do reel (00:00 / 00:03 / 00:06): Marca, título laranja, gravação, bloco de código, rodapé "Command / Sequences / Inbox / Meetings" |
| `11_pitchlark_R1-03.jpg` | Pitchlark — console de vendas outbound com IA | @buildindex.dev | app desktop | CRM | Command (00:00.1): Mapa pontilhado escuro, KPI laranja, sidebar |
| `11_pitchlark_R1-04.jpg` | Pitchlark — console de vendas outbound com IA | @buildindex.dev | app desktop | CRM | Sequences (00:03.0): 3 colunas, painel escuro de e-mail IA |
| `11_pitchlark_R1-05.jpg` | Pitchlark — console de vendas outbound com IA | @buildindex.dev | app desktop | CRM | Modal "Book with…" sobre Inbox (00:04.5): Fundo desfocado, slots no fuso do prospect |
| `11_pitchlark_R1-06.jpg` | Pitchlark — console de vendas outbound com IA | @buildindex.dev | app desktop | CRM | Inbox (00:05.9): Lista, thread, raciocínio da IA, painel "Their time", toast |
| `11_pitchlark_R1-07.jpg` | Pitchlark — console de vendas outbound com IA | @buildindex.dev | app desktop | CRM | Meetings (00:07.9): Calendário, donut de pipeline, heatmap, leaderboard |
| `11_pitchlark_R1-08.jpg` | Pitchlark — console de vendas outbound com IA | @buildindex.dev | app desktop | CRM | Varredura do mapa (6 quadros) (00:00.1–00:02.0): Faixa de horário comercial andando |
| `11_pitchlark_R1-09.jpg` | Pitchlark — console de vendas outbound com IA | @buildindex.dev | app desktop | CRM | E-mail IA sendo digitado (00:02.4–00:03.6): Texto limpa e reaparece |
| `11_pitchlark_R1-10.jpg` | Pitchlark — console de vendas outbound com IA | @buildindex.dev | app desktop | CRM | Abertura do modal (00:04.03–00:04.47): Cena troca, modal nasce com fundo desfocado |
| `11_pitchlark_R1-11.jpg` | Pitchlark — console de vendas outbound com IA | @buildindex.dev | app desktop | CRM | Reordenação do leaderboard (00:07.10–00:07.60): Linhas trocam de lugar |
| `11_pitchlark_R1-GIF-f01.jpg` | Pitchlark — console de vendas outbound com IA | @buildindex.dev | app desktop | CRM | Quadros no lugar do GIF (00:07.0–00:07.6 (passo 40 ms)): Clique na aba "Written" e reordenação |
| `11_pitchlark_R1-GIF-f02.jpg` | Pitchlark — console de vendas outbound com IA | @buildindex.dev | app desktop | CRM | Quadros no lugar do GIF (00:07.0–00:07.6 (passo 40 ms)): Clique na aba "Written" e reordenação |
| `11_pitchlark_R1-GIF-f03.jpg` | Pitchlark — console de vendas outbound com IA | @buildindex.dev | app desktop | CRM | Quadros no lugar do GIF (00:07.0–00:07.6 (passo 40 ms)): Clique na aba "Written" e reordenação |
| `11_pitchlark_R1-GIF-f04.jpg` | Pitchlark — console de vendas outbound com IA | @buildindex.dev | app desktop | CRM | Quadros no lugar do GIF (00:07.0–00:07.6 (passo 40 ms)): Clique na aba "Written" e reordenação |
| `11_pitchlark_R1-GIF-f05.jpg` | Pitchlark — console de vendas outbound com IA | @buildindex.dev | app desktop | CRM | Quadros no lugar do GIF (00:07.0–00:07.6 (passo 40 ms)): Clique na aba "Written" e reordenação |
| `11_pitchlark_R1-GIF-f06.jpg` | Pitchlark — console de vendas outbound com IA | @buildindex.dev | app desktop | CRM | Quadros no lugar do GIF (00:07.0–00:07.6 (passo 40 ms)): Clique na aba "Written" e reordenação |
| `11_pitchlark_R1-GIF-f07.jpg` | Pitchlark — console de vendas outbound com IA | @buildindex.dev | app desktop | CRM | Quadros no lugar do GIF (00:07.0–00:07.6 (passo 40 ms)): Clique na aba "Written" e reordenação |
| `11_pitchlark_R1-GIF-f08.jpg` | Pitchlark — console de vendas outbound com IA | @buildindex.dev | app desktop | CRM | Quadros no lugar do GIF (00:07.0–00:07.6 (passo 40 ms)): Clique na aba "Written" e reordenação |
| `11_crextio_R2-01.jpg` | Crextio — workspace de RH | @buildindex.dev | app desktop | GER | Mapa 3×3 (00:00–00:08 (9 quadros)): Ordem das telas |
| `11_crextio_R2-02.jpg` | Crextio — workspace de RH | @buildindex.dev | app desktop | GER | Card completo do reel (00:00 / 00:02 / 00:05 / 00:07): Composição e rodapé "Dashboard / People / Hiring / Calendar" |
| `11_crextio_R2-03.jpg` | Crextio — workspace de RH | @buildindex.dev | app desktop | GER | Dashboard (00:00.1): Top bar em pílulas, 4 cards, checklist escuro (2/8, 18%) |
| `11_crextio_R2-04.jpg` | Crextio — workspace de RH | @buildindex.dev | app desktop | GER | Dashboard depois da ação (00:01.5): Checklist 3/8, 32% |
| `11_crextio_R2-05.jpg` | Crextio — workspace de RH | @buildindex.dev | app desktop | GER | People (00:03.8): Busca "Maya", 1 pessoa, painel de perfil |
| `11_crextio_R2-06.jpg` | Crextio — workspace de RH | @buildindex.dev | app desktop | GER | Hiring + modal Cleo Flores (00:05.6): Fundo desfocado, chips de estágio |
| `11_crextio_R2-07.jpg` | Crextio — workspace de RH | @buildindex.dev | app desktop | GER | Calendar + modal Weekly Team Sync (00:07.8): idem |
| `11_crextio_R2-08.jpg` | Crextio — workspace de RH | @buildindex.dev | app desktop | GER | Onboarding marcando tarefa (4 quadros) (00:00.1–00:01.5): Anel de pulso, 2/8→3/8 |
| `11_crextio_R2-09.jpg` | Crextio — workspace de RH | @buildindex.dev | app desktop | GER | Transição para Hiring + modal (00:04.40–00:04.68): Modal nasce |
| `11_crextio_R2-10.jpg` | Crextio — workspace de RH | @buildindex.dev | app desktop | GER | Calendar: modal abrindo (00:06.43–00:06.63): idem |
| `11_crextio_R2-11.jpg` | Crextio — workspace de RH | @buildindex.dev | app desktop | GER | People: busca filtrando e troca de perfil (00:02.2–00:04.2): Lista 6→1, painel troca |
| `11_ventus_R3-01.jpg` | Ventus — painel de finanças pessoais (escuro) | @buildindex.dev | app desktop | FIN | Mapa 3×3 (00:00–00:08 (9 quadros)): Ordem das telas |
| `11_ventus_R3-02.jpg` | Ventus — painel de finanças pessoais (escuro) | @buildindex.dev | app desktop | FIN | Overview (00:00.1): Rail, nav, KPIs, Cash Flow |
| `11_ventus_R3-03.jpg` | Ventus — painel de finanças pessoais (escuro) | @buildindex.dev | app desktop | FIN | Overview (barra 19th) (00:01.6): Tooltip e marcador de clique |
| `11_ventus_R3-04.jpg` | Ventus — painel de finanças pessoais (escuro) | @buildindex.dev | app desktop | FIN | Wallet + modal Send money (00:03.6): Campo em foco |
| `11_ventus_R3-05.jpg` | Ventus — painel de finanças pessoais (escuro) | @buildindex.dev | app desktop | FIN | Transactions (busca "Studio North") (00:05.6): Tabela filtrada |
| `11_ventus_R3-06.jpg` | Ventus — painel de finanças pessoais (escuro) | @buildindex.dev | app desktop | FIN | Analytics (00:07.8): Linha dupla, donut, ranking |
| `11_ventus_R3-07.jpg` | Ventus — painel de finanças pessoais (escuro) | @buildindex.dev | app desktop | FIN | Barra do Cash Flow trocando (00:00.1–00:01.4): Tooltip viaja |
| `11_ventus_R3-08.jpg` | Ventus — painel de finanças pessoais (escuro) | @buildindex.dev | app desktop | FIN | Overview→Wallet (00:02.0–00:02.4): Números contam |
| `11_ventus_R3-09.jpg` | Ventus — painel de finanças pessoais (escuro) | @buildindex.dev | app desktop | FIN | Modal abrindo (00:02.72–00:02.95): Fundo desfocado |
| `11_ventus_R3-10.jpg` | Ventus — painel de finanças pessoais (escuro) | @buildindex.dev | app desktop | FIN | Modal fecha → Transactions (00:04.0–00:04.4): Linhas entram |
| `11_ventus_R3-11.jpg` | Ventus — painel de finanças pessoais (escuro) | @buildindex.dev | app desktop | FIN | Analytics desenhando (00:06.0–00:06.6): Linha, donut, barras |
| `11_ventus_R3-12.jpg` | Ventus — painel de finanças pessoais (escuro) | @buildindex.dev | app desktop | FIN | Card completo do reel (00:00–00:07 (6 quadros)): Composição |
| `11_invelo_R4-01.jpg` | Invelo — faturas, aprovações e recebíveis | @_code_and_chill_ | app desktop | FIN | Mapa de telas (00:00–00:14 (8 quadros)): Overview → carregando → Approvals → Calendar → Invoices |
| `11_invelo_R4-02.jpg` | Invelo — faturas, aprovações e recebíveis | @_code_and_chill_ | app desktop | FIN | Overview no começo (00:00.1): Gráfico vazio, tooltip, número $83,782.65 |
| `11_invelo_R4-03.jpg` | Invelo — faturas, aprovações e recebíveis | @_code_and_chill_ | app desktop | FIN | Overview completa (parte alta) (00:01.4): Nav, saudação, gráfico, "Receivables health" |
| `11_invelo_R4-04.jpg` | Invelo — faturas, aprovações e recebíveis | @_code_and_chill_ | app desktop | FIN | Overview (parte baixa) (00:01.9): Tiles pastel, "Top clients", "Coming in/Activity" |
| `11_invelo_R4-05.jpg` | Invelo — faturas, aprovações e recebíveis | @_code_and_chill_ | app desktop | FIN | Approvals (00:03.0): 3 KPIs, chips de filtro, cards em masonry |
| `11_invelo_R4-06.jpg` | Invelo — faturas, aprovações e recebíveis | @_code_and_chill_ | app desktop | FIN | Approvals com zoom de câmera (00:05.4): Card de aprovação em detalhe |
| `11_invelo_R4-07.jpg` | Invelo — faturas, aprovações e recebíveis | @_code_and_chill_ | app desktop | FIN | Approvals (parte baixa) (00:03.4): Fim da lista, muito espaço vazio |
| `11_invelo_R4-08.jpg` | Invelo — faturas, aprovações e recebíveis | @_code_and_chill_ | app desktop | FIN | Calendar (00:08.0): Grade mensal + painel "Today" vazio |
| `11_invelo_R4-09.jpg` | Invelo — faturas, aprovações e recebíveis | @_code_and_chill_ | app desktop | FIN | Calendar com dia 15 selecionado (00:12.0): Contorno laranja, agenda do dia |
| `11_invelo_R4-10.jpg` | Invelo — faturas, aprovações e recebíveis | @_code_and_chill_ | app desktop | FIN | Invoices (parte alta) (00:13.8): Barra empilhada de envelhecimento, 3 KPIs |
| `11_invelo_R4-11.jpg` | Invelo — faturas, aprovações e recebíveis | @_code_and_chill_ | app desktop | FIN | Invoices com "Drafts" (00:14.9): Pílula laranja no filtro |
| `11_invelo_R4-12.jpg` | Invelo — faturas, aprovações e recebíveis | @_code_and_chill_ | app desktop | FIN | Invoices (parte baixa) (00:14.9): Fatura aberta, stepper, itens, toast |
| `11_invelo_R4-13.jpg` | Invelo — faturas, aprovações e recebíveis | @_code_and_chill_ | app desktop | FIN | Gráfico desenhando (4 quadros) (00:00.1–00:01.4): Linhas e número contando |
| `11_invelo_R4-14.jpg` | Invelo — faturas, aprovações e recebíveis | @_code_and_chill_ | app desktop | FIN | Overview → Approvals (6 quadros) (00:01.9–00:02.8): Corte, entrada do conteúdo, KPIs contando |
| `11_invelo_R4-15.jpg` | Invelo — faturas, aprovações e recebíveis | @_code_and_chill_ | app desktop | FIN | Zoom da câmera e "Approve" (00:04.0–00:06.4): Card sai, contadores caem |
| `11_invelo_R4-16.jpg` | Invelo — faturas, aprovações e recebíveis | @_code_and_chill_ | app desktop | FIN | Approvals → Calendar (00:07.0–00:08.0): Tooltip, grade revelada por linhas |
| `11_invelo_R4-17.jpg` | Invelo — faturas, aprovações e recebíveis | @_code_and_chill_ | app desktop | FIN | Calendar: dia 15, "Remind" (00:09.2–00:11.8): Painel lateral troca, contador 1→2 |
| `11_invelo_R4-18.jpg` | Invelo — faturas, aprovações e recebíveis | @_code_and_chill_ | app desktop | FIN | Calendar → Invoices (00:12.6–00:14.8): Valores contando, barra crescendo, chip "Drafts" |
| `11_invelo_R4-19.jpg` | Invelo — faturas, aprovações e recebíveis | @_code_and_chill_ | app desktop | FIN | Quadros de altura inteira (00:00–00:07 (6 quadros)): Mostra a página alta, sem recorte |
| `11_frieda_R5-01.jpg` | Frieda — template de dashboard financeiro escuro | @themesbahlab | app desktop | FIN | Abertura: pílula "Meet", logo FRIEDA, monitor com Dashboard (00:00,1–00:01,5): Monitor entra inclinado e esmaecido e se endireita; hierarquia pílula → logo → subtítulo → produto |
| `11_frieda_R5-02.jpg` | Frieda — template de dashboard financeiro escuro | @themesbahlab | app desktop | FIN | Saída do monitor, fundo vazio e entrada da pilha de telas (00:03,2–00:04,6): Dissolve passando pelo fundo escuro (3,8 s); legenda "BUILT FOR FINANCE SAAS TEAMS" embaixo |
| `11_frieda_R5-03.jpg` | Frieda — template de dashboard financeiro escuro | @themesbahlab | app desktop | FIN | Pilha de telas (Analytics, My cards) ampliada e depois laptop com Documents (00:06,0–00:07,8): Camadas mais espalhadas que em 4,6 s; legenda troca de base para topo |
| `11_frieda_R5-04.jpg` | Frieda — template de dashboard financeiro escuro | @themesbahlab | app desktop | FIN | Documents dissolvendo para Wallet (00:10,6–00:11,4): Mistura das duas cenas em 11,0 s |
| `11_frieda_R5-05.jpg` | Frieda — template de dashboard financeiro escuro | @themesbahlab | app desktop | FIN | Wallet em push-in (recorte da UI) (00:12,4–00:13,4): Total Balance, Top spenders, Top earners, Top recipients; ponto de legibilidade máxima |
| `11_frieda_R5-06.jpg` | Frieda — template de dashboard financeiro escuro | @themesbahlab | app desktop | FIN | Fim do pan no Wallet, dissolve, entrada do Budget com legenda nova (00:14,2–00:15,0): Saída em 14,6 s; Budget já em perspectiva em 15,0 s |
| `11_frieda_R5-07.jpg` | Frieda — template de dashboard financeiro escuro | @themesbahlab | app desktop | FIN | Budget (barra mensal, pizza, histórico empilhado) (00:16,0–00:17,8): Balanço lento de perspectiva entre os três frames |
| `11_frieda_R5-08.jpg` | Frieda — template de dashboard financeiro escuro | @themesbahlab | app desktop | FIN | Budget → laptop+celular, logo, "DOWNLOAD TODAY FOR FREE", pílula de URL (00:18,0–00:20,0): Título em cinza (meia opacidade) em 18,3 s e branco em 20,0 s |
| `11_frieda_R5-09.jpg` | Frieda — template de dashboard financeiro escuro | @themesbahlab | app desktop | FIN | Dissolve para o cartão final com logo "M" (00:21,6–00:22,2): "LIKE & SHARE FOR MORE" |
| `11_frieda_R5-10.jpg` | Frieda — template de dashboard financeiro escuro | @themesbahlab | app desktop | FIN | Visão geral das 6 primeiras amostras (00:00–00:07,5): Ritmo de cenas |
| `11_frieda_R5-11.jpg` | Frieda — template de dashboard financeiro escuro | @themesbahlab | app desktop | FIN | Visão geral das 12 amostras restantes (00:08–00:24): Ritmo de cenas |
