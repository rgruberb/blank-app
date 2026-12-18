Você vai mapear 3 aplicações internas do Hub Previa para um redesenho. O objetivo é entender cada tela e cada funcionalidade que o novo layout precisa mostrar. Trabalhe **só olhando e lendo**: não altere nada.

## Apps (os 3 primeiros do portal)
Abra http://10.64.16.135:8090/portal e confirme quais são os 3 primeiros cards na ordem em que aparecem. Devem ser estes:
1. **Dashboard Red Flags**: http://10.64.16.135:8090/abrir/red_flags
2. **Atrasos Nervosos**: http://10.64.16.135:8091/atrasos-nervosos
3. **RiskAI**: http://10.64.16.135:5000

Se a ordem no portal for outra, use os 3 primeiros que aparecem e me avise.

## Regras de segurança (obrigatórias)
- **Não clique em nada que grave, envie ou dispare algo.** Exemplos: Salvar, Aprovar, Enviar, Disparar, Notificar, WhatsApp, E-mail, Excluir, Importar, Executar no GER, Rodar robô e Confirmar.
  - Pode abrir modais e formulários para fotografar, mas feche com Cancelar ou X.
  - Se não der para saber o que um botão faz sem clicar, **não clique**: anote o botão como "não testado" e escreva o que você supõe que ele faz.
- Pode usar filtros, abas, ordenação, paginação, busca, expandir linhas e hover. Essas ações só mudam a visualização.
- **Não baixe nem exporte arquivos.** Anote apenas que o botão existe e o formato que ele indica (Excel, PDF, CSV).
- **Dados pessoais e de clientes:** antes de cada print, troque no texto da página, pelo DevTools ou com zoom/recorte, os nomes de pessoas, cedentes e sacados, CPF/CNPJ, e-mails, telefones e valores reais por exemplos fictícios. Exemplos: "Cedente Exemplo 01", "Sacado Exemplo 02", "000.000.000-00", "R$ 12.345,67".
  - Se não conseguir trocar, borre ou corte a área antes de salvar.
  - No relatório escrito, use só os dados fictícios.
- Não copie tokens, senhas, chaves de API nem URLs com parâmetros de sessão.

## O que fazer em cada app
1. **Primeira tela:** abra o app e tire um print da tela inteira, rolando até o fim e com o zoom em 100%.
2. **Telas e abas:** percorra todas as telas, abas, menus e sub-rotas. Para cada uma, anote:
   - nome e URL, sem parâmetros sensíveis;
   - para que serve, em uma frase;
   - componentes: cards de KPI (rótulo, formato do número, comparação), tabelas (colunas, ordenação, paginação, quantas linhas aparecem), gráficos (tipo, eixos, legenda, período), filtros (tipo, opções e valor padrão), busca, abas, badges e status (cores e significado);
   - ações: cada botão ou link, onde fica, o que faz (ou "não testado") e se é uma ação perigosa;
   - estados: vazio, carregando, erro, sem permissão e lista muito longa. Tire print dos estados que conseguir ver sem gravar nada, por exemplo um filtro que não retorna resultado.
3. **Modais e painéis:** abra cada modal, drawer ou popover, tire o print e feche sem salvar.
4. **Hover e tooltips:** tire print dos tooltips e menus que aparecem ao passar o mouse.
5. **Responsividade:** tire mais um print da tela principal a 1280 px e outro a 1920 px de largura.
6. **Identidade visual atual:** anote as cores principais (hex, se o DevTools mostrar), as fontes, o tema claro ou escuro, a biblioteca de UI se der para identificar (Streamlit, Dash, Bootstrap, React etc.) e o logo usado.
7. **Atualização dos dados:** anote se os dados atualizam sozinhos (de quanto em quanto tempo), se há botão de atualizar e se há data ou hora da última atualização.
8. **Permissões:** anote se algo aparece ou some conforme o usuário ou o setor (por exemplo, botões só para Diretoria ou Cobrança).
9. **Problemas de uso:** anote o que achar confuso ou lento, o que exige muitos cliques e os textos técnicos demais.

## Prints
- Nomeie como `NN_app_tela_detalhe.png`. Exemplos: `01_redflags_inicio.png`, `07_atrasos_filtro_vazio.png`, `12_riskai_modal_analise.png`.
- Junte todos os prints num zip chamado `Capturas_3_APPS.zip`.

## Entregável: `Mapa_3_APPS.md`
Para cada app, em ordem:
1. **Resumo:** o que o app faz, quem usa e com que frequência (se der para inferir).
2. **Mapa de telas:** em árvore, com URL e os prints correspondentes.
3. **Inventário de funcionalidades:** uma tabela com as colunas Funcionalidade | Tela | Tipo (ver / filtrar / agir) | Perigosa? | Testado? | Print.
4. **Dados mostrados:** os campos de cada tabela e cada KPI, com o formato (moeda, %, data, dias de atraso etc.).
5. **Estados vistos:** vazio, erro, carregando e sem permissão.
6. **Visual atual:** cores, fontes e biblioteca.
7. **Problemas de uso:** o que você achou confuso ou difícil.
8. **Precisa estar no redesenho:** uma lista priorizada em três níveis:
   - **Essencial:** o que é usado todo dia;
   - **Importante:**;
   - **Pode ir para um menu secundário:**.

No fim, acrescente uma seção **Comum aos 3 apps**, com os padrões repetidos entre eles (filtros, tabelas, KPIs, ações) que podem virar componentes compartilhados.

Quando terminar, me entregue o `Mapa_3_APPS.md` e o `Capturas_3_APPS.zip`.
