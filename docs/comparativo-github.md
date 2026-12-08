# Comparativo: nossas skills × os repositórios de UI/UX e motion mais estrelados do GitHub

Data: 08/12/2026. Nada foi mudado nas skills ainda. Este documento é a base da discussão, e cada item tem um código
(D1, X3, L-UX-2…) para a gente decidir item por item.

## Status (08/12/2026)

- **Aplicado:**
  - D1–D4 (rebaixados a opção);
  - D5 e D6 (tabela inteira);
  - D7 (densidade do grupo Trabalho);
  - D8 e D9;
  - correções X1–X18;
  - reinstalação das `ext-*` (impeccable 4.13.1; ui-generation com transform, generation, scan e analyze);
  - `CLAUDE.md` com a política de relatórios locais do impeccable;
  - catálogo regenerado (PAL-046 ganhou o acento `#5E6AD2`; PAL-010 creme passou a "só com marca").
- **Lacunas A aplicadas:** L-UX-1 a 5, L-MO-1 a 4, L-DE-1 e 2, L-DD-1 e 2, L-SG-1 e 2.
- **Pendente de decisão:** D10a–D10k, as lacunas B e C da Parte 3 e o Olive Luxe (`color-palettes.md`, quase-preto +
  dourado), que não foi marcado como "default de IA".

## Método

Foram 20 repositórios em 2 frentes (10 em cada), lidos por 10 agentes com a mesma régua: **Contradição**, **Regra que
mudou** (inclui nossa cópia `ext-*` desatualizada), **Lacuna nossa** e **Só nós temos**. Os relatórios completos, com
arquivo e linha dos dois lados, estão em [`comparativo-github/`](comparativo-github/). Nenhum script dos repositórios
foi executado.

| Relatório | Repositórios | Frente |
|---|---|---|
| [a01](comparativo-github/a01.md) | anthropics/skills (`frontend-design`), oil-oil/oil-ui | Skills de design para agente |
| [a02](comparativo-github/a02.md) | nextlevelbuilder/ui-ux-pro-max-skill | Skills de design para agente |
| [a03](comparativo-github/a03.md) | VoltAgent/awesome-design-md, heydamir/unslop | Skills de design para agente |
| [a04](comparativo-github/a04.md) | Leonxlnx/taste-skill (= nosso `ext-taste-skill`) | Skills de design para agente |
| [a05](comparativo-github/a05.md) | pbakaus/impeccable (= nosso `ext-impeccable`) | Skills de design para agente |
| [a06](comparativo-github/a06.md) | Jakubantalik/transitions.dev (= `ext-transitions-*`), dickwu/apple-design-skill | Skills de design para agente |
| [a07](comparativo-github/a07.md) | plugin87/ux-ui-agent-skills, radix-ui/primitives | Skills + biblioteca |
| [a08](comparativo-github/a08.md) | shadcn-ui/ui, ant-design/ant-design | Bibliotecas e design systems |
| [a09](comparativo-github/a09.md) | motiondivision/motion, greensock/GSAP, DavidHDev/react-bits | Bibliotecas de animação |
| [a10](comparativo-github/a10.md) | adobe/react-spectrum, material-components/material-web, awesome-design-systems, design-resources-for-developers | Design systems e listas |

## Resumo em 6 linhas

1. **O que é só nosso continua sendo o diferencial**, e nenhum dos 20 tem nada parecido: regulação brasileira que muda a
   tela, paletas medidas em produto real, perfis de animação por grupo de tela, "o que nunca animar" por segmento e
   física de gesto.
2. **A maior contradição é de gosto.** Cinco fontes independentes listam como "cara de página feita por IA" coisas que
   nós ensinamos como padrão: o trio sans + 1 palavra em serif itálico + mono, o eyebrow, os rótulos em caixa-alta,
   títulos em 700, as paletas creme + laranja e preto + lima, e o vidro como camada padrão.
3. **Vários tokens de motion estão fora da faixa de todo mundo.** O modal abre em 350 ms, e até a nossa própria
   medição deu 120–200 ms. O menu do site leva 0,7 s, a saída usa ease-in, o press é 0,95 em tudo, a cascata não tem
   teto e o toast de 4 s pausa só no hover.
4. **A maior lacuna é acessibilidade de componente.** Faltam o WCAG 2.2 completo (ainda citamos o 2.1), o modelo de
   teclado por widget, o foco em modal, o tooltip, o diálogo destrutivo, a medida do anel de foco e as camadas de
   estado.
5. **Temos uns 15 erros de fato** fáceis de corrigir: dizemos que o Ant Design e os springs do M3 "não têm valores",
   que `power3.out` é a nossa curva, que "texto grande" vale para qualquer negrito, e há uma cor errada no TPL-CRM-01,
   entre outros.
6. **Duas cópias `ext-*` estão desatualizadas:** `ext-impeccable` (4.12.0 → 4.13.1) e
   `ext-transitions-ui-generation`, que perdeu 4 variantes.

---

## Parte 1: decisões (contradições de gosto ou de regra)

Aqui não existe "certo". Cada item tem as fontes que discordam e a minha recomendação.

### D1. "Cara de IA" na tipografia: trio, eyebrow, caixa-alta, peso 700 e Inter

- **Nós:**
  - `design-direction/SKILL.md` regra 5: sans + 1 palavra em serif itálico + mono em labels e eyebrows.
  - `dark-patterns.md` §C: "dois pesos 400/700".
  - Rótulos em caixa-alta em `desktop-app-ui`, `dashboard-ui` e CMP-FIN.
  - Inter no corpo de 7 dos 8 estilos (STY).
- **Eles:**
  - `frontend-design` da Anthropic, oil-ui, unslop, impeccable e taste-skill tratam cada uma dessas coisas como sinal
    de IA.
  - O impeccable chama o eyebrow de "proibição absoluta, nenhum brief o justifica".
  - O taste veta Inter, Montserrat, Lato, Poppins, Open Sans e Roboto, o que atinge 8 dos nossos 12 pares.
  - unslop e Ant Design usam pesos 400/500 (600 raro); 5 de 7 marcas reais ficam em ≤ 600 no título.
- **Contradição interna nossa:** `dark-patterns.md` §C já diz "uma família, o contraexemplo usa 3 fontes", e
  `typography-pairing.md` ensina 2 a 3.
- **Recomendação:**
  1. No máximo 2 famílias. Mono só para dado tabular e código, nunca em eyebrow.
  2. A palavra em serif itálico vira opção editorial com motivo (marca pessoal, agência, bem-estar), nunca em app.
  3. Rótulo em sentence case por padrão; caixa-alta só como assinatura de marca.
  4. Pesos 400/500/600 em app e painel; 700+ só em display de site ou quando a marca pede.
  5. Inter fica como padrão de app e painel. Em site de vitrine, oferecer 2 ou 3 alternativas por estilo.
- Fontes: a01 C1, C2, C14, C15 · a03 C1, C2, C6 · a04 C11–C14 · a05 C1, C5 · a08 C5.

### D2. Paletas "padrão de IA"

- **Nós:** `color-palettes.md` usa Cream `#F4EEE0` + Ink + Burnt Orange `#CD481D` como exemplo e como fórmula. Preto +
  Acid Lime `#C7F44F` é o exemplo-modelo da camada 1 em `layers-and-trust-layout.md`. Em `branding-identity.md`,
  premium é preto + dourado.
- **Eles:** `frontend-design`, oil-ui e apple-design-skill listam as três como os looks que dominam interfaces geradas.
- **Recomendação:** dar o mesmo tratamento do violeta, ou seja, manter no catálogo marcadas "só com marca ou escolha".
  Também trocar o exemplo-modelo da camada 1.
- Fontes: a01 C3 · a06 C11.

### D3. Vidro como camada padrão da identidade

- **Nós:** a regra 4 de `design-direction` faz da "luz atrás de frosted glass" a camada 2 de todo projeto. Além disso,
  `dashboard-ui` tem receita de cards de vidro.
- **Eles:**
  - unslop, impeccable e taste tratam o vidro como tendência e não como identidade.
  - A Apple diz que vidro em card de conteúdo é defeito; vidro só na camada funcional (tab bar, toolbar, sheet).
- **Recomendação:** o vidro vira opcional, só com foto, mapa ou mídia por trás. Em loja, café, serviço e clínica, a
  profundidade vem da foto. Em iOS nativo, usar os materiais do sistema.
- Fontes: a03 C5 · a04 C16 · a05 C3 · a06 C10.

### D4. Padrões de dashboard descritos como norma

- **Nós:** `dashboard-ui` diz que "a home quase sempre é uma saudação pelo nome", põe sparkline em todo KPI, tem cards
  tingidos por categoria e o template "1 métrica grande + 3 pequenas".
- **Eles:** unslop e impeccable apontam cada um desses como sinal de template. Para eles, o título nomeia o contexto
  ("Outubro de 2026"), e o sparkline entra só quando a tendência é a informação.
- **Recomendação:**
  - Manter as referências como galeria, mas tirar o tom de regra.
  - Saudação só em app de consumo, sem emoji e sem "!".
  - Sparkline só onde a tendência importa.
  - Superfície neutra no painel de trabalho.
  - O 2º bloco de dados é de outro tipo, nunca outro gráfico do mesmo tamanho.
- Fontes: a03 C3, C4, L6, L7 · a05 C7.

### D5. Tokens de motion

Proposta de nova tabela. Os nossos 70 ms de stagger e o "1 momento por página" ficam como estão.

| Token | Hoje | Proposta | Quem discorda de nós |
|---|---|---|---|
| Press | 0,95 em tudo, 160 ms | **Graduado:** 0,95 em ícone e botão redondo ≤ 64px · 0,97 em botão · 0,99 em card largo. 100–160 ms | oil 0,96–0,98; unslop 0,97–0,98; Modern 99/97/95; plugin87 0,97; taste 0,985 (a01 C6, a03 C7, a06 C3, a07 C4) |
| Abrir modal | 350 ms (`--dur-expand`) | **Overlay pequeno** (tooltip, menu, popover) 100–150 ms · **modal** 200–250 ms · 350 ms só para painel grande e card que expande | antd 300, shadcn 100–200, transitions.dev 250. A nossa medição (§19) deu 120–200 (a06 C2, a08 C3) |
| Saída | 200 ms ease-in | ~60% da entrada, **ease-out**. Ease-in só no que sai da tela inteira. **Saída sem cascata** | transitions.dev, Modern, antd (a06 C1, a08 L8) |
| Cascata | 70/100 ms, sem teto | 70 ms mantido + **teto total de ~500 ms** (depois disso, o resto entra junto) | oil 600, unslop 6 itens, polish 300, plugin87 400, pro-max 8 itens (a01 C8, a02 C6, a03 C8, a06 L3, a07 C5) |
| Menu do site | ~0,7 s | ≤ 350 ms | oil ≤ 500, taste 200 (a01 C9, a04 C3) |
| Curva padrão | "Anime com springs" (regra 3) | Ease-out `cubic-bezier(0.22,1,0.36,1)` como padrão. Spring para soltura de gesto e microelemento | oil (os 3 primeiros quadros do spring são lentos), unslop, impeccable (a01 C7, a03 C8, a05 C9) |
| Overshoot | 1,5% global | Proporcional à área: painel ≤ 1–2%, badge e check até 10%. **Nunca na saída** | oil, transitions-polish (a01 L11, a06 L5) |
| Teto de UI de trabalho | — | **≤ 500 ms**. Os 700 ms e 1,2 s valem só para o momento de vitrine | plugin87 (a07 C3) |
| Toggle | 100 ms | Mantido. Ao usar a receita de `ext-transitions-dev` (350 ms com bounce), sobrescrever | (a06 C5) |

O Motion da Framer também cai aqui. O spring padrão dele em x/y (500/25, ζ ≈ 0,56) tem ~12% de overshoot, 8 vezes o
nosso. Proposta: um bloco pronto `<MotionConfig reducedMotion="user" transition={{type:"spring", bounce:0.2,
visualDuration:0.35}}>` na raiz (a09 C1).

### D6. Toast

- **Nós:**
  - Tempos: info 4 s, aviso 7 s, erro até reconhecer.
  - O tempo pausa só no hover.
  - A receita apaga o 4º toast e usa `role="alert"` no erro.
  - O desenho é uma borda esquerda colorida.
- **Eles:**
  - React Spectrum: mínimo de 5 s (padrão 6 s, +1 s a cada 120 palavras); toast com ação nunca some sozinho; pausa no
    foco e no hover.
  - Radix: sempre `role="status"` (o `alert` gagueja no leitor de tela) e atalho F8.
  - impeccable: proíbe a barra num lado só.
- **Recomendação:**
  - Info em 6 s e ação sem auto-dismiss.
  - Pausar no hover, no foco e com a janela sem foco.
  - O 4º vai para fila.
  - `role="status"` com `aria-live` assertive só no erro.
  - Desenho com ícone + borda inteira ou fundo tingido.
- Fontes: a05 C2 · a07 C1, C2, L6 · a10 C1.

### D7. Densidade de app desktop

- **Nós:** corpo 16 e meta de 44px também para a ação principal com mouse.
- **Eles:** antd e shadcn usam corpo 14 e controle 32 (28 no compacto, 36 no confortável). Spectrum e SAP Fiori trocam
  a escala pelo ponteiro: ×1,25 no toque.
- **Recomendação:**
  - No grupo Trabalho (STY-04/05): corpo 14 (16 em formulário longo), controle 32, área de clique ≥ 24.
  - 44px só na ação principal isolada, no toque e no site.
  - Escala ×1,25 com `@media not ((hover: hover) and (pointer: fine))`.
  - Uma tabela única de altura de linha: 36–40, 44–48 e 52–56. Hoje há dois números diferentes.
- Fontes: a08 C1, C2, L2, L3 · a10 L1.

### D8. Reveal discreto em toda seção

- **Nós:** "1 reveal discreto por seção é permitido e não conta" é decisão sua, registrada.
- **Eles:** além do taste, agora também a Anthropic (`frontend-design`) e o impeccable vetam.
- **Recomendação:** manter, mas trocar "1 por seção" por "nas seções-chave, com entrada que varia conforme o conteúdo"
  e citar os três na tabela de conflitos.
- Fontes: a01 C4, L8 · a05 C8.

### D9. Gate do `ext-taste-skill`

- **Problema:** a versão 2.5.1 instala um hook `Stop` que reprova a página sem entrada do hero **e** sem momento.
  Uma página nossa em perfil Baixo ou Médio sempre reprova.
- **Recomendação:** documentar o waiver (`.taste-skill/waivers.json`, máximo 5, com o perfil como motivo), ou não
  armar o gate. Desde a 2.5.0, o taste também só faz site de empresa, então ele deve sair das delegações de
  `dashboard-ui`.
- Fonte: a04 C1, R1, R6.

### D10. Itens menores de regra

| # | Tema | Recomendação | Fonte |
|---|---|---|---|
| D10a | Checkout CMP-FIN-11 "desabilitado até preencher" | Botão sempre ativo que mostra o que falta; desabilita só durante o processamento | a02 C7 |
| D10b | Contraste no paciente (SAU) | Meta de 7:1 no corpo e no dado clínico; 4,5:1 continua sendo o piso | a02 C15 |
| D10c | Fonte do sistema | Válida em ferramenta interna e back-office; o veto fica para vitrine | a08 C4 |
| D10d | Pílula | Em painel denso, só em avatar, badge e filtro, não em botão | a08 C6 |
| D10e | Header do site | Fixo, baixo (56–72px) e opaco; encolher só se passar disso | a04 C4 |
| D10f | Pílula de navegação que desliza | Só em tab bar e segmented control de app; nav de site usa sublinhado | a04 C5 |
| D10g | Tab bar com ação central | Em iOS nativo, a ação sai da tab bar (HIG); o padrão fica marcado como Android/PWA | a06 C9 |
| D10h | Cor em proporção fixa | 60/30/10 é o padrão de Trabalho; em Vitrine sem marca, uma cor pode cobrir 30–60% | a05 C4 |
| D10i | Texto sobre foto | Antes do scrim, tentar crop com área calma ou caixa sólida | a04 C9 |
| D10j | Hero split | Listar os 8 esqueletos do oil; split só com motivo | a01 C11, L3 |
| D10k | App nativo macOS | Exceção como a do mobile: corpo de 13pt e controle de 28pt | a06 C12 |

---

## Parte 2: correções (erros de fato)

Proponho fazer todas sem discussão, porque são correções de informação.

| # | Onde | Erro | Correção | Fonte |
|---|---|---|---|---|
| X1 | `ui-motion/references/official-motion-guidelines.md:94` | "Ant Design: valores padrão não especificados" | Fast 100 / Mid 200 / Slow 300 ms e as 8 curvas nomeadas | a08 R1 |
| X2 | `official-motion-guidelines.md:43,131` | Springs do M3 "não especificado"; nosso ζ 0,8 "bate" com o M3 | Spatial 1400/700/300 (ζ 0,9), effects 3800/1600/800 (ζ 1). O overshoot do M3 é 10 vezes menor que o nosso | a10 R1, C3 |
| X3 | `mobile-app-ui/SKILL.md:92` | Material = "Major Second 1,125, base 14" | Escala fixa do M3: 11–57 px, body 16/24 | a10 C2 |
| X4 | `micro-interactions.md:114` | `power3.out` ≈ `cubic-bezier(0.22,1,0.36,1)` | É o `power4.out` | a09 C6 |
| X5 | `official-motion-guidelines.md:101` | Motion: stiffness padrão "1, provável erro" | 100 (código); bounce 0,3 no gerador; tween `[0.25,0.1,0.35,1]` 0,3 s | a09 R2 |
| X6 | `website-ui/SKILL.md:151`, `color-palettes.md:176` | "Texto grande = ≥ 18 pt **ou negrito**" | ≥ 24px, ou ≥ 18,66px em negrito | a02 C8 |
| X7 | `typography-pairing.md:30` | "Source Sans Pro" | Source Sans 3 | a02 R1 |
| X8 | `segmento-crm/SKILL.md:42,93` | TPL-CRM-01 usa o verde de status `#27A644` como acento | Acento `#5E6AD2` (ou o do cliente); verde só para status | a03 C9 |
| X9 | `website-ui:41`, `design-direction:106`, `desktop-app-ui:36`, `mobile-app-ui:37` | "taste-skill: sem sombras em nada" | Sem sombra em seção, botão, nav e foto; sombra suave no hover de card. Violeta: logos reais mantêm a cor | a04 R3, R4 |
| X10 | `ui-motion/references/react-bits.md:60` | "Nem todo componente trata reduced motion" | Quase todos tratam. Faltam 13, e 4 estão na nossa tabela: StaggeredMenu, BorderGlow, GlassSurface, GradualBlur | a09 R1 |
| X11 | `ux-patterns/SKILL.md:118` | Auditar com "WCAG 2.1 AA" | WCAG 2.2 AA | a07 R1 |
| X12 | `desktop-app-ui/SKILL.md:105` × `estilos.md:18` | Duas alturas de linha diferentes | Uma tabela só (D7) | a08 L3 |
| X13 | `desktop-app-ui/references/component-libraries.md:12` | shadcn com "3 variantes" | 4 bases (+ UI SDK). Antd v6 desktop entra na tabela | a08 R2, L10 |
| X14 | `website-ui/SKILL.md:135` | `dvh` | `svh` (o `dvh` faz a seção pular quando a barra do navegador recolhe) | a04 L7 |
| X15 | `claude-web-design-workflow.md:133` | impeccable "para polimento" | Crítica, auditoria e polish; também cria do zero | a05 R5 |
| X16 | `css-recipes.md:22–27` | Reduced motion com `* { …!important }` deixa o transform animar em 120 ms | Zerar translate, scale e loops; manter só a opacidade em ≤ 150 ms | a01 C10 |
| X17 | `css-recipes.md:213` e `ext-gsap-core` | Reduced motion no GSAP com `duration: 0` | `autoAlpha` em 0,15 s, sem x/y/scale | a09 C4 |
| X18 | `react-bits.md:5` | "~210 componentes", só React | 215+, com ports oficiais em Vue, Svelte e Solid | a09 R4 |

---

## Parte 3: lacunas, por skill e em ordem de prioridade

Prioridade **A** = mais de uma fonte apontou ou é critério de acessibilidade AA. **B** = útil. **C** = opcional.

### `ux-patterns`

| # | P | Lacuna | Fontes |
|---|---|---|---|
| L-UX-1 | A | **Seção WCAG 2.2 AA** com os critérios novos: foco não encoberto (2.4.11, com `scroll-padding-top`), alternativa a arrastar (2.5.7), ajuda consistente (3.2.6), não pedir de novo (3.3.7) e login acessível (3.3.8: colar liberado, gerenciador de senha, passkey, "mostrar senha") | a02 L1 · a07 R1, L12, L13 |
| L-UX-2 | A | **Overlays acessíveis.** Tooltip: 700 ms no 1º e 0 no vizinho por 300 ms; abre pelo teclado; Esc fecha; o mouse pode passar por cima; nunca no toque; nada interativo dentro. Modal/sheet: foco preso, resto `inert`, scroll travado, Esc fecha, foco volta ao gatilho, título obrigatório. Diálogo destrutivo: `alertdialog`, **foco em Cancelar**, clique fora não fecha, cor de perigo única em todo lugar | a01 L9 · a07 L1–L3, L10 · a08 L7 |
| L-UX-3 | A | **Anel de foco** com medida (2–3px, offset 2px, ≥ 3:1, só em `:focus-visible`) e **camadas de estado** (hover 8%, focus 10%, pressed 10%, drag 16%, disabled 38%) | a07 L8 · a10 L2, L4, R2 |
| L-UX-4 | A | **§D "Sinais de página gerada" em `dark-patterns.md`:** os 5 clusters da Anthropic, os sinais do unslop, o teste de trocar o nome do produto, copy com cara de IA (sem "!", sem hype, sem ponto final em rótulo) e emoji como ícone | a01 R1, R2 · a03 L4, L8 · a04 L8 · a05 L12 |
| L-UX-5 | A | **Formulário depois do erro:** resumo focável no topo, manter o que foi digitado e **aceitar CPF, CNPJ, CEP e telefone com ou sem pontuação** | a02 L2 |
| L-UX-6 | B | **Texto de interface:** o mesmo verbo do botão ao toast ("Publicar" → "Publicado"); "Copiado: X" em vez de "Sucesso"; desfazer em vez de confirmar quando é seguro; os 5 tipos de vazio; erro sem "desculpe" | a01 L5 · a05 L6 |
| L-UX-7 | B | `forced-colors` (alto contraste do Windows): estado nunca só pelo fundo | a07 L11 · a10 L5 |
| L-UX-8 | B | Loading ≠ disabled (opacidade total + `aria-busy`); espaço acima do título maior que abaixo | a07 L14 · a05 L10 |

### `ui-motion`

| # | P | Lacuna | Fontes |
|---|---|---|---|
| L-MO-1 | A | **Tokens de hover:** entrada 150 ms e saída 120 ms; o card sobe 2px; zoom de foto 1,03; só com ponteiro fino; o card fica parado e um filho se move (não treme); nunca atrasar o hover-out | a04 L1 · a05 L2 · a06 L4 · a10 L3 |
| L-MO-2 | A | **Tokens de superfície:** pré-escala modal 0,96, menu 0,97, tooltip 0,98 (abaixo de 0,9 vira zoom); deslocamento 4/8/12px a partir do lado do gatilho; blur 2–3px, nunca em fade simples nem em troca de tema | a06 L1, L2 · a08 L6 |
| L-MO-3 | A | **Loop de mais de 5 s tem botão de pausa** (WCAG 2.2.2); carrossel e faixa de logos param no foco e no hover; loop para fora da tela e com a aba oculta | a02 L6, L9 · a04 L11 · a05 L9 · a09 L8 |
| L-MO-4 | A | **Teclado no motion:** press também com Enter/Espaço; reordenar com Espaço, setas, Home/End e Esc; token de segurar para confirmar (1–2 s, cancela ao soltar ou mover > 8px) | a09 L3–L5 |
| L-MO-5 | B | **Scroll:** proibir ScrollSmoother, Lenis e `normalizeScroll`; `scrub: true` (no máximo ~0,3 s), porque o `scrub: 1` continua andando depois que o dedo para | a01 L13 · a09 C5 |
| L-MO-6 | B | **Geração por IA** (`ext-transitions-ui-generation`): só cobrindo espera real, sem bloquear a tela, e conta como o momento da página. Hoje ela dura 2–4 s e não aparece no roteamento | a06 C7, L16 |
| L-MO-7 | B | **Card→página no Motion** com `layoutId` + `AnimatePresence`, `transition.out` e `inert` na saída | a09 L1, L2 |
| L-MO-8 | B | **Tabela "prop do React Bits → nosso token"** (SplitText, CountUp, AnimatedContent…). Os defaults deles são 2 a 12 vezes os nossos | a09 C2 |
| L-MO-9 | B | Entrada conforme o conteúdo (linha do tempo desenha; número rola do valor antigo; imagem por máscara); quando só a forma muda, sem crossfade | a01 L7, L8 |
| L-MO-10 | C | Conteúdo visível sem JS; `will-change` só durante a animação; nada de `transition: all`; `skipAnimations` em teste visual; números da troca de ícone (250 ms, escala 0,25→1) | a05 L9 · a06 L6, L7 · a09 L7, L10 |
| L-MO-11 | C | Comparação com mais sistemas: Spectrum, em que `duration-200` = **160 ms**, exatamente o nosso press (é o único que bate), e Ant Design | a10 L13 · a08 R1 |

### `desktop-app-ui`

| # | P | Lacuna | Fontes |
|---|---|---|---|
| L-DE-1 | A | **Teclado por widget:** 1 tab stop por widget, roving tabindex, setas, Home/End, typeahead que zera em 1 s, Tabs com ativação automática, Slider com Shift = 10× | a07 L4 |
| L-DE-2 | A | **Densidade** (ver D7): token de controle, derivação do compacto (controle −4, padding −1 degrau, fonte −2), escala ×1,25 no toque | a08 L2 · a10 L1 |
| L-DE-3 | B | **Menus:** submenu sem atraso que tolera a diagonal (triângulo, ~300 ms); menu de contexto por long press de 700 ms no toque; menu modal × popover não modal; ⌘/Ctrl+B recolhe a sidebar | a07 L5, L7 · a10 L8 · a08 L13 |
| L-DE-4 | B | **Escala de raio por papel:** controle R, superfície R+2…4, tag/tooltip R−2, pílula só em avatar e badge. Mais o preset shadcn de cada STY (nova/mira, maia/rhea, luma, sera, vega) | a08 L1, R3 · a10 L11 |
| L-DE-5 | B | Tematizar as superfícies do navegador (`::selection`, caret, scrollbar, `accent-color`); tabela sem zebra e com hover; sem paginador quando cabe em 1 página | a05 L1 · a08 L9, L12 |
| L-DE-6 | C | macOS nativo: todo comando na barra de menus, sidebar com ≤ 2 níveis, nada crítico na base da janela | a06 L11 |

### `mobile-app-ui`

| # | P | Lacuna | Fontes |
|---|---|---|---|
| L-MB-1 | B | **Pacote Apple:** variantes do Liquid Glass (regular × clear, dimming de 35%, Increase Contrast); iPhone Duo e dobráveis; Apple Pay só com o botão oficial (botão desenhado reprova na loja); SF Symbols animados | a06 L9, L12, L13, L15 |
| L-MB-2 | B | Sheet do React Aria em PWA (gesto fora da main thread); com a sheet parcial, o conteúdo não rola | a10 R4 |
| L-MB-3 | C | Linha de 35–60 caracteres no celular; motion de navegação do sistema separado dos nossos tokens | a02 L8 · a05 C10 |

### `design-direction`

| # | P | Lacuna | Fontes |
|---|---|---|---|
| L-DD-1 | A | **Passo de autocrítica antes de codar:** "este plano é o default? troque o eixo e diga por quê". Mais a direção em 5 linhas (produto, caráter, mundo, momentos, assinatura) e a tabela "adjetivo → decisão observável" (premium, limpo, moderno) | a01 L1, L2, L4 · a03 L5 |
| L-DD-2 | A | **Tokens em 3 camadas** (primitivo → semântico → componente, formato DTCG), com papéis de cor completos: texto sobre a ação, erro, foco e destrutivo. Mais o texto por opacidade (88/65/45/25%) e as 3 camadas de superfície (página, container, elevado) | a02 L5 · a07 L9, L10 · a08 L4, L5 |
| L-DD-3 | B | **Exportar a direção como DESIGN.md**, o formato que o impeccable e o Claude Design leem | a03 L1 |
| L-DD-4 | B | **Estilos de tendência × segmento:** glass, neumorfismo, neubrutalismo, bento, aurora… com risco de acessibilidade e onde são vetados (FIN, SAU, JUR) | a02 L3 |
| L-DD-5 | B | **Pares de fontes por segmento e de legibilidade** (Atkinson Hyperlegible para idosos, Lexend) | a02 L4 |
| L-DD-6 | C | Dados de exemplo irregulares (1.238, +1,83%, "ontem 16:12") e um cenário só por página; ícones por tom; elevação alta só para estado | a01 L6, L12 · a10 L12 |
| L-DD-7 | C | Fontes novas para citar (confirmar antes): whocanuse, APCA, ColorBrewer, lawsofux.com, Spectrum, Fiori, Cloudscape | a10 L15 |

### `website-ui`

| # | P | Lacuna | Fontes |
|---|---|---|---|
| L-WE-1 | B | `text-wrap: balance` nos títulos e `pretty` no corpo; fallback de fonte com `size-adjust` | a05 L3, L5 |
| L-WE-2 | B | Formulário: confirmação só depois da resposta do servidor, nunca `action="#"`; nada inventado (depoimento, número); suposição marcada | a04 L5, L6 |
| L-WE-3 | C | Foto provisória com licença livre listada; sem legenda em landing; barra de ação mobile só depois que o CTA do hero sai da tela; propriedades lógicas (RTL) | a04 L3, L4, L9 · a10 L7 |

### Segmentos

| # | P | Segmento | Lacuna | Fontes |
|---|---|---|---|---|
| L-SG-1 | A | FIN | Nota "catálogos genéricos recomendam animar número; não siga" + alerta pulsando na lista de nunca animar; pop-in e spinning counter do `ext-transitions-dev` nunca em dinheiro | a02 C1 · a06 C6 · a04 C21 |
| L-SG-2 | A | JUR | Nota: "templates estrangeiros pedem 'case results' e dourado de autoridade; proibido no Brasil (OAB 205/2021)" | a02 C2 |
| L-SG-3 | B | FIN | Campo de valor em R$: `Intl.NumberFormat`, centavos inteiros, `inputmode="decimal"`, sinal negativo por botão. Também Apple Pay, raio e sombra do TPL-FIN vindos do DESIGN.md (marcados "não medido"), aviso regulatório ≥ 12px e uma 2ª cor só para o compromisso maior | a10 L6 · a06 L13 · a03 L2, L12, L13 |
| L-SG-4 | B | SAU | Neumorfismo na lista de anti-padrões; telas de medicamentos e alergias e de acesso do cuidador; TPL de bem-estar a partir do Oura; DS Bold (UFSC, e-SUS) como fonte | a02 C4, L7 · a03 L11 · a10 L15 |
| L-SG-5 | C | — | Segmento de mídia e editorial (portal, revista, blog): hoje nenhum segmento cobre | a03 L10 |

---

## Parte 4: cópias `ext-*`

| Skill | Estado | Ação |
|---|---|---|
| `ext-taste-skill` | Idêntica ao upstream (2.5.1) | Nenhuma. Ver D9 |
| `ext-impeccable` | 4.12.0 → **4.13.1** (engine 0.1.32 → 0.1.35). Nenhuma regra visual mudou; a crítica agora lista todos os achados (F1, F2…) e corrige uma injeção | Reinstalar. Antes, decidir sobre 2 novidades: `init` passa a sugerir `npx impeccable login` (relatórios numa conta externa) e `foundations` passa a acessar npm e o site publicado |
| `ext-transitions-dev`, `ext-transitions-polish` | Idênticas | Nenhuma |
| `ext-transitions-ui-generation` | **Desatualizada.** Faltam as variantes transform, generation, scan e analyze, além de `text-pixel.js` e 3 demos | Reinstalar + regra L-MO-6 |
| `ext-gsap-*` | O repo do GSAP (3.15.1) não tem changelog, então não deu para comparar | Reinstalar e conferir |
| — | Motion tem uma skill oficial (`npx motion-ai`, MIT) e um MCP | Avaliar como `ext-motion` opcional (a09 L11) |

---

## Parte 5: o que manter (só nós temos)

Todos os 10 relatórios concordam:

- **Perfis de animação** (Baixo → Muito alto × Vitrine/Trabalho) e **"1 momento por página"**. Nenhuma das 20 fontes
  diz *quanto* animar, só *quanto tempo* dura.
- **"O que nunca animar" por segmento** e **regulação brasileira** (CET, LGPD, OAB, CFM, CONAR). O a02 mostra o risco
  de seguir um catálogo genérico: ele recomenda número animado em banco e "case results" em escritório de advocacia.
- **Paletas medidas** por `getComputedStyle` com data. Os DESIGN.md de marca não dizem nem data nem método.
- **Física de gesto** (pull 35%, rubber band, momentum). O `dragElastic` padrão do Motion é 0,35, igual ao nosso.
- **Reduced motion com fade**, mantendo o feedback de estado. transitions.dev, antd e shadcn fazem corte seco ou nada.
- **Contraste e alvos mais rígidos** que os de Apple, Stripe, Linear e Spectrum, e **números de UX com fonte** (NN/g,
  Doherty).
- **Coincidências que confirmam nossos tokens:** a curva `cubic-bezier(0.22,1,0.36,1)` é a mesma do unslop e da
  família quint do antd; o formulário de 8px/24px é igual ao do antd; as larguras de modal e painel batem com antd e
  shadcn; o press de 160 ms é igual ao do Spectrum.

---

## Ordem sugerida para aplicar

1. **Parte 2 (correções X1–X18).** Não depende de decisão.
2. **D5 + D6 (tokens de motion e toast)** e **L-MO-1/2**. É tudo na `ui-motion`, num pacote só.
3. **Acessibilidade A:** L-UX-1, 2 e 3 + L-DE-1.
4. **D1–D4 ("cara de IA")** + L-UX-4 + L-DD-1. É a decisão de gosto, por isso fica depois da conversa.
5. **D7 (densidade)** + L-DE-2/4.
6. Reinstalar as `ext-*` (Parte 4) e o resto das lacunas B e C.
