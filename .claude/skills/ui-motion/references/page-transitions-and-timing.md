# Transições de página, duração e curvas

## Quanto tempo deve durar — Dfvja0XCyIi (@theglidestudio)
"Esta animação está um segundo longa demais." Velocidade é metade de como o motion é sentido.
- Demo na tela: um site "Example" cujo botão Menu abre um menu fullscreen (Work, Services, About, Journal, Contact), com uma régua de 0–3 s marcando "time to open the menu".
- **Lenta demais** → você espera o site "se exibir" (tela: menu abrindo em **2,4 s**).
- **Rápida demais** → você nunca vê de onde as coisas vieram (tela: **0,0–0,1 s**, o menu "pisca").
- Comparação lado a lado no fim: Too slow **2,4 s** · Too fast **0,1 s** · Right **0,7 s**.
- **Regra** (tela): **Press 0,16 s · Reveal 0,7 s · Scene 1,2 s** — press = o botão Menu reagindo; reveal = o menu abrindo; scene = a troca completa para a página "Work" (grid de cards). "Um press leva um piscar, um reveal menos de um segundo, uma cena completa pouco mais de um."
- "Bom motion nunca é algo que você espera. Acaba exatamente quando você o percebe."
- **Menu do site: ≤ 350 ms.** Os 0,7 s do reel ficam para o reveal do momento de vitrine; UI de trabalho fica ≤ 500 ms (comparativo 12/2026: oil, taste).

**Primeira tela: título primeiro — Dfy7ig_B-FL (@theglidestudio, rodada 3A).** "Uma página em branco por dois segundos parece uma hora." Renderize o título (e o CTA) já no primeiro paint e deixe o resto entrar em cascata (no exemplo, os cartões do calendário). Para o reveal desse resto use `--dur-reveal` (~700 ms) e stagger de 70–100 ms. Reforça o skeleton e o progresso psicológico de `loaders-and-refresh.md`.

**Texto de reel e logo** (mesmo estúdio): texto fica **no mínimo 1,2 s** na tela (= `--dur-scene`; ~0,2 s por palavra, 6 palavras ≥ 2 s, rodada 17 R7) e logo animado dura **~1 s**. Ver `motion-for-social-video.md`.

Outras durações das fontes: card expand 350 ms; success 470 ms; add to cart 500 ms; bell 760 ms; download icon 1,2 s; ícones 300–600 ms; checkout line 400 ms; map pin 200 ms para pousar.
Interação contínua (arrastar, scroll, pull) **não tem duração**: segue o dedo 1:1 (photo viewer) ou com resistência (35%), e só a soltura usa spring.

## Easing vs. spring
- **Ease-out** (rápido → devagar) é a curva padrão: entradas, expansões e saídas de UI. Card expand 350 ms (DfP6EoLBtgg mostra a curva contra a linear); modal 200–250 ms; tooltip, menu e popover 100–150 ms.
- **S-curve / ease-in-out** para coisas que vão de um estado a outro inteiro: card flip 180°, success tick, checkout line (curvas S nas telas).
- **Spring com overshoot** para respostas físicas: press (0,95 / 0,97 / 0,99 → 100% passando um pouco no microelemento), estrelas com pop, unlock (34% overshoot), números rolando.
- **Spring subamortecido (oscilante)** só para chamar atenção: sino ±24° assentando em 760 ms; map pin com 2 quiques.
- **Sem bounce na saída.** Overshoot só na entrada e proporcional à área (painel e tela ≤ 1–2%; badge e check até ~10%). A saída dura ~60% da entrada, com ease-out e sem cascata; ease-in só no que sai da tela inteira (comparativo 12/2026: transitions-polish, Modern, antd).
- iOS: damping 0.8 → **~1.5% de overshoot** (De4B0UxPXIk). Toasts: **stiffness 180, damping 20** (DXRpZTTMr9a).
- Linear: só para progresso mecânico ou loops (spinner). Movimento de UI linear "para seco como máquina" (o "sem" do reel: linear 300 ms).

## Card → página (shared element) — DfwhC1riuuO (@theglidestudio)
"Você toca num card. Para onde foi a página?" Um corte seco obriga a pessoa a se reencontrar.
Demo (loja de objetos — Orb, Halo, Column, Arc…): no "Tap. Cut." a página de produto simplesmente aparece (um retângulo tracejado marca onde o card estava). No "Don't cut. Carry." (slow motion) uma linha azul traça o caminho que o card percorre do grid até o topo da página.
1. **O card vira a página**: a imagem do card cresce até ser o hero da página de detalhe (o anel "Halo", card escuro no grid, vira o hero escuro da página de produto com "Add to bag").
2. **Voltar volta**: a página encolhe exatamente para a posição de origem no grid.
3. **Menus começam no botão**: o menu (popover escuro com Shop, New in, Journal, About) nasce do botão hambúrguer no canto superior direito e o fundo escurece.
"Nada simplesmente aparece. Tudo na tela veio de algum lugar."
Implementação: View Transitions API (`view-transition-name` igual no card e no hero) ou FLIP — ver `css-recipes.md`. Duração alvo: um reveal (~350–700 ms). Card→página (shared element/morph) **conta como o momento animado** da página; fade/slide padrão de navegação não conta (`scroll-and-screen-transitions.md` §5).

## Outros padrões de navegação
- **Side menu** (DfWjKQPhUbn): página encolhe para **86%** e desliza **150 px**; o menu fica embaixo — "push, don't cover".
- **Large title** (DfWjKQPhUbn): **34 → 18 px** ligado ao scroll, encolhe para a top bar em vez de sumir.
- **Dynamic Island** (Dflzxq5Bqfj): alertas crescem da pílula — morph, don't pop.
- **Troca de tela em dashboard** (Code & Chill, rodada 6): pílula ativa desliza na sidebar e o conteúdo troca com transição curta, sem tela em branco (detalhes em `micro-interactions.md` §13).
- **7 transições de página de site** (rodada 17, `Dg0tPH4Il5C`, @kopp, "7 that don't feel like AI slop"): (1) *bending
  images* — a página nova sobe por baixo e texto e imagens entram em coreografia; (2) *scribble* — uma linha de cor rabisca
  a tela inteira e, ao sair, revela a próxima; (3) *clip reveal* — a antiga sobe e a nova abre de uma caixa pequena até
  cobrir a tela; (4) *fade and sweep* — a antiga some, um gradiente escuro varre a tela e a nova aparece; (5) *color stack* —
  a antiga desce, encolhe e esmaece enquanto a nova sobe (a coreografia das duas é o efeito); (6) *diagonal clip reveal* com
  blur no título; (7) *logo cover* — uma capa sobe com o logo animado e revela a página. Todas são **expressivas: contam como
  o momento** da página e só cabem em site/portfólio (Vitrine) no perfil Médio ou Alto; em app de trabalho, fade/slide curto.
- **Interrupção** (De4B0UxPXIk): toda transição de painel/rota precisa poder reverter no meio (0 ms de espera vs 180 ms).

## Reduced motion
Com `prefers-reduced-motion: reduce`: substitua zoom/slide/shared element por crossfade ≤ 150 ms ou corte; remova parallax, bounce e oscilação; mantenha mudanças de estado visíveis (cor, ícone, texto) e progresso (complemento).

Regras da **Apple HIG (Accessibility, Reduce Motion)**, rodada 9A: (1) reduzir animações automáticas e repetitivas (zoom, scale, movimento periférico); (2) **apertar os springs** para reduzir o bounce; (3) a animação **segue o gesto** direto; (4) **evitar animar profundidade** (eixo z); (5) **trocar transições x/y/z por fade**; (6) **evitar entrar/sair de blur**. Carbon pede sempre uma versão reduzida/estática; Atlassian deixa motion desligado e instantâneo. No React com Motion, `<MotionConfig reducedMotion="user">` é obrigatório (o padrão é `"never"`). Código em `css-recipes.md` §13; comparação em `official-motion-guidelines.md`.

## Motion spec: medir uma referência antes de recriar (rodada 17; `reanimate`, MIT, modelo traduzido)

Quando o pedido é "faça igual a este site/vídeo", escreva a especificação antes de codar e mostre-a ao usuário:

```markdown
# <nome> — motion spec
Alvo: <url + seletor | arquivo + trecho>   Viewport: 1440×900   Fps: 25
Destino: <componente> (<stack>)
Fidelidade: de movimento (padrão: ±80 ms, mesma família de easing) | de pixel (só se pedido e se o conteúdo for nosso)

| # | elemento | propriedade | de → para | início ms | duração ms | easing | stagger | fonte do número |
| 1 | h1 | opacity | 0 → 1 | 200 | 700 | ease-out | – | frames #5–#22 |

Gatilho: load | entra na tela | hover | clique | ligado ao scroll | loop
Duração total / última mudança visível: …
```

- **Como medir pelos quadros**: início = primeiro quadro que muda ÷ fps; duração = (último − primeiro + 1) ÷ fps. Se na
  metade do tempo o elemento já andou mais da metade, é ease-out; menos de um quarto, ease-in; passou do fim e voltou,
  spring. Stagger = distância entre os quadros de início de irmãos.
- **Anote também o que não se move** e o que é fácil perder (fundo que esmaece, sombra que cresce, blur que limpa).
- Os números típicos que se encontram em sites (fade-up de 16–48 px, 500–800 ms, stagger 60–150 ms) servem para
  **reconhecer** o padrão, não para prescrever: ao implementar, valem os tokens desta skill (reveal discreto ≤ 8px e ≤ 400 ms).
- Nunca copie fontes, imagens e marca de outra empresa ("pixel-faithful" de terceiro): é questão de direito autoral.
