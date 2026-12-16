# DESIGN.md: portfólio Mario Otavio

> Fonte da verdade visual. Cores e fontes **só** daqui. Se uma referência ou skill sugerir outra coisa, vale este arquivo (ou uma decisão registrada no `PROGRESSO.md`, que vale sobre ele).

> **Ajuste de 08/12 (pedido do Mario, vale sobre este arquivo):** o visual hacker fica **só nos fundos** (campo de pontos do hero, grade de pontos em CSS, símbolo de pontos de #servicos). Rótulos, botões, tags e textos são padrão: rótulo de seção em Archivo 500 14px sem colchetes nem índice, sem comandos falsos, sem prefixos/sufixos de código, sem cursor piscando, sem colchetes de mira. IBM Plex Mono saiu do site (o `MO_` é SVG). Na home, a grade de 12 linhas visíveis deu lugar à grade de pontos. A seção Stack saiu da home. Detalhes no `PROGRESSO.md`.
>
> **Rodada seguinte (08/12):** rótulo de seção = **pílula** de 32px (ponto azul pulsando; claro: `azul-50`/`azul-200`/`azul-700`; escuro: azul 14% / `#8fb0ff`), igual em todas as páginas. Todos os H2 de seção usam **`h2-secao`** (Archivo 800, wdth 62%, caixa alta, `clamp(2.75rem, 5.2vw, 5.75rem)`, linha 0.9); o H1 do hero fica de fora. O Sobre usa as 12 linhas como fundo (exceção à regra das bolinhas). Ordem da home: Hero → Sobre → Faixa → O que eu faço → Projetos → Como eu trabalho → Experiência → CTA.
>
> **Rodada 4 (08/12):** ordem da home **Hero → Sobre → O que eu faço → Projetos em destaque → Como eu trabalho → Faixa → Trajetória → Frases + banner CTA → Footer**. Seções retas (sem `--radius-section`). Preloader = o logo `MO_` desenhando e voando até o header. Projetos em grade 3×3 de 9 heros (`npm run heros`). Trajetória com ano gigante preso. Frases que viram o banner azul do CTA. Footer com faixa xadrez, conectores em árvore, nome gigante e colunas de luz. Loops num único callback do ticker (`lib/loop.ts`).
>
> **Rodada 8 (08/12):** virada só onde a cor muda (`lib/viradas.ts`); seção nova Perguntas frequentes entre Trajetória e o CTA; fundo preto liso nas frases do CTA; roda com borda 1px branca 10%, sem sombra nem brilho; nome do footer a 8px das barras.
>
> **Rodada 9 (08/12):** Perguntas frequentes em formato de conversa (pergunta em balão #16191f à esquerda; resposta em balão azul 10% à direita, recuada até a coluna 4, com avatar `MO_` de 32px; "digitando" de 450ms; símbolo de pontos ao fundo: "?" → três pontos → balão de fala). Ano da Trajetória sempre preenchido em azul. Todo CTA/link de WhatsApp com o ícone `bi-whatsapp` (Bootstrap Icons) à esquerda do rótulo, 16px (18px nos botões grandes). Nenhuma linha entre seções.
>
> **Rodada 12 (08/12):** símbolo do UX/UI virou um wireframe de tela com seleção pontilhada, 4 alças e cursor; Trajetória abre com a headline "Uma caminhada construída aos poucos." + subheadline e termina com as certificações (2 colunas); Sobre com os 4 big numbers de volta na faixa final, em largura total.
>
> **Rodada 11 (08/12):** roda do hero toda em preto e branco (cor e subida só no card sob o mouse/foco); O que eu faço com 5 frentes (símbolos novos: navegador e caneta de vetor) e altura constante; FAQ começa fechado; certificações no Sobre; Trajetória com cabeçalho novo; páginas recalculam o ScrollTrigger quando a altura muda (pins sem salto).
>
> **Rodada 10 (08/12):** o Sobre perdeu as 12 linhas verticais (a exceção `linhas` saiu do `ThemeSection`): fundo preto liso, como as outras seções escuras da home; 2 colunas no desktop (bio, ficha e números nas col 1–7; foto 4:5 nas col 8–12, raio 20, borda 1px branca 10%; placeholder #16191f com o `MO_` até a foto chegar). **Footer sem topo arredondado**: a emenda com o banner azul é reta (exceção `FOOTER_RETO` em `lib/viradas.ts`). Roda do hero girando só em CSS, em velocidade constante (sem desacelerar no hover). CTA: brilho azul atrás das frases desligado em teste (`BRILHO_CTA`).
>
> **Rodada 5 (08/12):** roda do hero só com a captura (raio 16, borda branca 8%, sombra estática); Projetos com 6 destaques em 3×2 (entrada em pontos, inclinação 3D, brilho, número em contorno e painel no hover); virada arredondada só em O que eu faço, Como eu trabalho e Footer; fundo do CTA final com bolinhas, brilho, símbolos de pontos e assets flutuando; barras do footer sempre em movimento.

## 1. Conceito: "terminal editorial"
Base preta, títulos enormes em grotesca condensada, e uma camada fina de interface técnica: grade visível, rótulos em mono com índice, colchetes de mira, cursor azul. O site é de um **dev full-stack que também desenha**, então a interface tem que parecer construída, não decorada.

Três princípios:
1. **Escala antes de efeito.** O impacto vem do contraste entre o título de 18vw e o rótulo mono de 12px.
2. **Azul é sinal.** Só aparece onde há ação, foco, progresso ou cursor. Nunca como fundo grande.
3. **Prova em vez de adjetivo.** Capturas reais, stack real, números reais. O próprio site é a demonstração técnica.

## 2. Referências e o que tirar de cada uma
Abra no navegador (Claude in Chrome, se o Pinterest bloquear) e observe **estrutura e movimento**. Não copie código, texto, imagem, cor ou fonte.

| Referência | O que pegar |
|---|---|
| nasck.vercel.app (favorita) | command palette, "aplicada em" na stack, abas de âncora + progresso no case, card "Próximo projeto", títulos gigantes condensados |
| `mockup/hero.html` (aprovado 07/12) | **o hero**: composição, nome rolante, papéis, roda contínua e faixa. Vale sobre as referências |
| Pin do Pinterest "My Portfolio · Motion Graphics" (vídeo do Mario) | origem da roda de cards e das letras que rolam em 3D. Já adaptado no mockup: não volte ao visual claro/vermelho dele |
| 3D Jack (motionsites.ai) | nome gigante, bio letra por letra, seção clara com topo arredondado |
| gabrielportugalcastilho.com.br | card com tipo, título, descrição, stack e captura com legenda |
| thaynarossoni.com | metadados no topo do case, telas de app em sequência de fluxo |
| digitaldynamus.com.br | breadcrumb, seções numeradas, screenshot longo rolando no hover |
| mourabuild.dev | "Tipo · Categoria", seções 01–04 do case, "Próximo projeto" |
| vsmacedodev.com | filtro por categoria com contagem |
| moura-portfolio (vercel) | visualização full width do projeto |
| gabrielportugalcastilho.com.br · pins do Pinterest · Framer | acabamento geral (prints em `assets/referencias/`) |
| gaianutri, gardance, eduzz, nextpay, yurifitpay | **só ritmo de animação** (tempo, curva, stagger) |

## 3. Tokens

### 3.1 Cores
| Token | Hex | Uso |
|---|---|---|
| `preto` | `#0A0B0D` | fundo escuro |
| `grafite` | `#121419` | cards e superfícies no escuro |
| `linha-escura` | `#1F232B` | grade, bordas, divisórias no escuro |
| `branco` | `#FFFFFF` | texto no escuro, cards no claro |
| `gelo` | `#F4F5F7` | fundo claro |
| `linha-clara` | `#E2E5EA` | grade, bordas no claro |
| `nevoa` | `#8A909A` | texto secundário no escuro (6,1:1) |
| `chumbo` | `#5B616B` | texto secundário no claro (5,7:1) |
| `azul-50` | `#EEF2FF` | painel do tópico ativo/hover em #servicos, fundo do ícone +/− (08/12) |
| `azul-100` | `#DFE6FF` | chips do tópico ativo (08/12) |
| `azul-200` | `#C2D0FF` | borda do selo de número inativo (08/12) |
| `azul` | `#2B59FF` | ação, foco, cursor, progresso, seleção |
| `azul-700` | `#1F3FD1` | número do selo inativo e texto dos chips (6,3–7:1 sobre azul-50/100) (08/12) |
| `azul-claro` | `#8FB0FF` | rótulos mono e realces de texto no escuro (9,2:1) |
| `azul-profundo` | `#0B1B4D` | brilho radial atrás do hero e do CTA |

Regras:
- `azul` sobre `preto` = 3,7:1: só texto ≥ 24px, ícones, bordas e botões preenchidos. Texto corrido azul no escuro usa `azul-claro`.
- Brilhos: `radial-gradient` de `azul-profundo` (ou `azul` a no máximo 18%) para transparente. **Nunca** azul→roxo, nunca multicolor.
- **Cor do projeto** (`projeto.cor` em `projetos.ts`): a cor principal da marca do cliente, usada só no fundo do card, no hero do case e no card "Próximo projeto". Texto sobre ela: branco ou preto, o que passar 4,5:1 (calcular no build, função `textoSobre(cor)`).
- Selo `EM DESENVOLVIMENTO`: mono 11px, `nevoa`, borda 1px `linha-escura`, raio 6px. Sem cor.

### 3.2 Tema por seção
Cada seção declara `data-theme="escuro" | "claro"`. O header lê o tema da seção embaixo dele para trocar as cores.

| Tema | Fundo | Texto | Texto 2 | Linha | Rótulo mono | Foco |
|---|---|---|---|---|---|---|
| escuro | `preto` | `branco` | `nevoa` | `linha-escura` | `azul-claro` | anel 2px `azul-claro` |
| claro | `gelo` | `preto` | `chumbo` | `linha-clara` | `azul` | anel 2px `azul` |

### 3.3 Raios
`--radius-sm` 12px (chips, inputs, botões) · `--radius-card` 16px · `--radius-media` 20px (imagens grandes, cards de projeto) · `--radius-section` 48px (28px no mobile): **virada arredondada só onde a cor muda** (rodada 8; substitui a regra das 3 seções-âncora). Nada de pílula em card grande. O header em pílula é a única forma totalmente arredondada.

### 3.4 Espaçamento
Base 4px. Seções: `py-28` no desktop, `py-20` no mobile (112/80px). Entre título e conteúdo: 48–64px. Entre itens de lista: 24–32px.

### 3.5 Sombras
Quase nenhuma: o escuro não precisa. No claro, cards usam `0 1px 0 var(--color-linha-clara)` + borda. Só o header compacto e a command palette têm sombra: `0 24px 48px -24px rgb(0 0 0 / .6)`.

### 3.6 Bloco `@theme` (colar em `src/index.css`)
```css
@import 'tailwindcss';

@custom-variant xl15 (@media (min-width: 1500px));

@theme {
  --font-display: 'Archivo Variable', 'Arial Narrow', sans-serif;
  --font-sans: 'Archivo Variable', system-ui, sans-serif;
  --font-mono: 'IBM Plex Mono', ui-monospace, monospace;

  --color-preto: #0a0b0d;
  --color-grafite: #121419;
  --color-linha-escura: #1f232b;
  --color-branco: #ffffff;
  --color-gelo: #f4f5f7;
  --color-linha-clara: #e2e5ea;
  --color-nevoa: #8a909a;
  --color-chumbo: #5b616b;
  --color-azul: #2b59ff;
  --color-azul-claro: #8fb0ff;
  --color-azul-profundo: #0b1b4d;

  --radius-sm: 0.75rem;
  --radius-card: 1rem;
  --radius-media: 1.25rem;

  --ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-in-out-quart: cubic-bezier(0.76, 0, 0.24, 1);

  --breakpoint-xl15: 1500px;
}

:root {
  --container: 1280px;
  --gutter: 20px;
}
@media (min-width: 768px) { :root { --gutter: 32px; } }
@media (min-width: 1500px) { :root { --container: 1440px; } }

@utility container-site {
  width: 100%;
  max-width: calc(var(--container) + var(--gutter) * 2);
  margin-inline: auto;
  padding-inline: var(--gutter);
}
```

## 4. Tipografia
Pacotes: `@fontsource-variable/archivo` (importar `wdth.css`, que traz os eixos `wght` 100–900 e `wdth` 62–125) (IBM Plex Mono saiu em 08/12). Preload do woff2 latin da Archivo no `<head>`. Nenhuma outra fonte.

| Utilitário | Fonte | Tamanho | Linha | Peso / largura | Tracking | Uso |
|---|---|---|---|---|---|---|
| `display-hero` | display | `clamp(4.5rem, 17.5vw, 20rem)` | 0.82 | 800 / `font-stretch: 62%` | -0.01em | MARIO OTAVIO (sempre uma linha; o tamanho é ajustado pela largura do container) |
| `display-xl` | display | `clamp(3.5rem, 11vw, 12rem)` | 0.85 | 800 / 62% | -0.005em | PROJETOS, nome do case, VAMOS CONSTRUIR ALGO? |
| `display-l` | display | `clamp(2.5rem, 5.5vw, 5.5rem)` | 0.9 | 750 / 70% | 0 | H2 das seções |
| `numero` | display | `clamp(4rem, 9vw, 9rem)` | 0.8 | 800 / 62%, `tabular-nums` | 0 | 01–04, números da ficha |
| `h3` | sans | `clamp(1.375rem, 1.8vw, 1.75rem)` | 1.15 | 600 / 100% | -0.01em | títulos de card e de item |
| `lead` | sans | 1.125rem → 1.375rem (≥768) | 1.5 | 400 | 0 | subtítulo, máx. 52ch |
| `body` | sans | 1.0625rem | 1.6 | 400 | 0 | texto corrido, máx. 64ch |
| `small` | sans | 0.9375rem | 1.5 | 400 | 0 | descrições de card |
| `label` | sans | 0.875rem | 1.35 | 500 | 0 | rótulos de seção (sentence case), metadados |
| `tag` | sans | 0.8125rem | 1.2 | 450 | 0 | chips de stack |
| `code` | sans | 0.875rem | 1.6 | 400 | 0 | palette, toasts |

Regras: títulos display **sempre em caixa alta** e sem palavra destacada em outra cor, exceto **uma** palavra por página que pode receber o cursor azul `_` no fim. `text-wrap: balance` nos H2, `pretty` nos parágrafos. Nada de itálico.

## 5. Grid e layout
- Container: **1440px** em viewport ≥ 1500px; **1280px** abaixo disso (padding 32px); **mobile** fluido com 20px. Token `container-site` em **todas** as seções, sem exceção. `scripts/check-grid.mjs` adaptado confere (larguras 1920, 1500, 1440, 1280).
- 12 colunas, gap 24px (16px no mobile). Composição padrão: texto nas colunas 1–5, mídia 7–12. Evitar tudo centralizado.
- **Sem barras na `/projetos` (rodada 28):** a página `/projetos` tem fundo preto liso (o token `preto`), sem `GridLines`, brilho ou riscos. (A seção Projetos da home continua como era, com o brilho azul estático no topo.) A única textura ali é o campo de pontos estático (7%) atrás do título da `/projetos`, com máscara em elipse centrada no título (rodada 33); nada de pontos atrás dos cards. O `GridLines` continua nas páginas que ainda o usam (cases, via `ThemeSection`).
- **Grade visível**: componente `GridLines` absoluto em cada seção, 12 linhas verticais de 1px na cor da linha do tema, alinhadas às colunas do container. Opacidade 1 no escuro, 0.7 no claro. `aria-hidden`.
- **Rótulo de seção** (`SectionLabel`): no topo de cada seção, à esquerda, `[03] PROJETOS`, e à direita, alinhado à coluna 12, um índice técnico (`0x03 · 13 itens`). Mono `label`.
- **Virada arredondada só onde a cor muda** (rodada 8): quando o fundo da seção de baixo é diferente do fundo com que a de cima termina (claro ↔ escuro, ou o azul do banner → o preto do footer), a de baixo sobe 48px (28px no mobile) com topo de raio 48 (28): `VIRADA` em `app/lib/viradas.ts`. Com a mesma cor, emenda reta. **Exceção (rodada 10): o footer é sempre reto** (`FOOTER_RETO` + `viradaFooter()`), mesmo vindo do azul do banner. O tema de cada seção é declarado num único lugar (a lista `SECOES` da home; o `handle.temaFim` de cada rota para o footer) e `temVirada()` decide; nada de classe à mão. Os cantos mostram o fundo da seção de cima (ela continua por baixo). **Emendas retas** (rodada 9): a seção de baixo sobe 1px sobre a de cima (regra de CSS por `data-tema`), para não abrir fresta de subpixel com zoom; nenhuma borda, `hr` ou pseudo-elemento divide seções; o preto é sempre o token `preto`. O header continua trocando de tema na borda de cada seção. Shells com `overflow: clip`, nunca `hidden` (senão o sticky quebra).
- Textura: `Grain` (SVG `feTurbulence` em data URI, 3% no escuro, 4% no claro, `mix-blend-mode: overlay`, fixo no body). Sem animação no grão.

## 6. Componentes

### 6.1 `Monogram`
SVG de `src/assets/brand/mo-monograma-*.svg` inline (para trocar a cor por tema com `currentColor` no M e no O; o cursor fica sempre `azul`). Prop `blink`: o cursor pisca (`steps(1)`, 1.1s), parado com movimento reduzido. Altura 24px no header, 20px compacto. Link para `/` com `aria-label="Mario Otavio, início"`.

### 6.2 `Header`
- Topo: largura do container, transparente, `MO_` à esquerda; links Sobre · Serviços · Projetos · Contato no centro (mono 12px caixa alta); à direita, botão `Ctrl K` (chip mono com borda, mostra `⌘ K` no Mac) e botão primário "WhatsApp".
- Após 80px de scroll: vira pílula centralizada de ~920px, fundo `grafite` a 80% com `backdrop-filter: blur(16px)` (único vidro do site junto com a palette), borda 1px `linha-escura`, sombra. Transição 0.5s `ease-out-expo`. Sobre seção clara: fundo `branco` a 85%, borda `linha-clara`, texto preto.
- Mobile: `MO_` + botão `Ctrl K` vira ícone de busca + botão menu; o menu abre folha cheia escura com links grandes em display-l e o WhatsApp. Trava scroll, Esc fecha, foco preso.
- Barra de progresso de leitura de 2px `azul` na base do header nas páginas de case.

### 6.3 `Button`
- `primary`: fundo `azul`, texto branco, 48px de altura, raio 12, padding 20px, ícone `ArrowUpRight` 16px à direita.
- `secondary`: borda 1px, texto do tema (escuro: borda `linha-escura`, texto branco; claro: borda `#CFD3DA`, texto preto).
- `ghost-mono`: só texto mono `label` com `>` antes (`> ver_todos`). Hover: sublinhado desenhando da esquerda.
- **Hover (aprovado em 08/12):** um fundo preenche de baixo para cima: `::before` com `inset: -1px`, `z-index: -1`, `background: var(--fill)`, de `translateY(101%)` a `translateY(0)`, 0.45s `cubic-bezier(.7,0,.3,1)`; o botão tem `position: relative`, `isolation: isolate`, `overflow: hidden`. A cor do texto (e a borda) troca junto em 0.35s com a mesma curva; a seta anda 2px na diagonal; ativo `scale(0.98)`. Vale no `:hover` e no `:focus-visible`; ao sair, o fundo desce pelo mesmo caminho. CSS puro. Com movimento reduzido, a troca de cor é instantânea, sem deslizar. O rótulo nunca muda de caractere (sem scramble).
  - primary no escuro: preenche com `branco`, texto `preto` · secondary no escuro: preenche com `branco`, borda branca, texto `preto`.
  - primary no claro: preenche com `preto`, texto branco · secondary no claro: preenche com `preto`, borda preta, texto branco.
- Links externos: `target="_blank" rel="noopener"` + seta ↗ + texto acessível "(abre em nova aba)".

### 6.4 `Chip` / `Tag`
Mono 13px, altura 32px, borda 1px linha, raio 8, padding 10px. Variante `count` mostra o número à direita em `nevoa` (`React 6`). Estado selecionado: borda e texto `azul-claro` (escuro) / `azul` (claro), `aria-pressed`.

### 6.5 `Bracketed` (mídia com colchetes)
Wrapper de imagem com 4 cantos `⌜⌝⌞⌟` desenhados por pseudo-elementos (14px, 1px, `azul-claro` no escuro, `azul` no claro), afastados 8px da imagem. Legenda opcional abaixo em mono `label`: `FIG.03 — CARDIO DHERMA / HOME`. No hover os cantos se aproximam 4px (0.4s).

### 6.6 `ProjectWheel` (roda do hero)
Os 13 projetos em cards retrato girando num círculo cujo centro fica abaixo da área visível: só o **arco de cima** aparece, cortado no meio, sem disco e sem centro (decisão de 07/12). Referência: `mockup/hero.html`.
- **Geometria:** largura do card `cw = min(200px, 14% da largura)` no desktop e `min(160px, 40%)` no mobile; altura `cw × 4/3`; raio `R = 2.7 × cw` (2.2 no mobile); passo `360° / 13`. Cada card: `rotate(i × passo) translateY(-R)` a partir de um eixo colocado a `R + altura/2 + 22px` do topo da roda. A roda tem `overflow: hidden` e máscara que some nos últimos ~28% de baixo; a faixa do projeto em destaque cobre o pé.
- **Card (rodada 11, vale sobre o resto deste item):** só a captura, raio 16, borda 1px branca a 10%, sem sombra nem brilho. **Todos em preto e branco** (`grayscale(1)`), mesma opacidade, sem escala nem elevação: não existe card central destacado. Só o card sob o mouse (ponteiro fino) ou com foco de teclado ganha cor e sobe (`translateY(-12px) scale(1.04)`), 0.3s, só transform e filter; no toque, todos ficam em preto e branco. Selo "ver projeto ↗": a etiqueta do cursor no mouse; um selo azul dentro do card no foco de teclado. Movimento reduzido: sem subida, só a cor.
- **Faixa do destaque:** ver prompt 04. Nome do projeto embaralha (ScrambleText 0.5s) quando o destaque troca.
- **Interação:** gira sozinha (§7 Roda contínua), em velocidade constante: o hover só acende o card (rodada 10: sem desacelerar); arrastar (mouse e toque, `touch-action: pan-y`) gira na mão, sem inércia; foco por Tab para a roda e leva o card focado ao topo. (O botão pausar/continuar saiu em 07/12.) Card é link para o case, `data-cursor="ver projeto"`.
- **A11y:** ver prompt 04 (pausa obrigatória, faixa sem `aria-live`, `aria-label` por card).

### 6.6.1 `ProjectIndex` (lista `#projetos` da home)
Os mesmos 13 parados, como `ls -la`: uma linha por projeto (número, nome, Tipo · Categoria, até 3 tags, seta), divisórias 1px, linha inteira clicável. Desktop: prévia `capa.webp` em `Bracketed` segue o cursor; mobile: miniatura `roda.webp` à esquerda. Detalhes no prompt 07.

### 6.7 `CapaApresentacao` + `CardProjeto` (rodada 28; a grade e as capas da `/projetos` mudaram nas rodadas 30 a 32, ver 6.7.1)
**CapaApresentacao só na `/projetos` e no "Próximo projeto"; a home mantém os cards próprios** (rodada 29): a faixa expansível de `sections/Projetos.tsx` (desde a rodada 41, a capa da /projetos `capa-card.webp` ocupando o card inteiro, sem moldura de navegador, em "cover" centrado; nos apps a 35% da altura; informações só no hover, entrada em pontos, CSS `.card-projeto`/`.grade-projetos`/`.capa-pontos`). O card da apresentação usa a classe `.card-apresentacao`, para os estilos das duas telas não se cruzarem. O `ProjectTile` e o `NextProject` saíram. Um componente só, `<CapaApresentacao projeto variante="card|grande" />`: o projeto montado em dispositivos sobre um **palco**.
- **Palco:** 4:3 (4:5 abaixo de 768px; `grande`: 2:1), raio 20, borda branca a 6%, fundo #111318. Um brilho radial **único** na cor do projeto (`cor`) saindo do pé central (0.18; 0.28 no hover), granulado estático (`/images/ruido.png`, 128px, 4%) e a malha de pontos a 5% com máscara radial. Nada animado no fundo, nunca gradiente entre duas cores. Canto superior esquerdo (24px): logo branco de 22px ou o nome (15px, 600). Canto superior direito: pílula com o tipo (Landing page / Site institucional / App) em branco a 8% com blur; o Amparo app mostra "Em desenvolvimento" com o ponto azul pulsando.
- **Sites:** navegador (74% do palco, left 8%, top 20%, sangrando pelo pé; topo com raio 12 e barra de 26px #1A1D23 só com 3 pontos) + celular (22%, 30% no 4:5; right 7%, 6% para fora do pé; moldura CSS raio 28, borda 6px #0B0C0E, ilha de 26%, reflexo de 1px branco a 10%). Sem capa mobile: só o navegador, 84% e centralizado (hoje: todos os sites). Sombras: navegador `0 30px 60px rgba(0,0,0,.45)`, celular `0 24px 48px rgba(0,0,0,.55)`.
- **Apps:** três celulares em leque com `capaTelas` (central 31%, reto, na frente; laterais 27%, ±23% do centro, ±6°, mais baixos; no 4:5 os celulares crescem para 40/34% e o leque fecha em ±18%). A TelaExplodida ficou só no hero do case dos apps.
- **Geometria:** variáveis CSS em % do palco (`.palco` em `index.css`), nada medido no JS. Imagens com `width/height`, `srcset` e `sizes` das 2 colunas; lazy, exceto os 2 primeiros cards da `/projetos` (o 1º com `fetchpriority="high"`).
- **Card (`CardProjeto`):** um link só para o case (`aria-label` "Ver o projeto X", descrição como `aria-describedby`), foco com anel azul de 2px a 4px do palco. Abaixo do palco (16px, nunca texto sobre a imagem): nome (Archivo 600, 28/22px) + círculo de 40px com ↗; descrição de 1 linha (2 no mobile) em névoa; "Tipo · Categoria · Papel" e até 3 tags + "+N" (chips de 28px, raio 12, borda branca a 10%). Todos com o mesmo peso.
- **Hover da variante `grande`** ("Próximo projeto"; só mouse, também no foco do teclado), 0.6s power3.out: navegador −6px; celular −14px e −2°; apps com os laterais abrindo mais 4% e girando ±9°, o central −10px; brilho 0.28; a seta gira 45° e o círculo enche de azul de baixo para cima. A bolha azul do cursor saiu na rodada 30.
- **Entrada** (`ScrollTrigger.batch`, uma vez): o palco abre de `inset(14% 0 0 0 round 20px)` a `inset(0)` em 0.9s, os dispositivos sobem 40px (stagger 0.08) e os textos sobem 16px. Movimento reduzido: só fade de 0.3s, e o hover só troca a cor do círculo. Código: `app/components/projeto/animarCards.ts`.
- **Grade:** ver 6.7.1. O "Próximo projeto" do case usa a variante `grande` em largura total.

### 6.7.1 Capas da `/projetos` (grade da rodada 31; capas da rodada 32: bento nos sites; rodada 42: a mão segurando o celular nos apps; rodadas 43 e 44: fileiras de telas paradas atrás da mão; as mesmas capas no topo dos cases dos apps; na home, desde a rodada 46, só os apps usam esta capa)
A home não muda. Na `/projetos`, o card (`CardProjeto variante="card"`) é só uma imagem: a capa é composta em HTML/CSS (`components/projeto/CapaComposta.tsx`, quadro 1280×960) e fotografada pelo `npm run capas` (`scripts/gerar-capas.mjs`, fora do build da Netlify). Rota interna `/capa-preview/:slug` (noindex, só com `CAPA_PREVIEW=1`, nunca pré-renderizada); `?og=1` dá o og:image 1200×630 (nome e tipo à esquerda, a mesma capa à direita) e o slug `projetos` dá o da /projetos.
- **Capas separadas por lugar (rodada 46):** `capaProjetos` (a `capa-card`: bento nos sites, mão nos apps) para a /projetos, o topo dos cases dos apps e os og; `capaHome` para os cards da seção Projetos da home (sites: a captura do hero `hero-600/1200`, avif e webp, `object-top`, numa moldura de navegador de 3 pontos, como antes da rodada 41; apps: a `capa-card` na mesma moldura). Os dois campos são preenchidos pelo `completar()` do `projetos.ts`. O bento não aparece na home.
- **Grade:** 2 colunas a partir de 768px (inclusive 1280, 1440 e 1920), 1 abaixo; gap 32px na horizontal e 64px na vertical.
- **Card:** capa em paisagem 4:3, raio 16, borda branca a 6%; texto embaixo (nome 22px, descrição de 1 linha, "Tipo · Categoria · Papel", até 3 tags). Hover (só `pointer: fine`, também no foco do teclado): imagem a 1.04 em 0.8s e a pílula branca "Ver projeto ↗" no centro (0.35s). Toque: sem pílula. Entrada (clip) e filtros (Flip) como antes.
- **Imagens:** `public/projetos/<slug>/capa-card.webp` (1280w, q82) e `capa-card-640.webp`; `srcset` 640w/1280w com `sizes` das 2 colunas; eager só nos 2 primeiros (o 1º com `fetchpriority="high"`).
- **Uma estrutura só, sem texto:** nenhum nome, logo, pílula de tipo nem fundo de cor com texto; só imagens do próprio projeto. Sem selo na capa (o "Em desenvolvimento" do Amparo app saiu na rodada 45; fica só no topo do case, fora da capa).
- **Sites: bento 12×12** (`CapaSite`): quadro 1280×960, fundo #0B0C0E, sem padding, gap 6px, células com raio 16; sem blur, sem moldura de navegador, sem nada flutuando, sem texto. 5 células (colunas × linhas): **A** 1–8 × 1–7 (hero), **B** 9–12 × 1–4, **C** 9–12 × 5–12 (faixa alta), **D** 1–4 × 8–12, **E** 5–8 × 8–12. Espelhado na horizontal nos cards de posição par (2º, 4º…). Geometria em `components/projeto/capaTamanho.ts` (`caixaCelula`), usada pelo componente e pelo script. Cada célula é um trecho real do site: `bento: {A..E}` em `projetos.ts` com `{pagina, y, h, x?}` (y e h em px da captura de 1920; `x` = foco horizontal 0–1 quando o trecho é mais largo que a célula). O `npm run capas` recorta de `assets/projetos/<slug>/original/<pagina>.png` com sharp (cover na proporção da célula, 2x, webp q86) para `assets/projetos/<slug>/bento/<K>.webp`. Escolha dos trechos: nada vazio, nenhum rodapé genérico, nenhum título cortado no meio, trechos diferentes entre si; nos institucionais, páginas diferentes quando existirem.
- **Apps: a mão segurando o celular sobre fileiras paradas de telas reais** (rodada 45: mão rente ao pé e sem selo; rodada 44: fileiras estáticas; rodada 43: fileiras, mão nítida e tela de abertura; rodada 42: a mão; antes, os celulares 3D da 41, o celular 3D único da 40, os cartões ligados por linhas da 39, a vitrine em leque da 38 e o mosaico 3D) (`CapaApp` no `CapaComposta` + `maoCapa.ts` + `capaFileiras.ts`, dados em `cena` e `capaMao` no `projetos.ts`), 1280×960. Nos cards da /projetos, da home (dentro da moldura de navegador, enquadrada pelo pé, `object-bottom`) e no topo dos cases dos apps é a mesma imagem (`capa-card.webp`), sem animação.
  - Camadas, de trás para a frente: (1) gradiente a 135° (`gradiente`: Amparo #B36A8C → #954B6E → #4B2A3F; Lava Jato #F5C842 → #EEB61B → #9A6A00), linhas diagonais de 1px (branco a 5%, a cada 14px, máscara radial), grão a 3% (tira as faixas); (2) o nome gigante (centrado, 110% da largura, SVG `textLength`: "amparo" em Quicksand 700 a branco 12%; "LAVA JATO" no display condensado 800 a preto 10%); (3) 3 fileiras de telas reais, o grupo girado −8°, a 88% de opacidade, a de cima e a de baixo a 90% do tamanho; (4) vinheta radial preta a 40% só no miolo atrás do celular; (5) sombra, tela de abertura e mão. Nada sobrepõe o celular nem a mão.
  - Fileiras (`capaFileiras.ts`), paradas: cartões retrato de 330px de altura com o print real, raio 16, sombra suave (0 10px 22px preto a 28%), gap 26; 10 telas por fileira, sem repetir na mesma fileira e sem a tela de abertura. As 10 telas cobrem toda a parte visível da fileira (calculada do quadro girado); a sobra vira um deslocamento horizontal diferente por fileira (20%, 85% e 50% da sobra), para as telas não formarem colunas alinhadas.
  - Telas: Amparo, as do manifest em `assets/projetos/amparo-app` (fora sos/05, a tela Mais, mais/06-seguranca e as com CPF: entrada-08, mais-04, mais-05; nada do modo disfarce); Lava Jato, as do Figma usadas no case.
  - Foto: `assets/projetos/_capas/mao-celular.png` (fundo transparente, tela verde #00FF00), a mesma para os 2 apps. `npm run mao` acha o verde pelos pixels, ajusta uma reta a cada borda e cruza as retas (`capaMao.cantos`), registra a 1ª linha do aparelho (`capaMao.topo`) e gera `mao-celular-recortada.png`: verde transparente (borda gradual, despill; 0 pixel verde), pixels quase brancos na borda de fora removidos (0 na foto atual) e o punho, que a foto corta reto na borda esquerda, prolongado 480px para a esquerda com a própria malha (colunas da borda repetidas no período em que a malha emenda, 130px, com a borda de cima reta na altura do corte). Conferência dos cantos: `/capa-preview/mao` (só em dev).
  - Mão: 100% nítida e opaca, sem máscara, fade, blur ou vinheta na base. O pé da foto fica no pé do quadro (`bottom: 0`): o pulso e a manga aparecem e saem pela borda de baixo; o punho prolongado passa da borda esquerda, então não há corte vertical. Escala pelo topo do aparelho a 7% da borda de cima (aparelho com ~78% da altura, centrado na horizontal, o maior elemento). Sombra só atrás: a silhueta da foto recortada (com o polígono da tela) no tom escuro, 30px à direita e 36px para baixo, blur 24px, a 45%.
  - Tela do celular = tela de abertura de cada app (Amparo: 1º slide do carrossel de entrada, "Você não está sozinha"; Lava Jato: "Tela inicial" do Figma, frame 1:2, janela 3–98% da altura). Por baixo da foto, levada aos 4 cantos por homografia (`matrix3d`) com 2px de sobra e raio de ~10% da largura, em "cover" na proporção da tela da foto; reflexo de vidro branco a 6% na diagonal.
  - Geração: `npm run capas` fotografa a composição inteira (`capa-card.webp` 1280 e 640, og 1200×630).

### 6.7.2 CTA azul em pixels (só na `/projetos`, rodada 30)
`sections/FechamentoPixels.tsx`. O CTA da home (`Fechamento`) fica como está. Um canvas cobre a seção com uma grade de quadrados de 24px (16px abaixo de 768px). Com ScrollTrigger (scrub 0.6, do topo da seção a 90% da tela até 30%), os quadrados viram #2B59FF em onda, de baixo para cima, com atraso aleatório por coluna (até 0.18) e um ruído leve por quadrado, até o bloco ficar azul liso. Só com 100% azul entram o título (SplitText em linhas com máscara, 0.8s expo.out), o texto e o botão do WhatsApp, junto com os pontos que reagem ao mouse e os símbolos `</>` e tela; rolando de volta, o texto sai e a onda se desfaz. Sem loop: o canvas só redesenha no `onUpdate` do tween; DPR até 2; medidas só no ResizeObserver. Movimento reduzido: fundo já azul e o texto entra com fade.

### 6.7.3 Topo da `/projetos` (rodada 33)
- **Hero centralizado:** pílula "Portfólio", H1 "PROJETOS" (`display-xl`, letras sobem com SplitText) e subtítulo (`lead` nevoa, max-width 640px), tudo no centro. Sem contagem no H1.
- **Big numbers** entre o hero e os filtros: 4 números centralizados em 4 colunas (2×2 abaixo de 768px), sem linhas nem bordas; `<dl>` com o número em cima (`.numero-projetos`: display condensado 800, `clamp(72px, 9vw, 140px)`, branco) e o rótulo 16px nevoa embaixo. Valores calculados de `projetos.ts` (total; institucionais + landing pages; apps), menos os anos em tecnologia (`sobre.numeros`, do COPY.md). Sem "+" e sem arredondar. Entrada: ScrollTrigger `once`, cada número conta de 0 ao valor em 1.2s (power2.out, snap inteiro), stagger 0.12, rótulos sobem 12px com opacidade. O valor final está no HTML pré-renderizado; com movimento reduzido não anima. Espaço: 96px acima e abaixo (64px no mobile).
- **Filtros** no fluxo normal, centralizados (quebram em 2 linhas no mobile), sem sticky e sem fundo; contagem nas pílulas, `?tipo=` na URL e Flip como antes.

### 6.8 `CommandPalette`
- Abre com `Ctrl K`, `⌘ K` ou `/` (fora de inputs), e pelo botão do header. `<dialog>` modal, 640px, fundo `grafite` a 92% + blur 16px, borda `linha-escura`, raio 16.
- Campo com `>` azul piscando antes do texto. Grupos: **Projetos** (os 13), **Tecnologias** (filtra projetos que usam), **Seções**, **Ações** (Chamar no WhatsApp, Baixar CV, Copiar e-mail, GitHub, LinkedIn).
- Teclado: ↑↓ navega, Enter executa, Esc fecha, Tab fica preso. `role="combobox"` + `listbox`, `aria-activedescendant`. Busca sem acento e sem caixa (`normalize('NFD')`).
- Rodapé da palette em mono: `↑↓ navegar · ↵ abrir · esc fechar`.

### 6.9 `Cursor`
Só desktop com ponteiro fino e sem movimento reduzido (`(pointer: fine) and (prefers-reduced-motion: no-preference)`). Ponto de 8px `branco` com `mix-blend-mode: difference`, segue o mouse com `gsap.quickTo` (0.35s). Sobre `[data-cursor="ver projeto"]` vira etiqueta mono 12px "ver projeto ↗" com fundo `azul`, 0.3s. Sobre links e botões cresce para 32px vazado. Rodada 28: sobre o palco dos cards (`[data-cursor-bolha]`) vira uma bolha azul de 64px com "Ver projeto" (13px). O cursor do sistema continua visível em campos de texto.

### 6.10 `Marquee`
Só no rodapé: duas cópias da faixa, `xPercent` 0 → -50. Ver §7.

### 6.11 `SiteViewer` (visualização full width do case)
- Barra superior mono: abas por página (Home, Sobre…; só aparece se houver mais de uma), toggle Desktop/Mobile (só se houver capturas mobile), botão "Tela cheia".
- Desktop: a página exportada em fatias de ~2000px (WebP, `srcset` 1x/2x, `width`/`height`, lazy a partir da 2ª fatia) empilhadas sem espaço, na largura do container, dentro de um "chrome" de navegador mínimo (barra 36px `grafite`, 3 pontos `linha-escura`, URL falsa em mono **sem domínio real do cliente**: `projeto/cardio-dherma`).
- Mobile: frame 390px centralizado com moldura de 12px `grafite`, raio 40.
- Barra de progresso de leitura própria. Esc/voltar sai da tela cheia.

### 6.12 `PhoneJourney` (case de app)
Celular sticky no centro (moldura própria em CSS, sem mockup de marca), à esquerda o texto curto de cada etapa, à direita a barra de progresso vertical com os passos em mono (`01 abrir`, `02 cadastro`…). As telas trocam por crossfade + y 24px quando a etapa cruza o meio da tela. Mobile: celular no topo, texto embaixo, sem pin (lista em sequência).

- **Amparo app (rodada 34):** as etapas vêm da `jornada` do manifest das capturas, com título (h3) e texto curto embaixo; o progresso lista os títulos.

### 6.13 `FlowGallery` + `Lightbox`
Telas agrupadas por fluxo (título mono do fluxo + grade de celulares de 4 colunas, 2 no mobile). Clique abre `Lightbox` (`<dialog>`, setas, Esc, contador `03/12`, foco preso, swipe no mobile).
- **Amparo app (rodada 34):** fluxos na ordem do manifest (Primeiros passos, Início e guia, Pedido de ajuda, Ocorrências, Rede de apoio, Conta e conteúdo), cada um com a linha de descrição. Grade com o título curto da tela; o lightbox mostra título + legenda e, nas telas que rolam, a versão `-inteira`, rolando dentro do celular. Telas em WebP 450w/900w por `srcset` (`TelaImg` com `tamanhos`).

### 6.13.1 Vídeo do protótipo (rodada 34)
Depois das telas, rótulo "Vídeo do protótipo" e a gravação real do app (SOS: segurar o botão → alerta enviado) na mesma `PhoneFrame` da jornada (280px). Mudo, em loop, `preload="none"` + poster, toca só com 50% dele na tela e pausa ao sair; controles nativos para pausar. Movimento reduzido: não toca sozinho. WebM (VP9) + MP4 (H.264), sem os 2s iniciais de carregamento.

### 6.13.2 Modo disfarce
O modo disfarce do Amparo app **não aparece em lugar nenhum do app no portfólio**: nem tela, nem texto, nem capa. Telas que o citam ficam fora do manifest.

### 6.14 `DitherField` (three.js)
O único 3D do site. Plano em tela cheia com shader que desenha uma grade de pontos (dithering ordenado Bayer 4×4) a partir de um ruído simplex 2D lento; pontos `azul` e `azul-claro` sobre transparente; o mouse "acende" um raio de 180px (pontos crescem e ficam `branco`). Usado **no fundo do hero inteiro** (opacidade 0.55, sumindo para baixo, atrás do nome e da roda) e atrás do CTA final. Uma instância por vez fica ativa (a outra pausa fora da tela).
- `React.lazy` + `Suspense` com fallback estático (PNG do mesmo padrão).
- `dpr={[1, 1.5]}`, `frameloop="demand"` quando parado, `invalidate()` no ticker só enquanto visível (ScrollTrigger `onToggle`).
- Desligado em movimento reduzido (mostra o PNG) e no mobile com `hardwareConcurrency <= 4`.

### 6.15 Outros
`SectionLabel`, `GridLines`, `Grain`, `Breadcrumb` (mono, `Início / Projetos / Cardio Dherma`), `AnchorTabs` (abas sticky do case com indicador azul deslizando), `NextProject` (card grande na cor do próximo projeto, nome em `display-xl`, hover: imagem sobe e o nome embaralha), `StatusBadge`, `Timeline`, `ThemeSection`.

### 6.16 `NomeRolante` e `Papeis` (hero)
- **NomeRolante:** cada letra do H1 é um cilindro com duas faces: a da frente cheia (`branco`) e a de trás em contorno (`-webkit-text-stroke` ~0.2vw, `azul-claro`, texto transparente). As faces ficam a ±0.36em do eixo, `backface-visibility: hidden`, `perspective: 5em` por letra. Ver §7. Espaço entre palavras = 0.22em.
- **Papeis:** dois blocos lado a lado com `+` em mono entre eles (no mobile empilhados, sem o `+`). Cada bloco: legenda mono 11px `nevoa` em cima (`// código · front + back` e `// interface · Figma`), embaixo o título em Archivo 700, `clamp(22px, 2.5vw, 38px)`, largura 100% (não condensada), com ícone em caixa mono à esquerda (`</>` e `◇`, borda 1px `azul`, raio 6, texto `azul-claro`). `Desenvolvedor Full-stack` em `branco`; `UX/UI Designer` em `azul-claro` com o cursor azul piscando no fim. Sublinhado de 2px (gradiente `azul` → `azul-claro`) que se desenha da esquerda e some pela direita, um bloco de cada vez (6s, o segundo com 3s de atraso).

## 7. Movimento
Stack: GSAP 3.15 + `@gsap/react`, plugins **ScrollTrigger, SplitText, ScrambleTextPlugin, DrawSVGPlugin** (todos gratuitos). Lenis 1.3 no ticker do GSAP (copiar `src/lib/gsap.ts` do Amparo e somar o ScrambleText). `useGSAP({ scope })` em toda seção. `gsap.matchMedia()` com o `MQ` do Amparo: desktop, mobile e reduce (reduce = tudo visível e parado, sem Lenis).

Curvas: entradas `expo.out`; scrub `none`; transições de estado `power3.inOut`. Durações: 0.6–1.1s em entradas, nunca mais que 1.4s.

| Padrão | Onde | Parâmetros |
|---|---|---|
| **Boot** (preloader) | início, 1ª visita da sessão | fundo preto; 4 linhas de log em mono aparecem a cada 0.18s com `ok` em `azul-claro`; contador `000→100` no canto inferior direito; última linha vira `MARIO OTAVIO` por ScrambleText (0.5s, chars `01ABCDEFGHIJKLMNOPQRSTUVWXYZ_`); saída: o painel sobe com `clip-path` (0.6s `power3.inOut`). **Total < 1,5s.** `sessionStorage` `mo:boot`. |
| **Máscara de linha** | H1 e display-xl | SplitText `lines` com `mask: 'lines'`, `yPercent 110 → 0`, 1s `expo.out`, stagger 0.08 |
| **Scramble de rótulo** | `SectionLabel` ao entrar | ScrambleText 0.4s, uma vez, revela da esquerda, chars `01_/<>[]` |
| **Appear** | parágrafos, cards, chips | `y 24`, `opacity 0` → final, 0.8s `expo.out`, stagger 0.06. **Sem blur** (o blur do Amparo fica para trás; aqui é corte seco, mais técnico) |
| **Nome rolante** | hero | cada letra gira `rotateX` 0 → -180° → -360° num ciclo de 7s (parada 30%, gira 16%, parada 26%, gira 16%), curva `cubic-bezier(.7,0,.3,1)`, atraso de 60ms por letra (onda da esquerda para a direita), começando 1.2s depois da entrada. O `DitherField` acende em volta do mouse. Em GSAP: timeline com `repeat: -1` e `stagger: 0.06` |
| **Roda contínua** | hero | rotação constante de **9°/s** (40s por volta). **Rodada 10: só CSS** (`@keyframes roda-gira`, linear, infinito; `will-change` só no contêiner), sem JS por quadro, sem desacelerar no hover e sem inércia; arrastar reposiciona o tempo da animação (`dx × 0.12°`). O destaque é o card mais perto do topo, conferido uma vez por passo. Pausa (`animation-play-state`) fora da tela, com a aba oculta e com foco. Movimento reduzido: parada |
| **Letra por letra** | bio do Sobre | SplitText `chars`, opacidade `0.15 → 1`, `scrub: true`, de `top 75%` a `bottom 60%` |
| **Prévia que segue** | lista `#projetos` | prévia da capa segue o cursor com `quickTo` (0.4s), crossfade 0.25s ao trocar de linha, nome embaralha 0.4s |
| **Linha desenhando** | timeline | DrawSVG `0% → 100%` com scrub; o ponto de cada item acende (`azul`) quando a linha passa |
| **Contagem** | números da ficha e dos chips | `0 → n` em 1s `power2.out`, ao entrar, `tabular-nums` |
| **Marquee infinito** | rodapé | duas cópias, `xPercent -50`, 30s linear, pausa fora da tela (`onToggle`) |
| **Header pílula** | global | ver §6.2 |
| **Troca de página** (rodada 31) | site inteiro | cortina azul (#2B59FF) em faixas verticais (6 no desktop, 4 de 768 a 1279px, 3 no mobile; 1px de sobreposição, topo arredondado de 12px enquanto sobe) cobre a tela da esquerda para a direita (0.4s cada, stagger 0.04, power3.inOut) enquanto a página atual desce 40px e vai a 0.6; com a tela coberta só o "_" do MO_ em branco (40px) pisca (steps(1), 2 vezes em 0.35s) até a rota nova estar pronta (renderizada + imagens do 1º viewport, no máximo 1.2s); as faixas continuam subindo da direita para a esquerda (0.42s, stagger 0.03) e a página nova sobe de 40px com fade. As animações de entrada da página nova só começam depois da última faixa (a timeline global do GSAP fica pausada com a tela coberta). Sem texto, nome de página ou contador. ~1.0–1.3s. Voltar/avançar: só a saída. Primeira carga: nada (o preloader faz esse papel). Toda troca começa no topo (Lenis `immediate`), foca o `h1` e anuncia o título (`<output aria-live>`). Externos, nova aba, Ctrl/Cmd/Shift/meio e âncoras na mesma página passam direto. Movimento reduzido: véu azul com fade de 0.2s. Código: `components/shell/PageTransition.tsx` |

Regras técnicas:
- Animar só `transform`, `opacity`, `clip-path` e `strokeDashoffset`. `will-change` só durante a animação.
- Loops (roda, nome rolante, marquee do rodapé, DitherField, cursor piscando) só rodam visíveis.
- `ScrollTrigger.refresh()` depois de `document.fonts.ready` e do load das imagens da seção.
- O texto nunca começa invisível sem JS: estados iniciais aplicados pelo GSAP (`gsap.set` dentro do matchMedia), não por CSS.

## 8. Imagens e assets
```
src/assets/brand/      mo-monograma-branco.svg, mo-monograma-preto.svg, favicon.svg
public/images/eu/      sobre.webp (a única foto do site, na seção Sobre; entra depois)
public/images/projetos/<slug>/
   capa.webp (1800×1200), roda.webp (600×800 e 300×400, retrato 3:4)
   desktop/<pagina>-01.webp… (fatias de 1440×~2000, 2x = 2880 de largura)
   mobile/<pagina>-01.webp… (390, 2x)
   telas/<fluxo>-01.webp… (apps)
   capa-900 (3:2), capa-640 e capa-1280 (4:3, pilha da home) — `npm run capas`
   camadas/01-fundo, 02-conteudo, 03-acoes, 04-destaque.webp (apps, TelaExplodida) — `npm run camadas`
public/og/             og-home.png, og-<slug>.png (1200×630)
public/cv/             mario-otavio-cv.pdf
```
- `npm run images` (o `process-images.mjs` do Amparo adaptado) gera WebP/AVIF e os tamanhos; `npm run slices` (novo) corta as capturas longas em fatias de 2000px.
- **Camadas da TelaExplodida (apps):** no Figma do app (Amparo app `uq8ZErrErmrt2lCfLPq6j3`, Lava Jato `LQ4b9oAoLUcHCUiNwg57Lg`), separar a tela principal em 4 frames do mesmo tamanho, fundo transparente: `01-fundo` (o fundo da tela, raio 28, sem moldura de celular), `02-conteudo` (cards, textos, listas), `03-acoes` (ações principais: SOS no Amparo, agendar no Lava Jato), `04-destaque` (um elemento solto: notificação/toast). Exportar PNG 2x, salvar em `assets/projetos/<slug>/camadas/` e rodar `npm run camadas` (gera os WebP de 900px e `app/content/camadas.json`). Até lá, o componente mostra placeholders.
- Foto com cor natural, sem filtro. **Só existe uma foto do Mario, na seção Sobre**, e ela entra depois: até lá, o layout do Sobre funciona sem ela.
- `alt`: capturas → "Página inicial do site da Cardio Dherma, clínica médica"; fatias seguintes → `alt=""` (decorativas, a primeira descreve).

## 9. Acessibilidade e qualidade
- Um `h1` por página. Headings em ordem. `lang="pt-BR"`.
- Foco visível em tudo (anel do tema, §3.2). Skip link "Pular para o conteúdo".
- Áreas de toque de 44px, 8px entre alvos. Nada estoura em 320px.
- `prefers-reduced-motion`: sem Lenis, sem preloader, sem cursor, sem scrub, sem 3D; tudo visível e estático.
- Lighthouse ≥ 90 nas 4 categorias, CLS < 0.05, LCP < 2,5s em 4G.

## 10. O que não fazer
- Gradiente azul→roxo, neon, glow em texto, glassmorphism além do header e da palette.
- Ícones de brilho/sparkles, emoji como ícone, ilustração 3D genérica, mockups de marca (iPhone com logo da Apple).
- Bento de features, três cards iguais com ícone + título + texto, tudo centralizado.
- Verde "terminal" (`#00FF00`) ou Matrix. O hacker aqui é tipografia e grade, não chuva de código.
- Inter, Geist, Space Grotesk, Poppins ou qualquer fonte fora do §4.
- Depoimento, logo de cliente em faixa de "confiam em mim", métrica inventada, selo "no ar".
- Raio de pílula em card grande; sombra pesada no escuro.
