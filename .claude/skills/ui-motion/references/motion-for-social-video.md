# Motion para reel, vídeo de produto e logo

Regras para motion **fora do app**: texto em reel, vídeo de produto/demo de site, logo animado e carrossel educativo. Fontes: @theglidestudio (rodada 3A), @rish_designs, @roman.knox via @ultimateuiux e @ramotion (3B), @uidesignpatterns (3C), @mobileeditingclub (1), @noahelhadedy e @craftwork.design (5) e Code & Chill (6). Inferências estão marcadas **(complemento)**. A parte de marca (escolher personalidade, paleta, logo estático) fica na skill `design-direction`; aqui fica só o movimento.

---

## 1. Texto em reel (`DfxpIbfP-SB`, @theglidestudio)
"Você tem um segundo para ler isto." A maior parte do texto de reel some antes de a pessoa terminar.
1. **No máximo 6 palavras por tela, em tamanho grande.**
2. **Segure ~0,2 s por palavra, com piso de 1,2 s**: até ~5 palavras, 1,2 s ("uma respiração inteira"); 6 palavras, **2 s ou mais** (rodada 17, R7: cinetic dá 2,5 s; motionmaxxing mediu 1,7–2,0 s para 6–8 palavras).
3. **Teste**: se não dá para ler **duas vezes**, está rápido demais.
4. O próprio vídeo mostra o ritmo como recurso visual: timecode em mono e barra de progresso fina com um ponto de cor. Isso vale para **reel didático** (dicas, fixes, carrossel), em que o contador é conteúdo; em **filme de lançamento ou de marca**, sem timecode, contador nem barra de progresso (rodada 17, R8, motionmaxxing).
5. Movimento observado: o texto entra com **blur e sobe**, trocando palavra a palavra.

**Reforça** a duração de "cena" do mesmo estúdio (`Dfvja0XCyIi`, `page-transitions-and-timing.md`): 1,2 s é o tempo de uma cena completa e de um texto de reel. Use o token `--dur-scene`.
**(complemento)**: para frases maiores que 6 palavras, quebre em telas sucessivas de ≤ 6 palavras, cada uma com o tempo do item 2; a entrada (blur + subida) deve caber num reveal curto (~300–500 ms) dentro desse tempo, não somar a ele.

## 2. Logo animado (`Dfzkwu3hSj5`, @theglidestudio)
"Seu logo ganha um segundo. Use." O movimento faz parte do logo.
| Movimento | Personalidade |
|---|---|
| Desenhado em **uma linha única e lenta** (traço percorrendo o contorno) | **Calmo** |
| Peças que **se encaixam rápido** | **Rápido** |
| **Cresce a partir de um ponto** | **Amigável** |
- Duração de referência: **~1,00 s** (régua de 0 a 1,00 s no vídeo).
- Escolha o movimento pela personalidade da marca **antes** de animar.
- Apresente as variações **lado a lado, com a mesma duração**, para o cliente comparar.
- **(complemento)**: o logo animado deve terminar parado na forma estática final; em `prefers-reduced-motion` mostre direto o logo final ou um fade curto.

## 3. Site em vídeo de produto: título primeiro (`Dfy7ig_B-FL`, @theglidestudio)
"Uma página em branco por dois segundos parece uma hora." Mostre o **título primeiro** e deixe o resto deslizar para dentro (no exemplo, os cartões de um calendário entram em cascata). Uma página que responde na hora parece uma empresa que responde. Vale para o site real (ver `page-transitions-and-timing.md`) e para o vídeo de demo: não abra o vídeo com o site carregando.

## 4. Scroll-storytelling de site conceito (`DYpD5C7zwx6`, @rish_designs via @ultimateuiux, site "RWB Porsche")
- Cada seção = **uma palavra-título gigante + um ângulo do produto 3D** (HERITAGE, PERFECTION, DRIVE).
- **Alternar fundo escuro e claro** entre seções marca a troca de capítulo.
- **Texto atrás do objeto 3D** (oclusão) dá profundidade sem ilustração extra.
- Título misto **outline + sólido** ("THE / HERITAGE") hierarquiza sem trocar de fonte.
- Navbar mínima com um só CTA colorido.
- Liga com a linha "Storytelling/produto" de `scroll-and-screen-transitions.md` (pin + scrub) e vale só para landing/conceito, nunca para tela de trabalho.
- Visual: `DYpD5C7zwx6_1.jpg` (seção escura) e `DYpD5C7zwx6_2.jpg` (seção clara com oclusão). Prints pequenos, de baixa resolução.

## 5. Carrossel educativo (`DXZUwW2jca_`, @roman.knox via @ultimateuiux, "Claude skills for designers")
Template fixo por slide: **número grande → título em 2 linhas → 1 frase de benefício → bloco de ação (comando) → paginação "N/7" + botão "swipe"**. Um accent só (laranja) e gradiente no título dão unidade aos 7 slides. Erro do próprio post: a numeração pula do 5 para o 7. Revise numeração e contagem antes de publicar.
Conteúdo citado (só como referência; comandos não verificados): skills frontend-design, figma, theme-factory, brand-guidelines, canvas-design e skill-creator. Visual: `DXZUwW2jca__1.jpg`.

**Espinha confirmada na rodada 5** (7 de 7 carrosséis): **capa com promessa numerada** ("7 free…", "5 repos…") → **1 ideia por slide** → **CTA final**. Detalhes que se repetem:
- Capa = headline gigante em sans pesada (2–3 linhas, ~60% da altura) com **1 palavra-chave** no accent.
- Slide-template: número grande + título curto + 1–2 linhas + card do recurso. O post usa um eyebrow em mono acima do título; não copie (decisão D1: sem eyebrow por padrão).
- **Moldura única** para a série (rótulo no topo, URL em pílula embaixo, @autor e "Save for later" no rodapé); só troca o conteúdo.
- Para ferramenta ou componente animado: **gravação de tela em loop** do site/demo em vez de screenshot ("mostra a qualidade da animação"); um componente por slide, palco fixo, legenda embaixo (@noahelhadedy, `De_J0aOl9SJ`, `Dfo__tSjk9k`).
- Promoção, se houver, **depois do conteúdo e antes do CTA** (@craftwork.design, `DfKaOBqjUr4`).
- Variante "por tipo de movimento" (@mobileeditingclub, `Dff1uulGoxb`): capa + 5 slides em vídeo de 6–17 s + CTA; títulos-comando com prefixo "/" (`/headline-reveal`), **etiquetas tipo cursor do Figma** coloridas por categoria (Animation, Interaction, Motion, Transition, Flow), barra de progresso sob o título e dois fundos alternados (creme/café). Visual: `Dff1uulGoxb_2.jpg`.
- **(complemento)**: CTA de "comente X para receber" esconde o valor fora do post; para conteúdo próprio, deixe a informação útil nos slides e o CTA como bônus.

## 6. Outros formatos observados
- **Reel de "fixes" numerados** (@motion_ui_interface, `DfSa0GRh-gS`, `DfMN-fgIxOu`, `DfRkH5LIHgZ`): barra de progresso segmentada no topo (6 ou 10 partes), contador "FIX 0N / 6" em mono, título com uma palavra-chave no accent e uma **pílula antes → depois** com o número ("TEMP 20 px → 76 px"). Uma dica por cena, ~50–60 s no total. Bom formato para vídeo de produto que explica mudanças.
- **Vídeo dentro do carrossel** (@ramotion, `Dak9nkTFpYI`, `DSIMwtvDluO`, `DVg6uh7AV25`): slides em vídeo para o que precisa de tempo: especímen de tipo percorrendo os pesos, construção do logo, rolagem vertical da página do hero até o texto longo. Imagens estáticas para paleta e kit de ícones.
- **Reel de demo com código ao lado** (Code & Chill, `@_code_and_chill_`, Facebook, rodada 6): 9:16, ~5 s em loop, título curto no topo, gravação de tela do dashboard no meio e editor de código escuro embaixo com a função da animação (`slidePill`, GSAP). **O cursor aparece clicando a navegação: o movimento é a demonstração**, sem narração nem legenda. 4 telas em 5 s resumem o produto. **(complemento)**: deixe o cursor visível e um pouco maior que o padrão, com clique marcado (anel curto), e faça o loop fechar na tela inicial para não ter corte.
- **Motion como marca de portfólio** (@uidesignpatterns, `DcyWWw-hCTz`, laurent.fyi): dezenas de miniaturas se reorganizam em formas (círculo, rosto, estrela) com blur de movimento. Só para portfólio/marca pessoal.

- **15 presets de vídeo de lançamento** (rodada 17, `Dgych9EIzJB`, @wevimotion; cada clipe parte de uma página real de
  produto): switch on, platform roll, screen bloom, tagline build, panel rack, platform reveal, drop into place, scroll
  select, logo glint, sweep & reveal, screen stack, aura pill, focus sweep, paper feed, deck flip. Use os nomes como
  vocabulário de cena ao pedir um vídeo (HyperFrames ou Remotion); uma cena por mensagem, como no §7.
- **Metáfora física como assinatura de produto** (rodada 17, @buildindex.dev: `DgyNKsTJMmd` receita como água num
  tanque que racha quando a conta está em risco, `DghqoKuBvf_` MRR como planeta de partículas, `DgutM49v06k` anilhas que
  deslizam e carimbo de recorde com giz, `Dg0t2tXBYzw` saldo rolando numa cédula gravada, `Dg2lv2-he1v` lupa de vidro que
  segue a seleção num CRM). Um objeto, uma regra: o movimento **mostra a mudança do dado** (entrou, vazou, mudou de plano),
  não enfeita. Em app de trabalho, só na tela-vitrine ou no onboarding (perfil de animação do grupo).
- **20 transições de produto que a IA não faz sem pedir** (rodada 17, `Dg0WMxQxsHx`, @charles.unemployed, créditos a
  Jakub Antalik): 3D tilt, number pop-in, text swap, confetti, gooey plus, icon swap, success check, avatar group hover,
  card stack hover, error shake, input clear com dissolve, skeleton com blur cross-fade, text reveal, shimmer text,
  organic shimmer, dropdown morph, toast (sai mais rápido do que entra), like, learn-more hover. É o catálogo do
  `ext-transitions-dev`: peça pelo nome de lá, com os tokens de `ui-motion` (precedência em `design-direction`).

## 7. Reel de produto SaaS em cenas (rodada 11, R5 Frieda, @themesbahlab)
Prints em `referencias/prints/11_frieda_R5-*.jpg` (fora do plugin) e o relatório em `docs/achados/rodada-11.md`.
- **Ritmo:** 7 cenas em 24 s, ≈ 3,5–4 s cada; **uma mensagem por cena**, legenda de até 2 linhas (o reel usa caixa alta; nós usamos sentence case, D1),
  alternando base e topo.
- **Abertura:** pílula ("Meet") → logo → subtítulo → produto; o monitor entra inclinado e esmaecido e se endireita
  (≈ 1,2–1,4 s, ease-out).
- **Troca de cena:** dissolve passando pelo fundo escuro (≈ 0,8–1,4 s). Rodada 17 (R6): o dissolve é **opção de marca calma**; por padrão, prefira a junção que carrega o objeto de uma cena para a outra (cinetic e motionmaxxing marcam cross-fade entre cenas como sinal de vídeo de IA); entre trocas, deriva lenta do mockup para a
  imagem não ficar parada.
- **Um push-in só, na tela de maior valor** (Wallet, 12,2–13,6 s): é o único momento em que a UI fica legível. Num reel de
  produto, escolha a tela que vende e faça só ela ocupar o quadro.
- **Fechamento:** produto em laptop + celular, título, pílula de URL e cartão final.
- **Cuidado:** no resto do vídeo a UI aparece pequena demais para ler; se a tela importa, mostre-a grande por pelo menos 1 cena.

## 8. Filme de lançamento: números (rodada 17; `cinetic` de Leonxlnx, MIT, trechos traduzidos; calibrado com `motionmaxxing`)

Vale para **filme** (lançamento, feature, sting, teaser, brand film). O reel didático de dicas (§1, §5, §6) mantém o
contador e a barra de progresso (R8).

| Formato | Duração | Final |
|---|---|---|
| Lançamento | 30–45 s (até 60 s; 15–20 s só se pedirem) | logo + assinatura em até 2,5 s, e no máximo 1/5 do filme |
| Feature | 20–30 s | igual ao lançamento |
| Atualização de feature | 8–20 s | nome pequeno com o CTA, ou o produto trabalhando |
| Loop | 4–12 s | sem final: o último quadro é o primeiro |
| Sting de logo | 3–5 s (máx. 7) | a marca é o filme |
| Teaser vertical (1080×1920) | 8–15 s | nome + data ou CTA, segurado pelo tempo de leitura |
| Explainer | 45–90 s (30 s na versão curta) | cartão final de 3–4 s com o CTA |
| Brand film | 25–50 s | cartão final calmo de 3–4 s |

- **Zona segura vertical**: texto e assunto fora dos **12% de cima** e dos **20% de baixo** (a interface da plataforma
  ocupa essas faixas); a faixa central forte fica em y 0,40–0,52. **Legenda ligada**: quase todo mundo assiste sem som.
- **Tempo de leitura**: ~0,2 s por palavra com piso de 1,2 s (§1). A fórmula do cinetic (`palavras / 3 + 0,5 s`) dá
  2,5 s para 6 palavras e é o teto confortável. No teaser vertical, 2–3 palavras por linha.
- **Tamanho do tipo pela quantidade de palavras** (quadro 1920 px de altura): 5–6 palavras em **84–100 px**; 1–2 palavras
  em **160–240 px**. Nada de tudo no mesmo tamanho médio, nem 6 palavras a 200 px.
- **Ritmo**: um beat a cada ~0,8–2,2 s; a troca de cena carrega o assunto (sem cross-fade, salvo marca calma: §7, R6);
  cartão final parado por no máximo ~1,4 s; nunca mais de 3 quadros vazios seguidos.
- **Som** (entrega web): **−14 a −19 LUFS** integrados (mix calma/premium em −19 a −22), pico real **≤ −1 dBTP**; trilha
  **8–12 dB abaixo** da voz; efeito de UI (clique, tique) **+3 a +9 dB** sobre a trilha e pelo menos 6 dB abaixo do
  momento mais alto; nada acima de +14 dB.
- **Sinais de vídeo feito por IA** (evite): nenhum assunto em foco; texto borrado ou minúsculo de fundo; paleta creme +
  acento quente em todo filme; um card chapado com sombra cinza; vidro sem nada atrás; rótulo pequeno acima do título
  (eyebrow, D1); tudo no mesmo tamanho; frase inteira na tela; "Revolucione", "Potencializado por IA", "10x"; texto
  subindo 20 px com stagger de 100 ms e cena em cross-fade; easing simétrico em toda junção; quique e overshoot em
  dado, preço e barra de progresso.

O kit do cinetic roda em Remotion (grátis só até 3 pessoas). Não foi instalado: a descrição dele pega "qualquer vídeo
ou animação" e disputaria o gatilho com esta skill. O `motionmaxxing` (Apache-2.0) fica só como referência: o som pede
ElevenLabs pago e um script dele procura chaves de API em `.env` e `~/.claude.json`.

## Checklist rápido (vídeo/reel)
- [ ] ≤ 6 palavras por tela, grandes, ~0,2 s por palavra com piso de 1,2 s (6 palavras ≥ 2 s); passa no teste "ler duas vezes".
- [ ] Filme de lançamento: sem timecode, contador ou barra de progresso; troca de cena sem cross-fade, salvo marca calma.
- [ ] Primeira imagem já mostra o título/produto (nada de tela em branco ou loading).
- [ ] Logo: movimento escolhido pela personalidade, ~1 s, termina no logo estático.
- [ ] Variações comparadas com a mesma duração.
- [ ] Carrossel: capa com promessa numerada, 1 ideia por slide, CTA final; numeração e contagem conferidas, paginação "N/total" e CTA de swipe.
- [ ] Demo de UI em vídeo: loop curto, cursor visível fazendo a ação, um efeito por vez.
