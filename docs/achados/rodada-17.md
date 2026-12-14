# Rodada 17 — salvos do Instagram (14/12/2026)

**Fonte:** 60 links da página de salvos, coletados pelo Claude no Chrome e colados no chat. **1 já tinha sido usado**
(`Dg3io2ZCCOR`, rodada 16); os outros **59 são novos**. Conferido em `referencias/index.json`, `docs/`, nas skills e no
histórico do git. Metadados e mídias baixados sem login (yt-dlp + CDN); **54 de 59** vieram, e 5 ficaram bloqueados
pelo limite de acesso anônimo do Instagram (lista no fim).

Referências de design em `rodada-17.json` (imagens em `referencias/prints/17_*.jpg`). Nada foi curtido, comentado,
seguido ou salvo.

## 1. Regras de UI/UX

| Post | Conta | Assunto | Onde entrou |
|---|---|---|---|
| `Dgsz_x1Bd42` | @designmotionhq | 7 regras de divisores ("a dozen borders. It needs one") | `ux-patterns` §15.1 (menos a opacidade de 6–8%: C2) |
| `Dgk8e0QR-9j` | @teseria.dev | UI chapada: botão preenchido, link sublinhado, aba marcada (NN/g +22%) | `ux-patterns` §15.2 |
| `DggE2EKtjI0` | @ux_movement | 8 ações numa linha de tabela: ícones, `⋯`, tooltip | `ux-patterns` §15.3, `desktop-app-ui` §4 |
| `Dg5dwfkizu0` | @theecommguy | 10 dicas de loja | `ux-patterns` §15.4, `website-patterns.md` §8 |
| `Dgig3Y7J2PI` | @ale.uiux | 5 regras de espaçamento | `ux-patterns` §15.5 (reforço) |
| `DgjYkyOk2Vz` | @gg.designhub | 6 regras de layout | `ux-patterns` §15.6 (reforço) |
| `DgiTwf_CIo4` | @wejustclick.me | 5 erros de tipografia | `ux-patterns` §15.7 (menos "bold + light": C3) |
| `DgiPAW0BL4o` | @ale.uiux | grade responsiva 4/8/12, tablet com rail e lista + detalhe | já coberto (`website-ui` §1; `mobile-app-ui`: navigation rail a partir de 600dp); breakpoint pelo conteúdo: C4 |
| `Dg0EdqaB--B` | @de.almeida | 10 comportamentos de tab bar | `mobile-app-ui` §3 (vocabulário; "encolhe ao rolar": C5) |
| `Dg0b7hAiE3L` | @nickfrostech | 7 fontes de marca grátis no Google Fonts | `typography-pairing.md` §6 |
| `DgjKFckxvpO` | @cielowebdesign | 3 sombras empilhadas a ~6% de preto | **não aplicado**: C1 |

### Conflitos para validar

| # | Regra nova | Regra nossa hoje | Proposta |
|---|---|---|---|
| **C1** | Sombra = **3 camadas** (curta, média, larga e suave), cada uma ~**6% de preto** (`DgjKFckxvpO`) | **Uma** sombra **tingida** (cor do fundo, blur = 2× Y, ~8%), só no que flutua (`design-direction`, tabela de precedência) | Manter a tingida e aceitar **até 3 camadas tingidas** no que flutua (modal, popover); nunca preto genérico |
| **C2** | Divisores que sobram a **6–8% de opacidade** (`Dgsz_x1Bd42`) | Checklist: "ícones e **bordas** 3:1" | 3:1 só para a borda que identifica o componente (input, botão contornado, foco), como na WCAG 1.4.11; divisor decorativo pode ficar a 6–8% |
| **C3** | "Mix **bold and light**" (`DgiTwf_CIo4`) | Nada de Thin/Light em texto pequeno; app usa 400/500/600 | Light (300) só em texto ≥ 24px (título ou número grande); corpo e rótulo continuam ≥ 400 |
| **C4** | Breakpoint **onde o conteúdo quebra**, não por aparelho (`DgiPAW0BL4o`) | `website-ui` §3: `min-width` fixo em 768, 1024, 1280 e 1440 | Manter os 4 como base e acrescentar breakpoint de componente (container query) onde o conteúdo quebra |
| **C5** | Tab bar que **encolhe ao rolar** (`Dg0EdqaB--B`) | `mobile-app-ui` §3 (Apple): tab bar **sempre visível** | Aceitar a minimização do sistema (iOS 26 tem `tabBarMinimizeBehavior`), que deixa a barra recolhida e tocável; nunca esconder de todo |

## 2. Repositórios e ferramentas

Veja a seção "Análise dos repositórios" abaixo.

| Post | Conta | O que lista | Situação |
|---|---|---|---|
| `Dgw_REyM9Op` | @artem.novitckii | 5 repos de motion: cinetic, reanimate, motionmaxxing, librosa, WhisperX | 3 primeiros analisados; librosa e WhisperX são bibliotecas de áudio (fora de design) |
| `DgUq4wjF199` | @noahelhadedy | 8 skills de design para o Claude Code | frontend-design, impeccable, taste e ui-ux-pro-max já comparados (`comparativo-github.md`); emil-design-eng, web-design-guidelines, better-ui e refero-design analisados |
| `DgONdfoBTwz` | @falandonerd | HyperFrames, Impeccable, Taste Skill, Remotion, Whisper + FFmpeg 8 | todos já citados nas skills |
| `Dg0b2ich2xY` | @janm_ux | skill "figma-designer" do UI Skills | não analisada: depende do Figma MCP, que não está autorizado nesta sessão |
| `Dg0AJ-iCKMu` | @motresku.kosta | 11 bibliotecas de UI | 6 novas registradas em `ui-motion` → `react-bits.md` |
| `Dg0mIEvtMoC` | @griffinwooldridge1 | 9 bibliotecas de animação | só OrbUI era nova (registrada) |
| `DgSofieovfw` | @pierredelcourr | site de componentes "premium" (recibo impresso, hold to delete, seletor de modelo) | site não identificado no vídeo; o estilo é o de The Kitchen, já listado |

## 3. Referências de design (27, em `rodada-17.json`)

Fora da biblioteca: `DgRpWbHIDtm` e `DgaNNZXNp4I` (@ignat.designer) são o kit Mullion/Fieldnote, que já está na rodada 14.

| Post | App — tela | Autor | Seg. |
|---|---|---|---|
| `Dg7tSsUklqh` | AgentOS — landing de automação com IA | @juicelab.uiux | GER |
| `Dg2lv2-he1v` | Lenspact — CRM com lente de vidro | @buildindex.dev | CRM |
| `Dguj3_MsZs2` | Clevr AI — sidebar de vidro fosco | @clevr_ai | GER |
| `Dg42KaLIRIv` | Merlot — sidebar com aba recortada | @code.xr | GER |
| `Dg5tWvfJbdJ` | Tallylane — fluxo de caixa e faturas | @buildindex.dev | FIN |
| `Dg5sAwqBo3D` | ConstructIQ — relatório de obra por voz | @ui.iliasmiah000 | GER |
| `Dg2gWmDEkHW` | REALTO — análise imobiliária | @juicelab.uiux | GER |
| `DgyNKsTJMmd` | Brimlark — MRR como tanque d'água | @buildindex.dev | CRI |
| `DgsJrKFo77Y` | Carewren — fluxo de clínica | @buildindex.dev | SAU |
| `DfFC15ztulW` | Voyage — operações de viagem | @buildindex.dev | GER |
| `DgxYffmEvWE` | app de produtividade por energia | @juicelab.uiux | GER |
| `Dgu9mSfiL8L` | Orra — operações de agentes de IA | @polishchuk.dsgn | GER |
| `DgutM49v06k` | Liftlark — diário de treino | @buildindex.dev | SAU |
| `Dgu_lsDETD6` | Aurela — resort de iglus sobre foto aérea | @felvrabr | GER |
| `Dgm_WwtNzGD` | Fogbow — suporte com agentes de IA | @ignat.designer | GER |
| `DgkzTI_x2lN` | Fjora — criação de salmão sobre foto aérea | @felvrabr | GER |
| `Dgeiw9sBQUX` | Folitox — site-currículo com pêndulo | @folitox_ai | MPE |
| `Dg0t2tXBYzw` | Billwren — razão de aluguéis | @buildindex.dev | FIN |
| `Dgu-oG2y74f` | Agenvolt — console de agentes | @soidesmax | GER |
| `Dgr9HC_h8Je` | Lading — TMS de frete com agente | @ui.iliasmiah000 | GER |
| `DgplIYsksAe` | Zoya — casa inteligente | @juicelab.uiux | GER |
| `DgnF2lqzAay` | Tessel — carga de trabalho de estúdio | @_code_and_chill_ | GER |
| `DgjnDo2SUqj` | Resolva — suporte com IA | @soidesmax | GER |
| `DghqoKuBvf_` | Orbit — MRR como planeta de partículas | @buildindex.dev | CRI |
| `Df-dXR9MxV0` | Nacre — login com diafragma | @ignat.designer | CRI |
| `DgSOPCPCIUC` | Awe — banco digital | @awedesign_studio | FIN |
| `Dgn29ftvBEE` | Atelier — workspace criativo com IA | @rafanagatani | GER |

Privacidade: as legendas de `Dg5sAwqBo3D`, `Dgr9HC_h8Je`, `Dgu-oG2y74f` e `DgjnDo2SUqj` trazem e-mail ou telefone de
contato, e o último slide dos posts da Juice Lab traz um e-mail. Nada disso foi copiado para a biblioteca: os registros
usam a descrição, não a legenda, e os slides promocionais ficaram de fora.

## 4. Animações

| Post | O que é | Onde entrou |
|---|---|---|
| `Dg0tPH4Il5C` | 7 transições de página de site (@kopp) | `ui-motion` → `page-transitions-and-timing.md` (contam como o momento) |
| `Dgych9EIzJB` | 15 presets de vídeo de lançamento (@wevimotion) | `motion-for-social-video.md` §6 (vocabulário de cena) |
| `Dg0WMxQxsHx` | 20 transições de produto (créditos a Jakub Antalik) | já é o catálogo do `ext-transitions-dev`; ponteiro em §6 |
| `Dg0EdqaB--B` | 10 comportamentos de tab bar | `mobile-app-ui` §3 |
| @buildindex.dev (5 posts) | metáfora física (tanque, planeta, anilhas, cédula, lupa) | `motion-for-social-video.md` §6 |

## 5. Para analisar um a um

| Post | Conta | Assunto | Sugestão |
|---|---|---|---|
| `Dg0eVesx_d8` | @aethera_sti | 4 caminhos para sistema legado (integrar, migrar, refazer, contornar), com o exemplo de uma clínica | não é design; serve de apoio de decisão para o CRM_Gineco (agenda, prontuário e financeiro) |
| `Dgu5YoQBRQZ` | @aethera_sti | 7 níveis de observabilidade (logs, métricas, traces…) | engenharia, fora das skills de design; descartar ou guardar em nota técnica |
| `DggDHIwE6nO` | @sebastianhardy_ | notícias de IA das últimas 24 h | descartar (notícia que envelhece) |
| `DeCGydHswCo` | @rodrigotadewald | processo de design com IA: design system em HTML → refinar → 3D/WebGL | já coberto por `claude-web-design-workflow.md`; sem regra nova |

## Não baixados (limite de acesso anônimo do Instagram)
`Dgu_SUkEThn`, `Dgps6spmyTE`, `Dgkjal8FBbX`, `DfRGnfyH-75`, `DgXCBtntK9P`. Dá para tentar de novo mais tarde ou mandar
prints.
