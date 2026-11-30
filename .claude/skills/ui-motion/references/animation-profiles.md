# Perfis de animação: Baixo, Médio, Alto, Muito alto

Decisão do usuário (30/11/2026): a **quantidade** de animação é escolhida por perfil. O padrão das skills é o **Médio**
(a regra "1 momento animado por página"). Os outros perfis só valem quando forem escolhidos: no "Gerar prompt" do
Catálogo de Design, numa conversa ("use o perfil Alto") ou numa skill de app específico.

## Qual perfil vale
1. **O perfil que o usuário escolheu** (catálogo, conversa, CLAUDE.md ou skill de app).
2. Sem escolha, vale o **perfil sugerido do segmento**:

| Segmento | Perfil sugerido | Por quê |
|---|---|---|
| Financeiro (FIN), Jurídico (JUR), Saúde (SAU) | **Baixo** | confiança, leitura e precisão; motion mínimo nas três skills |
| CRM | **Médio** | ferramenta densa de uso diário, com site de produto |
| Publicidade (PUB), Marca pessoal (MPE) | **Alto** | vitrine, criativo e personalidade |
| Sem segmento | **Médio** | padrão das skills |

3. **Teto em telas de trabalho:** Alto e Muito alto valem só em **site, landing, portfólio e onboarding**. Em telas de uso
   repetido (tabela, formulário, painel, dashboard, settings, checkout), o máximo é **Médio**, seja qual for o perfil
   (`scroll-and-screen-transitions.md` §2).

## Os 4 perfis
Cada perfil inclui tudo o que o anterior permite.

| | **Baixo** | **Médio** (padrão) | **Alto** | **Muito alto** |
|---|---|---|---|---|
| Feedback funcional (press 0,95 em 160 ms, hover, foco, sucesso, toast, skeleton) | sim | sim | sim | sim |
| Troca de tela | corte ou fade ≤ 200 ms | fade/slide padrão | + 1 transição expressiva (card→página, shared element) | expressiva em toda navegação principal |
| Reveal ao rolar | nenhum | 1 reveal discreto por seção (≤ 8px, ≤ 400 ms, uma vez, sem cascata) | idem | idem |
| Momentos animados por página | **0** | **1** (hero **ou** CTA/seção) | **até 3** | sem teto fixo: 1 por seção no máximo |
| Cascata (stagger 70–100 ms) em galeria ou lista | não | só se for **o** momento | sim, conta como momento | sim |
| Número de KPI contando ao entrar | não | só se for o momento | sim (< 1 s, uma vez) | sim |
| Scroll com pin/scrub (narrativa) | não | não | 1 seção | várias seções |
| Efeito de cursor (rastro, spotlight, distorção no hover) | não | não | 1 efeito, com equivalente no toque ou nada no mobile | sim, com equivalente no toque ou nada no mobile |
| WebGL/3D/vídeo de fundo | não | só se for o momento | ≤ 1 por página | ≤ 1 por página |

## Valem em qualquer perfil
- **"Nunca animar" do segmento** continua proibido. Exemplos: valor em dinheiro contando (`segmento-financeiro` §4),
  prazo/valor/botão de assinar (`segmento-juridico`), exame, dose e alerta (`segmento-saude`), orçamento e publicar
  (`segmento-publicidade`), CTA (`segmento-marca-pessoal`).
- **`prefers-reduced-motion`**: troque deslocamento, escala e scrub por fade curto (≤ 150 ms) ou nada; mantenha o feedback de estado.
- **Durações**: os tokens do `SKILL.md` (press 160 ms, painel 350 ms, sucesso 470 ms, reveal do momento ≤ 700 ms, cena ≤ 1,2 s).
  Nenhum perfil autoriza animação de mais de 1 s que bloqueie a tarefa.
- **Scroll**: o scroll do usuário manda; sem scroll-jacking. Pin/scrub segue o dedo e para quando ele para (§2 de `scroll-and-screen-transitions.md`).
- **Performance**: só `transform` e `opacity`; 60 fps em celular médio; WebGL/vídeo ≤ 1 por página.

## Como pedir
- Numa conversa: "use o **perfil Alto** de animação" (ou Baixo, Médio, Muito alto).
- No Catálogo de Design: escolha o nível no kit ("Nível de animação") ou no "Gerar prompt". A escolha vale para qualquer segmento, até você voltar para "Sugerido". O CLAUDE.md sai com a seção "Animação — perfil X".
- Numa skill de app: registre o perfil como decisão (ex.: "Perfil de animação: Baixo no painel, Alto no site").
