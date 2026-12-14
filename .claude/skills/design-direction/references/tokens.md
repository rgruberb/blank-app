# Tokens: camadas, papéis de cor, texto, superfícies e estados

Detalhe da seção "Tokens" do `SKILL.md`. Os valores de cor continuam vindo da paleta 2+1 (`color-palettes.md`) e dos
segmentos; aqui fica só a estrutura. Fontes: comparativo 12/2026 (plugin87, ui-ux-pro-max, antd, Material 3).

## 1. Três camadas, formato DTCG

| Camada | O que guarda | Exemplo de nome | Quem muda |
|---|---|---|---|
| **Primitivo** | os valores crus: rampas de tons, hex, escalas | `color.blue.600`, `color.neutral.50` | ninguém depois de definido |
| **Semântico** | a intenção, apontando para um primitivo | `action.primary`, `text.primary`, `surface.page` | **o tema escuro e a marca/tenant trocam só esta camada** |
| **Componente** | o uso num componente, apontando para um semântico | `button.primary.bg`, `dialog.scrim` | o componente, sem hex próprio |

O componente nunca aponta para um primitivo, e nenhum hex aparece fora da camada primitiva. Formato DTCG (W3C Design
Tokens): cada token tem `$type` e `$value`, e a referência usa chaves.

```json
{
  "color": {
    "blue":    { "600": { "$type": "color", "$value": "<hex da rampa azul>" } },
    "red":     { "600": { "$type": "color", "$value": "<hex do vermelho de erro>" } },
    "neutral": { "0":   { "$type": "color", "$value": "<hex do neutro mais claro>" } }
  },
  "action": {
    "primary":        { "$type": "color", "$value": "{color.blue.600}" },
    "on-primary":     { "$type": "color", "$value": "{color.neutral.0}" },
    "destructive":    { "$type": "color", "$value": "{color.red.600}" },
    "on-destructive": { "$type": "color", "$value": "{color.neutral.0}" }
  },
  "button": {
    "primary": { "bg": { "$type": "color", "$value": "{action.primary}" } }
  }
}
```

Os `$value` entre `< >` são lugares para os hex da paleta escolhida. O `ext-extract-design` já exporta tokens W3C (DTCG) de um site
por URL: use o arquivo dele como camada primitiva de partida e escreva a semântica por cima.

## 2. Nomes por intenção

- O nome diz **para que serve**, não a cor: `action.destructive`, nunca `red-button`.
- `action.destructive` ≠ `action.primary`. Um "Excluir" azul é bug: o destrutivo tem variante própria, igual no gatilho
  e no diálogo de confirmação (plugin87). O secundário não tem fill colorido.
- Cor de status (sucesso, aviso, erro) também é semântica (`status.success`, `status.warning`, `status.danger`), nunca
  classe de cor crua no componente.

## 3. Papéis de cor completos

Toda paleta que vira tokens precisa destes papéis, além de fundo, superfície, texto, texto 2, ação e apoio
(`color-palettes.md`). As tabelas de paleta de `color-palettes.md` não mudam; preencha os papéis abaixo ao gerar os
tokens.

| Papel | Token semântico | Regra |
|---|---|---|
| Texto sobre a ação | `action.on-primary` | ≥ 4,5:1 sobre `action.primary` |
| Erro | `status.danger` | texto de erro ≥ 4,5:1 sobre o fundo; não é o acento |
| Foco / anel | `focus.ring` | anel de 2–3px, offset 2px, ≥ 3:1 com o fundo adjacente, só em `:focus-visible` |
| Destrutivo | `action.destructive` | separado do primário (§2) |
| Sobre o destrutivo | `action.on-destructive` | ≥ 4,5:1 sobre `action.destructive` |

Se um hex foi ajustado para passar no contraste, registre o original ao lado ("ajustado de #… por contraste"), como faz
o catálogo do ui-ux-pro-max.

## 4. Texto por opacidade

A hierarquia de texto pode sair de uma cor só (preto no claro, branco no escuro) com alfa, que se mistura bem sobre
fundos tingidos (antd):

| Token | Opacidade | Uso | Contraste |
|---|---|---|---|
| `text.primary` | 88% | texto principal | **checar ≥ 4,5:1** no claro e no escuro |
| `text.secondary` | 65% | texto de apoio | **checar ≥ 4,5:1** no claro e no escuro |
| `text.tertiary` | 45% | metadado não essencial | não use em texto que o usuário precisa ler |
| `text.disabled` | 25% | placeholder desabilitado, conteúdo inativo | isento só quando está de fato desabilitado |

Cheque o contraste com a cor resultante sobre cada superfície (página, container e elevado), não sobre o branco puro.

## 5. Três camadas de superfície

| Token | Papel | Exemplo antd (claro) |
|---|---|---|
| `surface.page` | fundo da página/app | `#F5F5F5` |
| `surface.container` | card, painel, tabela | `#FFFFFF` |
| `surface.elevated` | o que flutua: dropdown, popover, modal, toast | `#FFFFFF` + sombra |

Container e elevado podem ter a mesma cor: a diferença entre eles vem da **sombra**, não de outra cor (antd). Isso casa
com a regra de sombra da skill: seções se separam por espaço ou fundo, e a sombra tingida fica só no que flutua
(`layers-and-trust-layout.md` §4, tabela de conflitos do `SKILL.md`).

## 6. Opacidades de estado

Camada da cor do conteúdo sobreposta à superfície, com o mesmo token em toda a UI (Material 3, `_md-sys-state.scss`):

| Token | Opacidade | Junto com |
|---|---|---|
| `state.hover` | 8% | só com `@media (hover: hover) and (pointer: fine)` |
| `state.focus` | 10% | + anel de foco (§3) |
| `state.pressed` | 10% | + press graduado (`ui-motion`) |
| `state.drag` | 16% | + lift de 105% |
| `state.disabled` | 38% | no conteúdo, não na camada |
| `overlay.scrim` | 60% | fundo atrás de modal e sheet (plugin87) |

Focus e pressed são 10% na versão atual do M3; a versão antiga (12%) está desatualizada. A tabela de estados por
componente fica em `ux-patterns/references/components-checklists.md` § "Anel de foco e camadas de estado".

## 7. Detalhes de superfície (rodada 17; `better-ui` de jakubkrehel/skills, MIT, trechos traduzidos)

- **Raio concêntrico**: superfícies aninhadas com recuo igual e visível seguem
  `raio externo = raio interno + padding + borda` (ex.: botão de raio 8 dentro de card com padding 12 → card com 20).
  Acima de **24px** de padding, ou com padding assimétrico de propósito, são superfícies separadas e cada uma fica com o
  seu token de raio. Isso generaliza a regra que antes só estava em `segmento-marca-pessoal`.
- **Contorno de imagem**: imagem de conteúdo ganha `outline: 1px solid` com `outline-offset: -1px`, em
  **preto a 10%** no claro (`oklch(0 0 0 / .1)`) e **branco a 10%** no escuro. Nunca neutro tingido, quase-preto da
  paleta ou acento: a cor aparece como franja na borda da foto. Não vale para logo e ilustração com fundo transparente.
- **Anel no lugar da borda**: card parado que precisa de contorno pode usar `box-shadow: 0 0 0 1px` (anel), sem
  camadas de elevação (rodada 17, R4). Mantenha `border: 1px solid transparent` sob o anel: o modo de cores forçadas
  (alto contraste do Windows) remove toda `box-shadow`, e a borda transparente volta a desenhar a aresta.
  Borda de verdade continua em divisor, célula de tabela, seleção e input (3:1).
- **Alinhamento óptico**: botão com texto + ícone começa com **2px a menos** de padding no lado do ícone
  (ex.: 16px no texto, 14px no ícone) e o ajuste final é no olho; o triângulo de play vai para a ponta
  (`ui-motion` → `micro-interactions.md`).
- **Ao terminar, procure:** pai e filho com padding e o mesmo `border-radius`; anel `0 0 0 1px` sem borda transparente;
  `outline` cinza/hex em `img`; `fill="#…"`/`stroke="#…"` dentro do SVG de ícone (troque por `currentColor`);
  overlay rolável sem `overscroll-behavior: contain`.
