# Perfis de animação: Baixo, Médio, Alto, Muito alto

Decisão do usuário (30/11/2026): a **quantidade** de animação é escolhida por perfil, **separadamente para 2 grupos de
tela**. Nenhum perfil é proibido em nenhum grupo: o usuário pode escolher qualquer nível para qualquer grupo. Sem
escolha, vale o perfil sugerido do segmento para aquele grupo. O padrão geral das skills é o **Médio** (a regra
"1 momento animado por página").

## Os 2 grupos de tela
| Grupo | Telas | Natureza |
|---|---|---|
| **Vitrine** | site, landing, portfólio, link na bio, onboarding, página de campanha | primeira impressão; a pessoa vê poucas vezes |
| **Trabalho** | tabela, formulário, painel, dashboard, settings, checkout, telas de uso diário do app | uso repetido; o movimento vira atrito se exagerar (`scroll-and-screen-transitions.md` §2) |

## Qual perfil vale
1. **O perfil que o usuário escolheu para o grupo** (catálogo, conversa, CLAUDE.md ou skill de app). Vale como foi
   escolhido, inclusive Alto ou Muito alto em telas de trabalho.
2. Sem escolha, vale o **perfil sugerido do segmento** para o grupo (recomendação, não limite):

| Segmento | Vitrine | Trabalho | Por quê |
|---|---|---|---|
| Financeiro (FIN), Jurídico (JUR), Saúde (SAU) | **Baixo** | **Baixo** | confiança, leitura e precisão; motion mínimo nas três skills |
| CRM | **Médio** | **Médio** | ferramenta densa de uso diário, com site de produto |
| Publicidade (PUB), Marca pessoal (MPE) | **Alto** | **Médio** | vitrine, criativo e personalidade; a ferramenta e o painel são uso diário |
| Sem segmento | **Médio** | **Médio** | padrão das skills |

3. Sem segmento, vale a sugestão do **estilo** (`design-direction/references/estilos.md`, coluna Animação); sem estilo, Médio.
4. Se o usuário der **um perfil só** ("use o perfil Alto"), ele vale para os dois grupos.

## Os 4 perfis
Cada perfil inclui tudo o que o anterior permite.

| | **Baixo** | **Médio** (padrão) | **Alto** | **Muito alto** |
|---|---|---|---|---|
| Feedback funcional (press 0,95 / 0,97 / 0,99 em 100–160 ms, hover, foco, sucesso, toast, skeleton) | sim | sim | sim | sim |
| Troca de tela | corte ou fade ≤ 200 ms | fade/slide padrão | + 1 transição expressiva (card→página, shared element, desfoque que resolve: `micro-interactions.md` §21) | expressiva em toda navegação principal |
| Reveal ao rolar | nenhum | reveal discreto nas seções-chave, com entrada que varia conforme o conteúdo (≤ 8px, ≤ 400 ms, uma vez, sem cascata) | idem | idem |
| Momentos animados por página | **0** | **1** (hero **ou** CTA/seção) | **até 3** | sem teto fixo: 1 por seção no máximo |
| Cascata (stagger 70 ms, teto total ~500 ms) em galeria ou lista | não | só se for **o** momento | sim, conta como momento | sim |
| Número de KPI contando ao entrar | não | só se for o momento | sim (< 1 s, uma vez) | sim |
| Scroll com pin/scrub (narrativa) | não | não | 1 seção | várias seções |
| Efeito de cursor (rastro, spotlight, distorção no hover) | não | não | 1 efeito, com equivalente no toque ou nada no mobile | sim, com equivalente no toque ou nada no mobile |
| WebGL/3D/vídeo de fundo | não | só se for o momento | ≤ 1 por página | ≤ 1 por página |

## Valem em qualquer perfil
- **"Nunca animar" do segmento** continua proibido. Exemplos: valor em dinheiro contando (`segmento-financeiro` §4),
  prazo/valor/botão de assinar (`segmento-juridico`), exame, dose e alerta (`segmento-saude`), orçamento e publicar
  (`segmento-publicidade`), CTA (`segmento-marca-pessoal`).
- **`prefers-reduced-motion`**: troque deslocamento, escala e scrub por fade curto (≤ 150 ms) ou nada; mantenha o feedback de estado.
- **Durações**: os tokens do `SKILL.md` (press 100–160 ms, overlay 100–150 ms, modal 200–250 ms, painel grande 350 ms,
  saída ~60% da entrada com ease-out e sem cascata, sucesso 470 ms). **UI de trabalho ≤ 500 ms** em qualquer perfil; reveal
  do momento ≤ 700 ms e cena ≤ 1,2 s só no momento de vitrine (comparativo 12/2026: plugin87). Nenhum perfil autoriza animação de
  mais de 1 s que bloqueie a tarefa.
- **Scroll**: o scroll do usuário manda; sem scroll-jacking. Pin/scrub segue o dedo e para quando ele para (§2 de `scroll-and-screen-transitions.md`).
- **Performance**: só `transform` e `opacity`; 60 fps em celular médio; WebGL/vídeo ≤ 1 por página. WebGL com DPR ≤ 2
  (`Math.min(devicePixelRatio, 2)`).
- **Loop**: o que ainda se mexe depois de **5 s** (carrossel, faixa de logos, fundo animado, WebGL, vídeo) ganha
  **botão de pausa** visível, de ≥ 32px (WCAG 2.2.2). Carrossel e faixa de logos **param no foco e no hover**. Todo loop
  **para fora da tela** (`IntersectionObserver`) e **com a aba oculta** (`visibilitychange`), e fica parado em
  `prefers-reduced-motion`. Receita em `css-recipes.md` §15 (comparativo 12/2026: taste, ui-ux-pro-max, impeccable, React Bits).

## Como pedir
- Numa conversa: "use o **perfil Alto** de animação" (vale para os dois grupos) ou "vitrine Alto, trabalho Baixo".
- No Catálogo de Design: no kit ("Nível de animação") ou no "Gerar prompt", há um seletor para **Vitrine** e outro para **Trabalho**. Os dois começam no sugerido do segmento; a escolha vale para qualquer segmento, até você voltar para "Sugerido". O CLAUDE.md sai com a seção "Animação" com o perfil de cada grupo.
- Numa skill de app: registre o perfil de cada grupo como decisão (ex.: "Vitrine: Alto; Trabalho: Baixo").
