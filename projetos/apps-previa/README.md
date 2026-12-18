# Apps Previa · 3 direções

Protótipo dos 3 primeiros apps do Hub Previa, cada um em 3 direções visuais:

| App | Telas |
|---|---|
| Portal Assertiva | Processar arquivos, Histórico |
| Fluxo & Instruções | Fluxo do dia, Fila de instruções, Nova solicitação |
| Simulador de Borderô | Simular operação, Simulações salvas |

| Direção | Referência | O que veio dela |
|---|---|---|
| 1 · Seda | REF-0276 | grafite sobre seda cinza, moldura de vidro, eyebrow + título em frase, painéis de vidro, lista de pendências com ações |
| 2 · Névoa | REF-0262 | névoa clara, tiles e árvore com badges escuros, cartões empilhados com miniaturas, linha tracejada de filtro, números finos, gráfico hachurado, dock |
| 3 · Órbita | REF-0237 | quase preto com brilho vermelho, globo pontilhado no KPI principal, funil com chips de conversão, mapa de calor, linha do tempo |

Só a estrutura e o movimento vêm das referências. Paleta, nomes e textos são da Previa.

## Como rodar

Sirva a pasta com qualquer servidor estático. Exemplo:

```bash
python3 -m http.server 8791 --directory projetos/apps-previa
```

As rotas usam hash, no formato `#app/direção/tela`. Exemplo: `#simulador/orbit/simular`.

## O que é simulado

- **Dados:** todos fictícios (Cedente Exemplo NN, Sacado Exemplo NN, nomes inventados) e gerados de forma determinística.
- **Ações sem efeito real:** publicar recado, enviar aprovação, salvar simulação e processar arquivos pedem confirmação e terminam num aviso "Protótipo: nada foi…".
- **Conta do Simulador:** segue a regra do GER. Cobrança no próximo dia útil, deságio pro rata, TAC por faixa, prazo médio ponderado e taxa cheia.
- **Movimento:** perfil Médio. Navegação com fade/slide, 1 reveal por seção e 1 momento por página. Com `prefers-reduced-motion` ativo, sobra só o fade.

## Telas longas

- **Abas:** o Fluxo do dia tem as abas Resumo e Propostas. Nas direções Seda e Órbita, clicar num gráfico do Resumo filtra e leva para Propostas. O Simulador junta Título a título, Custos fixos e Composição num painel de 3 abas.
- **Mostrar mais:** listas a partir de 6 itens mostram 3 a 4, com fade embaixo. Nos lotes da Fila, os títulos colapsam a partir de 4.
- **Paginação:** tabelas e listas com mais de 10 itens. Propostas e Histórico vêm de 10 em 10, cartões de 12 em 12 e lotes da Fila de 5 em 5.
- Filtros e busca voltam para a página 1. Repintar a mesma tela não repete o reveal nem o momento.

## Menu lateral

- O Hub Previa saiu do menu. Cada app mostra só as próprias telas.
- O botão de vidro « / » na borda do menu (ou `Ctrl+[`) recolhe o menu para um trilho de ícones. A escolha fica salva em `ap-side`.
- O conteúdo desliza para a nova posição em 240 ms (FLIP, só `transform`).

## Funções por app

- **Fluxo do dia:**
  - contadores por etapa (qtd, valor e quem move), com as etapas vazias escondidas;
  - colunas Risco e Borderô; período (Hoje, Ontem, 7 dias);
  - marcar propostas, com barra flutuante (total, Copiar números, Exportar CSV);
  - no detalhe: conta liberada pela Tesouraria e o aviso de WhatsApp ao cedente.
- **Fila de instruções:**
  - filtro por solicitante e por data de criação; status por título;
  - detalhe do lote com o caminho do pedido e Aprovar / Rejeitar;
  - na Nova solicitação: grupo do sacado, e "Ler e casar títulos" liberado depois de escolher o cedente.
- **Simulador:**
  - "Mais condições": taxa de serviço, ISS, IOF ao dia (0,0041% por dia, até 365 dias, + 0,38%) e c/c negativa;
  - coluna Doc. e o bruto na contagem de títulos;
  - aviso de feriados carregados.
- **Assertiva:** bloco "Formato aceito" com "Baixar arquivo de exemplo".
- Todas as ações acima terminam em aviso "Protótipo"; nada é gravado.

## Movimento novo

- **Abas:** sublinhado que desliza.
- **Paginação:** a página nova entra de lado.
- **Atualizar:** o ícone gira e os painéis piscam (shimmer).
- **Gráfico de linha:** a linha se desenha no momento da página.
- **Seleção e arquivos:**
  - a barra de seleção sobe e desce;
  - arquivos novos entram na lista;
  - o ✓ do arquivo pronto aparece com um pop;
  - o cenário B entra deslizando.
- **Hover:** cartões clicáveis sobem 2 px.
- **Contagens:** quando um filtro muda uma contagem (aba Propostas, "Na tela", contadores da Fila), o número rola para o novo valor. Valores em reais não animam.
- **Fila:** ao aprovar ou rejeitar um lote no detalhe, ele sai da lista e os de baixo sobem. É só nesta tela; recarregar traz de volta.
- **Névoa:** os atalhos do menu se reordenam arrastando (ou com Alt+← / Alt+→), e a ordem fica salva.
- Tudo respeita `prefers-reduced-motion`.

## Cards nivelados

- Cards lado a lado têm a mesma altura e as mesmas bordas de cima e de baixo; o rodapé de cada card fica na base.
- Nenhum card anima sozinho: quando um card da linha entra com movimento, os vizinhos entram junto.
- Os cartões "espiando" da Névoa ficam acima da linha de propósito.

## Verificação de layout

Dois detectores em `tools/` percorrem as 3 direções, todas as telas, 5 larguras (1180 a 1920) e o menu aberto e recolhido. Cada um sobe um servidor próprio para a pasta do projeto, então não precisa de outro rodando. Os dois precisam de Playwright com Chromium.

- `node tools/audit.cjs`: acusa texto cortado sem reticências, elemento que sai do card, texto espremido palavra por palavra, elementos sobrepostos, abas com rolagem e página ou tabela rolando de lado.
- `node tools/level.cjs`: acusa cards da mesma linha com altura ou bordas diferentes, e card que anima (na entrada ou no hover) sozinho na linha.

Antes de medir, os dois colocam as seções na posição final e ignoram o que está escondido, como o conteúdo de um bloco fechado. Saem com código 1 se acharem algum caso. A rodada completa leva de 10 a 15 minutos.

Filtros opcionais por variável de ambiente:

- `R`: direções, por exemplo `R=orbit`;
- `W`: larguras, por exemplo `W=1280,1440`;
- `S`: menu, `full` ou `mini`;
- `INJECT`: CSS aplicado antes de medir. Serve de controle: injete um defeito e confira se ele é acusado.

Exemplo de controle:

```bash
R=synthex W=1440 S=full INJECT='.stk:not(.drop){height:110px}' node tools/level.cjs
```
