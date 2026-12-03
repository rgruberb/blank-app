# Rodada 13 — vídeo enviado pelo WhatsApp (03/12/2026)

**Fonte:** 1 vídeo de 19 s (`WhatsApp Video 2026-12-03 at 14.45.01.mp4`, 392×850, sem áudio). É uma gravação de tela de
um **anúncio** do perfil @luccas2santos (curso "Primeiro App com IA"). O curso não entra no catálogo; entram os 3
dashboards que o anúncio mostra.

**Referências criadas (3, uma por dashboard; IDs locais, sem link do Instagram):** `WA20261203a` Orbit (0,35–6,55 s),
`WA20261203b` Vortix (6,55–11,6 s) e `WA20261203c` vidro (11,7–16,5 s). Recorte só da área dos dashboards (392×240),
sem a barra do celular, o nome do perfil e o botão "Learn more". Frames em `referencias/reels/WA20261203{a,b,c}/`.
A resolução é baixa: dá para ler layout, cor e tempo, não os textos pequenos. Hex aproximados (vídeo comprimido).

O nome "Code XR" aparece como usuário no dashboard claro, e o dashboard de vidro usa a mesma foto de sala ao pôr do sol
da série Glassy do @code.xr (`De_78COzoPO`, `DgaZrYdzt1B`). Pode ser material do @code.xr usado no anúncio. É uma
inferência: o vídeo não cita a autoria.

## 1. Os 3 dashboards

| Trecho | Dashboard | Telas | Estilo |
|---|---|---|---|
| 0,3–6,5 s | **Orbit** (analytics de SaaS) | Revenue overview, Retention cohorts, Acquisition funnel, Customers | escuro azul-marinho, barra lateral, 1 acento azul |
| 6,5–11,6 s | **Vortix** (fintech, carteira e pontos) | Good morning, Messages, Manage (cartões), Rewards Program | claro rosado, top bar com pílulas, acento laranja |
| 11,6–16,5 s | Dashboard de vidro (produtividade) | Good evening, Messages, Saved | vidro sobre foto de sala ao pôr do sol, dock de ícones à esquerda |

### Orbit (escuro)
- **Shell:** barra lateral com grupos (Analytics: Overview, Cohorts, Funnel; Revenue: Customers; Saved reports), card
  "Live MRR" com mini-barras no pé da barra lateral, busca "Jump to a view or action" com atalho, "Synced 2m ago".
- **Revenue overview:** card-herói com o número grande ($153,240) e um globo de pontos decorativo; 3 KPIs com
  sparkline; área de crescimento de MRR com período (3m/6m/1y); barras empilhadas de movimento de receita; "Live
  activity"; gauge de "Quick ratio".
- **Retention cohorts:** 4 KPIs (mês 1, 3, 6, 12) com o mês selecionado destacado em azul; **heatmap em triângulo**
  (coorte × mês, a cor clareia conforme a retenção cai) e, ao lado, a mesma matriz como "paisagem" em 3D, decorativa.
- **Acquisition funnel:** taxa geral grande (8,3%), 4 etapas com número e **% de conversão em chip entre as barras**;
  tabela por canal com barra de taxa; "Time to convert" como linha do tempo vertical.
- **Customers:** dispersão de saúde da conta, tabela de contas com plano, MRR, barra de saúde e sparkline; painel da
  conta à direita (MRR, plano, uso e "Expansion signal").

### Vortix (claro)
- **Top bar:** logo, abas em pílula (Overview, Activity, Manage, Program, Account, Reports) com a ativa em **pílula
  preta**; rail de ícones à esquerda.
- **Good morning:** saldo total com moedas, botões Transfer/Request, cartões de gasto; **um único card laranja** entre
  cards brancos; barras pretas e laranja em "Total income".
- **Manage:** cartão preto realista, ações (Freeze, Show number, Copy, Pay card) e "Card controls" com toggles laranja.
- **Rewards Program:** card-herói laranja com pontos (12.395), barra até o próximo nível e botão "Redeem points";
  benefícios por nível em chips (Silver, Gold, Platinum); ofertas em cards; histórico de pontos com +/−.

### Dashboard de vidro
- Foto de interior ao pôr do sol como fundo; painéis de vidro escuro-acinzentado; top bar em pílulas (Home, Projects,
  Invoices, Settings); **dock vertical flutuante** de ícones à esquerda (mesma ideia do Admin V25, `DgWz7i7TRuV`).
- **Home:** 4 KPIs com sparkline, barras de produtividade em cinza com **1 barra azul** (o dia selecionado), agenda,
  equipe e anel de meta.
- **Messages:** 3 colunas (conversas, conversa, perfil). **Saved:** cards de vidro tingidos (azul, âmbar, violeta,
  verde, vermelho).

## 2. Animação medida (quadro a quadro, 20 qps)

| Momento | O que acontece | Tempo |
|---|---|---|
| Troca de página no Orbit (3×) | corte para a página nova **desfocada**, que fica nítida; título já legível | nítida em **≈ 500 ms** (1,70 → 2,20 s) |
| Troca de página no Vortix | o conteúdo some (fica só a top bar e o rail) e o novo entra com fade + desfoque | entrada em **≈ 450–800 ms** |
| Orbit → Vortix | corte seco do escuro para o claro já desfocado | nítido em ≈ 1 s |
| Vortix → vidro | dissolve do claro para o vidro | **≈ 400 ms** (11,30 → 11,70 s) |
| Troca de página no vidro | os painéis somem (fica a foto), os novos entram com fade e ficam nítidos | ≈ 500–700 ms |
| Funil | os números mudam sozinhos (8,2% → 8,3%; 2.375 → 2.330) | contínuo |
| Rewards Program | pontos contam (8.906 → 11.949 → 12.406) | ≈ 1 s |

Cada página fica ≈ 2 s na tela: é um vídeo de vitrine, não o ritmo de uso.

## 3. Paletas medidas (amostradas do vídeo)

| Paleta | Fundo | Superfície | Texto | Texto 2 | Ação | Apoio |
|---|---|---|---|---|---|---|
| Orbit (analytics escuro) | `#050D20` | `#121529` | `#F4F6FF` | `#737D98` | `#3947CF` | `#4BC7E2` |
| Vortix (fintech claro) | `#F7F0F2` | `#FFFFFF` | `#0C0E0E` | `#6E6869` | `#EE6237` | `#0B1211` |

Texto do Orbit e Texto 2 do Vortix são complemento (o texto pequeno não dá para amostrar nessa resolução). Branco sobre
o laranja `#EE6237` fica perto de 3:1: use texto escuro no botão ou um laranja mais escuro para texto branco.

## 4. O que vale para as skills (e o que não)

**Vale:**
- Troca de página com **desfoque que resolve** (blur-in) como transição expressiva. Conta como o momento animado nos
  perfis Alto e Muito alto. Use em vitrine e em trocas raras, não em toda navegação de uso diário.
- **Heatmap de coorte em triângulo** e **funil com % de conversão entre as etapas** (`dashboard-ui`).
- **Um card de destaque colorido** entre cards neutros (Vortix: o laranja de pontos) e aba ativa em pílula preta.
- Dock vertical flutuante sobre fundo de foto, e 1 barra de destaque em gráfico cinza.

**Não vale (contradiz as skills):**
- Números de funil mudando sozinhos e pontos contando: "contadores ao vivo" e números contando ficam fora das
  telas de trabalho (`segmento-crm`, `segmento-financeiro` §4). Pontos não são dinheiro; contagem de pontos só em
  vitrine (perfil Alto), uma vez e em menos de 1 s.
- "Paisagem" 3D e globo decorativo: decoração, não dado. Se usar, só como herói de vitrine; o dado fica no heatmap e no número.
- `filter: blur()` em página inteira custa GPU (as skills pedem só `transform` e `opacity`): veja a receita em
  `ui-motion/references/micro-interactions.md` §21.
