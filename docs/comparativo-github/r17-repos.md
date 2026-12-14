# Rodada 17: 7 repositórios × nossas skills de design

Data: 14/12/2026. Só leitura: nenhum script foi executado, nada foi instalado e a internet não foi acessada. A régua é a mesma de `docs/comparativo-github.md`: **Contradição**, **Regra que mudou**, **Lacuna nossa** e **Só nós temos**. As linhas do nosso lado são de 14/12. Na hora da leitura, `motion-for-social-video.md` e `react-bits.md` tinham mudanças sem commit, então essas linhas podem andar.

## Quadro-resumo

| Repositório | Licença | Conteúdo útil | Depende de | Veredito |
|---|---|---|---|---|
| `emilkowalski_skills` (21 skills, inclui `emil-design-eng`) | MIT | ~6,4 mil linhas de MD | nada; `fix-layout-shift` roda Playwright | **englobar como ext-\*** (seletivo) |
| `jakubkrehel_skills` (17 skills, inclui `better-ui`) | MIT | `better-ui`: 350 linhas | nada (`viewport-audit` roda scripts) | **copiar trechos** (`better-ui` → `design-direction`/`ux-patterns`) |
| `vercel-labs_agent-skills` (`web-design-guidelines`) | MIT (no README, sem arquivo LICENSE) | 242 linhas | nada | **copiar trechos** → `ux-patterns` |
| `referodesign_refero_skill` (`refero-design`) | MIT | ~4,2 mil linhas | MCP Refero com OAuth; a pesquisa ao vivo pede **plano pago** | **só referenciar** (+ copiar o "reference lock") |
| `Leonxlnx_cinetic` | MIT (Remotion à parte: grátis até 3 pessoas) | ~10,9 mil linhas + kit Remotion (342 arquivos) | Node 22, ffmpeg 6, Chromium; rede para sons e logos | **copiar trechos** → `motion-for-social-video.md` |
| `Tejashmakwana_motionmaxxing` | Apache-2.0 (+ GSAP com licença própria, three.js MIT, Inter OFL) | ~3,7 mil linhas + runtime | Chrome, ffmpeg, Python; **ElevenLabs (API key paga)** para voz e música | **só referenciar** |
| `NiazMorshed2007_reanimate` | MIT | 503 linhas de skill (o resto é o site de demo, 38 MB) | Bun, Playwright e ffmpeg (~250 MB baixados no 1º uso) | **só referenciar** |

---

## 1. emilkowalski/skills (`emil-design-eng` e mais 20)

**O que é.** O pacote de skills de Emil Kowalski (Sonner, Vaul, ex-Vercel e Linear). A principal, `emil-design-eng` (678 linhas), é uma filosofia de motion e polish com tabelas de frequência, easing, duração, springs, clip-path, gestos e performance. As outras são fluxos de trabalho: `review-animations`, `improve-animations`, `interrupt-ui`, `remove-animations`, `find-animation-opportunities`, `choreograph`, `mobile-native`, `break-ui`, `fix-layout-shift`, `animate-expo` e outras. Licença MIT (`LICENSE`, `.claude-plugin/plugin.json:13`). Não depende de conta. Só `fix-layout-shift` exige rodar código (Playwright).

**Já coberto.** Em boa parte: os nossos valores de motion vieram das mesmas fontes. Citamos Emil em `ui-motion/SKILL.md:36` ("~100×/dia não anima") e em `react-bits.md:91`, e já temos press graduado, ease-out, hover só com ponteiro fino, `transform-origin` no gatilho, nada a partir de `scale(0)`, interrupção e reduced-motion sem zerar tudo (`ui-motion/SKILL.md:13,19,20,23,39`).

**Lacunas nossas que ele preenche**
1. Dispensar o gesto pela **velocidade (> 0,11 px/ms)**, não só pela distância (`emil-design-eng/SKILL.md:435-444`). Temos o flick e o momentum (`ui-motion/SKILL.md:23`), mas não o limiar de dispensa.
2. Armadilhas de performance: variável CSS no pai recalcula os filhos (`:475-485`); no Motion < 14.2, `x`/`y` rodam na thread principal (`:487-499`); layout animation cai sob carga (`:499-505`).
3. `@starting-style` para animar a entrada sem JS (`:311-336`). Não aparece em nenhuma skill nossa.
4. `mobile-native/SKILL.md:100-118`: o iOS dá zoom no campo com fonte < 16px, e `maximum-scale=1` é o conserto errado. Não temos essa regra (grep `maximum-scale`/zoom em campo: 0 resultados).
5. Clip-path como ferramenta: aba com cor perfeita duplicando a lista, slider de comparação e reveal de imagem (`emil-design-eng/SKILL.md:415-429`). Também o fluxo `interrupt-ui` (interromper cada animação no meio e corrigir a que pula; `interrupt-ui/SKILL.md:26-61`).

**Contradições**

| Tema | Ele | Nós | Recomendação |
|---|---|---|---|
| Ação de teclado | `emil-design-eng/SKILL.md:67`: "Never animate keyboard-initiated actions" | `ui-motion/SKILL.md:18`: Enter/Espaço dão o mesmo press | Deixar claro que **atalho global** (⌘K, toggle) não anima e que Enter/Espaço num botão focado mantém o press |
| Modal e drawer | `:122,125`: 200–500 ms | `ui-motion/SKILL.md:57`: `--dur-modal` 200–250 ms | Manter o nosso; ele mesmo diz "UI < 300 ms" |
| Stagger | `:635`, `review-animations/STANDARDS.md:151`: 30–80 ms, não uniforme | `ui-motion/SKILL.md:26,70`: 70/100 ms, teto de 500 ms | Manter (decisão já registrada); anotar na tabela de conflitos |
| Hover | `:550`: `scale(1.05)` no hover do card | `ui-motion/SKILL.md:39,54`: o card fica parado, um filho sobe 2px, foto 1,03 | Vale o nosso |
| Toast | `:125,575`: Sonner a 400 ms com `ease` | `ui-motion/SKILL.md:75`: spring 180/20 | Baixa; só ao usar Sonner |

**Veredito: englobar como `ext-*`, seletivo.** Os candidatos são `emil-design-eng`, `review-animations`, `interrupt-ui`, `mobile-native` e `break-ui`. É o melhor material de revisão de motion entre os 7, não depende de serviço e as descrições dele já pedem para estender os tokens do projeto (`animate/SKILL.md:32-33`). Antes, registrar as 3 primeiras linhas acima na tabela de conflitos de `ui-motion`. Os itens 1–4 das lacunas cabem em `css-recipes.md`/`mobile-app-ui` mesmo sem instalar nada.

---

## 2. jakubkrehel/skills (`better-ui` e mais 16)

**O que é.** São 17 skills de Jakub Krehel (interfaces.dev). `better-ui` (67 + 164 + 105 linhas) dá valores exatos de raio concêntrico, alinhamento óptico, anel de sombra, contorno de imagem e ícones. As outras (`better-motion`, `better-accessibility` com WCAG 2.2, `better-typography`, `viewport-audit`, `state-machine`…) seguem o mesmo formato. Licença MIT. Sem conta. `better-ui` não roda nada; `viewport-audit` roda `measure.js`/`sweep.mjs`.

**Já coberto.** Em parte: a fórmula "raio interno = externo − padding" só existe na camada `segmento-marca-pessoal/SKILL.md:52`, o centro óptico do play (+11 px) está em `micro-interactions.md:79` e o hover só com ponteiro fino em `ui-motion/SKILL.md:39`. A comparação a06 já leu o `make-interfaces-feel-better.md` dele.

**Lacunas nossas que ele preenche**
1. **Raio concêntrico como regra geral**: `externo = interno + padding + borda`, e acima de 24px de padding são superfícies separadas (`better-ui/SKILL.md:18-20`, `surfaces.md:5-45`). Hoje está só num segmento.
2. **Contorno de imagem** de 1px, para dentro, preto ou branco a 10% e nunca com neutro tingido (`SKILL.md:32-34`, `surfaces.md:141-164`).
3. **Traço do ícone acompanha o peso do texto**: 1,5px no peso 400, 2px em 500–600 e 2,5px em 700, com `absoluteStrokeWidth` (`icons.md:5-30`). Também o ícone dimensionado em 1–1,25em.
4. **Estados do ícone**: `currentColor`, outline no padrão e fill no ativo, e o que espelha ou não em RTL (`icons.md:32-105`).
5. **Detalhes de robustez**: borda transparente sob o anel de sombra para o modo de alto contraste (`SKILL.md:30`, `surfaces.md:127`), `overscroll-behavior: contain` em overlay (`SKILL.md:40-42`; grep nosso: 0) e o padding do lado do ícone com 2px a menos (`surfaces.md:49-72`).

**Contradições**

| Tema | Ele | Nós | Recomendação |
|---|---|---|---|
| Sombra em card | `SKILL.md:26-30`, `surfaces.md:96-121`: troca a borda por um anel de sombra em 3 camadas `oklch(0 0 0 / .04–.06)` em todo card | `design-direction/SKILL.md:121`: blocos sem sombra; sombra **tingida** só no que flutua; sem sombra preta genérica. `dark-patterns.md:29`: "drop shadow em tudo" | Aceitar só o anel de 1px (`0 0 0 1px`) como substituto de borda, sem as camadas de elevação no card parado |
| Motion (`better-motion`, fora do `better-ui`) | `better-motion/SKILL.md:40,58,79`: modal 350–450 ms, pré-escala 0,98–0,99, press fixo 0,96 | `ui-motion/SKILL.md:19,57,58`: 200–250 ms, 0,96, press graduado | Vale o nosso; não instalar `better-motion` |

**Veredito: copiar trechos.** Os itens 1–4 vão para `design-direction/references/tokens.md` (raio e contorno) e `ux-patterns/references/typography-and-touch.md` (ícones); o item 5 vai para `components-checklists.md`. O conteúdo é pequeno e exato, e instalar o pacote inteiro traria o `better-motion`, que contradiz os nossos tokens. `better-accessibility` (WCAG 2.2) merece uma leitura própria depois.

---

## 3. vercel-labs/agent-skills (`web-design-guidelines`)

**O que é.** Uma skill de auditoria: lê `references/command.md` (191 linhas, cópia fixada de `vercel-labs/web-interface-guidelines`) e devolve achados no formato `arquivo:linha`. São cerca de 100 regras em 15 grupos (acessibilidade, foco, formulários, animação, tipografia, imagens, performance, i18n, hidratação, copy). A licença MIT está declarada em `README.md:214-216`, mas não há arquivo LICENSE e a do repositório de origem não foi conferida. Não depende de nada. O mesmo repositório traz skills de deploy e Vercel CLI, que não são de design.

**Já coberto.** Cerca de 60%: foco visível, colar liberado, `autocomplete`, `inputmode`, URL com estado, aviso de alteração não salva, CLS, lazy, virtualização, `aria-live`, `tabular-nums` (`ux-patterns/references/components-checklists.md:44,254,326-327`; `website-ui/SKILL.md:117,147,177`; `desktop-app-ui/SKILL.md:116,129`). Já é citado em `claude-web-design-workflow.md:135`.

**Lacunas nossas que ele preenche**
1. **Microtipografia**: `…` no lugar de `...`, aspas curvas, espaço fixo em `10&nbsp;MB` e `⌘&nbsp;K`, e "Carregando…" (`command.md:64-67`). Grep nosso: 0.
2. **`transition: all` proibido**, com as propriedades listadas (`:55,156`), e SVG com `transform-box: fill-box` (`:57`). Grep nosso: 0.
3. **Texto longo em flex**: `min-w-0` para truncar, e `truncate`/`line-clamp` (`:73-76`). Grep nosso: 0.
4. **Tema escuro nativo**: `color-scheme: dark`, `<meta name="theme-color">` e `<select>` com cor explícita no Windows (`:120-122`). Grep nosso: 0.
5. **i18n**: `Intl.DateTimeFormat`/`NumberFormat` em vez de formato fixo (essencial para R$ e datas em pt-BR) e `translate="no"` em marca e código (`:126-129`). Também `overscroll-behavior: contain` (`:106`) e hidratação (`:133-135`).

**Contradições**

| Tema | Ele | Nós | Recomendação |
|---|---|---|---|
| Caixa de título e botão | `command.md:145`: "Title Case for headings/buttons (Chicago style)" | Sentence case em `website-patterns.md:32`, `dashboard-ui/SKILL.md:39`, `desktop-app-ui/SKILL.md:47` | Vale o nosso (pt-BR não usa Title Case); registrar |
| Placeholder | `:47`: termina com `…` e mostra um exemplo | `dark-patterns.md:97`: curto, "Buscar" | Baixa: aceitar o `…` com o texto curto |
| Hover | `:139`: todo botão e link precisam de `hover:` | `ui-motion/SKILL.md:39`: hover só com ponteiro fino | Complementar: estado de hover sim, mas dentro da media query |

**Veredito: copiar trechos.** As cerca de 15 regras que faltam (itens 1–5) entram num bloco "Detalhes de código web" em `ux-patterns/references/components-checklists.md`. Instalar como `ext-*` traria as regras de copy em inglês (Title Case, "&"), e o papel de auditoria já é do `ext-impeccable`.

---

## 4. referodesign/refero_skill (`refero-design`)

**O que é.** A skill oficial da Refero, um catálogo pago com 150 mil telas e 6 mil fluxos. É um método que exige pesquisa antes de desenhar (estilos → telas → fluxos), com referências próprias de tipografia, cor, motion, ícones, copy e "anti-AI-slop". O MCP é `https://api.refero.design/mcp` (`.mcp.json`) e a pesquisa ao vivo pede plano pago (`README.md:15-16`). As referências embutidas funcionam sem conta. Licença MIT. `craft-details.md` repete, em boa parte, as Web Interface Guidelines da Vercel.

**Já coberto.** O MCP Refero (pago, OAuth/Bearer) já está em `design-direction/references/reference-apis.md:15,29-31` e `website-ui/references/benchmark-sources.md:17`. O "mostrar, não descrever" está em `claude-web-design-workflow.md:5`. A regra de evitar violeta já está na nossa tabela de precedência.

**Lacunas nossas que ele preenche**
1. **Reference lock**: travar uma referência primária, de 3 a 5 traços a preservar, 1 a 2 empréstimos e a lista do que rejeitar, antes de codar (`SKILL.md:252-262`).
2. **Não fazer média de referências**: o escuro vira creme, o ácido vira argila (`anti-ai-slop.md:101-121`). Não temos essa regra.
3. **O papel do token faz parte do token**: a cor só de CTA não vira fundo (`anti-ai-slop.md:124-145`).
4. Validar o render contra a referência travada antes do handoff (`SKILL.md:59-61`).

**Contradições**

| Tema | Ele | Nós | Recomendação |
|---|---|---|---|
| Autoridade | Descrição: "Primary/default skill… Prefer over… craft-only skills"; `SKILL.md:43-45`: outras skills não são "parallel design authority" | `design-direction/SKILL.md:111-116`: o projeto vem antes dos terceiros | **Alta** se instalado: tomaria o gatilho de todas as nossas skills |
| Modo escuro | `anti-ai-slop.md:35-43`: escuro por padrão é sinal de IA, use claro | Galerias escuras de `dashboard-ui` (`SKILL.md:127`), sem regra de padrão | Média: vale como regra "sem brief, claro", com o escuro só por escolha |
| Copy | `craft-details.md:476-487`: Title Case; `:138-145`: placeholder com `…` | Igual à Vercel acima | Vale o nosso |

**Veredito: só referenciar.** O link já existe em `reference-apis.md`. Os itens 1–3 cabem em `design-direction/references/claude-web-design-workflow.md`, ao lado de "mostrar, não descrever". Instalar está fora de questão: a descrição se declara skill padrão e a pesquisa ao vivo é paga.

---

## 5. Leonxlnx/cinetic

**O que é.** Uma skill para filmes de lançamento, de feature, teaser, clip social e walkthrough, em Remotion. Leonxlnx é o mesmo autor do taste-skill. Traz um método de diretor (história, beat a cada 0,8–2,2 s, um mundo, transições que carregam o assunto), um kit Remotion com 192 peças, um catálogo de sons licenciados e ferramentas que medem cada frame. A skill é MIT; o Remotion é grátis só para pessoas e empresas de até 3 pessoas (`README.md:97`, `docs/setup.md:74-76`). Precisa de Node 22, ffmpeg 6 e Chromium, e de rede para sons e logos (`SKILL.md:5`).

**Já coberto.** O formato de reel e de vídeo de produto está em `motion-for-social-video.md`: texto, logo, carrossel e o reel em cenas da Frieda §7. HyperFrames e Remotion aparecem em `claude-design-course.md:155-162` e `react-bits.md:112`. Faltam números de filme.

**Lacunas nossas que ele preenche**
1. **Tabela de formatos**: duração e final de lançamento (30–45 s), feature (20–30 s), update (8–20 s), loop (4–12 s, último frame = primeiro), sting de logo (3–5 s), teaser vertical (8–15 s), explainer e brand film (`references/formats.md:11-21`).
2. **Zona segura vertical**: texto e assunto fora dos 12% de cima e dos 20% de baixo; legenda ligada, porque quase todo mundo assiste sem som (`formats.md:58-60`, `SKILL.md:253`). Não temos.
3. **Tempo de leitura por fórmula**: `palavras / 3 + 0,5 s` (`film-grammar.md:363`, `formats.md:65`).
4. **Níveis de som**: −14 a −19 LUFS na web, pico ≤ −1 dBTP, cama 8–12 dB sob a voz e efeito de UI +3 a +9 dB sobre a cama (`sound-design.md:139-150`). Grep nosso de LUFS: 0.
5. **Sinais de vídeo feito por IA** e rubrica de 20 pontos sobre a folha de contato (`taste.md:50-165,240`), além do tamanho do tipo pela quantidade de palavras (84–100 px para 5–6 palavras, até 160–240 px para 1–2; `SKILL.md:43-47`).

**Contradições**

| Tema | Ele | Nós | Recomendação |
|---|---|---|---|
| Transição de cena | `formats.md:9`, `taste.md:103,222`: sem cross-fade; "scenes crossfade" é sinal de IA | `motion-for-social-video.md:82`: dissolve pelo fundo escuro (0,8–1,4 s) | Média: marcar o dissolve como opção de marca calma (o motionmaxxing também abre essa exceção) e preferir a junção que carrega o objeto |
| Texto entrando | `taste.md:103`: "text fades up 20 px with a 100 ms stagger" é sinal de IA; `SKILL.md:46`: "never faded in" | `motion-for-social-video.md:13`: o texto entra com blur e sobe, palavra a palavra | Baixa: o blur+subida é observado, não regra; anotar |
| Tempo de leitura | `palavras/3 + 0,5`: 6 palavras dão **2,5 s** | `motion-for-social-video.md:10,90`: ~1,2 s para ≤ 6 palavras | Média: o motionmaxxing mediu 1,7–2,0 s para 6–8 palavras (`type.md:260`). Usar ~0,2 s por palavra com piso de 1,2 s, e 2 s ou mais para 6 palavras |
| Caixa da legenda | `SKILL.md:43-44`, `type.md:104`: sentence case | `motion-for-social-video.md:78`: legenda em caixa alta (Frieda) | Alinhar com a nossa decisão D1 (sentence case) |

**Veredito: copiar trechos.** Os itens 1–5 e a tabela de contradições entram em `motion-for-social-video.md`, num "§8 Filme de lançamento: números". Não vale como `ext-*`: a descrição pega "any video, animation… 'animate this feature'" e disputaria o gatilho com `ui-motion`, e o kit exige Remotion, que é pago acima de 3 pessoas. Se um dia formos produzir um filme de verdade, dá para instalar sob demanda.

---

## 6. Tejashmakwana/motionmaxxing

**O que é.** Uma skill de filme de motion (lançamento, promo, sting, tipo cinético) em HTML com um runtime GSAP próprio que dá para pular no tempo. Os tempos foram medidos em 53 "momentos" profissionais. O ciclo é render → `look.py` e `lint.mjs` → gates G0–G5. A licença é Apache-2.0 com NOTICE, e o GSAP embutido tem licença própria (`NOTICE`). Depende de Chrome, ffmpeg e Python; voz e música precisam de **ElevenLabs com key paga** (`SKILL.md:75-77`, `scripts/providers.sh:60-69`). Cuidado: `providers.sh` procura padrões de API key em `./.env` e em `~/.claude.json`. `taste/verdicts.md` registra o gosto de **outro usuário** (o autor), e o README diz "early release".

**Já coberto.** O mesmo que o cinetic. Cita HyperFrames, que já está em `claude-design-course.md`.

**Lacunas nossas que ele preenche** (só como dado de referência)
1. **Tempo de leitura medido**: 0,2 s por palavra para 2–5 palavras, 1,7–2,0 s para 6–8 palavras em 2 linhas, piso de 0,45 s com voz (`references/type.md:239-263`). Isso confirma o nosso 1,2 s só até umas 5 palavras.
2. **Layout 9:16**: título com 8–10% de W, faixa central em y 0,40–0,52, interface da plataforma ocupando ~10% em cima e ~20% embaixo (`references/layout.md:203-207`). Bate com o cinetic.
3. **Gates que dá para medir**: cartão final ≤ 1,4 s, último plano ≤ 25% do filme, nada de mais de 3 frames vazios seguidos (`SKILL.md:66-67`).
4. Tipo pela altura: títulos com 7–11% de H, número-herói com 22–29% de H usado uma vez só (`SKILL.md:134`).
5. A tabela "quando o slop está certo" (`references/judgment.md:105-120`): o fade vale em marca calma e o dissolve quando ele é o próprio sentido.

**Contradições**

| Tema | Ele | Nós | Recomendação |
|---|---|---|---|
| Moldura de reel | `SKILL.md:30`: nunca timecode, contador, barra de progresso nem rótulo em caixa-alta | `motion-for-social-video.md:12` (timecode mono + barra de progresso), `:52` (barra sob o título), `:56` (barra segmentada + "FIX 0N / 6") | Média: isso vale para **filme**. No reel didático de "dicas" o contador é conteúdo. Separar os dois formatos no texto |
| Eyebrow e kicker | `SKILL.md:31`: kicker acima do título é slop | `motion-for-social-video.md:48`: "eyebrow em mono" no slide-template | Contradição **interna** nossa (D1 diz "sem eyebrow por padrão"); corrigir o `:48` |
| Fade entre cenas | `SKILL.md:50`: quase nada esmaece, e nunca entre cenas | `motion-for-social-video.md:82` | Igual ao cinetic |
| Final | `SKILL.md:39`: final de rodapé web (logo, tagline, botão e URL) e cartão parado > 1,4 s | `motion-for-social-video.md:86`: título, pílula de URL e cartão final | Baixa: manter, com cartão ≤ 1,4 s |

**Veredito: só referenciar.** Um link em `motion-for-social-video.md`, junto com o cinetic. Usar os números medidos (itens 1–3) para calibrar as nossas regras, sem instalar. Os motivos para não instalar: key paga para o som, um script que vasculha `.env` e `~/.claude.json`, gosto de outra pessoa embutido e lançamento ainda inicial.

---

## 7. NiazMorshed2007/reanimate

**O que é.** Não é vídeo de lançamento: a skill **clona uma animação** de um site, vídeo, gif ou Lottie para o nosso código. Grava a referência num navegador headless, escreve um "motion spec" (uma linha por elemento e propriedade), implementa, grava o clone do mesmo jeito e compara frame a frame, por 2 a 5 rodadas. Licença MIT. Precisa rodar Bun, Playwright e ffmpeg (`SKILL.md:38-44`) e não pede API key. A pasta `site/` é só a demo, com clones de Stripe, Vercel e Clerk.

**Já coberto.** Em parte: o `ext-extract-design` tira tokens visuais de uma URL, o `ext-playwright-cli` grava vídeo, e o passo 6 do `ui-motion` verifica em câmera lenta (`ui-motion/SKILL.md:90`). Não temos um método para medir o motion de uma referência.

**Lacunas nossas que ele preenche**
1. **Modelo de motion spec**: elemento, propriedade, de → para, início, duração, easing, stagger e fonte do número (`references/analysis.md:5-34`).
2. **Tabela de padrões com números típicos**: fade-up com stagger de 500–800 ms e 60–150 ms entre itens; text reveal de 20–50 ms por peça; clip reveal de 800–1200 ms; scale-in de 150–250 ms; marquee de 10–40 s (`analysis.md:48-66`). Serve para reconhecer, não para prescrever.
3. **Como ler a folha de frames**: salto grande no começo = ease-out; anotar também o que **não** se move (`analysis.md:68-73`).
4. Níveis de fidelidade: o padrão é **motion-faithful** (±80 ms, mesma família de easing), e o pixel-faithful vem só quando pedido (`SKILL.md:14-18`).

**Contradições.** Nenhuma de regra: os números da tabela descrevem sites de terceiros (por exemplo, fade-up de 16–48 px contra o nosso ≤ 8px no reveal). Fica um alerta: **clonar o "pixel-faithful" de outra marca** (fontes, assets) é questão de direito autoral e de marca. O próprio motionmaxxing proíbe isso (`SKILL.md:162-163`, "Source and ethics").

**Veredito: só referenciar.** Pôr o link em `ui-motion/SKILL.md`, no passo de verificação, e, se quiser, copiar o modelo de motion spec (item 1, ~15 linhas) para `page-transitions-and-timing.md`. Instalar significa baixar ~250 MB e executar scripts de terceiros.

---

## Só nós temos (nenhum dos 7 cobre)

- Perfis de animação por grupo de tela (Vitrine/Trabalho) e "um momento por página" (`ui-motion/SKILL.md:34`, `animation-profiles.md`).
- Regras de segmento que mudam o motion: dinheiro não anima em FIN, sentence case em CRM, regulação BR.
- Toast com timeout por tamanho do texto e que pausa no foco (`ui-motion/SKILL.md:76`), e o loop > 5 s com pausa (WCAG 2.2.2) também em reel.
- A tabela de precedência entre as nossas skills e as de terceiros (`design-direction/SKILL.md:109-124`).

## Ações sugeridas, por ordem

1. **Tabela de conflitos de `ui-motion`**: teclado (Emil), modal 350–450 e press 0,96 (Jakub), sem cross-fade em filme (cinetic e motionmaxxing).
2. **`motion-for-social-video.md`**: novo §8 com formatos, zona segura 9:16, tempo de leitura (~0,2 s por palavra, 2 s ou mais para 6 palavras), LUFS e sinais de vídeo de IA. Corrigir o eyebrow do `:48` e separar a moldura de reel didático da moldura de filme.
3. **`ux-patterns/components-checklists.md`**: bloco "Detalhes de código web" com as lacunas da Vercel 1–5, `overscroll-behavior` e o zoom do iOS em campo < 16px.
4. **`design-direction`**: raio concêntrico geral, contorno de imagem, traço de ícone × peso, anel de 1px como substituto de borda, e reference lock com anti-média e o papel do token.
5. **Instalar `ext-emil-*`** (5 skills) em `scripts/install-external-skills.sh`, só depois do passo 1.
