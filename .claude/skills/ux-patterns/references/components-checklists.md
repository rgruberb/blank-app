# Checklists por componente

Cada item traz a regra, os números da fonte e o "antes → depois" que aparece nos frames.

---

## 1. Botão primário: 6 decisões (`Ddy5RJOha1U`, @motion_ui_interface)
O exemplo é sempre "Add to cart". As seis decisões não envolvem a cor.

| # | Decisão | Antes | Depois / regra |
|---|---|---|---|
| 1 | **Size** | 40px: o polegar erra, e padding fino parece descuido | **48px** de altura e **24px** de padding lateral. Mínimo **44px**, alvo 48 |
| 2 | **Label** | 14px, peso medium, afunda no fill; "OK"/"Submit" | **Semibold, sentence case** (sem CAPS); a fonte usa 17px, que cai fora da escala 1,2: use 16 ou 19 (`typography-and-touch.md` §2). **Verbo + objeto** ("Add to cart"). O label diz o que acontece em seguida |
| 3 | **Contrast** | Fill cinza chapado a **1.6:1** contra a página: sem borda, some | Fill com gradiente "satin", rim de 1px a **4:1**, label branco a **14:1**. Regra: **label ≥ 4.5:1, borda ≥ 3:1** |
| 4 | **Depth** | Fill chapado parece impresso, não clicável | Recessed track, borda superior iluminada, sombra **8px abaixo, 24 de blur**. "Light from above, shadow falls down" |
| 5 | **Detail** | Cantos vivos brigam com as letras redondas; label sem pista | Pill: **radius = altura ÷ 2** (24 para 48). **Um ícone** de 20px, a **10px** do label. Nunca 2 ícones |
| 6 | **Motion** | Estático | Hover: luz percorre o rim em **200ms**. Press: afunda **1px**. Spinner → check "Added ✓". **Latência** (prazo do sistema, não duração de animação): resposta visível em **≤ 100ms** e estado final ou spinner em **≤ 300ms**. A animação segue os tokens de `ui-motion` (feedback visual em 0 ms, press 160 ms) |

## 2. Botão: 6 regras (`DfemaTCBncA`, @designmotionhq)
Partes do botão: shadow, fill, border, label e focus ring. Exemplo: "Create workspace".
1. **Alvo: separe toque de mouse.** No **toque**, alvo ≥ 44px mesmo que o visual seja menor (o frame mostra 32px visual e 44px de área de toque); reforçado por `DfwojjrirKz` (@designmotionhq): 44pt iOS / 48dp Android, área por padding (20 + 12 + 12) e ~8px entre alvos. Com **mouse** (app desktop, painel denso): controle **32px** (compacto 28, confortável 36), área nunca < **24px**; 44px só na ação principal isolada e no site; escala ×1,25 com `@media not ((hover: hover) and (pointer: fine))` (`desktop-app-ui` §3; comparativo 12/2026: antd, shadcn, Spectrum). Detalhes em `typography-and-touch.md` §1.
2. **O label diz a ação**: "Create workspace", não "Submit".
3. **Um primário por tela**. Cancel fica como ghost, para o olho saber onde pousar.
4. **Loading**: mantenha a largura, troque o label por spinner e **ignore o segundo clique**. O frame mostra "Requests sent: 1".
5. **Focus ring sempre visível** para quem usa teclado. Nunca entregue `outline: none`.
6. **Disabled explica o porquê**, por exemplo "ⓘ Name your workspace first".

## 3. Telas de configurações: 6 falhas (`DdRneVWhBSY`)
Gancho do reel: "You flipped one toggle. It signed 24 colleagues out." Fechamento: "Settings are a surface. Design it."
| # | Falha | Correção |
|---|---|---|
| 1 | Sem botão de salvar e sem confirmação ("they flip it and hope") | Estado "Saved" visível na linha, **ou** save explícito com linhas "dirty" marcadas |
| 2 | Preferência pessoal e switch da empresa inteira com a mesma aparência ("Require 2FA" vs "Weekly digest email") | **Escopo em cada linha**: pessoal, workspace ou todos. "Put the scope on the row." **É o erro mais caro** |
| 3 | 60 settings numa lista plana, sem busca | Filtro, seções reais e link direto para cada linha |
| 4 | Label sem explicação ("Four labels. Four guesses.") | Uma linha sob o label dizendo a consequência, nos termos do usuário |
| 5 | Nada marca o que foi alterado ("Which three did you touch?") | Marcar o que está fora do default e oferecer reset por linha em 1 toque. "Mark it. Let them reset it." |
| 6 | Só vale depois de restart e não avisa ("Not broken. Just pending.") | Dizer **antes do flip** quando vale: agora, no próximo sign-in ou após restart |

## 4. Paginação: 6 erros (`DdtzWoMhLtW`)
Gancho: "You scrolled 400 rows… you hit back. Row one." Fechamento: "Pagination is navigation."
1. **Mostre o total**: "Page 3 of 48 · 1,187 results", não três pontinhos e um chevron.
2. **Reserve o espaço**: 2 linhas carregando acima empurram tudo **68px** e o toque cai no item errado. Use altura fixa ou skeleton.
3. **O footer precisa ser alcançável**: infinite scroll enterra contato, termos e suporte. Use "Load more, then stop".
4. **Página na URL**: `?page=3&sort=price` sobrevive a refresh e pode ser compartilhada. Estado de componente não.
5. **Diga quando acabou**: "End of results — 1,187 shown". Um spinner eterno parece quebrado; terminado e quebrado ficam idênticos.
6. **Back é back**: restaure o scroll offset e marque a linha tocada. O frame mostra "400 rows restored on back".

## 5. Chat: 6 decisões (`DerGbJAhUTm`)
| # | Decisão | Números / regra |
|---|---|---|
| 1 | Alignment | Suas mensagens à direita, as deles à esquerda. O lado diz quem falou, sem precisar ler nomes |
| 2 | Grouping | **4px** dentro de uma sequência do mesmo remetente, **18px** entre pessoas (antes eram 14px uniformes). **1 avatar por sequência**. 5 bolhas viram 3 turnos |
| 3 | Colour | Suas bolhas e o botão de enviar levam o accent, com texto escuro a **8.3:1** |
| 4 | Timestamps | 5 mensagens em 2 minutos com 5 timestamps viram **1 divisor** no início ("stamp the gap") |
| 5 | Status | "Online" no header e "Read" **só sob a sua última mensagem** |
| 6 | Motion | Typing dots; mensagens novas deslizam em **240ms**; a sua sobe da caixa de texto e muda de sent para read |

## 6. Command palette ⌘K: 6 decisões (`DeUr5-AhdvQ`)
1. **Hierarchy**: antes, input e resultados tinham todos 18px. Depois, input de **44 → 68px** com texto de **26px** e detalhes em **14px**. O input é a coisa mais "alta" da tela.
2. **Grouping**: em vez de 1 lista misturada, **3 grupos** (Actions, Pages, Recent) com ícone por tipo (24px no frame).
3. **Match**: destaque as letras digitadas ("inv" em "New **inv**oice"). "Every row says why it's here."
4. **Focus**: painel elevado com sombra e **primeiro resultado já selecionado**, para que Enter funcione.
5. **Shortcuts**: `⌘N` na própria linha e `↑↓ ↵ esc` no footer. "Clicks teach the keys."
6. **Motion**: abre em **150ms**, refiltra a cada tecla, as setas deslizam a seleção, Enter mostra spinner e depois abre.

## 7. Toolbar lotada (`DfreUkyBNQg`, Hick's law)
Gancho: "Find the crop tool. Found it yet?" Uma barra de 12 ícones parece lenta.
1. Mantenha os **3 a 5** tools de uso diário. "Count what they tap, not what you shipped."
2. **Um** action com accent; o resto fica quieto.
3. **Uma palavra sob cada ícone** (Crop, Adjust, Filters, Erase, More). "Glance, don't guess."
4. Tools raros atrás de **More** (Rotate, Flip, Stickers, Light), a um toque de distância.
5. Agrupe o resto **por tarefa** ("Edit, then Adjust"). Dois grupos curtos são lidos mais rápido que uma fila longa.
6. Exceção para experts: dê **atalhos** de teclado.

## 8. Micro-interações em slow-mo (vídeo de `DfgcqeMBPCU`)
O áudio e os frames deste reel mostram "More smooth details, in slow-mo (part 6)". A legenda fala de dark patterns (veja `dark-patterns.md`). Valores exibidos nos frames:
- **Bottom sheet**: segue o dedo e faz snap em **146px** com **overshoot de 7px**; a página escurece.
- **Tooltip**: cresce da seta, com `transform-origin` na seta. O reel mostra 50% → 100%; a regra atual é a pré-escala **0,98 → 1** (abaixo de 0,9 vira zoom), ver `ui-motion` → `micro-interactions.md` §23 e "Overlays acessíveis" abaixo.
- **Typing dots**: 3 pontos em onda, **100ms** de defasagem; depois a bolha se abre na mensagem.
- **Toast**: entra subindo **64px**; o anterior recua para **92%** e forma uma pilha.
- **File drop**: o arquivo sobe a **110%**, a zona brilha e ele pousa a **55%**.
- **Payment**: "Pay" vira check "Paid" e solta confetti de **18 peças, com pico em 460ms**, caindo com gravidade.

**Tooltip de arraste com o resultado antes de soltar** (`Dfr4RMBlaPH`, @felvrabr, rodada 7, grade de reservas "Maren"): ao esticar uma reserva no calendário tipo Gantt aparece **"Drag to extend · 4 nights · 29 Dec → 2 Jan · $4,280"**. Barras com cor por estado (terracota = Booked, teal = New). Regra: durante qualquer arraste que muda valor (reserva, intervalo de datas, slider de preço), mostre em tempo real **o que vai acontecer** (quantidade, intervalo, total), não só a posição. **(complemento)**: o tooltip segue o ponteiro sem atraso (Doherty), usa dígitos tabulares, some no drop e o valor final aparece no card; com teclado, a mesma informação vai num `aria-live`. Motion do arraste em `ui-motion` (`micro-interactions.md` §10).

## 9. Tela de decisão: "desenhe para o momento" (`DXeeUP7FKGs`, @rish_designs via @ultimateuiux)
App de trading "Markets" (lista de ativos + detalhe com candles). A tese da legenda, resumida: a tela não foi feita para *parecer* app de trading, e sim para o instante em que a pessoa decide comprar, vender ou esperar. Bom UX é tirar atrito entre intenção, decisão e ação, não somar features.
1. **Responda na hora o que importa agora**: o que está se mexendo ("Today's Movers"), o preço e a variação. Nada de mostrar tudo.
2. **Sinais imediatos + contexto mínimo**: variação sempre com **sinal (+/−) e cor**, em pílula.
3. **Camada de ajuda para reduzir dúvida, não para enfeitar**: card "AI Report" com veredito curto ("BEARISH"), 2–3 frases e link "View Full Analysis →".
4. **As duas ações da decisão com o mesmo peso**, lado a lado, fixas no rodapé (zona do polegar): Sell vermelho e Buy no accent.
5. **Um accent só** para estado ativo: aba, período (1D) e CTA positivo.
- **Divergência registrada**: §2 diz "um primário por tela". Aqui há **dois** botões de mesmo peso. Leitura **(complemento)**: quando a decisão é entre duas ações opostas e igualmente legítimas (comprar/vender, aceitar/recusar uma oferta), ambas são primárias; a regra de um primário vale para ação principal vs secundária/cancelar. Ação destrutiva continua com cor de alerta.
- Visual: `DXeeUP7FKGs_1.jpg`.

## 10. Fluxo de pedido/serviço (`DX_bA4rCWf0`, @ui.pixel; design de @oshioke.ui, app de lavanderia)
1. **Progresso do pedido em 4 etapas nomeadas** (Picked → Washing → Out for delivery → Delivered), **a mesma barra na home e no detalhe**. Liga com Uniform connectedness e Goal gradient (`ux-laws.md`).
2. **Rodapé fixo com total + botão primário**: "Delivery Fee $5 / Estimated Total $21" + "Schedule A Collection". A pessoa vê o custo no momento de decidir.
3. **Revisão antes de pagar**: itens, horários, endereço e subtotal, e o botão diz o valor ("PAY NOW $…"). Atenção: no exemplo o botão diz $43 e o subtotal $26. **Confira que o valor do botão bate com o total**.
4. **Pedido ativo com status em selo** ("On Process") + mapa da rota + ação de cancelar visível.
5. **Tab bar com botão central circular** para a ação principal. **Divergência**: Serial position (`ux-laws.md`, parte 2) manda a ação-chave para o início ou o fim, não para o meio. O botão central funciona porque é **visualmente distinto** (Von Restorff), não pela posição **(complemento)**.
- Outra referência (`DVv7OOECewR`, @ui.pixel, app "WayLoo"): tab bar flutuante em pílula com a aba ativa no accent; o accent fica reservado a botões, selos e estado ativo.

## 11. Home redesenhada: antes/depois (`DfzgxEKlx8z`, @dailywebdesign; por @ui.abraham, app imobiliário)
- Paleta mista (coral, laranja, azul-lilás) → **um azul** com neutros.
- **Não abra a home com estado vazio** ("No properties found" na primeira dobra). Mostre conteúdo útil: cartões com foto grande, preço, selo e nota.
- Filtros em pílula com **um estado ativo cheio**, em vez de 4 cores de contorno.
- Banner com ilustração e **um CTA claro** no lugar de bloco de gradiente com texto longo.

## 12. Checklists de pesquisa NN/g (rodada 9B; detalhes e fontes em `nng-research.md`)
**Onboarding**
- [ ] Sem tour/deck instrucional se o app não precisa de dados para começar; prefira dica em contexto e empty state que ensina.
- [ ] Se houver deck: "Skip" visível, poucos cards, 1 conceito por card; tema/cores fora do onboarding.

**Navegação**
- [ ] Tab bar mobile com **3–5 destinos** (NN/g: teto 4–5; vale `mobile-app-ui` §3), ícone + rótulo, sempre visível; sem "More".
- [ ] Tabs internas: rótulo de 1–2 palavras, **≥ 2 indicadores de seleção**, um nível; no mobile, acordeão para conteúdo longo.

**Empty state**
- [ ] Diz o estado do sistema, ensina a função e oferece **um botão** para a 1ª tarefa. Nunca "Sem registros" durante o carregamento.

**Formulário**
- [ ] Coluna única; **rótulo fora do campo** (placeholder nunca é o rótulo); "(opcional)" marcado.
- [ ] Validação inline **depois de concluir o campo** (blur), erro ao lado do campo com cor + ícone; sem tooltip de erro; ajuda extra após 3 erros.
- [ ] Botão de enviar embaixo dos campos ou fixo no rodapé, nunca no topo.

**Dashboard** (divergência com `dashboard-ui` em `nng-research.md` §6)
- [ ] Valores em barras/linhas; pizza/donut/gauge só como moldura de **um** número com meta, com o número escrito.
- [ ] Cor nunca é o único sinal (rótulo, forma, posição).

**Confiança e permissões**
- [ ] Valor entregue antes de pedir login, dados pessoais, pagamento ou conta conectada (5 níveis de compromisso).
- [ ] Permissão pedida **no contexto**, com "para que você possa [benefício]" (+12% de aceite com motivo) e caminho de volta às configurações se negada.

**Métricas**
- [ ] App de consumo → HEART; ferramenta de trabalho/painel → **CASTLE** (carga cognitiva, recursos avançados, satisfação, eficiência, aprendizado, erros).

## 13. Padrões da rodada 10A (Instagram, 27/11/2026; 1 frame + legenda por post)

### 13.1 Accordion: escolha pelo conteúdo (`DgLUGlUORly`, @ale.uiux, "6 ways to show more on tap")
| Tipo | Quando |
|---|---|
| Chevron | FAQ simples |
| Cards expansíveis | o item aberto precisa de prévia (viagem, produto); "o aberto sobe com uma prévia" |
| Aninhado | configurações em grupos |
| Etapas | checkout dividido em Envio → Pagamento → Revisão |
| Read more | artigo longo |
| Horizontal | galeria |
(complemento) Botão do cabeçalho com `aria-expanded`; abrir um não fecha os outros, salvo em etapas; animação de altura com `ext-transitions-dev` ("accordion").

### 13.2 Header fixo que come a tela (`DgCe3izzZVP`, @theglidestudio, "Half the screen is a header")
"Devolva a página ao leitor": no frame, o header de um site de notícias ocupava **50%** da altura do celular; correção 1 = **encolher**. As outras 2 correções não foram vistas. Reforça o header sticky ≤ 64–72px de `website-ui` §5 (complemento) e o large title que encolhe 34 → 18 de `mobile-app-ui`.

### 13.3 Arrastar para reordenar (`DgM5twdsInO`, @theglidestudio)
"Nada diz que elas se movem, então ninguém tenta": **alça visível**, **linha erguida** ao pegar, **espaço aberto** onde vai cair. Valores: `ui-motion` → `micro-interactions.md` §16.

### 13.4 Permissão de notificação (`DgDlMjfhNhc`, @theglidestudio, "Earn the yes before you ask")
Frame: "1. Wait until it matters" (app de plantas). Mesma regra do NN/g (§12 e `nng-research.md` §9): **peça no contexto, depois de entregar valor**, nunca na primeira abertura.

### 13.5 Número grande em 375 px (`Deq_kvJBI3g`, @designmotionhq, "On a 375px phone, five things break")
Fix 2 "Big numbers": **uma linha, tamanho com teto** — `white-space: nowrap; font-variant-numeric: tabular-nums; font-size` até **~30px** no celular (antes: €5.3M quebrado em 48px). Print: `dashboard-ui/assets/visual-refs/Deq_kvJBI3g_1.jpg`; CSS em `ui-motion` → `css-recipes.md` §14. Os outros 4 fixes não foram vistos.

### 13.6 Cinco "fixes" antes de recomeçar do zero (`DgOzQOLk5m9`, @gg.designhub)
(1) hierarquia: o mais importante maior, apoio discreto, ordem de leitura clara; (2) simplificar: tirar o não essencial, dar respiro, **uma** mensagem; (3) tipografia: entrelinha, 45–75 caracteres, contraste título × corpo; (4) remover o que não pertence (formas decorativas, informação repetida); (5) alinhamento e contraste: **uma grade**, texto com contraste forte, conferir no tamanho real de visualização. Reforço de @wejustclick.me (`Dft07xmDJkm`): contraste de cor, tamanho e peso cria foco; poucas cores e **uma lidera**. Prompts de auditoria equivalentes para o Claude: `design-direction` → `claude-web-design-workflow.md`.

## 14. Rodada 12 (01/12/2026; relatório em `docs/achados/rodada-12.md`)
- **Ação principal × secundária** (`DgQUXO3JFKJ`, @falandocomdaniel): a principal é **preenchida, maior e no ponto do
  clique** (salvar, confirmar, comprar); a secundária (cancelar, voltar) tem **a mesma altura, é mais estreita e fica ao
  lado**. Vermelho de alerta não faz um botão ser o principal: "Cancelar" em vermelho parece a ação mais importante.
  Reforça o §1 e o §2 ("um primário por tela").
- **10 dicas de site** (`DgWIRkYtR2T`): botão principal sempre no mesmo lugar; rótulo acima do campo; erro diz como
  corrigir; preservar a posição de rolagem ao voltar; mostrar progresso; estado selecionado visível; ação destrutiva
  separada; empty state que ensina; botão desabilitado explica o porquê; linha legível (`--measure`).
- **Abas roláveis acessíveis** (`DgX5GxIFg6V`, @ariakitjs): máscara de **fade nas bordas** indica que há mais; o fade
  cresce conforme rola; **botões de seta só para mouse**; o botão espera o ponteiro; o **anel de foco fica fora do fade**
  (`scroll-padding-inline` no scroller, não padding na linha). Tudo em CSS (`mask`, scroll-driven animations) + pouco JS.
- **Unidades CSS** (`DfuZApgB38D`): **rem** para fonte (respeita o tamanho que a pessoa escolheu no navegador; px ignora);
  % para largura de layout; px para borda e sombra; vw para seção de tela cheia; em para padding de botão. Evite em
  aninhado em fonte: 16 × 1,5 × 1,5 × 1,5 = 54px.
- **Squircle × raio comum** (`DgQQryFoVfl`): o `border-radius` cola uma reta num quarto de círculo (a curvatura muda de
  repente); o squircle suaviza essa passagem. Use em ícone de app e cards grandes quando o canto aparece muito
  (CSS `corner-shape: squircle` onde houver suporte; senão, SVG).
- **Onboarding por convite e dicas em sequência** (`DgX7LReu6JN`): convite com 3 formas de entrar; tooltips numerados
  "n de 3" sobre as ações rápidas da home. Restante do vídeo é falado e não foi verificado.

## 15. Rodada 17 (14/12/2026; salvos do Instagram, relatório em `docs/achados/rodada-17.md`)
Itens marcados **(validar)** divergem de uma regra nossa e ficam fora do checklist até a decisão (lista no relatório).

### 15.1 Divisores: menos linhas (`Dgsz_x1Bd42`, @designmotionhq, "Your settings page has a dozen borders. It needs one.")
1. **Espaço, não linha**: entre grupos, o espaço separa (o frame marca "gap 8px + 1px line" como o erro).
2. **Fundo, não borda**: o grupo vira um bloco com fundo levemente diferente, sem contorno.
3. **Um divisor por nível**: nunca caixa com borda + linha entre itens + linha embaixo.
4. **Divisor recuado até o texto** (começa onde o rótulo começa, não na borda do card).
5. **Tabela: só linhas horizontais**; nada de linhas verticais entre colunas (o alinhamento separa).
6. **Borda significa estado**: contorno aparece em foco e seleção, não para enfeitar.
7. **Input mantém a borda, a 3:1** (no frame, um campo a 1,2:1 "looks like text").
8. **Divisor decorativo a 6–8% de opacidade** (aplicado, C2): o 3:1 vale só para a borda que identifica o componente (input, botão contornado, foco), como na WCAG 1.4.11. Linha entre itens não precisa de 3:1.

### 15.2 Interface chapada demais (`Dgk8e0QR-9j`, @teseria.dev, "Tested, episode 4: flat buttons")
Duas telas de cobrança iguais; na "AI slop", nada parece tocável. NN/g mediu **22% mais tempo** em páginas com sinais
fracos de clique ("Flat UI Elements Attract Less Attention and Cause Uncertainty"); numa loja, **9 de 24** pessoas não
viram o link chapado. Três correções: (1) **preencher o botão principal** (o "Upgrade" contornado parecia secundário);
(2) **ação em texto parece ação**: "Change", "Edit", "Download" e "Manage seats" sublinhados ou na cor de link, não no
cinza do texto; (3) **marcar a aba ativa** (sublinhado + peso). O vídeo lembra que esconder o sinal de clique às vezes é
proposital, para enterrar "Recusar" (dark pattern, `dark-patterns.md`). Reforça §1, §2 e as tabs com ≥ 2 indicadores (§12).

### 15.3 Muitas ações por linha de tabela (`DggE2EKtjI0`, @ux_movement, "How to fit 8 action buttons in a table row")
Antes: 8 botões preenchidos com rótulo em cada linha empurram Pedido, Cliente e E-mail para fora da tela. Correções:
(1) **ícones conhecidos** no lugar do rótulo (ver, excluir, editar); (2) **3 primárias visíveis + as outras 5 no menu
`⋯`**; (3) **tooltip com o nome** em cada ícone. Complementa `desktop-app-ui` §4 (ações em `⋯` + hover): com até 3
ações frequentes, deixe-as visíveis na linha; o tooltip não substitui o nome no toque (overlays: "nunca no toque").

### 15.4 Dez dicas de loja (`Dg5dwfkizu0`, @theecommguy, "10 design tips for better UX and UI")
1. **Barra de compra fixa** na página de produto (preço + botão acompanham a rolagem; `position: sticky; bottom: 0`).
2. **Um botão principal** por tela (§2).
3. **Total real antes do checkout**: subtotal, frete e imposto já no carrinho; o botão mostra o valor ("Checkout · $75.70").
4. **Prévia ao vivo** da personalização (gravação, cor): muda enquanto digita, sem "Salvar e ver".
5. **Busca que perdoa erro de digitação**: "sneekers" acha "sneakers" (busca aproximada, Fuse.js com `threshold` ~0,4);
   zero resultado nunca é beco sem saída.
6. **Ícone com rótulo** na navegação ("Saved", não só o coração).
7. **Validação inline** (no blur, §12).
8. **Endereço autocompletado** (no Brasil, CEP primeiro: `website-ui` → `website-patterns.md` §9).
9. **Padrões inteligentes**: país pelo idioma, quantidade 1. O padrão **nunca** é a opção mais cara ou a recorrente
   escondida (no vídeo, "Monthly" pré-selecionado com selo "Recommended" é o limite: com o preço claro e "One-time" ao
   lado; sem isso vira dark pattern, `dark-patterns.md` §A).
10. **Vistos recentemente** na busca e na home (os últimos ~8, em `localStorage`).

### 15.5 Espaçamento em 5 regras (`Dgig3Y7J2PI`, @ale.uiux, "UI spacing guide")
Reforça §6 de `typography-and-touch.md`: uma escala (8, 16, 24); **8px dentro do grupo, 24px entre grupos**; **uma
margem**, tudo começa na mesma linha; **padding igual nos 4 lados do card**; botões de **48px** com **8px** entre eles.
"Same content, same colours, only the spacing changed."

### 15.6 Seis regras de layout (`DgjYkyOk2Vz`, @gg.designhub, "6 design rules that make any layout look expensive")
Hierarquia em 3 níveis (primário, secundário, apoio: "if everything shouts, nothing gets heard"); contraste forte
(escuro × claro, peso, tamanho); tudo encaixa numa grade e respeita as bordas; **8px = relacionado, 48px = nova
seção**; espaço vazio é luxo; repetir as regras (uma fonte, uma paleta, a mesma grade) em todas as peças. Reforça §13.6.

### 15.7 Cinco erros de tipografia (`DgiTwf_CIo4`, @wejustclick.me)
Até **2 fontes**; par = título forte + texto simples; **uma coisa se destaca**; misturar pesos (o slide 04 não foi
visto). "Bold + light" (aplicado, C3): **Light (300) só em texto ≥ 24px** (título ou número grande); corpo e rótulo continuam ≥ 400, e Thin/Ultralight seguem fora.

## 16. Detalhes de código web (rodada 17; `web-design-guidelines` da Vercel, `better-ui` e `mobile-native`, MIT, trechos traduzidos)

Só o que ainda não estava nas nossas skills. A Vercel pede Title Case e "&" em inglês; aqui vale sentence case (R5).

**Microtipografia**
- [ ] Reticências com `…` (não `...`); aspas curvas “ ” (não `"`).
- [ ] Espaço fixo entre número e unidade e em atalho: `10&nbsp;MB`, `R$&nbsp;120`, `⌘&nbsp;K`; também dentro de nome de marca.
- [ ] Estado de carregamento termina com `…`: "Carregando…", "Salvando…".

**Motion em CSS**
- [ ] Nunca `transition: all`: liste as propriedades (`transition: transform 160ms, opacity 160ms`).
- [ ] SVG: transform no `<g>` com `transform-box: fill-box; transform-origin: center`.
- [ ] Loop decorativo mudo para sob `prefers-reduced-motion`.

**Texto longo**
- [ ] Filho de flex com texto que trunca precisa de `min-width: 0` (`min-w-0`); use `truncate`, `line-clamp-*` ou `break-words`.
- [ ] Título com `text-wrap: balance` (ou `pretty` no parágrafo) para não deixar palavra sozinha na última linha.

**Toque e overlay**
- [ ] `overscroll-behavior: contain` em modal, drawer, sheet e menu roláveis (a página de trás não rola junto).
- [ ] `touch-action: manipulation` nos controles; `-webkit-tap-highlight-color: transparent` só onde o controle já desenha o próprio press.
- [ ] Campo com fonte **≥ 16px** no celular: o Safari do iOS dá zoom em input/select/textarea abaixo disso e não volta. Nunca
      `maximum-scale=1` no viewport (bloqueia o zoom de quem precisa). Se o desktop usa campo menor, suba para 16px só em
      `@media (pointer: coarse)`.
- [ ] Durante arrasto: sem seleção de texto e `inert` no que está sendo arrastado; gesto (swipe, pinça) tem alternativa por toque e teclado.

**Tema escuro nativo**
- [ ] `color-scheme: dark` no `<html>` do tema escuro (barra de rolagem e inputs nativos seguem o tema).
- [ ] `<meta name="theme-color">` igual ao fundo da página.
- [ ] `<select>` nativo com `background-color` e `color` explícitos (o Windows em modo escuro erra sem isso).

**Idioma e formato**
- [ ] Datas com `Intl.DateTimeFormat('pt-BR', …)` e valores com `Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })`; nunca formato montado à mão.
- [ ] Idioma pelo navegador (`navigator.languages`), não por IP.
- [ ] `translate="no"` em nome de marca, código e identificador (a tradução automática estraga).

**Hidratação (React/Next)**
- [ ] Input com `value` tem `onChange` (ou use `defaultValue`); data e hora renderizadas no cliente não divergem do servidor;
      `suppressHydrationWarning` só onde não há outra saída.

## WCAG 2.2 AA
A régua das skills é **WCAG 2.2 AA**. Os critérios novos da 2.2, cada um com um teste rápido (comparativo 12/2026:
ui-ux-pro-max, plugin87). Contraste e alvo de 24px já estão em `typography-and-touch.md`; anel de foco na seção
"Anel de foco e camadas de estado" abaixo.

| Critério | Regra | Teste |
|---|---|---|
| **2.4.11 Foco não encoberto** | Header fixo, banner de cookie, chat flutuante e overlay não escondem o controle focado. `scroll-padding-top` com a altura do header fixo | Tab pela página inteira com o header fixo e o banner abertos: o anel aparece sempre |
| **2.5.7 Arrastar** | Todo arraste feito pelo autor tem alternativa de **um ponteiro e de teclado**: setas, "Mover para cima/baixo" no menu da linha, `select` | Reordenar, mover card e ajustar slider sem arrastar |
| **2.5.8 Tamanho do alvo** | Piso de **24px** (meta 44) | `typography-and-touch.md` §1 |
| **3.2.6 Ajuda consistente** | Ajuda, contato ou chat ficam **no mesmo lugar** em todas as telas do fluxo | Percorrer o fluxo e conferir a posição do link de ajuda |
| **3.3.7 Não pedir de novo** | O que a pessoa já informou no mesmo processo vem preenchido ou selecionável ("Mesmo endereço da entrega") | Passar do checkout ao pagamento sem digitar nada duas vezes |
| **3.3.8 Login acessível** | Colar liberado, gerenciador de senha funcionando (`autocomplete` certo), **passkey** ou link por e-mail, botão "Mostrar senha", sem CAPTCHA de quebra-cabeça | Entrar colando a senha do gerenciador e usando passkey |

Arraste com alternativa deixa de ser complemento: é critério AA. Login e formulário: veja também "Formulário depois do
erro" (colar e formato tolerante).

## Overlays acessíveis
Tooltip, modal/sheet e diálogo destrutivo (comparativo 12/2026: Radix, plugin87, shadcn, antd, oil). O motion de
entrada (pré-escala, distância, origem) está em `ui-motion` → `micro-interactions.md` §23.

**Tooltip**
- [ ] Atraso de **700 ms** no primeiro; o vizinho abre **sem atraso** enquanto a janela de **300 ms** está aberta
  (Radix). Em ícone sem rótulo pode ser **300–500 ms**.
- [ ] Animação **≤ 100–150 ms** (`--dur-overlay`); saída imediata, **≤ 50 ms**.
- [ ] Abre no foco **por teclado** (não no foco por clique); fecha no blur, no clique, ao rolar e com **Esc**.
- [ ] O mouse pode passar por cima do tooltip sem ele sumir (WCAG 1.4.13: dispensável, "hoverable", persistente).
- [ ] **Nunca no toque**: no mobile use rótulo visível.
- [ ] Nada interativo nem essencial dentro; se precisa de link ou botão, é **popover**. `aria-describedby` no gatilho;
  largura máx. **~240px**.

**Modal e sheet com fundo**
- [ ] Foco **preso** dentro; o resto da página `inert` (ou `aria-hidden`); scroll do fundo **travado**.
- [ ] Foco inicial no primeiro elemento tabulável, ignorando links.
- [ ] **Esc fecha** e o foco **volta ao gatilho** (guarde o `lastTrigger`; nunca deixe o foco cair no `body`).
- [ ] **Título obrigatório**, ligado por `aria-labelledby`.
- [ ] Feche por `transitionend` ou máquina de estados, não por `setTimeout` com a duração da animação.
- [ ] Um primitivo de modal reutilizado no app todo, não um por tela.

**Diálogo destrutivo**
- [ ] `role="alertdialog"`, com **foco inicial em Cancelar**; nunca foque o botão destrutivo.
- [ ] **Clique fora não fecha**; Esc equivale a Cancelar.
- [ ] O destrutivo tem variante própria, com **a mesma cor de perigo em todo lugar** (gatilho e diálogo); nunca a cor do
  primário. "Excluir" azul é bug.
- [ ] Irreversível de alto impacto (apagar workspace): pedir para **digitar o nome**. Se a ação é reversível, prefira
  "Desfazer" no toast a confirmar antes.

## Anel de foco e camadas de estado
**Anel de foco** (comparativo 12/2026: Material 3, Spectrum S2, plugin87)
- [ ] Espessura **2–3px** (Spectrum 2, Material 3), **offset 2px**, contraste **≥ 3:1** com o fundo adjacente.
- [ ] Só em `:focus-visible`: aparece no teclado, não no clique. Continua igual com reduced motion.
- [ ] Nunca `outline: none` sem substituto.
- [ ] Header fixo não cobre o foco: `scroll-padding-top` com a altura do header (2.4.11). Em scroller horizontal,
  `scroll-padding-inline` (§14, abas roláveis).

```css
:focus-visible { outline: 2px solid var(--focus); outline-offset: 2px; } /* --focus com ≥ 3:1 sobre o fundo */
html { scroll-padding-top: var(--header-h); }
```

**Camadas de estado** (Material 3, `_md-sys-state.scss`): a cor do conteúdo sobre a superfície, com esta opacidade. O
mesmo token em toda a UI.

| Estado | Camada | Junto com |
|---|---|---|
| Hover | **8%** | só com `@media (hover: hover) and (pointer: fine)` |
| Focus | **10%** | + anel de foco |
| Pressed | **10%** | + press graduado (`ui-motion`) |
| Drag | **16%** | + lift **105%** |
| Disabled | **38%** no conteúdo | + o porquê (§2, regra 6) |

Atenção: a versão antiga do M3 usava 12% em focus e pressed; hoje são **10%**. Estado nunca só pela cor de fundo: o anel
e o texto também mudam.

## Formulário depois do erro
Complementa o checklist de formulário do §12 (validação no blur, erro ao lado do campo). Fonte: comparativo 12/2026,
ui-ux-pro-max (`keep-input-on-error`, `error-summary`, `forgiving-formats`, `allow-paste`).
- [ ] Ao enviar com erro, um **resumo focável no topo** ("2 campos precisam de correção") com **link para cada campo**,
  e o foco vai para ele.
- [ ] **Manter tudo o que foi digitado**: nunca limpar nem resetar o formulário depois do erro.
- [ ] **Formato tolerante**: ignorar espaços, pontos, traços, barras e parênteses em número e código. Aceitar **CPF**
  (`123.456.789-09` ou `12345678909`), **CNPJ** (`12.345.678/0001-95` ou `12345678000195`), **CEP** (`01310-100` ou
  `01310100`) e **telefone** (`(11) 91234-5678`, `11 912345678` ou `+55 11 91234-5678`) **com ou sem pontuação**.
  Normalize ao salvar e formate ao exibir (Postel, `ux-laws.md`). Máscara não pode rejeitar o que foi colado.
- [ ] **Nunca bloquear colar**: senha, confirmação de e-mail, código de verificação, chave e código Pix.
- [ ] Avisar antes de sair com alterações não salvas.
- [ ] O erro diz **como corrigir** ("Use 8 dígitos do CEP"), sem culpar a pessoa.
