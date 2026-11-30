# Estilos de interface (forma sem cor)

Decisão do usuário (30/11/2026): no Catálogo de Design, os 27 templates de segmento (`TPL-*`) viraram **8 estilos**
de forma (tipografia, escala, raio, sombra, densidade, navegação e animação sugerida) e **paletas** (as cores de cada
template, na aba Paletas, marcadas com o segmento). Qualquer estilo combina com qualquer paleta. As skills de segmento
continuam descrevendo os `TPL-*` com as suas fontes reais; esta tabela é o agrupamento por forma.

Como ler:
- **Fontes** são as que dá para carregar (Google Fonts ou do sistema). As fontes próprias das marcas (Itaú Display,
  Wise Sans, Aeonik…) ficam nas skills de segmento como referência, não como requisito.
- **Escala** = razão tipográfica e corpo (`ux-patterns`: 1,2 em app e painel; 1,25 em site).
- **Densidade:** compacta = espaçamento base 4–8px, linha de tabela 36–40px; regular = 8–12px, linha 44px; arejada = 16–24px,
  uma ideia por bloco.
- **Animação** = perfil sugerido para Vitrine / Trabalho (`ui-motion/references/animation-profiles.md`). O perfil
  escolhido pelo usuário vale sobre a sugestão.

| Código | Estilo | Tema | Fonte de título | Fonte de texto | Mono | Escala | Raio | CTA | Sombra | Densidade | Navegação | Título | Animação | Quando usar | Templates |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| STY-01 | Institucional sóbrio | claro | Arial | Arial | — | 1,2 · 19px | 2 | raio | nenhuma | regular | topo simples | normal | Baixo / Baixo | órgão público, banco tradicional, jurídico, saúde pública; uma pergunta por tela; confiança acima de personalidade | TPL-FIN-01 TPL-JUR-01 TPL-SAU-01 |
| STY-02 | Produto moderno amigável | claro | Inter | Inter | — | 1,25 · 16px | 14 | pílula | suave | arejada | topo com busca | grande | Médio / Baixo | fintech de varejo, marketplace, legaltech, assinatura de contrato; uma ação principal por tela | TPL-FIN-02 TPL-FIN-03 TPL-JUR-02 TPL-JUR-03 TPL-SAU-02 |
| STY-03 | Premium escuro | escuro | DM Serif Display | Inter | — | 1,25 · 16px | 10 | pílula | tom | regular | topo mínimo | grande | Médio / Baixo | conta premium, alta renda, portfólio escuro; elevação por tom, não por sombra | TPL-FIN-04 TPL-MPE-02 |
| STY-04 | Painel denso escuro | escuro | Inter | Inter | JetBrains Mono | 1,2 · 14px | 8 | raio | borda | compacta | barra lateral | normal | Baixo / Baixo | trading, operação, CRM para power users, painel de campanhas e de clínica; atalhos e ⌘K | TPL-FIN-05 TPL-CRM-01 TPL-PUB-04 TPL-SAU-04 |
| STY-05 | Painel denso claro | claro | Inter | Inter | JetBrains Mono | 1,2 · 14px | 6 | raio | borda | compacta | barra lateral | normal | Baixo / Baixo | CRM, ads manager, agenda clínica, gestão de escritório; tabela como tela principal | TPL-CRM-02 TPL-CRM-04 TPL-PUB-01 TPL-SAU-03 TPL-JUR-04 |
| STY-06 | Ferramenta amigável | claro | Inter Tight | Inter | — | 1,2 · 15px | 12 | pílula | suave | regular | barra lateral | normal | Médio / Médio | funil em kanban, compositor de anúncio com prévia, home de ferramenta de marketing | TPL-CRM-03 TPL-PUB-02 TPL-PUB-05 |
| STY-07 | Vitrine editorial | claro | Inter Tight | Inter | — | 1,333 · 18px | 0 | raio | nenhuma | arejada | topo mínimo | gigante | Alto / Médio | agência, portfólio autoral, estudo de caso; um projeto por dobra, nome em display enorme | TPL-PUB-03 TPL-MPE-03 TPL-MPE-04 |
| STY-08 | Creator e link na bio | claro | Akshar | Inter | — | 1,25 · 16px | 18 | pílula | suave | arejada | link na bio | grande | Alto / Médio | creator, influenciador, link na bio, perfil com monetização; mobile primeiro, botões grandes | TPL-MPE-01 TPL-MPE-05 |
