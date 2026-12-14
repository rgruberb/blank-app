# Par tipográfico (font pairing)

Fontes: infográfico "Font Pairing" de @gfx.om (`DescJ2zTeSf`, imagem única, 19/10/2026, selo "AI content"; print
`DescJ2zTeSf_1.jpg`), somado ao que a skill já tinha: o antigo trio de identidade (@thedzianis, `layers-and-trust-layout.md` §1)
e display + Inter dos sistemas da Ramotion (`branding-identity.md` §5). **Escala tipográfica, line-height, tracking e
medida de linha não ficam aqui**: estão na skill `ux-patterns` (`../../ux-patterns/references/typography-and-touch.md`;
medida: token `--measure: 50ch`, 45–75 caracteres e 45–60 em formulários).

## 1. Regras (as 4 "Quick Tips" do post, mais o que se repete nas outras fontes)

1. **No máximo 2 famílias** por projeto (o post dizia 2–3; comparativo 12/2026: Anthropic `frontend-design`, oil-ui,
   taste). Uma família só, com pesos, também vale (app e painel). Mono só para dado tabular e código, nunca em eyebrow
   ou metadado decorativo. **Pesos:** 400/500/600 em app e painel, com a hierarquia vindo de **tamanho e cor**; 700+ só
   em display de site ou quando a marca exige (unslop, antd).
2. **Contraste entre display e corpo**: uma fonte com personalidade (serif, display, script ou condensada) nos
   títulos e uma sans neutra e legível no corpo. Duas famílias **diferentes e parecidas** (duas grotescas) não formam
   par, só confundem; uma família só com pesos não é esse erro.
3. **Escolha pelo tom da marca** (luxo, tech, amigável, editorial) e pela faixa de preço (`branding-identity.md` §3:
   premium = serifa discreta; budget = display alta e pesada).
4. **O mesmo par em tudo**: site, app, social, embalagem. Trocar de par entre peças quebra a marca.

## 2. Os 12 pares do post (título + corpo)

As bolinhas de cor de cada card são só ilustração; não são paleta recomendada.

| # | Tom (rótulo do post) | Título | Corpo | Quando usar (complemento) |
|---|---|---|---|---|
| 1 | Modern & Clean | Playfair Display | Montserrat | editorial, moda, portfólio |
| 2 | Bold & Minimal | Montserrat | Lato | SaaS e institucional sem serifa (contraste só de peso: par fraco) |
| 3 | Elegant & Classic | Bodoni Moda | Poppins | beleza, luxo acessível |
| 4 | Creative & Stylish | Pacifico | Montserrat | comida, infantil, eventos; script só em 1–3 palavras |
| 5 | Strong & Modern (o post diz isso, mas é par serif + sans clássico) | Lora | Open Sans | blog, educação, saúde |
| 6 | Minimal & Stylish | Helvetica Neue | Source Sans 3 (antiga Source Sans Pro) | corporativo; **Helvetica Neue é comercial** (não está no Google Fonts) |
| 7 | Vintage & Classic | Abril Fatface | Raleway | cafeteria, cervejaria, pôster |
| 8 | Tech & Modern | Rajdhani | Roboto | dashboards técnicos, games, IoT |
| 9 | Soft & Friendly | Quicksand | Nunito | app de bem-estar, infantil, onboarding leve |
| 10 | Luxury & Premium | Cormorant Garamond | Lato | hotelaria, joias, vinho |
| 11 | Edgy & Bold | Anton | Muli (hoje se chama **Mulish** no Google Fonts) | streetwear, esporte, campanha |
| 12 | Fresh & Modern | Fraunces | Inter | startup com tom humano; Fraunces faz a serif itálica de ênfase (opção editorial) |

**Neutras em app, batidas em vitrine** (comparativo 12/2026): os pares 1, 2, 3, 4, 5, 8, 10 e 12 usam fontes que o
`ext-taste-skill` veta (Montserrat, Lato, Poppins, Open Sans, Roboto, Inter) ou que o `ext-impeccable` chama de
"default de treino" (Playfair Display, Lora, Cormorant, Fraunces). Em app e painel elas seguem válidas como escolha
neutra. Em site de vitrine sem marca, escreva o motivo da escolha ou troque a fonte batida por uma alternativa do
mesmo tom (ver as alternativas de corpo em `estilos.md`). Pares sem fonte vetada: 6, 7, 9 e 11.

Erros e cuidados do post: rótulo 5 não bate com o par; "Muli" foi renomeada; "Source Sans Pro" virou Source Sans 3;
Helvetica Neue exige licença (pergunta que apareceu nos comentários). Fora isso, todas estão no Google Fonts (verifique o nome atual antes de usar).

## 3. Como isso conversa com o que a skill já tinha

| Padrão | Fonte | Estrutura | Observação |
|---|---|---|---|
| **Par display + corpo** | @gfx.om | 2 famílias, contraste por estilo | regra geral; a base para escolher |
| **Trio de identidade** | @thedzianis (`DfSIP2iBuFI`), Relay (`Dd9nhiOyrZU`) | sans no headline, **serif itálico em 1 palavra**, mono em labels | 3 famílias: **fora do limite de 2**. Use como sans + serif itálico (opção editorial com motivo) ou sans + mono (mono só em dado/código) |
| **Display só em títulos + Inter** | @ramotion (`Dak9nkTFpYI_2`: Funnel Display + Inter) | 2 famílias, display larga | igual ao par 12 do post (display + Inter) |
| **Display condensada + serif itálico** | @niki.aroca (`DfKxflroHj3`) | "CREATE *without* LIMITS" | a serif itálica faz a ênfase |
| **Script + grotesca pesada** em capa | @craftwork.design (`DfKaOBqjUr4`, rodada 5; print `DfKaOBqjUr4_1.jpg`) | "Selected / **Design skills** / Part 2" | 3 camadas tipográficas só na capa; não leve o script para o corpo |

**Decisão (12/2026):** o post fala em 2–3 fontes e mostra só pares; o trio do reel (sans + serif + mono) deixou de ser
padrão. Teto de 2 famílias, alinhado com `ux-patterns` → `dark-patterns.md` §C. A palavra em serif itálico é opção
editorial (marca pessoal, agência, bem-estar, editorial) com motivo escrito, nunca em app ou painel. Rótulo em
sentence case, tracking 0; caixa-alta só como assinatura de marca; eyebrow só quando carrega informação (o
`ext-impeccable` reprova todo eyebrow).

## 4. Workflow rápido (complemento)

1. Defina o tom em 1 palavra (luxo / tech / amigável / editorial / ousado) e a faixa de preço.
2. Escolha 1 par da tabela (ou uma variante: troque a sans de corpo por Inter se o projeto for app/dashboard).
3. Não há 3ª família. Se o produto tem dado tabular ou código, a 2ª família pode ser mono (só ali); se é editorial
   com motivo, a 2ª pode ser a serif itálica de ênfase. Nunca as duas.
4. Monte a escala e o line-height com `ux-patterns` (`typography-and-touch.md`); só depois teste o par em título
   longo, número grande (tabular) e texto de botão.
5. Em brand book, documente: nome da família, pesos usados, onde cada uma entra (como os rótulos mono da Ramotion:
   "FUNNEL DISPLAY – HEADLINES / INTER – BODY").

## 5. Onde buscar fontes (Typewolf, rodada 9C; print `9C_typewolf_google-fonts_1.jpg`)

- https://www.typewolf.com/google-fonts — "The 40 Best Free Fonts Available on Google Fonts" (atualizado 12/01/2026):
  todas open source e livres para uso comercial, só famílias com **vários pesos** (evita display de peso único). Um
  asterisco marca famílias boas para **texto corrido** (pesos regular/itálico/negrito, contraste baixo, aberturas
  grandes, x-height alta).
- A home "What's Trending in Type" mostra sites reais com as fontes (ex.: Neue Montreal, Suisse Int'l, DM Sans,
  Switzer); várias são **pagas** (Neue Haas, Suisse, Canela): confira a licença antes de propor, inclusive para embutir
  em app (Capacitor/Electron).
- Os pares recomendados do Typewolf ("The Definitive Guide to Free Fonts") **não foram extraídos**; use os 12 pares da §2.
- Complemento: confira suporte a acentos do português (ã, ç, õ) na página da fonte antes de fechar o par.

## 6. Fontes de marca grátis no Google Fonts (rodada 17, `Dg0b7hAiE3L`, @nickfrostech)
Para sair da fonte padrão com uma família que já tem cara de marca. O post associa cada uma a uma marca; algumas são a
própria fonte da marca, outras só lembram o estilo:

| Fonte | Marca citada | Observação |
|---|---|---|
| Google Sans | Google | a da própria marca |
| Bodoni Moda | Vogue | Didone de alto contraste, lembra a capa (a Vogue usa Didot própria); só em título grande |
| Bebas Neue | Netflix | caixa-alta condensada, lembra o logo (a Netflix usa Netflix Sans); só em título |
| TikTok Sans | TikTok | a da própria marca |
| Noto Sans | IKEA | a IKEA usa Noto Sans desde 2019 pela cobertura de idiomas |
| IBM Plex Mono | IBM | mono da família Plex; em dado e código |
| Mona Sans | GitHub | a da própria marca, variável (largura e peso) |

Usar a fonte de uma marca conhecida no produto de outra empresa confunde as duas: escolha pela forma (o que ela
comunica), não pela marca. O limite de 2 famílias continua valendo.
