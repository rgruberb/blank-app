# Índice visual — website-ui

Esta skill **não tem imagens próprias**: aponta para as que já existem nas skills de tema. Caminhos relativos à pasta
da skill (`.claude/skills/website-ui/`). Só entra aqui o que é de **site, landing ou marca na web**; dashboards e telas
de app ficam nos índices de `desktop-app-ui` / `mobile-app-ui`.

Folhas de contato 4×3 (`<ID>.jpg`) têm 12 frames em ordem (esquerda → direita, cima → baixo); `<ID>_<n>.jpg` são
prints únicos, menores. **Imagens custam contexto:** abra 1–2, só para *ver* composição; os números já estão nas
references. Descrição completa de cada uma no `visual-index.md` da skill de origem.

## Direção, hero e landing (design-direction)

| Caminho | Autor | O que mostra | Quando abrir |
|---|---|---|---|
| `../design-direction/assets/visual-refs/Dfc-Q-0yy0W.jpg` | @diego.a.does | 3 landings SaaS: acento só no CTA/sublinhado (cream+ink→laranja, navy→hot pink, charcoal+sand→azul); headline sans + serif itálico | **Primeira escolha** para hero com acento só no botão |
| `../design-direction/assets/visual-refs/DfIaULMIRC-.jpg` | @niki.aroca | 3 heroes passo a passo base → base → acento (dark e light), CTA no acento | Mostrar como o acento entra num hero |
| `../design-direction/assets/visual-refs/DfKxflroHj3.jpg` | @niki.aroca | Heroes com display gigante, display condensado + serif itálico, acento num único botão; render 3D de vidro | Hero de marca/e-commerce com tipografia expressiva |
| `../design-direction/assets/visual-refs/DfSIP2iBuFI.jpg` | @thedzianis | Mesma landing "Relay" em 4 camadas: wireframe → identidade → luz + vidro → movimento | Explicar/implementar camadas no hero |
| `../design-direction/assets/visual-refs/Dd9nhiOyrZU.jpg` | @thearseniodev | Scroll do site "Relay" inteiro: hero, features, métricas, pricing $29/$89/$290 com slider, CTA final em card lime | Referência de **landing completa** seção a seção (pricing, CTA final) |
| `../design-direction/assets/visual-refs/DfVlIwHISSv.jpg` | @thearseniodev | Heroes com terceira camada como cor, luz ou objeto/cena (orbe 3D, blob, TV no gramado) | Escolher a "terceira camada" do hero |
| `../design-direction/assets/visual-refs/DfyFShTounu.jpg` | @theglidestudio | Mesmo texto em 2 layouts mobile (inseguro vs seguro), grid de colunas e faixas de espaçamento sobrepostos | Defender layout de confiança acima da dobra no mobile |
| `../design-direction/assets/visual-refs/DVg6uh7AV25_2.jpg` | @ramotion (Murf AI) | Hero sobre gradiente de marca, palavras do título em gradiente, abas, card com CTA rosa | Gradiente de marca aplicado de forma consistente |
| `../design-direction/assets/visual-refs/Dak9nkTFpYI_3.jpg` | @ramotion (Source) | Página de produto escura para devs: CTA laranja + link secundário, mono `//`, halftone | Página de produto/SaaS técnico |
| `../design-direction/assets/visual-refs/DYpD5C7zwx6_1.jpg` | @rish_designs | Seção escura "THE HERITAGE" (outline + sólido), Porsche 3D, navbar mínima com 1 CTA | Scroll-storytelling de produto, navbar mínima |
| `../design-direction/assets/visual-refs/DYpD5C7zwx6_2.jpg` | @rish_designs | Seção clara "PERFECTION" com o carro na frente do título (oclusão) | Alternância escuro/claro entre seções |
| `../design-direction/assets/visual-refs/DfKaOBqjUr4_2.jpg` | @craftwork.design | "Same brief, two pages": landing Fieldnote.ai feita sem referências × com fontes/ícones/fotos reais, lado a lado | Mostrar ao cliente/Claude por que referências reais mudam a landing |

(`DYpD5C7zwx6_1/_2` também existem em `../ui-motion/assets/visual-refs/`; são o mesmo print.)

## Marca, cor e tipo para o site (design-direction)

| Caminho | Autor | O que mostra | Quando abrir |
|---|---|---|---|
| `../design-direction/assets/visual-refs/Dak9nkTFpYI_1.jpg` | @ramotion (Source) | Paleta de marca em "pastas" com hex + RGB | Documentar a paleta do site/brand book |
| `../design-direction/assets/visual-refs/Dak9nkTFpYI_2.jpg` | @ramotion (Source) | Par Funnel Display (títulos) + Inter (corpo) | Display só em títulos do site |
| `../design-direction/assets/visual-refs/De_FtT3k-tT_1.jpg` | @gg.designhub | 60/30/10 em placas 3D | Explicar a proporção de cor da página |
| `../design-direction/assets/visual-refs/De_FtT3k-tT_3.jpg` | @gg.designhub | Sombra preta vs tingida (Y 8 · blur 16 · 8%) | Sombra de cards em site claro |
| `../design-direction/assets/visual-refs/DescJ2zTeSf_1.jpg` | @gfx.om | Os 12 pares de fontes renderizados | Escolher o par do site vendo as fontes |

## Motion de site (ui-motion)

| Caminho | Autor | O que mostra | Quando abrir |
|---|---|---|---|
| `../ui-motion/assets/visual-refs/Dfvja0XCyIi.jpg` | @theglidestudio | Site "Example" abrindo menu fullscreen com régua: 2,4 s lento, 0,1 s rápido, 0,7 s certo (o nosso menu hoje é ≤ 350 ms; 0,7 s só no reveal de vitrine); Press 0,16 / Reveal 0,7 / Scene 1,2 s | Duração de menu e reveal em site |
| `../ui-motion/assets/visual-refs/DfwhC1riuuO.jpg` | @theglidestudio | Loja (Orb, Halo…): "Tap. Cut." vs "Don't cut. Carry." card → página de produto; menu nascendo do hambúrguer | Transição vitrine → produto, menu da navbar |
| `../ui-motion/assets/visual-refs/Dff1uulGoxb_2.jpg` | @mobileeditingclub | Slide "/micro-interactions" com mockup de site de cosméticos | Os 5 padrões de motion de site e como pedir ao Claude |
| `../ui-motion/assets/visual-refs/De_J0aOl9SJ_1.jpg` | @noahelhadedy | Hero da Skiper UI: fumaça WebGL azul-ciano como único momento animado, título grande, comando + CTA | Hero com **um** momento animado (regra 1 por página) |
| `../ui-motion/assets/visual-refs/De_J0aOl9SJ_3.jpg` | @noahelhadedy | Landing da Animata: "Ship faster. Look better.", 2 CTAs (roxo + contorno), bento de métricas | Hero de produto dev + bento de prova social |
| `../ui-motion/assets/visual-refs/DfKaOBqjUr4_3.jpg` | @craftwork.design | Slide GSAP ScrollTrigger: site escuro com fita 3D em gradiente e headline "Effortlessly guiding your users from one section to another" | Site guiado por scroll (pin/scrub) |

## UX de site, loja e conteúdo (ux-patterns)

| Caminho | Autor | O que mostra | Quando abrir |
|---|---|---|---|
| `../ux-patterns/assets/visual-refs/Dd25eCoBJGr.jpg` | @motion_ui_interface | Leis parte 1: card de produto (Fitts), formulário 1:1 vs 1:3 (Proximity), planos $9/$19/$49 com 1 destaque (Von Restorff) | Pricing, CTA da página de produto, formulário |
| `../ux-patterns/assets/visual-refs/Dd4UtBDBsIS.jpg` | @motion_ui_interface | Leis parte 2: endereço 31 vs 16 teclas, telefone tolerante, peak-end | Checkout e tela de confirmação |
| `../ux-patterns/assets/visual-refs/Del7XTgsuwI.jpg` | @motion_ui_interface | Leis parte 4: carrossel 32% espiando, banner blindness, checkout 4 grupos vs 1, geleias 3% vs 30% | Carrossel, stepper de checkout, nº de planos/produtos |
| `../ux-patterns/assets/visual-refs/Ddy5RJOha1U.jpg` | @motion_ui_interface | Botão "Add to cart" em 6 upgrades com medidas anotadas | CTA de compra/página de produto |
| `../ux-patterns/assets/visual-refs/DfemaTCBncA.jpg` | @designmotionhq | Estados do botão: alvo 44px, loading com largura fixa, foco, disabled com motivo | Botão de pagar/enviar formulário |
| `../ux-patterns/assets/visual-refs/DdtzWoMhLtW.jpg` | @motion_ui_interface | 6 erros de paginação (total, espaço reservado, load more, URL, fim, back) | Listagem de loja e índice de blog |
| `../ux-patterns/assets/visual-refs/DfgcqeMBPCU.jpg` | @motion_ui_interface | Micro-interações em slow-mo, incluindo "Paid" com confetti (18 peças, pico 460ms) | Sucesso do checkout |
| `../ux-patterns/assets/visual-refs/DfPJo9UBJ7D.jpg` | @designmotionhq | Fonte default vs fonte do mundo do produto; `display=swap`; "installed locally" vs "fallback in prod" | Escolher e carregar a webfont do site |
| `../ux-patterns/assets/visual-refs/De_FtT3k-tT_2.jpg` | @gg.designhub | Major Third 16/20/25/31/39 como hierarquia (Body → Hero/H1) | Justificar a escala 1,25 em site |
| `../ux-patterns/assets/visual-refs/DfRucYFjrac_1.jpg` | @designmotionhq | Escada 12,8 → 48,83px × 1,25 vs tamanhos ad hoc | Montar os tokens de tipo do site |
| `../ux-patterns/assets/visual-refs/DfRucYFjrac_2.jpg` | @designmotionhq | Line-height caindo com o tamanho (1,5 → 1,1) | Headline com entrelinha de corpo "solta" |
| `../ux-patterns/assets/visual-refs/Dfby7sPgMPU.jpg` | @gustagoat.ai | 31 itens de performance (WebP, CDN, Brotli, lazy, SSR…) | Raramente: a lista está em `perceived-performance.md` |

**Total: 35 imagens** (17 de design-direction, 6 de ui-motion, 12 de ux-patterns). Nenhuma de `dashboard-ui`: o
`Dfct0mNvg3f` é admin de e-commerce (app, não loja) e fica com `desktop-app-ui`.

## Não abrir para site
`De9oszIIQ4V`, `Dfm0NTiIfyd` (fora do tema); `Dfa860wIQn4` (grids de identidade/embalagem, não web: abra só se o
pedido for marca); rampas `DfEmKLLFEDi_1`/`DfUnwyQGCTA_1` (paleta genérica; use `color-palettes.md`).
