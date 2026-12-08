# Estilos de interface (forma sem cor)

Decisão do usuário (30/11/2026): no Catálogo de Design, os 27 templates de segmento (`TPL-*`) viraram **8 estilos**
de forma (tipografia, escala, raio, sombra, densidade, navegação e animação sugerida) e **paletas** (as cores de cada
template, na aba Paletas, marcadas com o segmento). Qualquer estilo combina com qualquer paleta. As skills de segmento
continuam descrevendo os `TPL-*` com as suas fontes reais; esta tabela é o agrupamento por forma.

Como ler:
- **Prioridade:** o estilo é uma skill de **tema** (`design-direction`). Plataforma e segmento valem sobre ele
  (`README.md`, "Prioridade"). O estilo só decide o que eles deixam em aberto: família de fonte, raio, peso do título,
  tom geral.
- **Fontes** são as que dá para carregar (Google Fonts ou do sistema). As fontes próprias das marcas (Itaú Display,
  Wise Sans, Aeonik…) ficam nas skills de segmento como referência, não como requisito.
- **Escala e corpo** seguem a plataforma: razão **1,25 em site** (`website-ui`) e **1,2 em app e painel**
  (`desktop-app-ui`, `mobile-app-ui`), corpo **16px**; 13–14px só em célula de tabela e rótulo. **Exceção do grupo
  Trabalho e do painel denso (STY-04/05, back-office):** corpo **14px** (16 em formulário longo e leitura) e controle
  **32px** (compacto 28, confortável 36) em botão, input e select da mesma linha; área de clique nunca < 24; 44px só
  na ação principal isolada, no toque e no site (comparativo 12/2026: antd v6, shadcn). Exceções de segmento
  continuam valendo: corpo 19px na leitura longa jurídica e nas telas do paciente a partir de 641px (`segmento-juridico`,
  `segmento-saude`).
- **Densidade:** compacta = espaçamento base 4–8px, linha de tabela 36–40px; regular = 8–12px, linha 44–48px;
  arejada = 16–24px, linha 52–56px, uma ideia por bloco; cabeçalho de tabela 40px (tabela única com `desktop-app-ui`).
- **Fonte de texto:** Inter é **escolha neutra**, não padrão. Em app e painel (STY-04/05/06) ela continua a escolha
  segura. Em site de vitrine (STY-02/03/07/08) sem marca, ofereça 2–3 alternativas, porque o `ext-taste-skill` veta
  Inter e o `ext-impeccable` a lista entre as fontes batidas: STY-02 Figtree, Onest, Public Sans; STY-03 Instrument
  Sans, Geist; STY-07 Schibsted Grotesk, Hanken Grotesk, Geist; STY-08 Figtree, Onest. Confira acentos PT e licença
  antes. No máximo 2 famílias por estilo; o mono de STY-04/05 é só para dado tabular e código.
- **Sombra "suave"** vale em site e vitrine. Em app de desktop, blocos se separam por espaço ou fundo, e sombra fica só no
  que flutua (`desktop-app-ui`, "Sombras").
- **Navegação** é a sugerida para o estilo; a regra de quando usar barra lateral, barra no topo ou tab bar é da
  plataforma (`desktop-app-ui` §1, `mobile-app-ui`).
- **Animação** = perfil sugerido para Vitrine / Trabalho (`ui-motion/references/animation-profiles.md`). Ordem:
  o perfil que o usuário escolheu > o sugerido pelo **segmento** > o sugerido pelo **estilo** (só quando o projeto não
  tem segmento).

| Código | Estilo | Tema | Fonte de título | Fonte de texto | Mono | Corpo | Raio | CTA | Sombra | Densidade | Navegação | Título | Animação | Quando usar | Templates |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| STY-01 | Institucional sóbrio | claro | Arial | Arial | — | 16 (19 na leitura longa e no paciente) | 2 | raio | nenhuma | regular | topo simples | normal | Baixo / Baixo | órgão público, banco tradicional, jurídico, saúde pública; uma pergunta por tela; confiança acima de personalidade | TPL-FIN-01 TPL-JUR-01 TPL-SAU-01 |
| STY-02 | Produto moderno amigável | claro | Inter | Inter | — | 16 | 14 | pílula | suave | arejada | topo com busca | grande | Médio / Baixo | fintech de varejo, marketplace, legaltech, assinatura de contrato; uma ação principal por tela | TPL-FIN-02 TPL-FIN-03 TPL-JUR-02 TPL-JUR-03 TPL-SAU-02 |
| STY-03 | Premium escuro | escuro | DM Serif Display | Inter | — | 16 | 10 | pílula | tom | regular | topo mínimo | grande | Médio / Baixo | conta premium, alta renda, portfólio escuro; elevação por tom, não por sombra | TPL-FIN-04 TPL-MPE-02 |
| STY-04 | Painel denso escuro | escuro | Inter | Inter | JetBrains Mono | 14 (16 em formulário longo e leitura); controle 32 (28 compacto, 36 confortável) | 8 | raio | borda | compacta | barra lateral | normal | Baixo / Baixo | trading, operação, CRM para power users, painel de campanhas e de clínica; atalhos e ⌘K | TPL-FIN-05 TPL-CRM-01 TPL-PUB-04 TPL-SAU-04 |
| STY-05 | Painel denso claro | claro | Inter | Inter | JetBrains Mono | 14 (16 em formulário longo e leitura); controle 32 (28 compacto, 36 confortável) | 6 | raio | borda | compacta | barra lateral | normal | Baixo / Baixo | CRM, ads manager, agenda clínica, gestão de escritório; tabela como tela principal | TPL-CRM-02 TPL-CRM-04 TPL-PUB-01 TPL-SAU-03 TPL-JUR-04 |
| STY-06 | Ferramenta amigável | claro | Inter Tight | Inter | — | 16 | 12 | pílula | suave | regular | barra lateral | normal | Médio / Médio | funil em kanban, compositor de anúncio com prévia, home de ferramenta de marketing | TPL-CRM-03 TPL-PUB-02 TPL-PUB-05 |
| STY-07 | Vitrine editorial | claro | Inter Tight | Inter | — | 16 (18 na leitura longa) | 0 | raio | nenhuma | arejada | topo mínimo | gigante | Alto / Médio | agência, portfólio autoral, estudo de caso; um projeto por dobra, nome em display enorme | TPL-PUB-03 TPL-MPE-03 TPL-MPE-04 |
| STY-08 | Creator e link na bio | claro | Akshar | Inter | — | 16 | 18 | pílula | suave | arejada | link na bio | grande | Alto / Médio | creator, influenciador, link na bio, perfil com monetização; mobile primeiro, botões grandes | TPL-MPE-01 TPL-MPE-05 |
