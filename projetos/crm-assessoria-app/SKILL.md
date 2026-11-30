---
name: crm-assessoria-app
description: 'Skill exclusiva do CRM para assessoria de investimentos (web app de desktop): telas Meu dia, Aportes, Lista de clientes, Ficha do cliente, Funil, Agenda, Régua 12-4-1 e Configurações. Reúne as sugestões de layout, componentes e motion tiradas de 5 apps de referência (Pitchlark, Crextio, Ventus, Invelo, Frieda; rodada 11), o que evitar para manter um tom financeiro sóbrio, e as decisões que ainda faltam tomar. Indica qual skill geral abrir em cada caso. Use quando a tarefa for neste CRM: criar ou revisar tela, navegação, ficha do cliente, registro de aporte, funil, agenda, régua de contato, toast com desfazer ou "auditar o CRM de assessoria".'
---

# CRM para assessoria de investimentos

Esta skill vale **só para este app**. As regras gerais ficam nas skills gerais. Aqui estão só as sugestões específicas
deste produto.

**Situação:** as linhas abaixo são **sugestões da pesquisa (rodada 11)**, não decisões. Quando o dono do produto
decidir, mude a linha para "Decidido" e registre a data. Enquanto não houver decisão, siga as skills gerais.

**Prioridade:** `crm-assessoria-app` (só o que estiver "Decidido") > `segmento-financeiro` e `segmento-crm` > `desktop-app-ui`
> tema (`ui-motion`, `ux-patterns`, `design-direction`, `dashboard-ui`) > terceiros.

**Segmentos:** é um CRM (`segmento-crm`: pipeline, histórico auditável, LGPD do contato) de um negócio financeiro
(`segmento-financeiro`: números tabulares, R$ com 2 casas, nunca animar valor, aviso de rentabilidade). Quando os dois
divergirem, use a regra **mais conservadora**.

## Telas e de onde vem cada padrão
| Tela | Padrão sugerido | Referência | Skill geral |
|---|---|---|---|
| Meu dia | 3 colunas lista → detalhe → contexto; pendências em **cartões de aprovação**; checklist do dia com contador (2/8 → 3/8) | Pitchlark Inbox, Invelo Approvals, Crextio Onboarding | `segmento-crm` `CMP-CRM-17`, `segmento-financeiro` `CMP-FIN-18` |
| Aportes | extrato pesquisável com abas, filtro e "Mostrando 1–2 de 2"; master-detail; distribuição por prazo ou classe em barra empilhada; modal "Registrar aporte" com 1 campo e 1 botão | Ventus Transactions, Invelo Invoices | `CMP-FIN-17`, `CMP-FIN-16`, `CMP-FIN-15` |
| Lista de clientes → Ficha | lista 8/4 + painel da ficha, sem trocar de página; alocação em ranking por classe com % e valor | Crextio People, Ventus Analytics | `CMP-CRM-05`, `desktop-app-ui` §1 |
| Funil | barra empilhada por etapa; "Mover para…" em modal curto com chips de etapa; soma e nº por etapa | Crextio Hiring, Invelo aging | `CMP-CRM-03`, `CMP-CRM-06` |
| Agenda | calendário semanal ou mensal + agenda do dia; estado vazio com frase útil; horários no fuso do cliente | Crextio Calendar, Invelo Calendar, Pitchlark modal | `CMP-CRM-19` |
| Régua 12-4-1 | etapas ordenadas como stepper (modelo Rascunho → Enviada → Vista → Paga); heatmap cliente × etapa | Invelo fatura, Pitchlark heatmap | `CMP-FIN-16`, `dashboard-ui` |
| Ficha do cliente (R5) | card-herói de patrimônio (número grande, moeda menor, chip de variação, gráfico de área); grade de documentos com miniatura, nome e tamanho | Frieda Wallet e Documents | `dashboard-ui` `layout-patterns.md` §13 |
| Aportes (R5) | previsto × realizado com chip de restante; histórico mensal com estado na tampa da barra (no prazo / atenção / atrasado) | Frieda Budget | `CMP-FIN-19`, `CMP-FIN-20` |
| Lista de clientes, Funil (R5) | ranking por patrimônio com barras do mesmo matiz, do claro ao escuro; barras por etapa com valor em chip, sem eixo Y | Frieda Top recipients e Top earners | `dashboard-ui` `layout-patterns.md` §13 |
| Qualquer registro | toast com **Desfazer** | Pitchlark, Invelo | `desktop-app-ui` (toasts) |

**Sugestão da R5 para a ficha:** ao abrir, o card de patrimônio aparece primeiro e os outros cards entram depois, sem contar números (`segmento-financeiro` §4).

**Gesto do produto (sugestão):** ao registrar um aporte ou agendar, a linha entra ou desliza para a nova posição
(≈ 200–250 ms, sem contar números) e aparece um toast com "Desfazer".

## Evitar (consenso dos 4 relatórios)
- Contagem animada de valores em dinheiro, contadores "ao vivo", relógio simulado.
- Gradiente e brilho em painéis escuros; mapa pontilhado; texto de IA digitando letra a letra.
- Degradê de fundo, cards translúcidos, foto grande de pessoa em card, foto de paisagem como moldura.
- Acento neon (lime) ou amarelo saturado; laranja saturado como cor de ação, porque lembra alerta.
- Tiles pastel grandes, que brigam com as cores de status.
- Nota de saúde gamificada (ex.: "81/100") e sparklines decorativas.
- Números grandes em peso 300: valor financeiro pede peso 500–600 e `tabular-nums`.
- Texto secundário de baixo contraste (Frieda: `#575758` sobre `#1D1D1D`, ≈ 2,3:1); mockups em perspectiva; pizza de 4 cores.

## Decisões em aberto
| # | Pergunta | Opções vistas | O que a skill geral diz |
|---|---|---|---|
| A1 | Navegação | top bar com 8 pílulas com rótulo (Crextio); cápsula de ícones em que só o ativo mostra o rótulo (Invelo); sidebar larga com contadores (Pitchlark) | `desktop-app-ui` §1: top bar só se as áreas forem planas e couberem a 1280px; **só ícones até ~6 áreas**. Com 8 áreas, pílulas com rótulo ou sidebar |
| A2 | Cor de ação | os 4 apps usam laranja, amarelo ou lime; os relatórios pedem algo mais sóbrio | `segmento-financeiro`: branco + 1 cor de marca; verde e vermelho só para variação e status |
| A3 | Tema | claro com ilhas escuras (R1, R4) ou escuro (R3, R5) | `segmento-financeiro` `TPL-FIN-01/02` (claro) ou `TPL-FIN-05` (escuro de investimento); no Catálogo: estilos STY-01/02 ou STY-04 com as paletas PAL-041/042 ou PAL-045 |

## Fontes
- Relatório completo (paleta medida, tipografia, raios, tempos de animação, comparativo): `docs/achados/rodada-11.md`
  na repo `rgruberb/blank-app`. As seções "9. Para o nosso CRM de assessoria" são a origem desta skill.
- Imagens: `referencias/prints/11_*.jpg` (61 frames) e as escolhidas em `segmento-crm`, `segmento-financeiro` e
  `dashboard-ui` (`assets/visual-refs/11_*.jpg`).
