# Hub Previa — redesenho (protótipo)

Protótipo da página inicial do Hub Previa (`/portal`) em 4 layouts, com o logo PREVIA em 3D reagindo a cada módulo.
Não está ligado ao servidor: os links abrem os módulos reais em `10.64.16.135`, mas os interruptores (WhatsApp, Risco)
e os fixados só mudam nesta tela.

## Rodar
Precisa de um servidor HTTP (o navegador bloqueia módulos ES e o `.glb` em `file://`):

    cd projetos/hub-previa && python3 -m http.server 8790

Abra `http://localhost:8790`. Troque de layout pela barra do protótipo ou pelas teclas 1–4. `Ctrl K` abre a busca.

## Layouts
- **A · Palco** — coluna fixa com saudação, palco 3D e fixados; grade por área à direita.
- **B · Mira** — monocromático, logo no centro, módulos em volta e linha-guia até o logo.
- **C · Sidebar** — busca, áreas com contagem, arrastar para fixar, tiles.
- **D · Vidro** — logo como cena de fundo, painéis de vidro e cartão de detalhe.

## Logo 3D
- `assets/logo-previa.glb`: malha `white_mesh_2.glb` (gerada por IA) preparada por `tools/bake-logo.mjs`, que separa a
  esfera e as 3 faixas (atributo `_PART`), grava a posição ao longo da faixa (`_U`) e abaula a frente do disco.
- `js/logo3d.js`: cor, onda das faixas, pose por módulo, entrada e paralaxe; um único canvas WebGL por página.
- Pose de cada módulo em `js/data.js` (`pose`). Com `prefers-reduced-motion`, sem giro nem onda.
- Sem WebGL, cai para `assets/logo-previa.png`.

Tudo é local (Three.js r170 e fontes Inter / Source Serif 4 em `vendor/`), para funcionar na rede interna sem internet.
