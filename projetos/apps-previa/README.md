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
