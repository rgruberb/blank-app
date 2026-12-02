# Site da RG AI (gruberia.com)

A pasta `sites/rg-ai/` é publicada como está, sem build, no Cloudflare Pages.

- `index.html`: a landing (gerada por `sites/saude-opcoes/tools/final3.py`).
- `img/`: imagens da landing (telas dos projetos e foto do fundador).
- `vendor/`: biblioteca da animação de "tela sendo gerada" (transitions.dev, com a licença).
- `404.html`, `favicon.svg`, `robots.txt`, `sitemap.xml`, `_headers` (cache longo para imagens).

O portfólio e a página de saúde ficam guardados em `sites/arquivo/` e não são publicados.

## Configuração no Cloudflare

- Projeto Pages: `gruberia` (gruberia.pages.dev), ligado ao GitHub `rgruberb/blank-app`, branch `main`, sem build, pasta `sites/rg-ai`. Cada merge na `main` publica o site.
- Endereço da landing: `rgai.gruberia.com` (domínio personalizado no Pages).
- DNS: continua na Squarespace. Registro necessário lá: CNAME `rgai` → `gruberia.pages.dev`.
- `gruberia.com` fica livre para o aplicativo. E-mail no Google Workspace (`rafael@gruberia.com`).
