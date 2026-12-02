# Site da RG AI (gruberia.com)

Landing page estática, pronta para Cloudflare Pages (sem build). Só esta pasta vai para o ar.

- `index.html`: a landing (gerada por `sites/saude-opcoes/tools/final3.py`).
- `img/`: imagens usadas na landing (telas dos projetos e foto do fundador).
- `vendor/`: biblioteca da animação de "tela sendo gerada" (transitions.dev, com a licença).
- `404.html`, `favicon.svg`, `robots.txt`, `sitemap.xml`, `_headers` (cache longo para imagens).

O portfólio e a página de saúde ficam guardados em `sites/arquivo/` e não são publicados.

## Publicar no Cloudflare Pages

- Build command: vazio. Output directory: `sites/rg-ai`. Production branch: `main`.
- Custom domains: `gruberia.com` e `www.gruberia.com`.
- E-mail: Email Routing de `rafael@gruberia.com` para a caixa pessoal.
