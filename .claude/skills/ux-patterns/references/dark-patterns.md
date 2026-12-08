# Dark patterns e versão honesta, e como evitar "AI slop"

## A. Dark patterns: "Six more tricks apps use on you" (`DfgcqeMBPCU`, só a legenda)
> Atenção: só a **legenda** deste reel trata de dark patterns. O áudio e os frames mostram micro-interações (veja `components-checklists.md` §8). Não há imagem dos dark patterns. A legenda chama a lista de "6 more", então a primeira parte não está nas fontes.

A coluna "falha" vem da legenda. A legenda promete a "honest version" mas não a descreve, por isso a coluna "versão honesta" é **(complemento)**.

| # | Truque (fonte) | Versão honesta (complemento) |
|---|---|---|
| 1 | **Free trial trap**: no dia 8 cobra **$79.99** sem aviso | Avisar antes da cobrança, mostrar data e valor na assinatura e cancelar em 1 passo |
| 2 | **Fake social proof**: contadores de visitantes aleatórios, os mesmos compradores repetidos | Mostrar só dados reais e verificáveis, ou não mostrar nada |
| 3 | **Disguised ad**: o botão grande de download é um anúncio **8× maior** que o link real | O link real é o maior; anúncio rotulado como anúncio e visualmente distinto |
| 4 | **Nagging**: "Not now" é a única saída, então o app continua pedindo | Oferecer "Não, obrigado" permanente e respeitar a recusa |
| 5 | **The decoy**: o Medium existe para fazer o Large parecer só **$0.50** mais caro | Planos com valor próprio; destacar um (Von Restorff) sem plano-isca |
| 6 | **Fake close**: o X está pintado dentro do anúncio | Botão de fechar real, com alvo ≥ 44px e foco de teclado |

Leis relacionadas (`ux-laws.md`): Von Restorff (um destaque legítimo), Peak-end (o final honesto molda a memória) e Banner blindness.

---

## B. Dashboard com cara de IA: 5 tells e 5 fixes (`Dc-4jNbtyJg`, @designmotionhq)
O frame "antes" mostra header roxo→azul, "Welcome back, Jordan 👋", 4 cards iguais ($48,250 / 2,340 / 3.8% / 1.2%) e badges verdes "+12.5%".

| # | Tell | Fix |
|---|---|---|
| 1 | **Gradiente** roxo→azul no header, no botão e no fill do chart ("gradients with nothing to say") | **Um accent chapado**, para a cor voltar a significar algo |
| 2 | **Ícones em tiles pastel**, uma cor por card (blue, green, purple, orange). "Four colors, four numbers" é decoração | Tire os tiles. **O número é o herói** |
| 3 | **4 cards idênticos** (mesmo tamanho, mesmo peso, mesmo badge verde). "Um dashboard sem hierarquia é uma planilha com padding" | **1 métrica primária grande e 3 secundárias pequenas** só quando aquele número é **o** dado da tela; senão, hierarquia pelo que pede ação (o `ext-impeccable` recusa "número grande + secundários" como template de toda página) |
| 4 | **Cantos de 16px e drop shadow em tudo** (cards, inputs, badges, chart). "When everything floats, nothing does" | Bordas hairline, **radius menor nas partes menores**, sombra **só no que abre acima da página** (menu, popover) |
| 5 | **Copy placeholder** ("Welcome back, Jordan 👋", "+12.5% from last month") e números sem forma | **Nomeie o período** ("Revenue · Aug 1 to Aug 31"; o título nomeia o contexto, sem saudação), use **tabular digits** e a variação "vs período". Sparkline só onde a tendência é a informação (comparativo 12/2026: unslop, impeccable) |

## C. Fonte genérica: "Your app looks AI-made" (`DfPJo9UBJ7D`, @designmotionhq)
São 4 decisões de tipografia. Exemplo dos frames: "Northside Cycles", app de agendamento de reparo de bike.
1. **O default**: a mesma stack (`system-ui, sans-serif`) em 3 apps diferentes parece "starter template", e a pessoa reconhece o template antes de ler.
2. **Uma fonte do mundo do produto**: uma oficina não deve soar como banco. Os frames comparam bank, fintech e workshop; a escolhida é Bricolage Grotesque, "sturdy warm face, like a workshop sign".
3. **Carregue de verdade**: `<link href="…Bricolage+Grotesque…&display=swap">`. Sem isso, o visitante recebe o fallback enquanto **a sua máquina esconde o erro porque a fonte está instalada localmente** ("installed locally" vs "fallback in prod").
4. **Uma família, poucos pesos.** Os frames usam 400/700 (40/700, 24/700, 18/400, 14/400); o contraexemplo usa 3 fontes. **Regra das skills:** em app e painel, pesos **400/500/600** com hierarquia por tamanho e cor; 700+ só em display de site ou quando a marca exige. No máximo **2 famílias**; mono só para dado tabular e código, nunca em eyebrow ou metadado decorativo. Rótulo em sentence case, tracking 0; eyebrow em caixa-alta fica fora do padrão (o `ext-impeccable` reprova) (comparativo 12/2026: unslop, Ant Design, impeccable).

Complemento: para validar o item 3, abra a página num browser limpo (por exemplo `ext-playwright-cli`) e confira a fonte computada e o request `.woff2`.

## D. Sinais de página gerada
Os traços abaixo não são erro em si: viram sinal quando aparecem **por padrão**, seja qual for o assunto. Se o brief pede
um desses visuais, o brief vence; se deixa o eixo livre, não gaste a liberdade num default (comparativo 12/2026:
Anthropic `frontend-design`, unslop, `ext-taste-skill`, `ext-impeccable`). Liga com §B (painel) e §C (fonte).

### D1. Os 5 clusters (Anthropic `frontend-design`)
| # | Cluster | O que aparece |
|---|---|---|
| 1 | Creme + terracota | fundo creme (~`#F4F1EA`), serifa display de alto contraste e acento terracota (~`#D97757`, o acento do próprio Claude: num brief de cliente, é sinal) |
| 2 | Quase preto + 1 acento vivo | fundo quase preto com um único verde-ácido ou vermelhão |
| 3 | Broadsheet | filetes hairline, raio 0, colunas densas de jornal |
| 4 | Kit de cards SaaS | conteúdo picado em cards iguais, o mesmo raio em tudo, a mesma sombra cinza `rgba(0,0,0,.1)` e gradiente de enfeite |
| 5 | Moldura de template | eyebrow em CAPS espaçada sobre todo título, meta "A · B · C", rótulo "PALAVRA — fragmento", quase preto (`#0B0B0B`, `#111`) no lugar do preto, mono em rótulo pequeno, "→" no fim de link e botão |

Numeração (01 / 02 / 03) só quando o conteúdo é sequência de verdade (etapas, linha do tempo).

### D2. Sinais por grupo (unslop)
Cada sinal → a correção.
- **Superfície e cor**: gradiente roxo→azul ou violeta→rosa, texto em gradiente, glow colorido, manchas borradas atrás
  do conteúdo, borda neon, vidro com sombra colorida → uma superfície neutra, hairline a 6–10% de opacidade, acento uma
  ou duas vezes por tela.
- **Tipo**: título 800–900, rótulo em CAPS espaçado, tamanhos e pesos demais, números em formatos misturados, tracking
  negativo em texto pequeno, itálico de ênfase → escala curta, pesos 400/500, sentence case, um formato com
  `tabular-nums` (§C).
- **Ícones**: emoji na navegação, no rótulo ou no status, emoji em contagem (`18 👤`), ícones de vários tamanhos e
  cores, ✨ para tudo que é IA → um conjunto de ícones de linha, um tamanho, um traço, na cor do texto (D6).
- **Espaçamento**: valores arbitrários (`13px`, `31px`), linhas de alturas diferentes, grupo mais perto do vizinho que
  dos próprios itens, padding desigual entre cards irmãos → grade de 4/8, gap menor dentro do grupo que entre grupos.
- **Copy**: veja D4.
- **Componentes**: pílula brilhante em contagem e plano, selos `PRO` / `New ✨` / `Beta 🚀` em tudo, tudo em pílula,
  gráfico arco-íris, sparkline em todo card de número, cards iguais lado a lado, logo em tile de gradiente ou orbe
  brilhante → raio por tamanho, um gráfico principal, número + rótulo + variação, logo chapado.
- **Landing e hero**: pílula "✨ Introducing X 2.0" acima do título, título que serve para qualquer produto, blobs e
  grades brilhando atrás do hero, tudo empilhado e centralizado, 3+ botões, "Trusted by 10,000+" sem fonte, cards de
  feature com emoji → diga o que o produto faz e para quem, um primário e no máximo um secundário, prova real com
  fonte ou nada.
- **Visuais**: blob 3D, orbe, cromo líquido, nebulosa roxa, robô ou cérebro brilhante para IA, texto ou botão falso
  dentro da imagem, um visual em cada seção → o produto em si, uma imagem só onde ajuda (em geral só no hero).
- **Motion**: pulse ou glow respirando no que não é ao vivo, `transition-all` e `hover:scale` em card, spring com
  overshoot em UI simples, tudo voando de lados diferentes no load, parallax → regras de `ui-motion` (um momento por
  página, transform e opacity).

### D3. Teste de trocar o nome
Troque o nome do produto pelo de outro. **Se a tela ainda serve, ela não decidiu nada**: reforce a direção na copy, no
visual e num detalhe de assinatura. O que sobra quando ninguém decide ("template look"):
- cinza `#161616` + Inter + texto branco + a cor antiga da marca num botão, num produto cujo mundo é quente ou claro →
  rampa tingida pelo mundo do produto e um acento tirado dele (`design-direction`);
- título que caberia em outro produto → os substantivos deste produto;
- hero com caixa vazia ou imagem genérica → prévia do produto ou imagem do mundo dele;
- todo produto com o mesmo layout, tipo e paleta → deixe a direção escolher.

### D4. Copy com cara de IA
- Sem **"!"** em texto de interface, nunca "!!".
- Sem **palavra de hype** (turbinar, revolucionar, sem esforço, mágico, "com IA" em tudo): diga o que a coisa faz.
- Sem **ponto final** em título, subtítulo, rótulo, botão e legenda; só parágrafo de várias frases mantém o ponto.
- Sem saudação no título ("Bem-vindo de volta, Ana! 👋"): o título nomeia a página ou o período (§B, item 5).
- Placeholder curto: "Buscar", não "Busque qualquer coisa...".
- Variação com referência: "+12% vs mês anterior", não "+12%!!".
- Afirmação que não dá para checar ("Amado por 10.000+ times", "10x mais rápido"): pergunte se é real; se for, fica
  discreta e específica; se não, sai.
- Dado de exemplo plausível, nunca `[X]` ou `123.456`.
- Lista de frases prontas, títulos em dois fragmentos e "contrast frames": `ext-taste-skill/references/copy-tells.md`.
  Para revisar texto de interface, `design:ux-copy`.

### D5. "→" no botão e "A · B · C"
- **"→" no fim de link e botão** por padrão é sinal. Seta só quando diz algo: **↗** para o que abre outra página ou link
  externo, nunca em ação local (enviar, salvar, checar) (oil-ui).
- **Meta "A · B · C"** em toda linha é moldura de template. Separe com layout (coluna, rótulo, tamanho).
  **(complemento)**: o "·" continua aceito em dado que se lê numa linha só, como o total da paginação (§4 de
  `components-checklists.md`).

### D6. Emoji e faces de sistema
- **Emoji ou glifo Unicode no lugar de um sistema de ícones** (🏠 📥 🚀 ⚠️ na navegação, no título do card ou no status)
  → um conjunto de ícones de linha, ou nada. Categoria que precisa de cor ganha um ponto de status pequeno.
- **Face de sistema como voz de display** (Impact, Arial Black…) → uma fonte escolhida para o mundo do produto (§C).
- **Máscara geométrica** no lugar de contorno orgânico → recorte que segue o objeto, ou a foto inteira **(complemento)**.

*Os grupos D2, o teste D3 e boa parte de D4 adaptam "unslop" by Damir Sokolovsky, CC BY 4.0.*
