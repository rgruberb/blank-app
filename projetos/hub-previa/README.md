# Hub Previa — redesenho (protótipo)

Protótipo da página inicial do Hub Previa (`/portal`) em 4 layouts, com o logo PREVIA em 3D reagindo a cada módulo.
Não está ligado ao servidor: os links abrem os módulos reais em `10.64.16.135`, mas os interruptores (WhatsApp, Risco)
e os fixados só mudam nesta tela.

## Rodar
Precisa de um servidor HTTP (o navegador bloqueia módulos ES e o `.glb` em `file://`):

    cd projetos/hub-previa && python3 -m http.server 8790

Abra `http://localhost:8790`. Troque de layout pela barra do protótipo ou pelas teclas 1–4 (5 abre o Painel de Gestão). `Ctrl K` abre a busca.

## Layouts
- **A · Palco** — coluna fixa com saudação, palco 3D e fixados; grade por área à direita.
- **B · Mira** — monocromático, logo no centro e módulos em volta; no hover, nome maior e um ponto ao lado. Estrela (ou tecla F) fixa o app.
- **C · Sidebar** — busca, áreas com contagem, arrastar para fixar, tiles.
- **D · Vidro** — logo como cena de fundo, painéis de vidro e cartão de detalhe.
- **Painel de Gestão** (`#gestao`, `js/gestao.js`) — usuários, perfis, setores, login no GER, apps e carteiras.
  Só **dados fictícios** e nada é enviado: criar, editar e desativar valem só na tela.

## Logo 3D
- Montado no código (`js/logo3d.js`, Three.js): disco cinza com borda arredondada e 3 faixas vermelhas **planas**,
  com a altura, o comprimento e os vãos do logo original, encostadas na face do disco.
- O contorno das faixas vem do próprio logo: `tools/trace-logo.py` mede `assets/logo-previa.png` e gera
  `js/logo-shape.js`. Os modelos gerados por IA (Hunyuan3D/TRELLIS) serviram de referência, mas não são usados.
- As faixas nunca se deformam no eixo Z. No hover, o logo gira para a pose do módulo, o brilho muda de cor e as faixas
  abrem um leque leve no próprio plano. A pose de cada módulo fica em `js/data.js` (`pose`).
- Com `prefers-reduced-motion`, sem giro nem leque (só a cor muda). Sem WebGL, mostra o símbolo plano em SVG.

Tudo é local (Three.js r170 e fontes Inter / Source Serif 4 em `vendor/`), para funcionar na rede interna sem internet.
