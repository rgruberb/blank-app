# Direção em 5 linhas, escalas de tom e adjetivos traduzidos

Passos 1, 2 e 5 do workflow do `SKILL.md` (Contexto, direção em 5 linhas e autocrítica do plano). Servem para que a direção saia de decisões que dá
para ver na tela, e não de adjetivos (regra 7). Fontes: comparativo 12/2026 (unslop, oil, Anthropic `frontend-design`).

## 1. Direção em 5 linhas

Escreva uma linha para cada item antes de escolher hex e fonte:

| Linha | O que responde | Exemplo de forma (não de conteúdo) |
|---|---|---|
| **Produto** | O que é, para quem e a ação principal | "agenda de clínica para recepção; marcar em 3 cliques" |
| **Caráter** | Como o produto age, em palavras de comportamento | "direto, paciente, sem pressa de vender" |
| **Mundo** | De onde vem o material visual; define o tom dos neutros (frio, quente, papel, metal) | "papelaria de consultório, papel levemente quente" |
| **Momentos** | Onde a página pode gastar movimento ou ênfase (1 por página, regra 12) | "o hero; a confirmação do horário" |
| **Assinatura** | Um detalhe pequeno que só este produto teria | "o horário marcado vira um carimbo" |

**Adjetivos proibidos como caráter:** *clean*, *modern*, *sleek*, *minimal* e *premium* (e as traduções: limpo,
moderno, elegante, minimalista, premium). Eles não separam um produto de outro. Se aparecerem, traduza pela tabela da §3
(comparativo 12/2026: unslop).

## 2. Cinco escalas de tom

Marque cada escala de 1 a 5 no Contexto. Cada ponta precisa aparecer em algo observável na tela (oil).

| Escala | Ponta 1 ↔ ponta 5 | O que muda na tela |
|---|---|---|
| **Energia** | calmo ↔ barulhento | saturação do acento, quantidade de movimento, contraste de tamanho entre título e corpo |
| **Acabamento** | cru ↔ refinado | bordas e raios (hairline vs. traço visível), alinhamento, cuidado com detalhes de estado |
| **Densidade** | arejado ↔ denso | espaço entre blocos, itens por tela, tamanho do corpo (estilos em `estilos.md`) |
| **Peso** | leve ↔ pesado | peso das fontes, espessura de ícones e bordas, áreas de cor chapada |
| **Seriedade** | brincalhão ↔ sério | ilustração e copy, cor do acento, motion com overshoot ou sem |

**Falha típica:** todas as escalas caem no meio e o resultado volta para o "bege calmo" de sempre (o default de IA de
`color-palettes.md`, regra 6). Pelo menos uma escala tem de ficar numa ponta, e é ela que puxa o plano.

## 3. Adjetivo → decisão observável

Quando o usuário falar um adjetivo, devolva a decisão e confirme com ele (oil: "todo termo vago tem de ser traduzido").

| Adjetivo | Decisões observáveis |
|---|---|
| **Premium** | contraste tipográfico forte entre display e corpo; mais separação entre blocos; escala de espaço maior; poucos matizes (2+1, acento raro). Serifa discreta e muito espaço (regra 11); preto + dourado só com marca |
| **Limpo** | densidade definida (quantos itens por tela) e o que foi cortado, por escrito; uma borda de alinhamento por coluna; 1 CTA por tela (regra 6) |
| **Moderno** | qual referência real o usuário chama de moderna (URL ou print, regra 7) e o que se copia dela: escala tipográfica, raio, tipo de foto ou de movimento. Sem referência, não há decisão |
| **Ousado** | qual escala de tom vai à ponta (energia ou peso); acento saturado de matiz oposto (regra 2); um momento grande por página, não vários |
| **Sofisticado** | acabamento alto: hairlines, alinhamento rigoroso, pesos 400/500 e hierarquia por tamanho e cor; poucos matizes; movimento lento e curto, sem overshoot |

Para "suave"/"sutil" no movimento, use a tradução de `ui-motion` (`scroll-and-screen-transitions.md`).

## 4. Autocrítica do plano

Depois de escrever o plano (passo 4 do workflow; a autocrítica é o passo 5), pergunte: **"este plano é o default?"**

1. Rode mentalmente o mesmo pedido como um brief genérico ("landing para um SaaS", sem marca nem público).
2. Se o brief genérico chega no mesmo plano (mesma paleta, mesmo par de fontes, mesmo hero), o plano é o default.
3. Troque **o eixo** que está no default (cor, tipografia, layout do hero ou momento) por um que venha das 5 linhas da
   §1 (mundo ou assinatura) ou da escala que ficou na ponta (§2), e **diga ao usuário o que trocou e por quê**.
4. Teste de diferença do oil: compare os wireframes em tons de cinza; se não dá para dizer qual é qual, a diferença
   está só na cor.

Os sinais de página gerada estão em `ux-patterns/references/dark-patterns.md` § "D. Sinais de página gerada"
(comparativo 12/2026: Anthropic `frontend-design`, oil).
