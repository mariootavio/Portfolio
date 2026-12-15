# PROGRESSO: portfólio Mario Otavio

> Leia este arquivo antes de qualquer coisa. Atualize ao fim de **cada** prompt: status, decisões e próximo passo.

Última atualização: 15/12/2026 · Repositório: [mariootavio/Portfolio](https://github.com/mariootavio/Portfolio) (branch `main`) · Deploy: [PREENCHER] `*.netlify.app`

## Situação atual
15/12 (correção pós-rodada 30, a última): o localhost não abria a /projetos ("Cannot find module '~/sections/FechamentoPixels'"). O componente existe e está no commit da rodada 30; o servidor de desenvolvimento aberto antes de o arquivo ser criado guardou o erro. Nada mudou no código. Antes, 15/12 (rodada 30): na /projetos, capas geradas como imagem em 3 formatos (navegador, mosaico e título, sem vizinhos repetidos), grade de 3/2/1 colunas, hover com zoom e a pílula branca "Ver projeto ↗" (a bolha do cursor saiu) e o CTA azul nascendo em pixels com o scroll antes do texto. A home não mudou. Antes, 15/12 (rodada 29): a seção Projetos da home voltou a ser a da rodada 27 (faixa expansível com moldura de navegador; restaurada pelo git e conferida igual ao commit `63b3c5a`). A capa "mini apresentação" fica só na /projetos e no "Próximo projeto" dos cases. Antes, 15/12 (rodada 28): página /projetos refeita com capas em "mini apresentação" (`CapaApresentacao`: o projeto em navegador/celulares sobre um palco com o brilho da cor do projeto), card novo com nome, descrição, tipo/categoria/papel e tags abaixo do palco, fundo preto liso sem barras, hero da /projetos com "PROJETOS (13)", filtros colados com Flip, "Próximo projeto" dos cases com a capa grande e og:image gerada da própria capa. Antes, 15/12 (rodada 27): "Tem um projeto em mente?" voltou a acender de cinza para branco palavra por palavra com o scroll, dentro da caixa com blur. Antes, 15/12 (rodada 26): "Vamos tirar ele do papel." também na caixa com blur (teste; ela some com fade logo antes do azul nascer), as duas caixas com borda #8FB0FF a 35%, e os ícones do banner azul com a mesma matriz de pontos de "O que eu faço" (retos, completos, voltando exatos depois do mouse) e ~320/~360px de largura quando cabe. Antes, 15/12 (rodada 25): "Tem um projeto em mente?" só com as 11 capturas desktop dos sites (as telas de celular saíram) e as tecnologias, espalhadas pelo fundo todo, inclusive atrás da frase; em teste, o título numa caixa com blur (`TITLE_GLASS` no `Fechamento.tsx`). Antes, 15/12 (rodada 24): fase preta de "Tem um projeto em mente?" com 13 capturas (11 sites e 2 apps) e 25 tecnologias, espaçadas por igual em toda a seção (cantos, laterais do título, meio-baixo e base); no banner azul, o destaque do cursor com a mesma força na seção inteira (antes ficava a 15% na faixa do texto) e os ícones `</>` e tela com cursor maiores, retos, sem ponto faltando e a 50%. Antes, 15/12 (rodada 23): transição para o CTA azul de volta à da rodada 20 (o bloco azul nasce no `_` da frase, estica até a largura dela e cresce até virar a seção); card da Prime2B com o cargo "Web Designer" e sem a tag "Design system"; fase preta de "Tem um projeto em mente?" com todas as 11 capturas e as 14 tecnologias espalhadas pela seção inteira, a ~60px do texto; no banner azul, os mesmos símbolos `</>` e tela com cursor de "O que eu faço", em branco a 40%, reagindo ao mouse como lá. Antes, 15/12 (rodada 22): "Como eu trabalho", a faixa diagonal e a Trajetória em #FFFFFF contínuo, sem topo arredondado nem sombra entre elas, com a grade de pontos sem emenda; cards da Trajetória só com borda. Antes, 15/12 (rodada 21): CTA final sem three.js. No banner azul, 2 símbolos de pontos (dev e tela, o mesmo componente de "O que eu faço") e o destaque do cursor reforçado; a fase preta sem nenhum azul, com as miniaturas e as pílulas espalhadas fora da área do texto, e o azul subindo da borda de baixo. Antes, 15/12 (rodada 20): FAQ com a pergunta nova "Você faz ajustes em sites que já existem?" (7 perguntas), respostas novas em "Você faz só o design..." e "E depois que o projeto vai ao ar?", balões de resposta da coluna 6 à 11 (até 560px) com o avatar MO_ na 12 e sem a linha do brilho azul na emenda com o CTA. Antes, 14/12 (rodada 19): tags da Trajetória com a logo da tecnologia (Simple Icons, em azul), 24px (16px no mobile) entre a pílula e o título em todas as seções, cards de Projetos 12% mais altos, o símbolo de "O que eu faço" descendo até o tópico aberto, FAQ na grade de 12 colunas com as respostas confirmadas (sem selo, uma pergunta a menos) e o banner azul do CTA final com pontos que reagem ao mouse e objetos 3D em linhas. Antes, rodada 18: preloader novo (só o logo: pontos que se juntam no MO_, contador ligado ao carregamento real, mín. 2,8s e máx. 6s, painel que sobe entregando o hero), cards de Projetos ~25% mais baixos (4:3 no mobile) e uma rodada de desempenho (header, roda e faixa do hero só com transform/opacidade e sem blur). Boi Delivery com a captura nova da landing. Antes, rodada 17: todos os cards de Projetos (apps incluídos) na mesma moldura de navegador; em repouso só a captura, e no hover/foco entram nome, tipo e até 3 tags à esquerda sobre um fade curto. A recaptura do Boi Delivery no Figma não foi feita (o conector do Figma não abriu). Antes, rodada 16: cards de Projetos de volta à estética da rodada 14 (fundo neutro e moldura de navegador), com o nome e o tipo sobre o pé da captura no lugar da faixa preta; as cores por projeto e o notebook saíram. Antes, rodada 15: cards de Projetos na cor de cada projeto com a captura num notebook e o nome na tela (a faixa preta saiu); Trajetória em fundo branco com a virada arredondada, Prime2B sem GSAP e tags em 1 linha. Antes, rodada 14: Trajetória com o fundo original, vão fixo entre os cards e linha do tempo com marcadores e um ponto só; cards de Projetos em faixa expansível. Antes, rodada 13: símbolo do UX/UI refeito (janela + seta grande), hover dos cards de projetos legível em qualquer captura (scrim no painel) e sem a tag "Netlify Functions". Em commit separado, o **teste da Trajetória**: cards brancos com rótulo "ano · tipo", linha com ponto em scrub e o ano atual em contorno ao fundo (aguarda aprovação). Antes, 08/12 (rodada 12): símbolo novo do UX/UI, Trajetória com headline, subheadline e certificações no fim, Sobre com bio nova e 4 big numbers na faixa final. Antes, rodada 11: FAQ começa fechado, Trajetória com cabeçalho e itens revisados (sem TCC), O que eu faço com 5 frentes, certificações no Sobre, roda do hero em preto e branco (cor só no hover) e o pin do CTA sem texto pulando. Antes, ajuste de conteúdo pós-rodada 10: a frente 3 voltou a ser "IA & Automação" e a Trajetória ganhou 5 itens em ordem cronológica (início da graduação, estágio e PJ na MW Online, Prime2B atual, graduação concluída). Antes, rodada 10: Sobre sem as linhas e com a coluna da foto (placeholder MO_ até a foto chegar), roda do hero girando só em CSS em velocidade constante, carga e rolagem mais leves (montagem das seções no ocioso), footer com emenda reta, Trajetória com o título "DO WORDPRESS AOS AGENTES DE IA." e, em teste, o CTA sem o brilho azul. Antes, rodada de conteúdo: o site inteiro com os fatos novos do Mario: formado em Ciência da Computação (UNIRP, 2023–2026), 4 anos na área, a frente de IA virou Agentes de IA & Chatbots, e saíram n8n, OpenAI, Claude, Gemini e os Embaixadores Google; CV novo. Antes, rodada 9: Perguntas frequentes em formato de conversa (balões, "digitando" e símbolo de pontos ao fundo), nenhuma fresta entre seções, banner CTA com respiro entre título e subtítulo, ano da Trajetória sempre preenchido e o ícone do WhatsApp (Bootstrap Icons) em todos os CTAs do WhatsApp. Antes, rodada 8: virada arredondada só onde a cor muda, nome do footer quase nas barras, seção nova Perguntas frequentes, fundo liso nas frases do CTA e hover simples na roda. Antes, rodada 7: preloader com fundo liso e barra 0–100%, a roda do hero acendendo o card sob o mouse e a Trajetória em ordem crescente. Antes, rodada 6: footer com as barras no pé e sem delimitadores, o banner azul nascendo do cursor `_` da frase 2, Projetos sem numeração e os assets do CTA espalhados pela tela. Antes, rodada 5: roda do hero só com a captura, Projetos com 6 destaques em 3×2 e cards com mais vida, virada arredondada só em O que eu faço/Como eu trabalho/Footer, fundo do CTA final preenchido e barras do footer sempre em movimento. Antes, rodada 4: preloader com o logo MO_, seções retas (sem virada arredondada), Projetos 3×3 com 9 heros, Como eu trabalho sem "Você recebe", faixa entre Como eu trabalho e Trajetória, Trajetória com ano gigante preso, frases + banner CTA e footer animado. Antes, 08/12: pílula de rótulo e `h2-secao` no site todo, faixa cruzada, CTA em O que eu faço, Projetos em grade de capas e a seção nova Como eu trabalho. Antes, 08/12: visual hacker só nos fundos (rótulos, botões e textos padrão, sem IBM Plex Mono), #projetos virou uma pilha de 6 destaques e os apps usam a TelaExplodida no site todo. Seção Stack saiu da home. Deploy segue pendente (login da Netlify).

## Mapa
**Fase 1, para começar:** 00 → 04. Termina com o hero aprovado (`mockup/hero.html`) rodando no site. Só depois siga para a fase 2.

| # | Prompt | Entrega | Status |
|---|---|---|---|
| 00 | Setup e fundações | projeto, rotas, tokens, fontes, libs do Amparo, `/kit` | ✅ |
| 01 | Assets do Figma | capturas exportadas, fatiadas e otimizadas (`capa` + `roda`) | ✅ |
| 02 | Shell | Header, CommandPalette, Cursor, PageTransition, Grain, GridLines | ✅ |
| 03 | Preloader boot | abertura | ✅ |
| 04 | **Hero com a roda** | `#inicio` (variação G) | 👀 |

**Fase 2, o resto do site:**

| # | Prompt | Entrega | Status |
|---|---|---|---|
| 05 | Sobre / whoami | `#sobre` | ✅ |
| 06 | O que eu faço | `#servicos` (claro), remodelado em 08/12 | ✅ |
| 07 | Projetos (home) | `#projetos` faixa expansível de 6 destaques, nome sobre a captura (rodadas 14 e 16; a troca da 28 foi desfeita na 29) | 👀 |
| 07b | Faixa cruzada | entre Como eu trabalho e Trajetória (rodada 4) | 👀 |
| 07c | Como eu trabalho | `#processo` (08/12) | 👀 |
| 09b | Trajetória | ano gigante preso (rodada 4); cards + linha do tempo, fundo branco (rodadas 13–15) | 👀 |
| 10b | Frases + banner CTA + footer animado | rodada 4 | 👀 |
| 08 | Stack aplicada | `#stack`, **saiu da home em 08/12** | — |
| 09 | Experiência | `#experiencia` (claro) | ✅ |
| 10 | CTA final + rodapé + DitherField | `#contato` | ✅ |
| 11 | Página /projetos | hero + filtros colados + grade de CapaApresentacao (rodada 28) | 👀 |
| 12 | Case de site | `/projetos/:slug` + SiteViewer | ✅ |
| 13 | Case de app | PhoneJourney + FlowGallery + Lightbox | ✅ |
| 14 | 404, SEO, performance e deploy | auditoria final | 🟨 (falta deploy) |

Legenda: ⬜ não começado · 🟨 em andamento · ✅ pronto · 👀 aguardando revisão do Mario

## Pendências do Mario
- [ ] Revisar a lista de tecnologias da faixa de logos do hero (`app/content/stack.ts`)
- [ ] **Exportar as camadas da TelaExplodida** (Amparo app e Lava Jato) no Figma: passo a passo em DESIGN §8. Depois: `npm run camadas`, conferir e commitar. Até lá aparecem placeholders.
- [ ] Conferir os 6 destaques da home (campo `destaque` em `projetos.ts`)
- [ ] Conferir as cores de marca extraídas no prompt 01 (cor extraída, conferir): Vision2B `#FF3300` · Boi Delivery `#FDD039` · Cardio Dherma `#DAA520` · Originare `#BE8159` · Polimetal `#2DFD9F` (CTA em degradê verde; o azul dos títulos seria a alternativa) · Maestralle `#928B67` · Mportes `#065C9F` · Allentare `#89B146` · DIH Studio `#F1210F` · Play Arte `#00AAE3` · Lava Jato `#EEB61B`. Amparo segue `#954B6E`.
- [ ] Tela "Sobre Nós" do Lava Jato está **oculta** no Figma (frame `89:362`), por isso ficou de fora. Se estiver pronta, reexibir e me avisar.
- [ ] **Foto para o Sobre** (rodada 10: a coluna já existe, com placeholder). Mandar `assets/sobre/mario.webp` (retrato, de preferência 4:5, ≥ 960×1200); eu gero `public/images/sobre/mario-480.webp` e `mario-960.webp` e ligo `TEM_FOTO` em `app/components/ui/FotoSobre.tsx`.
- [ ] **Aprovar o teste do CTA sem o brilho azul** (rodada 10): para voltar, `BRILHO_CTA = true` em `app/sections/FechamentoFundo.tsx`.
- [x] **OG do Boi Delivery**: resolvido na rodada 28 (as og:image dos cases são geradas da CapaApresentacao, com a captura atual).
- [ ] **Capturas mobile dos sites (rodadas 28 e 30, TODO):** nenhum dos 11 sites tem captura de celular, então os palcos e as capas no formato navegador (Amparo landing, Cardio Dherma, Mportes, Allentare) mostram só o navegador, e os mosaicos não têm o recorte mobile pedido (1–2 por mosaico). Sem celular: Amparo (landing), Vision2B, Boi Delivery, Cardio Dherma, Originare, Polimetal, Maestralle, Mportes, Allentare, DIH Studio e Play Arte. Para ligar: exportar a 1ª dobra em 390px (@2x) como `public/images/projetos/<slug>/mobile/home-01.webp` e rodar `npm run capas` (o celular aparece sozinho).
- [ ] **Logos dos clientes (rodadas 28 e 30, TODO):** nenhum logo branco monocromático no projeto; os 13 palcos e as capas no formato título (Amparo app, Originare, Polimetal, DIH Studio) mostram o nome em texto. Com o logo, a capa título troca o nome por ele (56px) e é só rodar `npm run capas`. Para ligar: SVG/PNG branco em `public/images/projetos/<slug>/logo.svg` e o campo `logo` em `projetos.ts`. Não vetorizo logo de cliente.
- [ ] **Telas do leque dos apps (rodada 28, TODO):** Amparo app não tem tela de "confirmação" finalizada; o leque usa abertura (`acesso-01`), home com SOS (`home-01`) e a rede de guardiãs (`rede-de-apoio-01`). Lava Jato: home com agendamento, passo 2 (data e horário) e passo 3 (resumo). Trocar em `capaTelas` de `projetos.ts`. Na rodada 30 o pedido era abertura, SOS e rede de apoio para a capa do Amparo app: são exatamente essas três.
- [ ] **Descrição dos cards:** reaproveitei o `resumo` de cada projeto (o mesmo da meta description). Alguns passam de 1 linha no desktop e ganham reticências; se quiser textos mais curtos só para o card, me passar.
- [ ] **Aprovar a Trajetória** (rodadas 13–14): cards com rótulo, vão fixo e linha do tempo com marcadores (o ano em contorno saiu na 14). Para voltar ao de antes: `git revert` do commit "Rodada 13: teste Trajetória…".
- [x] **Tags da Prime2B na Trajetória** (rodadas 18–19): resolvido na rodada 23 (saiu "Design system"; as 6 tags cabem em 1 linha de 1280 a 1920).
- [ ] **Aprovar a caixa com blur no título do CTA** (rodada 25, teste): para voltar ao título solto (névoa → branco, ~60px livres em volta das frases), `TITLE_GLASS = false` no `Fechamento.tsx`. Ver "Rodada 25".
- [ ] **Tamanho dos ícones do banner azul** (rodadas 24 e 26): o pedido da 26 era ~1,5× e, no desktop, `</>` com ~320px de largura e a tela com ~360px. Largura desenhada agora: `</>` 325 em 1920, 260 em 1500, 274 em 1440, 228 em 1280 e 244 no 390; tela 345, 310, 346 e 324. Em 1920 o `</>` ficou menor que na rodada 25 (~390px), porque segui os ~320px pedidos; se for para crescer lá até o tamanho de "O que eu faço" (~420px), é só mudar `LARGURA_ALVO` em `fechamentoLayout.ts`. Em 1500 e 1280 o título não deixa crescer mais (nenhum ponto a menos de 20px dele).
- [ ] **Perguntas do FAQ** (rodada 19): as respostas novas entraram nas perguntas de hoje ("Que tipos de projeto você faz?", "Quanto tempo leva um projeto?", "Como funciona o orçamento?"). O pedido chamou essas três de "O que você faz?", "Quanto tempo leva?" e "Como funciona para começar?"; se era para trocar também o texto das perguntas, me avisar.
- [ ] **Preloader × Lighthouse mobile** (rodadas 10 e 18): com o preloader da 1ª visita (mín. 2,8s) a home fica em ~75 no Lighthouse mobile, não 90: o maior elemento (o card do topo da roda) só aparece depois do preloader, então o LCP fica em ~4,3s. Ver "Rodada 18" abaixo para as opções.
- [ ] Textos dos cases (COPY §4.3), um por vez
- [ ] (Opcional) capturas mobile 390px e páginas internas dos institucionais
- [ ] Domínio

## Decisões aprovadas (valem sobre DESIGN.md e COPY.md)
- Identidade: tipografia Archivo (display condensada 62% / texto 100%) (IBM Plex Mono saiu em 08/12); monograma `MO_`; paleta azul/preto/branco com `nevoa` e `chumbo` no lugar de cinza-escuro/cinza-claro. *(aprovada pelo Mario em 07/12)*
- Título: "Desenvolvedor Full-stack & UX/UI Designer" (escolhido em 07/12).
- **Hero = variação G** (`mockup/hero.html`, escolhida pelo Mario em 07/12): fundo escuro com o campo de pontos, rótulos de terminal, `MARIO OTAVIO` com as letras rolando em 3D (sem bloco no meio), os papéis "Desenvolvedor Full-stack" e "UX/UI Designer" em destaque, e **só o arco de cima** de uma roda com os 13 projetos girando sem parar (sem clicar), cortada no meio, sem mostrar o centro. Faixa do projeto em destaque no pé, com botão de pausar.
- Hero **sem foto**. A única foto do site fica no Sobre e entra depois (07/12).
- **Saíram** (07/12): a faixa de 2 linhas abaixo do hero, o carrossel horizontal de projetos e as outras variações da home. Ficaram em `portfolio-arquivo/` no projeto, fora do kit.
- O status `disponível para projetos` aparece no topo do hero (veio com a variação G aprovada).
- Sem sidebar, sem hero em bento, sem hora local.
- Todos os clientes podem aparecer com nome e marca. Nos cases e cards **não** se cita a empresa (Prime2B/MW Online); empresas só na Experiência (07/12).
- Sites WordPress (inclui Polimetal, Originare e Maestralle): papel = desenvolvedor (07/12).
- CV em `assets/cv/mario-otavio-cv.pdf` → copiar para `public/cv/` no prompt 00.
- Todos os CTAs vão para o WhatsApp. Único link externo de projeto: landing do Amparo.
- Projetos sem ano e sem hierarquia de importância.

- **Ajustes do hero (07/12, pedido do Mario):** a roda mostra **só as landing pages** (8; saíram os 2 apps e os 3 institucionais); saíram o rótulo `[00] INÍCIO` e a linha `~/mario-otavio $ ls projetos/`; a faixa do destaque (`02 / 13 · …`) virou um **carrossel com os logos das tecnologias** + o botão pausar/continuar.

- **Header (08/12, pedido do Mario):** a busca virou só a lupa em todas as larguras (o atalho Ctrl K / ⌘ K continua e aparece no `title`), e o botão de WhatsApp saiu da barra do header. O WhatsApp continua no menu mobile, no hero, no CTA final, no rodapé e na busca.

- **Busca (08/12, pedido do Mario):** só os grupos Projetos e Ações; Tecnologias e Seções saíram. Digitar uma tecnologia, tipo ou categoria ("react", "landing") ainda filtra os projetos.

- **Botões (08/12, aprovado pelo Mario; vale sobre o DESIGN):** sem scramble no rótulo. Hover/foco com fundo preenchendo de baixo para cima (`::before`, 0.45s `cubic-bezier(.7,0,.3,1)`), texto e borda trocando junto (0.35s), seta 2px na diagonal, ativo `scale(0.98)`. Escuro: preenche com branco e o texto fica preto. Claro: preenche com preto e o texto fica branco. Secondary no claro com borda `#CFD3DA`. CSS puro (`.btn-fill` em `index.css`); com movimento reduzido a troca é instantânea. O scramble fica só nos `SectionLabel` ao entrar na tela.

- **#servicos e #projetos remodelados (08/12, aprovado pelo Mario; substitui os prompts 06 e 07):** acordeão das 4 frentes com símbolo de pontos ao fundo e carrossel horizontal de projetos (preso no desktop, scroll nativo com snap no mobile).

- **Visual hacker só nos fundos (08/12, pedido do Mario; vale sobre o DESIGN e os itens acima):** campo de pontos do hero, grade de pontos e símbolo de #servicos ficam; todo o resto é padrão. Rótulos `[0N] …` viraram eyebrow em Archivo 500 14px; contagens como `01 / 06`; saíram comandos falsos, prefixos/sufixos de código (`>`, `--`, `_`, cursor piscando, `//`, `projeto/<slug>`, snake_case), caixa alta mono e colchetes de mira. IBM Plex Mono só existia para isso: saiu (o `MO_` é SVG). O scramble dos rótulos também saiu. Na home, a grade de 12 linhas visíveis deu lugar à grade de pontos (`.fundo-pontos`, `#1b1f27` no escuro). A seção Stack saiu da home.
- **Rodada 4 (08/12, pedido do Mario):** ordem da home **Hero → Sobre → O que eu faço → Projetos em destaque → Como eu trabalho → Faixa → Trajetória → Frases + banner CTA → Footer**. **Fim da virada com cantos arredondados** em todas as seções (home, /projetos, cases): seções retas, sem margin-top negativo. Preloader com o logo MO_ voando até o header. **Projetos 3×3 com 9 destaques** (`destaque` 1–9) mostrando o hero de cada site. Trajetória com ano gigante preso. Frases + banner CTA no lugar do CTA final. Footer animado.
- **Rodada de conteúdo (08/12, fatos do Mario):** ele é **formado** em Ciência da Computação pela UNIRP (2023–2026); **4 anos** na área; a frente de IA é **Agentes de IA & Chatbots** (criar e orquestrar agentes conectados a APIs, sem citar APIs nem ferramentas); ele **não** integra as APIs da OpenAI nem da Claude; **n8n** e o **Grupo de Embaixadores Estudantis Google** saíram do site. CV: `mario-otavio-cv-2026.pdf`.
- **Rodada 9 (08/12, pedido do Mario):** FAQ vira **conversa** (perguntas em balões à esquerda, resposta à direita com avatar MO_, "digitando" antes); **ícone `bi-whatsapp`** em todo CTA/link do WhatsApp; ano da Trajetória **sempre preenchido**.
- **Rodada 8 (08/12, pedido do Mario):** **virada arredondada só onde a cor muda** (substitui a regra das "3 seções-âncora" da rodada 5). Ordem do fim da home: … → Trajetória → **Perguntas frequentes** → Frases + banner CTA → Footer.
- **Rodada 5 (08/12, pedido do Mario):** **6 destaques** (1 Amparo app, 2 Amparo landing, 3 Vision2B, 4 Boi Delivery, 5 Polimetal, 6 Originare; checagem do build: no máximo 6, sem repetir). **Virada arredondada só nas 3 seções-âncora** (O que eu faço, Como eu trabalho, Footer); as demais retas.
- **#projetos = grade de até 6 destaques (08/12, pedido do Mario; virou 3×3 na rodada 4 e 3×2 na rodada 5):** a pilha de cartas saiu (escondia as capas). Ordem pelo campo `destaque` de `projetos.ts`.
- **Rodada de 08/12 (pedido do Mario):** pílula de rótulo e `h2-secao` em todas as páginas; faixa cruzada "Design e código na mesma mão" entre Sobre e O que eu faço; O que eu faço com título em 2 linhas e CTA "Vamos conversar" (WhatsApp); seção nova **Como eu trabalho** depois de Projetos.
- **TelaExplodida (08/12, pedido do Mario):** substitui o mockup de dois celulares no site todo.
- **3 ajustes na home (08/12, pedido do Mario):** (1) o **Sobre** usa as 12 linhas verticais da grade como fundo (exceção à regra "só bolinhas na home"), em `#16191f`, descendo uma vez ao entrar; (2) tópicos de **O que eu faço** com azul nos elementos (selo do número, ícone +/−, painel, barra lateral e chips) e os tokens `azul-50/100/200/700`; (3) **Projetos em destaque** com o título em cima e a pilha centralizada embaixo, cards de trás em leque.

## Decisões do Claude (revisar)
- **15/12 · Rodada 30, capas pelo servidor de desenvolvimento:** `npm run capas` sobe o `react-router dev` (porta 4392) com `CAPA_PREVIEW=1`, porque a rota `/capa-preview` não existe no build (não vai para produção). O script derruba o servidor no fim com `process.kill` (o `taskkill` depende do WMI e falha nesta máquina). Os og:image também saem dele; o `build-og.mjs` e o `npm run og` saíram, e o `scripts/capas.mjs` virou `preparar-capas.mjs` (continua no `prebuild`).
- **15/12 · Rodada 30, linhas do mosaico com altura proporcional** aos recortes (e `foco` opcional por recorte): com linhas de altura fixa o texto das capturas era cortado no meio.
- **15/12 · Rodada 30, Lava Jato em #0B0C0E:** as telas são pretas com amarelo; o fundo na cor da marca (amarelo) brigava com os botões amarelos das telas, e o preto contrasta mais com as molduras.
- **15/12 · Rodada 30, CTA da /projetos em componente próprio** (`FechamentoPixels`), sem as frases pretas e sem o pin do CTA da home; o `Fechamento` voltou a ser idêntico ao de `63b3c5a` (a prop `mensagem` da rodada 28 saiu, a home usa a mensagem de sempre). O `Cursor` também voltou ao de `63b3c5a` (sem o estado de bolha).
- **15/12 · Rodada 30, fundos de apoio:** `public/projetos/_fundos/` não existe; as capas usam só CSS (brilho e grão).
- **15/12 · Rodada 28, capa-desktop em 1440×1600** (o pedido dizia 1440×900): o navegador do palco sangra pelo pé e, no 4:5 do mobile, é mais alto que largo; com 900 de altura a imagem teria de cortar as laterais do site. Com 1600 ela preenche pela largura e corta só embaixo.
- **15/12 · Rodada 28, leque dos apps no 4:5:** além de fechar em ±18%, os celulares crescem (central 40%, laterais 34%), senão ocupavam só metade da altura do palco. Variante `grande` (2:1): navegador 56% (60% sozinho), celular 15%, leque 21/18% ±15%.
- **15/12 · Rodada 28, acessibilidade do card:** o link tem o `aria-label` pedido; a descrição e a linha de tipo/tags ficam `aria-hidden` (a descrição entra como `aria-describedby`), senão o nome acessível não contém o texto visível (WCAG 2.5.3). Na /projetos os nomes dos cards são h2 (não há h2 antes deles); na home, h3.
- **15/12 · Rodada 28, bolha no cursor do site** (não um elemento por card): o `Cursor` ganhou o estado `bolha` para `[data-cursor-bolha]`, que fica só no palco; a bolha some ao sair dele.
- **08/12 · Papéis do hero sem digitação:** a digitação com cursor era a parte mais "terminal" do hero; virou um selo (ponto azul + legenda) e o sublinhado azul cresce uma vez depois da abertura. Sem loop.
- **08/12 · Grade de 12 linhas fica nas páginas internas** (`/projetos`, cases, 404): o pedido limitava a troca à home. `ThemeSection` ganhou `fundo="grade" | "pontos" | "liso"`.
- **08/12 · Hero:** a grade de pontos em CSS fica por baixo do campo de pontos do three.js (que continua igual).
- **08/12 · Cortina da troca de página** mostra o nome da página (`Início`, `Projetos`, nome do projeto) em vez da rota em mono. **404:** a rota digitada vira o eyebrow; `404` sem cursor.
- **08/12 · Selos das frentes de #servicos** (`</>` · `◇` · `○—○` · `◔`) viraram `+` / `−` (indicam abrir/fechar).
- **08/12 · Pilha:** o avanço automático pausa com o mouse em qualquer ponto da seção (não só na pilha); o `aria-live` fica desligado enquanto o avanço automático roda (para não anunciar a cada 5s) e liga quando pausa. A barra atual fica um tom mais clara para continuar visível quando pausada. Cards de trás voltam a juntar as camadas da TelaExplodida.
- **08/12 · Capas da pilha** em 4:3 (`capa-640`/`capa-1280`, corte pelo topo da `capa.webp`); `capa-520`/`capa-1040` (do carrossel antigo) apagadas. No mobile (card 4:5) a imagem corta as laterais.
- **08/12 · "Próximo projeto"** de app também usa a TelaExplodida (o pedido dizia "no site todo").
- **08/12 · `/kit`**: sem as contagens por tecnologia; `npm run check:stack` e `scripts/check-stack.mjs` removidos (`projetosQueUsam`, `AREAS` e `tecnologiasDaArea` ficaram sem uso). `stack.ts` continua com `tecnologias` (faixa do hero) e as contagens por categoria (`/projetos`).
- **08/12 · #servicos e #projetos no mockup `mockup/secoes.html` (versão A)**: medidas, textos, símbolo de pontos e card copiados do mockup. Desvios: título inativo do acordeão em `#7a808a` (o `#9aa0a9` do mockup dá 2,41:1 no gelo, abaixo do AA) e contagem dos filtros em `#7a808a` (o `#5b616b` dá ~3:1 no fundo escuro); no modo preso o card usa `(100svh − 650px) × 1,4545` (o mockup usa 560px, mas não tem o header fixo de 84px) e as tags ficam em 1 linha; o trilho continua parando com cada card alinhado à esquerda, para todos serem alcançáveis.
- Seção `#projetos` da home virou um **índice `ls -la`** com prévia no hover (prompt 07), para não repetir a roda do hero com outro carrossel.
- Botão de **pausar** a roda no hero (exigência de acessibilidade para movimento automático > 5s); não estava no primeiro mockup da G.
- "Baixar CV" saiu do hero (fica no header/palette e no Sobre).
- React Router 8 (modo framework, `ssr: false` + `prerender`) no lugar do `vite-react-ssg`, que ainda depende do react-router-dom 6.
- Capturas do Figma são de 1920px: fatias em 1440 + 1920 (ver prompt 01; não há fonte para 2880).
- Appear sem blur (corte seco), diferente do Amparo.

### Prompt 00 (07/12)
- **Versões:** Vite 8.4, React 19.3, TypeScript 7.0, React Router 8.5 (modo framework), Tailwind 4.3, GSAP 3.15, Lenis 1.3, three 0.187. Todas as versões-alvo foram aceitas, sem rebaixar nada.
- **App em `app/`** (padrão do React Router), alias `~/` → `app/`. Template oficial `create-react-router` gerado fora e copiado para o kit, sem o Dockerfile, o servidor Node e o Google Fonts do template.
- **Pré-render:** `ssr: false` + `prerender` com `/`, `/projetos`, os 13 `/projetos/<slug>` (lidos de `content/projetos.ts`), `/kit` e `/404`. `scripts/postbuild.mjs` copia `404/index.html` → `build/client/404.html`, que a Netlify serve com status 404 real (sem redirect de SPA). Publish: `build/client`.
- **`<Suspense>` em volta do conteúdo no `root.tsx`:** quando a Netlify serve o `404.html` em `/projetos/slug-inexistente`, o client casa outra rota e a hidratação falha; sem essa fronteira o React 19 mantinha os nós antigos e a página aparecia duplicada. Com ela, o React refaz só o conteúdo (testado com um servidor que imita a Netlify).
- **`display-hero`:** em vez de `clamp(4.5rem, 17.5vw, 20rem)`, o tamanho sai da largura útil do container (`min(100vw - 2·gutter, --container) / 5.2`). O original estourava o container em 1920 e passava da tela em 390/320. Agora ocupa ~98% do container em todas as larguras, sempre numa linha.
- **Tema por seção** com cores semânticas do Tailwind (`bg-fundo`, `text-texto`, `text-texto-2`, `border-linha`, `text-rotulo`, `text-destaque`, `bg-superficie`) que leem `--t-*` do `data-theme` mais próximo. Foco = anel 2px `--t-foco`.
- **GridLines no mobile:** só as linhas das colunas 1, 4, 7 e 10 (as 12 linhas em 320px viravam ruído). Do `md` para cima, as 12.
- **Grain:** fixo no body com 3% (escuro). Os 4% em seção clara ficam para o Header (prompt 02) trocar `--grao-opacidade`, já que ele sabe o tema da seção embaixo.
- **`stack.ts`:** áreas e tecnologias montadas só com o que o COPY cita (serviços, experiência e stack dos projetos), com aliases (`React 19` → React, `Supabase (PostgreSQL)` → PostgreSQL e Supabase, `Netlify Functions` → Node.js e Netlify, `Expo` → React Native, `React Three Fiber` → three.js). Experiências por tecnologia tiradas do texto de cada empresa no COPY §2.7. **Revisar** se a lista de cada área está como você quer.
- **`copy.ts`** também traz o §3–§6 (página de projetos, rótulos do case, 404 e SEO), porque as rotas provisórias já usam esses textos.
- **Páginas provisórias** (home, /projetos, case) só com o texto do COPY, para o pré-render gerar HTML indexável. O visual real vem nos prompts 04, 11 e 12.
- **Ícones:** `scripts/build-icons.mjs` (`npm run icons`) gera `apple-touch-icon.png` (180), `icon-512.png` e `favicon-32.png` a partir do `favicon.svg`.
- **`process-images.mjs`** adaptado: mantém o encode AVIF/WebP com limite de 300 KB do Amparo; a lista de slots fica vazia até o prompt 01.
- **`check-grid.mjs`** (`npm run check:grid -- <url>`): confere o `--container` (1440 a partir de 1500, 1280 abaixo) e o conteúdo fora dele em 1920/1500/1440/1280.
- `00-ANALISE.md` fora do git (o LEIA-ME diz que não precisa ir para o repositório).
- Lint: oxlint com o plugin `jsx-a11y` a mais que o Amparo.

### Prompt 01 (07/12)
- **Exportação:** `get_screenshot` do MCP do Figma com `maxDimension` grande (o `download_assets` limita o lado maior a 4096 e encolhia as páginas). Originais em `assets/projetos/<slug>/original/home.png` (1920 de largura), versionados no git (99 MB, maior arquivo 22 MB) para o `npm run slices` rodar no outro PC.
- **Recorte:** Vision2B, DIH Studio e LP Amparo tinham elementos fora do frame (botão de WhatsApp, letreiro, iframe); os originais foram recortados no tamanho exato do frame `1920w light`.
- **2880 → 1920:** o prompt pedia 2880 e 1440, mas o Figma não renderiza acima de 1x nessas alturas e aumentar a imagem só pesaria sem ganhar nitidez. Fatias em **1440** (`home-NN`) e **1920** (`home-NN-1920`), cortes a cada 2000px na largura 1440 (2667px na 1920), AVIF q50 + WebP q78.
- **capa** 1800×1200 e **roda** 600×800 / `roda-300` 300×400, recorte do topo, também em AVIF + WebP.
- **Apps:** telas exportadas a 2x pelo `download_assets` e salvas em 780px de largura (390 em 2x). Frames com várias telas lado a lado foram cortados um por tela (passo 434px). Ficaram de fora as variantes "Ativo" (só mostram o teclado). Roda = tela inicial (Amparo: Abertura 1; Lava Jato: Tela inicial) num celular simples sobre o preto `#0a0b0d`.
- **Amparo app:** os frames "Cadastro Telefone" e "Cadastro Pessoais" estão com os nomes trocados no Figma; a ordem segue a etapa mostrada na tela (1/8 a 8/8). As 4 telas de Abertura entraram no fluxo Acesso, antes do Login. Fluxos na ordem do COPY: Acesso · Cadastro · Home · Rede de apoio · Modo disfarce.
- **Legendas** das telas tiradas do título visível em cada tela (nada inventado). Configuração em `APPS` no `scripts/slice-captures.mjs`.
- **Cores:** cor mais frequente dentro do botão principal de cada página (amostra longe do texto). Em botões com degradê (Vision2B, DIH, Originare, Maestralle, Polimetal) vale a ponta esquerda.
- **manifest.json** por projeto em `public/images/projetos/<slug>/`; o script falha se faltar ou sobrar arquivo. `public/images` entrou no `.prettierignore` (gerado).
- Mportes: o carrossel de fotos ao lado dos diferenciais está vazio no próprio frame do Figma (aparece na capa e na 1ª fatia).

### Prompt 02 (07/12)
- **Cortina por interceptação:** o `PageTransition` escuta, na fase de captura, o clique em qualquer link interno (mesma origem, sem modificador, sem `target`, sem extensão de arquivo) e chama `irPara()` (`app/lib/navegacao.ts`). Assim os `<Link>` de qualquer seção já ganham a cortina sem saber dela. `data-sem-cortina` desliga num link. Voltar/avançar do navegador: a cortina cobre na hora e só faz a saída.
- **Âncoras:** na mesma rota, `scrollToHash` (Lenis + foco na seção); em outra rota, navega para `/#ancora` e rola depois que a cortina sai. Sem âncora, foca o `h1` da página nova. Alvos de foco programático (`tabindex="-1"`) não mostram o anel.
- **Tema do header:** `document.elementsFromPoint` na linha de 44px a cada frame de scroll; o header recebe o `data-theme` da seção embaixo, então as cores semânticas trocam sozinhas (0.3s). Ele também troca o `--grao-opacidade` (3% / 4%).
- **Progresso de leitura** (DESIGN §6.2) já entra no header das páginas de case.
- **Cursor:** o do sistema **continua visível**; o ponto acompanha (o DESIGN só diz que o do sistema fica em campos de texto: preferi não esconder em lugar nenhum). Em campos de texto o ponto some. Dois elementos fixos: o ponto em `difference` e a etiqueta azul sem mistura.
- **Palette:** escolher uma tecnologia preenche a busca com o nome dela e a lista mostra os projetos que a usam (a busca também olha a stack de cada projeto). Tecnologias sem projeto ficam fora. Seções usam o nome do próprio rótulo (`[01] SOBRE` → `SOBRE`), mais `/projetos`. O `aria-label` do diálogo é "busca e atalhos" (do aria-label do botão).
- **Menu mobile:** botão com o texto `Menu`/`Fechar` + ícone; links numerados `01–04` em `display-l`. Fecha sozinho ao trocar de rota ou ao passar de 1024px.
- **Rodapé provisório** com a navegação, a linha de crédito e `aperte / para buscar` (COPY §2.9); o real é o prompt 10.
- **Movimento reduzido:** sem Lenis, sem cursor, cortina vira troca seca, palette abre sem animação (pelo código; não deu para emular no navegador de testes).
- `gh` deste PC estava ativo na conta `ccriascco` (sem push no repositório): trocado para `mariootavio` em 07/12.

### Prompt 03 (07/12)
- **Decisão no `<head>`:** um script inline (`bootScript` em `lib/intro.ts`) aplica a regra do `shouldShowPreloader` antes da primeira pintura e marca `<html data-boot="1">`. O painel está no HTML pré-renderizado com `display: none` e só aparece com a marca: não há flash do hero antes do boot e, sem JS, não há boot. Se o JS não assumir em 4s, o script desiste e libera a página; o próprio timeline tem trava de 3s.
- **Só na home** (`/`): quem chega direto num case ou em `/projetos` não vê o boot. O DESIGN diz "início, 1ª visita da sessão".
- **Tempo medido:** linhas em 0 / 0.18 / 0.36 / 0.54s, pontos em 0.12s cada, contador em 0.95s, nome embaralha de 0.6 a 1.05s, saída de 0.95 a 1.55s (`startIntro()` em 0.95s). ≈ 1,5s até o painel sumir, mais o tempo de hidratação (~0,1s no dev).
- **Scroll:** `html[data-boot] { overflow: clip }` + o Lenis nasce parado se a marca existir; o Preloader libera no fim.
- O nome no boot usa `display-xl` limitado pela largura do container (em 320px o `clamp` mínimo de 3.5rem estourava).
- Movimento reduzido: o script nem marca o boot (não deu para emular no navegador de testes; conferido pelo código).

### Prompt 04 (07/12)
- **Nome em duas camadas:** o H1 tem o nome **plano** (texto corrido, `font-kerning: none` para bater com as letras soltas) e, por cima, as letras 3D escondidas. A troca acontece quando as letras começam a rolar. Motivo: com uma letra por `inline-block`, cada letra virava um candidato a LCP pequeno e o LCP passava a ser a imagem de um card. Com a camada plana, o LCP é o H1 em 320, 1280, 1440, 1500 e 1920.
- **LCP em 390:** ali o card do topo da roda (≈156×208) tem mais área que o nome (≈348×53) e vira o LCP (72 ms no build local). Não dá para o H1 ganhar sem diminuir a roda; deixei assim. **Conferir** no Lighthouse do prompt 14.
- **Tamanho do nome:** `min(container, 100vw − 2·gutter) / 5.36` (largura medida do nome em cilindros, com o espaço de 0.22em). O ajuste por JS depois das fontes só age se passar de 1%: não gera CLS.
- **CLS ≈ 0** (≤ 0,0004 em todas as larguras): a geometria da roda tem os mesmos valores no CSS antes do JS e o eixo desce por `transform`, não por `top`.
- **Campo de pontos:** PNG gerado por `npm run campo` (`scripts/build-campo.mjs`, mesmo ruído do shader) desenhado num `<canvas>` em padrão repetido (imagem de fundo também concorria a LCP). O three.js (`DitherField`, ~244 KB gzip, lazy) entra depois do `introStart` e o PNG some quando o WebGL fica pronto. Sem three.js em movimento reduzido nem no mobile com ≤ 4 núcleos.
- **Roda:** raio `max(2.7·cw, (altura − ch/2 − 22)/0.75)`: em telas altas (1920×1080) o raio cresce para a metade de baixo do círculo nunca aparecer. `overflow: clip` (com `hidden`, o foco por Tab rolava a roda por dentro). Arrasto só depois de 6px; o clique que encerra o arrasto não navega (o `PageTransition` ignora `[data-arrastando]`). Ao soltar, uma região `aria-live` anuncia o projeto do topo; a faixa não é `aria-live`.
- **Curva do nome rolante:** `power3.inOut` no lugar de `cubic-bezier(.7,0,.3,1)` (o CustomEase não está registrado; a diferença é pequena).
- **Ponto verde do status:** `#3DDC84`, fora da paleta do DESIGN, mas está no mockup aprovado e o prompt pede "ponto verde".
- **Entrada completa** (máscara do nome, itens subindo, roda e faixa entrando) só quando o boot rodou ou quando se chega à home por navegação interna. Num F5 sem boot, o hero aparece já no lugar (sem piscar o HTML pré-renderizado) e só os loops começam.
- **Velocidade da dica** (`rotação 9.0°/s`) mostra o valor real, como no mockup.
- Movimento reduzido: roda parada no 1º projeto (arrastável), nome plano, campo em PNG (pelo código; o navegador de testes não emula).

### Ajustes do hero (07/12)
- **Imagens que não apareciam:** o `loading="lazy"` não disparava de forma confiável dentro da roda (cards girando num container cortado): a DIH Studio nunca carregou em 20s. Agora todas as capturas da roda carregam sem lazy, com `fetchpriority="low"`. São 8 imagens de ~10–30 KB.
- **Raio da roda** calculado pelo espaçamento entre cards (corda de 1.29·cw no desktop, 1.05·cw no mobile), então continua certo com 8 projetos (ou se a lista mudar).
- **Logos (revisado 07/12, pedido do Mario):** só as principais e **coloridas**: React, TypeScript, JavaScript, HTML, CSS, Tailwind CSS, GSAP, three.js, Vite, Node.js, NestJS, Python, WordPress, Figma e Claude. Saíram jQuery, Laravel, PHP, FastAPI, os bancos (PostgreSQL, Supabase, MySQL), Netlify e scikit-learn; depois também Framer, Gemini e n8n. Ficaram 15. SVGs em `public/images/stack/`: versões "original" do Devicon (MIT); GSAP, three.js e WordPress vêm do Simple Icons (CC0) na cor da marca (three.js em branco, porque o preto oficial some no fundo). Carrossel de 45s, linear, duas cópias; para fora da tela e com movimento reduzido.
- **Sem botão de pausa (pedido do Mario, 07/12):** a faixa de logos passa sem parar e a roda gira sem botão. ⚠️ Isso vai contra o WCAG 2.2.2 (movimento automático por mais de 5s precisa de pausa) e pode tirar pontos de acessibilidade no Lighthouse; com movimento reduzido no sistema tudo fica parado, e o hover desacelera a roda.
- **Efeito do mouse no campo de pontos (corrigido 07/12):** o React Three Fiber copia o objeto `uniforms` ao criar o material, então a posição do mouse, o tempo e o tamanho da tela nunca chegavam ao shader (o brilho branco não aparecia). Agora os valores são escritos em `mat.current.uniforms` a cada quadro.
- **Roda mais junta (07/12):** as 8 landing pages se repetem até 16 cards (só a 1ª volta é focável e lida pelo leitor de tela) e o raio sai de uma corda de 1.1·cw entre cards (0.95·cw no mobile), como no mockup.
- **Nome mais alto (07/12):** o status fica logo abaixo do header e o nome sobe ~40px.
- **Hero mais alto e mais espaçado (07/12, pedido do Mario):** altura `max(900px, 112svh)` no desktop e `max(760px, 110svh)` no mobile (antes 100svh); mais ar entre status e nome, nome e papéis (56px) e papéis e roda (48px). A roda mantém o raio (o espaço entre cards não muda) e, se ficar alta, o eixo desce em vez de o raio crescer. Com isso a faixa de logos fica um pouco abaixo da dobra em telas de até ~900px de altura.
- **Papéis digitados (07/12, pedido do Mario):** "Desenvolvedor Full-stack" e "UX/UI Designer" agora em **branco**, lado a lado, digitados um de cada vez com o cursor em bloco azul piscando (o mesmo bloco que ficava no fim de "UX/UI Designer"): escreve o 1º (0,065s por letra), o cursor pula, escreve o 2º, segura 3s, apaga os dois e repete. O sublinhado acompanha a digitação (substitui o sublinhado alternado de 6s). Uma cópia invisível de cada título reserva a largura, então digitar não mexe no layout. Sem JS ou com movimento reduzido, os dois aparecem completos.
- **Cards pretos na roda:** além do lazy, o `decoding="async"` atrasava a pintura dos cards laterais (apareciam pretos por alguns segundos). Saiu; as imagens são pequenas.
- No topo do hero ficou só o status `disponível para projetos` à direita (no mobile, só o ponto verde).

### Prompt 05 (07/12)
- **Foto:** o slot está pronto (`Bracketed` com `FIG.01 — MARIO`, col 9–12 acima da ficha), atrás da constante `TEM_FOTO` em `app/sections/Sobre.tsx`. Quando a foto chegar: salvar em `public/images/eu/sobre.webp` e trocar para `true`.
- **Bio letra por letra:** SplitText `words,chars` (não quebra palavra no meio), opacidade 0.15 → 1 com `scrub` de `top 75%` a `bottom 60%`. O HTML pré-renderizado traz a bio inteira e opaca; o estado inicial só existe com movimento.
- **Contagem:** o ano (`2026`) conta a partir de 2000, não de 0 (de 0 a 2026 parecia um contador de outra coisa).
- **Números** em células que começam nas linhas da grade (col 1, 4, 7, 10 no desktop; 2 por linha no mobile), com a divisória vertical da própria célula.
- O `ThemeSection` passou a aceitar `ref` (React 19).
- Servidor de desenvolvimento: o Claude desliga o servidor de testes ao fim de cada revisão; para usar o site, rode `npm run dev` (a aba "portfolio dev" do terminal deixa ele ligado).

### Prompt 06 (07/12)
- **Lista editorial, não cards:** `<ol>` com 4 linhas na grade (número col 1–2, título col 3–6, descrição col 7–10, tags col 11–12 empilhadas). Entre 768 e 1023px as tags vão para baixo da descrição (col 7–12), em linha.
- **Hover (desktop ≥ 1024px):** fundo `branco` na linha (sai 16px do container para o texto não encostar na borda), número `azul` e a seta `→` entra logo depois do título (no fim da linha ela batia nas tags empilhadas).
- **Entrada:** divisória de cima desenha da esquerda, número conta de `00`, título/descrição/tags sobem em sequência. Os números são `aria-hidden` (o `<ol>` já numera para o leitor de tela).
- **Contraste (AA):** `chumbo` sobre `gelo` 5,7:1 e sobre `branco` 6,4:1; número `azul` sobre `branco` 5,2:1 (texto grande). Tags em `preto` sobre `gelo`/`branco`.
- As tags seguem o COPY §2.4 (incluem Laravel, OpenAI, Gemini, n8n, Framer), mesmo tendo saído do carrossel de logos do hero. **Conferir** se quer tirar algumas aqui também.

### Prompt 07 (07/12)
- **Colunas:** nº col 1 · nome col 2–5 · `Tipo · Categoria` col 6–8 · 3 primeiras tags da stack col 9–11 · seta col 12. Mobile: miniatura `roda-300` (56×74) à esquerda, nome e `nº · Tipo · Categoria` em 2 linhas, seta à direita.
- **Prévia:** capa dos sites (`capa.webp`); os 2 apps não têm capa e usam o card da roda (celular sobre preto, `object-contain`). Mouse: segue com `quickTo` 0.4s. Foco por Tab ou movimento reduzido: fica parada à direita da linha focada. Só desktop (≥ 1024px com ponteiro fino).
- **Filtro:** chips com contagem calculada; Flip reorganiza (0.45s) e quem entra/sai faz fade de 0.2s; `aria-live` anuncia "8 projetos". O grupo de chips tem `aria-label="Filtrar projetos"` (texto meu, não está no COPY: **conferir**).
- Plugin **Flip** do GSAP registrado em `lib/gsap.ts`.

### Prompt 08 (07/12)
- **Abas:** padrão WAI-ARIA (`tablist`/`tab`/`tabpanel`, foco só na aba ativa, setas ←→, Home/End); indicador azul de 2px desliza para a aba ativa. No mobile as abas rolam na horizontal.
- **Troca de área:** a tecnologia escolhida só muda se não for da nova área (aí vai para a 1ª da área). Começa em React.
- **Painel:** projetos que usam a tecnologia (miniatura `roda-300` 64px, nome, tipo, link para o case) e, embaixo, as experiências do `stack.ts` (Prime2B, MW Online). Sem projeto: o texto do COPY ("Usada em estudos e no trabalho. Ainda sem case publicado aqui."). Ao trocar, o nome embaralha (0.4s) e a lista entra em sequência.
- **Conferência:** `npm run check:stack` (`scripts/check-stack.mjs`) carrega `stack.ts`/`projetos.ts` pelo Vite, recalcula cada contagem e compara com `projetosQueUsam`. As 31 bateram.
- **Tecnologias com 0 projeto** (Laravel, PHP, MySQL, DNS/SSL, Design system, Framer, OpenAI, Claude, Gemini, n8n) aparecem com `0` e o texto "sem case". **Conferir** o `[CONFIRMAR por tecnologia]` do COPY §2.6.

### Prompt 09 (07/12)
- **Timeline:** duas linhas SVG de 1px na col 3 (no mobile, à esquerda): o trilho em `linha-clara` e, por cima, a linha `azul` que se desenha com DrawSVG + scrub entre `top 70%` e `bottom 70%` da lista. Cada ponto (9px) acende `azul` quando cruza os mesmos 70% da tela. Sem JS ou com movimento reduzido: linha azul inteira e pontos acesos.
- **Textos novos no COPY/`copy.ts`:** o selo `atual` (pedido no prompt) e o título `Certificações` acima da lista (não havia rótulo). **Conferir.**
- **CV:** link para `/cv/mario-otavio-cv.pdf` com `download="mario-otavio-cv.pdf"` e ícone de download; a cortina de rota ignora links com `download`.
- Certificações em 2 colunas mono (col 3–12) com divisórias, título em `label` azul na col 1–2.

### Prompt 10 (07/12)
- **DitherField reaproveitado:** novo `escala` (tamanho dos pontos): 1 no hero, 1.4 no CTA, opacidade cheia e máscara radial. Cada instância só redesenha enquanto a própria seção está na tela, então nunca rodam as duas juntas. O PNG estático (`CampoEstatico`, agora em `components/three/campo.tsx`) e a regra `podeTer3D` (`lib/tres.ts`) são compartilhados.
- **Lazy:** o CTA só monta o campo quando a seção está a ~1 tela de distância (IntersectionObserver). Na home o chunk do three.js já veio do hero, então o CTA não baixa nada novo; em outra rota que use o CTA, ele baixaria só na aproximação.
- **Botão magnético:** até 8px, só desktop com ponteiro fino e com movimento. Botão de 56px.
- **E-mail** (CTA e rodapé) copia ao clicar e mostra o toast `e-mail copiado ✓`.
- **Rodapé** vale para todas as rotas (está no Shell): `MO_` + Navegação · Projetos (5 primeiros + Todos) · Contato (WhatsApp, e-mail, LinkedIn, GitHub, Baixar CV). Sem borda entre o CTA e o rodapé (mesmo preto).
- **Marquee:** `MARIO OTAVIO — ` em `display-xl` vazado com contorno 1px `linha-escura` (bem sutil, como pede o prompt), 30s, para fora da tela e com movimento reduzido.
- 60fps não medido: o navegador de testes roda a 1fps quando não está em foco. **Conferir** no seu navegador.

### Prompt 11 (07/12)
- **Filtro na URL:** `?tipo=landing-pages | institucionais | apps`. O HTML pré-renderizado é sempre "Todos"; o filtro da URL entra logo depois da hidratação (sem divergência de HTML). Trocar o filtro usa `replace` (não enche o histórico).
- **Cortina de rota corrigida:** mudar só a busca da URL (o filtro) disparava a lógica de troca de página e jogava a página para o topo. Agora o `PageTransition` só age quando o caminho muda.
- **ProjectTile:** capa 3:2 em `Bracketed` (os apps usam o card da roda, `contain`), `03 /` + tipo · categoria, título (o link cobre o card todo por `::after`), resumo em 1 linha, até 4 tags e o selo. Hover: imagem `scale(1.03)` e o cursor "ver projeto".
- **SEO:** o `seo()` ganhou `jsonLd` (vira `<script type="application/ld+json">`); a página tem `ItemList` com os 13 cases e um único `h1` (PROJETOS). Os títulos dos cards são `h2`.
- CTA final da home reaproveitado no fim (com o mesmo campo de pontos, carregado só na aproximação).

### Prompt 12 (07/12)
- **Textos dos cases não existem ainda** (`visaoGeral`, `desafio`, `oQueFiz`, `ferramentas`, `resultado` vazios em todos). As seções 01, 02, 03, 05 e 06 e as abas delas não aparecem; com uma aba só, a barra de abas também some. Não escrevi texto: o COPY §4.3 diz para preencher um por vez com você. Para Amparo landing, Amparo app, Vision2B e Boi Delivery o COPY já lista os fatos; dá para eu rascunhar esses quatro.
- **Manifests lidos no build** (`app/content/capturas.ts`, `import.meta.glob`): o SiteViewer sabe o tamanho de cada fatia antes de carregar (sem CLS) e o HTML pré-renderizado já traz a 1ª fatia. Fatias em 1440 (`1440w`) e 1920 (`1920w`), AVIF + WebP, lazy a partir da 2ª.
- **SiteViewer:** chrome do navegador gruda logo abaixo do header (ou das abas), URL falsa `projeto/<slug>`, barra de progresso própria. "Tela cheia" vira uma camada fixa rolável (Esc sai, o foco volta ao botão, o Lenis para enquanto ela está aberta). Abas por página e Desktop/Mobile só aparecem quando existirem (hoje só há a home desktop de cada site).
- **Âncoras:** `scrollToHash` passou a respeitar o `scroll-margin-top` da seção (as seções do case usam 150px, por causa do header + abas).
- **Links externos:** só o "Acessar site" da landing do Amparo (e o WhatsApp). Nenhum case cita a empresa.
- **OG:** `npm run og` (`scripts/build-og.mjs`) renderiza com o Chrome instalado: `public/og/og-home.png` e `og-<slug>.png` (1200×630, ~220 KB cada, 3,1 MB no total).
- **JSON-LD** `CreativeWork` por case (nome, resumo, URL, imagem OG, tipo, stack como `keywords`, autor).
- Os 2 apps já abrem nessa mesma página (hero, capa do celular e próximo projeto); a parte de jornada e telas é o prompt 13.

### Prompt 13 (07/12)
- **Etapas da jornada** (`JORNADAS` em `app/content/capturas.ts`): 7 telas por app na ordem sugerida no COPY §4.2.1; o texto de cada etapa é a legenda da própria tela e o rótulo é o fluxo (`03 · Home`). **Conferir** a escolha das telas.
  - Amparo: Abertura · Login · Dados pessoais · Permissão de localização · Home (SOS) · Guardiãs · Modo disfarce.
  - Lava Jato: Tela inicial · Login (claro) · Home com agendamento · Agendamento 1–3 · Histórico.
- **Jornada** (desktop ≥ 1024px com movimento): celular grudado no centro, troca por crossfade + y 24px quando a etapa cruza 55% da tela; progresso vertical mono à direita. Cada etapa tem `tabIndex=0` e o foco também troca a tela. Mobile ou reduzido: sem pin, cada etapa com o próprio celular.
- **Telas por fluxo:** todas as telas do manifest (Amparo 16, Lava Jato 18), grade 2/3/4 colunas; o lightbox é um `<dialog>` modal (foco preso pelo navegador, Esc fecha, setas ←→, swipe no toque, contador `03/18 · Acesso` em `aria-live`), e o foco volta para a tela clicada. Os botões do lightbox têm `aria-label` "Fechar", "Tela anterior" e "Próxima tela" (textos meus, **conferir**).
- **Numeração das seções** do case agora segue a ordem em que aparecem (no app: 01 Jornada, 02 Telas por fluxo).
- **Amparo (app):** selo `EM DESENVOLVIMENTO · TCC 2026` e "Acessar site ↗" leva para a landing (`lp.amparo-sos.com.br`), o único link externo. Nada de link para o app ou para o Figma.
- **Vídeo do protótipo:** não há `video.mp4` nos apps, então o bloco não aparece.
- Moldura do celular própria (`PhoneFrame`: raio 44, borda 10px `grafite`).

### Prompt 14 (08/12)
- **404:** `404_` em `display-hero` com o cursor azul, comando `$ cd <rota>` com a rota digitada, botões e a dica; `noindex`. A Netlify serve `404.html` com status 404 de verdade (sem redirect de SPA).
- **SEO:** `sitemap.xml` (15 rotas, sem `/kit` e `/404`), `llms.txt` (bio + 13 cases) e a linha `Sitemap:` no `robots.txt` são gerados no `postbuild` a partir de `projetos.ts`; `manifest.webmanifest`; JSON-LD `Person` na home (cargo, cidade, UNIRP, Prime2B, LinkedIn e GitHub).
- **Acessibilidade (Lighthouse 100 em todas as páginas):** a bio animada letra por letra deixou de ter `aria-label` num `<p>` (o leitor de tela lê uma cópia `sr-only`); o "navegador" dos cards da roda ficou `aria-hidden` (o nome do link agora bate com o que é lido).
- **Performance:**
  - o three.js (DitherField) só carrega no **desktop com mouse, depois do primeiro movimento**; no toque e no mobile fica o PNG. Isso derrubou o TBT da home no mobile de 7,4s para 0,15s;
  - capas em 900px (`npm run capas`) com `srcset` nos cards, no "Próximo projeto" e na prévia do índice; as 3 primeiras capas de `/projetos` sem lazy;
  - o topo de `/projetos` e dos cases não tem mais animação de entrada (ela re-renderizava o texto e atrasava o LCP).
- **Lighthouse local** (build de produção, servidor com gzip):

  | Página | Mobile (perf · a11y · BP · SEO) | Desktop |
  |---|---|---|
  | `/` | 80 · 100 · 100 · 100 | 98 · 100 · 100 · 100 |
  | `/projetos` | 82 · 100 · 100 · 100 | 99 · 100 · 100 · 100 |
  | case de site (Vision2B) | 76 · 100 · 100 · 100 | 99 · 100 · 100 · 100 |
  | case de app (Lava Jato) | 85 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |

  CLS ≤ 0,016 em tudo. **Performance mobile abaixo de 90:** no 4G lento simulado, a fonte Archivo (88 KB) e o JavaScript (React + GSAP, ~190 KB comprimidos) disputam banda com o CSS e a primeira pintura fica em ~2,9s. Medir de novo no endereço da Netlify (HTTP/2 + brotli + CDN). Se continuar abaixo de 90, os próximos passos são: recortar a fonte só com os caracteres usados (~40 KB) e carregar os plugins do GSAP por seção.
- **`vite preview`** entrega o HTML da home para URLs sem barra no fim (`/projetos`), o que gerava um falso erro de hidratação e "canonical duplicado" no Lighthouse. A Netlify serve a página certa. Para testar o build localmente, use URLs com barra no fim ou `npx serve build/client`.
- **check-grid:** os únicos itens fora do container são intencionais (texto `sr-only`, cards da roda que sangram a borda e a folga de 16px do hover nas linhas do índice).

## Pendências finais (Mario)
- [ ] **Deploy na Netlify** (passos abaixo) e testar o `*.netlify.app` num celular real.
- [ ] Textos dos cases: **Desafio** de todos; todas as seções dos 9 projetos sem fatos (Cardio Dherma, Originare, Polimetal, Maestralle, Mportes, Allentare, DIH Studio, Play Arte, Lava Jato). Revisar os textos já escritos (COPY §4.3.1).
- [ ] Amparo (app): confirmar o front-end (React Native + Expo ou web app) para fechar a stack.
- [ ] (Opcional) capturas mobile 390px e páginas internas dos sites: o visualizador já tem o toggle Desktop/Mobile e as abas por página prontos, só aparecem quando existirem.
- [ ] Conferir as cores de marca extraídas no prompt 01 (o COPY §4.2 ainda marca `[PREENCHER]`).
- [ ] `[CONFIRMAR]` do texto "sem case" das tecnologias com 0 projeto (COPY §2.6).
- [ ] Foto do Sobre (`public/images/eu/sobre.webp` + `TEM_FOTO = true`).
- [ ] Domínio (abaixo) e trocar `SITE_URL` em `app/lib/config.ts`.
- [ ] Textos que escrevi e não estavam no COPY: "Filtrar projetos", "Seções do projeto", "Fechar", "Tela anterior", "Próxima tela" (rótulos para leitor de tela).
- [ ] Botão de pausa do hero (saiu a pedido; WCAG 2.2.2) e o vídeo dos protótipos dos apps (opcional).

### Como publicar na Netlify
1. Entrar em app.netlify.com (com o GitHub `mariootavio`) → **Add new site → Import an existing project → GitHub** → escolher `mariootavio/Portfolio`.
2. Build: a Netlify lê o `netlify.toml` (`npm run build`, publish `build/client`, Node 22). Só confirmar e clicar em **Deploy**.
3. Em **Site configuration → Change site name**, usar `mariootavio` para o endereço ficar `mariootavio.netlify.app` (é o `SITE_URL` atual). Se o nome estiver ocupado, trocar o `SITE_URL` e rodar `npm run og`.
4. Cada push na `main` publica sozinho.

### Domínio (quando comprar)
Netlify → **Domain management → Add a domain** → seguir o assistente: ou trocar os nameservers do registro (Registro.br etc.) para os da Netlify, ou criar um `CNAME www → mariootavio.netlify.app` e o registro `A`/`ALIAS` do domínio raiz que a Netlify indicar. O HTTPS (Let's Encrypt) sai sozinho. Depois trocar `SITE_URL` em `app/lib/config.ts`, rodar `npm run og` e fazer push.

### Ajustes da revisão (08/12)
1. **Hero:** saiu o status "disponível para projetos" (o ponto verde também); o nome abre o hero. Não há status, hora local nem card "Agora/Antes" no site.
2. **Cursor e prévia:**
   - a etiqueta "ver projeto ↗" só aparece sobre a lista e os cards de projeto;
   - a página pode rolar por baixo de um mouse parado (o `mouseleave` não dispara). Agora o cursor e a lista conferem no scroll o que está sob o ponteiro: ao sair, a etiqueta e a prévia (com a moldura) somem com fade de 150ms;
   - as imagens da prévia só entram no 1º hover de cada linha;
   - em toque (`hover: none`) não existem nem o cursor nem a prévia.
3. **Números:** 2026 (Embaixador Google) estático; 4, 2 e o total de projetos (de `projetos.length`) contam de 0 uma vez ao entrar. Os números 01–04 dos serviços entram por máscara, já com o valor final.
4. **Scramble:** `scrambleAoEntrar()` em `lib/gsap.ts`, usado por todas as seções: 400ms, uma vez por rótulo ao entrar, sempre termina no texto final (inclusive se interrompido); no hover dos links do menu e do rodapé (`LinkScramble`), no nome do "Próximo projeto" e nas linhas do índice, também 400ms. Com movimento reduzido nada embaralha.
5. **Página do case:**
   - sem imagem no hero (a captura ficava duplicada e não há capa própria);
   - seções fixas 01 Visão geral · 02 O desafio · 03 O que eu fiz · 04 Visualização · 05 Ferramentas (· 06 Resultado só se existir). Nos apps, a Visualização tem a Jornada e as Telas por fluxo;
   - seção sem texto não vai ao ar; **em `npm run dev` aparece um bloco "TODO(Mario)"** no lugar;
   - abas sticky só com as seções que existem;
   - visualizador com abas por página e toggle Desktop/Mobile (frame de 390px, abre no Mobile em tela de celular). **Os dois só aparecem quando houver capturas**: hoje cada site tem só a home desktop, então nenhum dos dois aparece ainda;
   - header, abas e barra do visualizador usam `--topo-fixo` (altura do header + 8px) e `--abas-h`: header termina em 80px, abas de 88 a 145px, barra do visualizador em 145px. Nunca se sobrepõem;
   - fim: "Próximo projeto" + "Voltar para todos os projetos" + "Quero algo parecido";
   - "Acessar site ↗" só na landing do Amparo (saiu do case do app).
6. **Dados:**
   - Amparo (app): saíram React Native e Expo da stack (TODO até você confirmar o front-end), e ficou o que é certo no repositório;
   - Vision2B: three.js, Netlify Functions e Node.js são as primeiras tags;
   - Boi Delivery: tags HTML, CSS, JavaScript e jQuery (GTM e JSON-LD foram para Ferramentas);
   - o índice da home agora mostra até 4 tags;
   - textos de Amparo (site e app), Vision2B e Boi Delivery escritos só com os fatos do COPY §4.3 (registrados no COPY §4.3.1).
7. **Mobile (390):**
   - o nome cabe (370px de 390);
   - os papéis quebram limpos e os CTAs ficam em largura total, empilhados;
   - a lista de projetos vira cards (nome + tipo, stack embaixo, sem prévia);
   - o header tem menu em tela cheia + busca;
   - a grade vira 4 colunas a 50%.

### Botões (08/12)
- Contraste medido no Chrome (hover real): primary normal 5,28:1 (branco sobre azul); hover 19,7:1 nos 4 estados (preto sobre branco no escuro, branco sobre preto no claro). Largura idêntica antes e no hover. Foco por Tab: anel azul-claro + o mesmo preenchimento.
- **Scramble só nos `SectionLabel`:** também saíram os embaralhamentos de hover que eu tinha posto nos links do menu e do rodapé, no nome das linhas do índice de projetos, no "Próximo projeto" e no título do painel da Stack. A faixa da roda do hero (onde o nome do projeto embaralhava) já tinha saído em 07/12. O `MARIO OTAVIO` do boot continua sendo montado por scramble (é a abertura, não um rótulo).
- `useScramble` e `LinkScramble` removidos.

### Remodelagem de #servicos e #projetos (08/12)
- **Mockup ausente:** `mockup/secoes.html` não está no projeto (nem em Desktop/Downloads/Documentos). Construí pela especificação do pedido. **Quando o arquivo voltar, comparar lado a lado.** O subtítulo do "O que eu faço" não estava no COPY: usei a frase do COPY §2.1 ("Do layout no Figma ao deploy: interface, API e banco."). Os outros textos novos (filtros, comando, dica, rodapé, setas, bolha) vieram do pedido e foram registrados no COPY §2.4/§2.5.
- **O que eu faço** (`app/sections/Servicos.tsx` + `app/components/ui/DotSymbol.tsx`):
  - acordeão com `<button aria-expanded aria-controls>`, abertura por `grid-template-rows` 0fr → 1fr (0.55s); painel fechado fica `inert`;
  - barra de 6s é uma animação CSS (pausa = `animation-play-state`) e o `animationend` passa para a próxima frente;
  - hover só seleciona com mouse de verdade; clique e foco também selecionam;
  - com movimento reduzido não há troca automática;
  - **título inativo em `#7a808a`** (o pedido dizia `#9aa0a9`, mas dava 2,41:1 sobre o gelo e reprovava AA; `#7a808a` dá 3,64:1, AA para texto grande). Ativo preto 18:1; descrição em chumbo 5,7:1;
  - símbolo em canvas cobrindo a seção, sem moldura. As formas usam IBM Plex Mono **500** (o site só carrega 400/500; o pedido falava em 600).
- **Projetos** (`app/sections/Projetos.tsx` + `app/components/projeto/ProjetoCard.tsx`):
  - modo preso com sticky + progresso do ScrollTrigger (não `pin`), estável com o Lenis;
  - a distância horizontal leva cada card até o início do container, então o último card fica sozinho à esquerda no fim;
  - **largura do card no modo preso:** `clamp(280px, (max(720px,100svh) − 700px) × 1.4545, 520px)`, no lugar de `− 560px`. Com o header (104px) e o H2 de 8rem, a fórmula original cortava o texto dos cards em telas de 900px. Em 1440×900 o card fica com 291×430px;
  - na captura longa do hover, a home inteira (`desktop/home-01`) só baixa no 1º hover de cada card;
  - app: `roda-300` + a 2ª tela do 1º fluxo, levemente giradas;
  - traço da régua para cards ainda não vistos em `#2a2f38` (o pedido não definia essa cor);
  - o ponto do cursor global some sobre o trilho (`data-cursor-oculto`) para dar lugar à bolha;
  - ← → funcionam enquanto o carrossel está na tela (fora de campos e abas).
- **Removido:** `ProjectIndex.tsx` (índice `ls -la`), via `git rm`.

### Ajuste de #servicos + site mais leve (08/12)
- **Símbolo de "O que eu faço":** só azul `#2B59FF`, opacidade 1 (sem esmaecimento nem cintilar), bloco quadrado sem quadro nas col 8–12 (até 560px, `margin-top −40px`, alinhado ao topo da lista); abaixo de 1024px entre o cabeçalho e a lista, à direita, 60% (até 320px). A grade fraca saiu do canvas e virou CSS (`.fundo-pontos`, 1.5px `#d9dde4`, passo 13/10px); os pontos azuis encaixam nela pelo deslocamento do canvas em relação à seção (módulo G).
- **Troca:** mola `v·0.68 + d·0.18`, escalonamento de 120ms, alfa a 0.25 por quadro, sobras somem no lugar. A forma fica legível em ~350ms; o último ponto encaixa em ~580ms (a cauda da mola pedida; o ponto encaixa no alvo a menos de 1px). Troca de 6s, pausa no hover da lista, hover/clique/foco mantidos; o mouse empurra (raio 70px) só dentro do bloco.
- **Leveza do símbolo:** canvas = bloco + 48px; loop no `gsap.ticker` que dorme (seção fora da tela ou nada se mexendo); desenho em lote (um `fill()` para os opacos); formas em cache por tamanho via `requestIdleCallback`; DPR ≤ 2; ResizeObserver com 150ms e só refaz se a geometria mudou (antes, abrir o acordeão reiniciava a troca). Medido: **0 redesenhos em 2s** com a seção parada.
- **Decisão: sem `sticky` no símbolo.** Preso, ele andaria em relação à grade de pontos da seção e os pontos sairiam do encaixe.
- **Carrossel de Projetos:** tween com `scrub` em `translate3d` (continua `sticky`, não `pin`: mesmo resultado, sem pin-spacer); React muda só quando o card atual troca; `will-change` só com o trilho preso; bolha com `gsap.quickTo` (sem rAF permanente) e retângulo guardado (sem leitura de layout no scroll); colchetes por `transform`; captura longa com `will-change` só no hover; capas `capa-520`/`capa-1040` (AVIF + WebP, `npm run capas`) com `srcset`, `decoding="async"`, `lazy` a partir do 3º card.
- **Página:** o Header lia o tema com `elementsFromPoint` a cada quadro de rolagem (o maior custo medido, 1,5s no trecho): virou IntersectionObserver numa linha de 1px. O cursor deixou de fazer hit-test por quadro (vira ponto ao rolar e confere 120ms depois que para). A bio do Sobre anima o alfa da cor, não `opacity` (centenas de nós de efeito por quadro). As letras 3D do nome saem com o hero fora da tela (22 camadas a menos). A roda gira numa camada própria (`will-change`) e o destaque troca só por opacidade (sem transição de `filter`/`box-shadow`). Ticker do GSAP dorme com a aba oculta. Logos da faixa com `fetchPriority="low"` (o React gerava 15 preloads no `<head>`). Plugins GSAP: os 5 registrados são usados. three.js só no chunk do `DitherField` (244 KB gzip).
- **Medições** (build de produção, 1440×900, rolagem do hero ao fim de Projetos, Chrome sem interface):

  | | Antes | Depois |
  |---|---|---|
  | Quadro médio, CPU 4x | 30,6 ms | 26–27 ms |
  | p95, CPU 4x | 50,8 ms | 50 ms |
  | Tarefas > 50ms, CPU 4x | 24 (maior 68–74 ms) | 4–7 (maior 55–61 ms) |
  | CPU normal | — | p95 16,9 ms, 0 tarefas longas |
  | Mais pesados | `elementsFromPoint` 1476 ms, ticker GSAP 936, `fillRect` 448, `elementFromPoint` 364, `scrollTo` 352 | ticker GSAP ~980 (Lenis + ScrollTrigger), `scrollTo` ~490, Layerize 2,3 s (era 3,6) |
  | Lighthouse mobile (mediana de 3) | perf 58 · TBT 769 ms | perf 54 · TBT 913 ms |

  **Metas não atingidas:** ainda há 4–7 tarefas longas na rolagem com CPU 4x (picos de animações de entrada iniciando + Layerize) e o Lighthouse mobile segue abaixo de 90. No mobile o peso é a **hidratação** (uma tarefa de ~0,8–1,3 s com o `useGSAP` de todas as seções rodando junto), não a rolagem; e o Lighthouse local variou muito (TBT de 223 a 1.833 ms na mesma versão). Próximo passo: adiar a montagem das animações das seções de baixo e medir na Netlify.

### Visual sem terminal + pilha de projetos + TelaExplodida (08/12)
- **Tipografia:** `label` = Archivo 500 14px, `tag` = Archivo 450 13px, `code` = Archivo 14px; `--font-mono` zerado e `@fontsource/ibm-plex-mono` desinstalado. O `</>` do símbolo de #servicos passou a ser desenhado em traços (antes dependia da Plex).
- **Removidos:** `Stack.tsx` (e o link, que já não estava no menu), `ProjetoCard.tsx`, `scrambleAoEntrar`/ScrambleTextPlugin, colchetes do `Bracketed` e da roda (`.cantos`), `$ whoami`, linhas de log do preloader, `> ` da busca, URL falsa do SiteViewer e da roda, `$ cd` da 404, `check-stack`.
- **Textos (só a forma mudou; lista completa no COPY.md):** `[01] SOBRE` → `Sobre` (idem O que eu faço, Projetos, Experiência, Contato; índices da direita saíram); `// código · front + back` → `Código · front + back`; `// interface · Figma` → `Interface · Figma`; `> ver_projeto` → `Ver projeto`; `EM DESENVOLVIMENTO` → `Em desenvolvimento` (e `· TCC 2026`); `TIPO/CATEGORIA/PAPEL/STACK` → `Tipo/Categoria/Papel/Stack`; ficha `local:` → `Local` (todas as chaves); `atual` → `Atual`; `e-mail copiado ✓` → `E-mail copiado ✓`; `buscar projeto…` → `Buscar projeto…`; `nenhum resultado…`/`nenhum projeto…` com maiúscula; `[ PROJETOS ] · 13 itens` → `Projetos · 13 projetos`; `projeto/<slug>` → `<nome> · <página>`. Saíram: `~/mario-otavio $ ls projetos/`, `$ ls projetos/ → …`, `~/mario-otavio $ ls -la projetos/`, filtros `--todos`…, `> boot …`, `$ cd …`.
- **Pilha (`app/sections/Projetos.tsx`):** cards empilhados por `transform` (origem no topo: os de trás aparecem 16px acima), sombra por opacidade de um `<span>` preto (sem `filter`); o HTML pré-renderizado já sai empilhado (estilos iniciais inline). Draggable `type: 'x'` só no card do topo, recriado a cada troca (em `useEffect` com `kill`, não `revert`, para não devolver o transform do card que está voando). Velocidade calculada das últimas amostras do arrasto (sem InertiaPlugin). Clique que encerra arrasto é cancelado na captura. Foco acompanha o novo topo quando a troca vem do teclado com foco num card. Imagens: topo e próximo no HTML, o resto em `requestIdleCallback`.
- **TelaExplodida (`app/components/projeto/TelaExplodida.tsx`):** usada no card de app da pilha, nos cards de app de `/projetos`, no topo dos cases de app e no "Próximo projeto". Inclinação num wrapper próprio (para não misturar com o `rotateX(52deg) rotateZ(-32deg)` fixo). Lê `app/content/camadas.json`: sem as 4 camadas, placeholders (fundo na cor do app escurecido 30%, conteúdo e destaque em branco 10%, ação na cor do app).
- **Revisão** (build de produção, 1920/1500/1440/1280/390 e 1440 com movimento reduzido): sem rolagem horizontal, sem erro de console; seta, ←/→, barra, arrasto longo (descarta) e curto (volta, sem abrir o case) funcionam em todas; com movimento reduzido troca por opacidade e não avança sozinha. `/projetos`, case de app, case de site e 404 sem rolagem horizontal em 1440 e 390.
- **Rolagem com CPU 4x** (1440×900, hero ao fim de Projetos): quadro médio 25,8 ms, p95 50 ms, **5 tarefas > 50 ms** (51–57 ms: animações de entrada começando + Layerize, o mesmo padrão de antes; eram 4–7). **Meta "sem tarefas longas" não atingida**; a pilha em si não aparece entre os custos (só anda na troca).

### 3 ajustes na home: Sobre com linhas, tópicos azuis, Projetos com título em cima (08/12)
- **Sobre:** `ThemeSection fundo="linhas"` → `GridLines desenhar`. Linhas `scaleY(0 → 1)`, origem no topo, 1.2s `--ease-out-expo`, 40ms entre colunas da esquerda para a direita, por **transição CSS** (`.grade-desenha` em `index.css`); um IntersectionObserver só põe `data-visto` uma vez e desliga (nada na rolagem). Tom: `#16191f` no escuro, `linha-clara` no claro. Movimento reduzido: o estado escondido só existe dentro de `prefers-reduced-motion: no-preference`, então as linhas já aparecem desenhadas. Sem JS as linhas não aparecem (decorativas). As outras seções da home seguem com bolinhas.
- **O que eu faço:** selo 40×40 raio 12 (inativo: borda `azul-200`, número `azul-700`; ativo: fundo `azul`, número branco); ícone num círculo de 40px (inativo `azul-50` + ícone azul; ativo `azul` + branco) que gira 90° e vira `−` (a haste que ficaria em pé some); painel `azul-50` raio 20 que entra da esquerda no hover (`scaleX`, 0.5s) e fica fixo no ativo com barra azul de 4px à esquerda; barra de progresso de 2px (6s) mantida na base; título chumbo → preto no hover/ativo, ativo desloca 6px; chips do ativo `azul-100` + `azul-700` sem borda. Movimento reduzido: sem deslizar nem girar, só cor. O símbolo de pontos não mudou.
  - **Contraste (AA):** `azul-700` sobre `azul-50` ≈ 7:1, sobre `azul-100` ≈ 6,3:1, sobre `gelo` ≈ 6,6:1; branco sobre `azul` 5,3:1; título chumbo sobre gelo 5,7:1 e descrição chumbo sobre `azul-50` ≈ 5,6:1; ícone azul sobre `azul-50` ≈ 4,7:1 (gráfico, mínimo 3:1).
  - **Linha de destaque sob a descrição:** não entrou. O COPY §2.4 não tem esse texto e o pedido era não inventar.
- **Projetos:** mesma lógica da pilha (arraste, setas, ←/→, barrinhas, 5s, pausas, `aria-live`, movimento reduzido); só o layout mudou. Cabeçalho em largura total (rótulo + H2 nas col 1–8; intro em névoa + "Ver todos os projetos" nas col 9–12, pela base do título). Pilha centralizada (col 3–10, card 16:10 de até 760px; 4:5 abaixo de 1024px). Leque: os de trás alternam esquerda/direita com x = ±28px × nível (±14px abaixo de 1024px), giro ±3° e −4% de escala por nível, com origem na base do card (os cantos aparecem dos dois lados); o passo troca na mudança de largura sem animar. Barra do projeto atual na largura da pilha: contador, nome, `Tipo · Categoria` e resumo em 1 linha à esquerda; setas e "Ver projeto" à direita; barrinhas embaixo. Abaixo de 1024px, setas ao lado do contador e o botão em largura total.
- **Decisões minhas:** a intro do cabeçalho reusa o texto do antigo índice (COPY §2.5.1), já que o COPY não tinha outra; "Ver todos os projetos" como botão secundário; as tags e o selo "Em desenvolvimento" saíram da barra do projeto atual (o pedido lista só contador, nome, tipo e resumo); a seção ganhou `overflow-clip` (o leque passava 15px da tela em 390); o celular da TelaExplodida no card 16:10 ficou em 17% da largura.
- **Revisão** (1920/1500/1440/1280/390 e 1440 com movimento reduzido): sem rolagem horizontal e sem erro de console; seta, ←/→, barrinha, arrasto longo e curto funcionam em todas. Rolagem com CPU 4x (1440×900): quadro médio 23–24 ms, **0–2 tarefas > 50 ms** (eram 5 na rodada anterior): sem tarefas longas novas.

### Pílula, h2-secao, faixa, Projetos em grade e Como eu trabalho (08/12)
- **Pílula (`SectionLabel`):** 32px, padding 0 14 0 10, raio 999, Archivo 500 14px, ponto azul de 8px com anel pulsando (CSS, 2.4s, só `transform`/`opacity`; some com movimento reduzido). Cores por tema em `--t-pilula-*`. Entra com fade + y 8px quando chega na tela (IntersectionObserver de uma vez + transição CSS). Usada na home, em `/projetos` e no hero dos cases (`01 / Tipo · Categoria` virou pílula).
- **`h2-secao`:** Sobre, O que eu faço, Projetos, Como eu trabalho, Experiência, CTA final e as seções dos cases. `overflow-wrap: normal` (nenhuma palavra quebra); conferido em 1920/1500/1440/1280/390 que nenhum H2 estoura a largura.
- **Faixa (`app/sections/Faixa.tsx`):** seção clara com bolinhas que sobe sobre o Sobre; área de 34vw (mín. 180px) no mobile e 20vw (mín. 260px) no desktop, mais o espaço que O que eu faço cobre ao subir (o pedido falava em ~32/18vw: aumentei para as faixas não sumirem atrás da borda arredondada). Um callback no `gsap.ticker` move as duas (`quickSetter` em `x`, volta ao chegar na metade medida no resize); velocidade = 60px/s + velocidade do Lenis suavizada; o sentido inverte ao rolar para cima. O callback só fica no ticker com a faixa na tela (IntersectionObserver); com a aba oculta o ticker dorme. Entrada: giro de 0° até −3°/+2.5° com scrub 0.6. Trilhos com `will-change: transform` (sem isso, o texto gigante era repintado a cada quadro). Movimento reduzido: paradas, já giradas.
- **O que eu faço:** H2 `Um projeto inteiro, / do Figma ao servidor.`; à direita (col 9–12) o subtítulo e o botão azul "Vamos conversar" com o ícone do WhatsApp (`IconeWhatsApp`, desenhado aqui) e a seta. O `Button` ganhou `iconeInicio`. No mobile, botão em largura total. Os tópicos azuis são da rodada anterior.
- **Projetos (`app/sections/Projetos.tsx`):** fundo liso preto + brilho azul 8% estático no topo (radial-gradient). Cabeçalho centralizado. Grade: 1–2 grandes (6 col, 16:10), 3–6 menores (3 col, 4:5); 768–1023px: 2 colunas, todas 16:10; < 768px: grandes em 1 coluna, menores em 2. Capa inteira (raio 20), apps com a TelaExplodida sobre a cor do app. Hover/foco: capa 1.04 (0.8s expo), pílula azul "Ver projeto ↗" no centro e os outros cards a 60% (`:has`). Entrada: clip-path de baixo para cima, 1s expo, 80ms entre eles. Tudo em CSS. Capas novas `capa-480`/`capa-960` (4:5) para os menores; os grandes usam `capa-640`/`capa-1280`. **Removidos:** a pilha, o cursor "arraste" e o Draggable (registro do plugin em `gsap.ts`).
- **Como eu trabalho (`app/sections/Processo.tsx`):** claro com bolinhas. Linha de 2px `azul-100` + linha azul que enche com `scrub` (`scaleX` no desktop, `scaleY` à esquerda abaixo de 1024px). Limiares dos nós medidos na montagem e no refresh do ScrollTrigger; o `onUpdate` só troca `data-atingida` quando o índice muda. Nó de 16px (borda `azul-200` → azul cheio com anel), número em contorno `azul-200` que se preenche de azul, etapas não atingidas a 45%. Movimento reduzido: tudo aceso, linha cheia. Botão "Vamos conversar" no fim.
- **Decisões minhas:** o "ponto preto solto acima do rótulo" não existe no markup dos rótulos; o único ponto que encontrei é o do cursor customizado (preto nas seções claras); se ainda aparecer, preciso de um print. O brilho azul do topo de Projetos entrou (a alternativa do pedido), porque o fundo liso ficava vazio entre o cabeçalho e as capas. O número de cada etapa também vai no h3 só para leitor de tela.
- **Revisão** (1920/1500/1440/1280/390 e 1440 com movimento reduzido; home, `/projetos` e um case): sem rolagem horizontal, sem erro de console, nenhum H2 estourando, grade revelada, linha do tempo acendendo as 4 etapas.
- **Rolagem com CPU 4x (1440×900, hero ao fim de Projetos):** a medição oscila muito; o commit anterior, medido de novo nas mesmas condições, deu **4–9** tarefas > 50ms (o "0–2" da rodada passada foi uma medição de sorte). Esta versão deu **3–12** (mediana ~7), quadro médio 23–26 ms. Sem a faixa o resultado fica na mesma faixa (5–7). Conclusão: sem tarefas longas novas atribuíveis a esta rodada, mas a meta "zero tarefas longas" segue não atingida (ticker do Lenis/ScrollTrigger + Paint/Layerize).

### Rodada 4 da home (08/12)
Guia: skills oficiais `gsap-*` (instaladas via `npx skills add https://github.com/greensock/gsap-skills`; `skills-lock.json` atualizado). `HANDOFF-PORTFOLIO.md` não existe no repositório: o registro fica só aqui.
- **Preloader (`Preloader.tsx`):** o HTML continua vindo no index pré-renderizado e só aparece com `<html data-boot>` (script inline do `<head>`), só na 1ª visita da sessão (`sessionStorage` `mo:boot`). As bolinhas abrem do centro por `clip-path: circle()` em CSS antes do JS. Com o JS: contorno de M e O (DrawSVG, 0.7s, 0.12s) → preenchimento (fill-opacity, 0.3s) → o `_` pisca 2× → FLIP manual do retângulo do `_` para o trilho da barra → a barra enche com o progresso real (`document.fonts.ready` + imagens do `#inicio` na 1ª dobra, `Promise.all`; suavizado no ticker e só para a frente) → em 100% a barra corre até as bordas, o painel abre de baixo para cima (clip-path 0.8s expo.inOut) e o logo voa até o logo do header (`Flip.fit`); o logo do header fica com `opacity: 0` até o boot acabar. `startIntro()` (hero) na saída. `aria-busy` no `<main>`; painel `aria-hidden`. Trava de 3,5s. Movimento reduzido: o boot agora aparece também (logo parado + fade de 0.3s quando as fontes chegam).
  - **Decisão:** do JS assumir até a saída começar são ~1,3s (o desenho pedido não cabe em menos); a regra "carregamento real + 600ms" vale para o carregamento, não para essa animação mínima. No teste headless (JS assume em ~1s) a página fica livre em ~2,5–3s.
- **Seções retas:** saíram `sobe` do `ThemeSection`, os `-mt-12/-mt-7 rounded-t-*` de Servicos, Projetos, Faixa, Processo e Experiência e o token `--radius-section`. A troca de tema do header (IntersectionObserver) continua na borda de cada seção.
- **Projetos (`Projetos.tsx`):** 3×3 (2 colunas no tablet), cards iguais, cheios, 16:10, raio 20. Sites: **recorte do hero** (os 1920×1200 do topo de `assets/projetos/<slug>/original/home.png`, `npm run heros` → `hero-600/1200` AVIF+WebP); a `capa.webp` era a página reduzida. Apps: TelaExplodida sobre a cor do app. Nome (h3) + "Tipo · Categoria" sobre degradê preto (70% no pé). Hover/foco: imagem 1.05, degradê clareia, pílula azul no canto inferior direito, outros a 55%. Entrada linha por linha (clip-path, CSS, atraso por `--l3`/`--l2`). Mobile: carrossel nativo com scroll-snap (84vw) e contador `01 / 09`; o card mais visível (IntersectionObserver no próprio carrossel) fica inteiro, os vizinhos a 55%. Saíram `capa-480/640/960/1280`.
- **Como eu trabalho:** sem a pílula "Você recebe" (layout, `copy.ts` e COPY.md).
- **Faixa:** movida para entre Como eu trabalho e Trajetória; agora roda no loop único.
- **Loop único (`lib/loop.ts`):** um callback no `gsap.ticker` para faixas, xadrez e colunas de luz; cada tarefa só fica ativa com o seu elemento na tela (IntersectionObserver) e o callback sai do ticker sem tarefas; a velocidade do Lenis é lida e suavizada uma vez por quadro.
- **Trajetória (`Experiencia.tsx`):** col 1–5 presas (sticky 96px) com pílula, H2, ANO gigante (`min(16vw, 15rem)`, contorno azul-200 + camada azul cortada por clip-path conforme o avanço no bloco ativo) e "02 / 04" + período. Cada dígito é uma coluna 0–9 que rola até o ano do bloco ativo (0.6s expo, 0.05s por dígito). Col 7–12: blocos (cargo, empresa, texto, chips) com 62vh; o ativo (mais perto do meio da tela) a 100% com barra azul de 3px, os outros a 40%. Ativo pelo ScrollTrigger com posições guardadas no refresh. Mobile: sem sticky, cada bloco com o seu ano, que preenche ao entrar (CSS). Movimento reduzido: o ano troca sem rolar e cheio.
  - **Decisões:** "modalidade" não existe no COPY, então não aparece. Chips = tecnologias de `stack.ts` marcadas com a empresa; Google = `Gemini` (do próprio texto); formação = as certificações. A formação não tem ano de início no COPY: o ano grande dela é 2026 (o do TCC). O rótulo virou "Trajetória"; o "atual" do período virou "hoje" ("2025 — hoje"). O link "Baixar CV completo (PDF)" fica no bloco da formação.
- **Frases + banner CTA (`Fechamento.tsx`, `#contato`):** substitui o CTA final (também no fim de `/projetos`). Pin de 200% (160% abaixo de 1024px), um timeline com `scrub`: as palavras da frase 1 acendem (camada branca por `opacity` sobre a névoa, sem animar cor), a frase 1 sai para cima, a frase 2 entra acendendo, o retângulo azul (raio 24) cresce até a tela inteira por clip-path e o texto + o botão branco aparecem. O botão branco é o mesmo `Button` com as variáveis de cor trocadas (o preenchimento preto sobe no hover). Textos no COPY §2.8 como rascunho. Movimento reduzido: sem pin, frases e banner empilhados (variantes `motion-safe:`/`motion-reduce:`).
  - **Saiu:** `CtaFinal.tsx` (e o DitherField dele); e-mail, LinkedIn e GitHub ficam no footer.
- **Footer (`Footer.tsx`):** xadrez azul/preto de 20px em 2 fileiras (`repeating-conic-gradient`, `x` no loop único, acelera com o scroll); 4 colunas (2 no mobile) com conectores em L de 1px `#2a2f3a` (DrawSVG em stagger ao entrar; azul no hover/foco, o item anda 4px); "MARIO OTAVIO" + `_` azul do tamanho da largura (mede uma vez numa fonte de 100px com `max-content` e escala no ResizeObserver); as letras sobem da máscara; 7 colunas de luz em degrau (degradê transparente → #2B59FF → azul-claro), separadas por linhas pontilhadas, com ruído estático (SVG `feTurbulence` como imagem de fundo, 7%); crescem do chão do centro para fora e depois respiram (±6%, 4s, defasadas) no loop único; a coluna sob o mouse +12% (`quickTo` num proxy que o loop lê). "© 2026 Mario Otavio" e "Voltar ao topo". Coluna "Mario Otavio" = `fraseResumo` + cidade (já no COPY). Sem Instagram (não existe no COPY).
- **Revisão** (1920/1500/1440/1280/390 e 1440 com movimento reduzido; home, `/projetos` e um case): sem rolagem horizontal, sem erro de console, nenhuma seção com topo arredondado ou margin-top negativo, nenhum H2 estourando; preloader só na 1ª visita (a recarga na mesma sessão não mostra); a Trajetória troca o ano e o contador; banner e footer conferidos em 1440 e 390. Corrigidos na revisão: espaço entre as palavras das frases (ficava dentro do `inline-block`), sobreposição das frases na troca, ruído do footer forte demais, nome do footer 2px mais largo que a tela em 390 (usava a largura com o padding), degradê dos cards reforçado para o nome ler sobre heros cheios de texto.
- **CPU 4x (1440×900):** hero → fim de Projetos: 7–12 tarefas > 50ms (rodada anterior 3–12; o commit de antes dela, 4–9); página inteira (agora até o footer): 10 tarefas, p95 33 ms, quadro médio 21 ms. As tarefas longas são o mesmo padrão de antes (ticker do Lenis/ScrollTrigger + Layerize), sem categoria nova; a meta "zero tarefas longas" segue não atingida.

### Rodada 5 da home (08/12)
`HANDOFF-PORTFOLIO.md` não existe no repositório: o registro fica só aqui.
- **Roda do hero:** saíram a barra de cima (3 pontos + nome) e as bordas coloridas. O card é só a captura: raio 16, borda 1px branca a 8% e sombra escura estática. O destaque do card central (cor cheia e escala) continua; os demais seguem apagados. O `alt` de cada imagem voltou a ser o nome do projeto.
- **Projetos (`Projetos.tsx` + CSS em `index.css`):** 6 destaques em 3×2 (2 colunas no tablet, carrossel no mobile).
  - Entrada em pontos: máscara `radial-gradient` de 12px com o raio em `@property --r` (0 → 9px, 0.9s expo, 80ms entre os cards), disparada por `data-visto`; quando a última termina (`data-revelado`, 1,5s), a máscara sai, para não ficar uma máscara parada.
  - Hover/foco: inclinação 3D até 5° (perspective 1000px, `gsap.quickTo` em rotationX/Y; o card é medido no `pointerenter`), brilho branco 12% seguindo o cursor (`--mx/--my`), imagem 1.05, número em contorno branco 40% que preenche, painel que sobe do pé (0.45s) com o resumo em 1 linha, até 3 itens da stack em chips translúcidos e a pílula azul "Ver projeto ↗"; os outros cards a 55%. O conteúdo do painel também faz fade (só o deslocamento deixava a 1ª linha aparecer no padding do pé).
  - Mobile: o card do centro do carrossel fica com o painel aberto; os vizinhos a 55%. Movimento reduzido: sem pontos nem inclinação, o painel aparece no foco.
- **Virada arredondada:** voltou o token `--radius-section` (48px) e a prop `sobe` do `ThemeSection`; classe `relative z-10 -mt-12 rounded-t-[28px] md:rounded-t-section` só em O que eu faço, Como eu trabalho e Footer. Conferido em todas as larguras: só essas três têm raio.
- **CTA final (`FechamentoFundo.tsx`):** bolinhas `#1b1f27`; brilho azul 18% (~60vw) pulsando em CSS (1 ↔ 1.08, 5s) e crescendo com o retângulo azul; os 4 símbolos de pontos de O que eu faço como imagens estáticas (`simboloDataURL`, gerados uma vez no ocioso; as formas saíram do DotSymbol para `formasPontos.ts`), azul e azul-claro a 35%, um por canto, com paralaxe ±60px; 6 miniaturas de capas (`hero-220/440`, `npm run heros`) e 6 pílulas com logo em 3 profundidades, área central livre, paralaxe −40/−100/−160px ao longo do pin, flutuação ±8px (6/7,5/9s, defasada) no loop único; quando o retângulo azul cresce, os assets vão a scale .9 e somem antes do banner encher. No banner: bolinhas azul-700 e a faixa de pílulas em branco 15% correndo devagar. Mobile: 2 capas, 2 pílulas e 2 símbolos. Movimento reduzido: tudo parado.
  - **Decisão:** a flutuação mexe nos 3 contêineres de profundidade (um filho `data-flutua` em cada), não em cada item: o pedido pede transform só nos contêineres; os itens de uma profundidade flutuam juntos.
- **Footer:** as 7 colunas oscilam sem parar entre 55% e 100% da altura (períodos 2.8–5.5s, fases defasadas, senoide), `scaleY` com origem no chão no loop único, multiplicadas pelo "crescer do chão" da entrada; o mouse ainda soma +12% na coluna sob o cursor. Paradas fora da tela e com a aba oculta; movimento reduzido: paradas na altura média (`scaleY .775`).
- **Revisão** (1920/1500/1440/1280/390 e 1440 com movimento reduzido): sem rolagem horizontal, sem erro de console; a roda não tem mais barra; a grade revela e a inclinação responde ao mouse; só `servicos`, `processo` e o footer têm raio; as barras mudam de altura com o tempo (e ficam paradas com movimento reduzido); CTA conferido no início, no meio e no fim do pin.
- **CPU 4x (1440×900):** hero → fim de Projetos: 3–7 tarefas > 50ms (rodada 4: 7–12); página inteira: 2–5 (rodada 4: 10), p95 34–50 ms. Sem tarefas longas novas.

### Rodada 6 da home (08/12)
- **Footer:** saíram as linhas pontilhadas entre as colunas de luz (lado a lado, sem delimitador); a área das barras tem `clamp(160px, 22vw, 300px)`, encosta na borda de baixo do footer e fica a 32px do nome no desktop (20px no mobile). "© 2026 Mario Otavio" e "Voltar ao topo" a 20px do pé. O ruído estático ganhou uma máscara que some para cima (sem ela aparecia uma emenda no topo da área). Oscilação e +12% sob o mouse iguais. **Decisão:** sem padding-top extra: no fim da página o header flutuante fica sobre as colunas de links, nunca sobre o nome (conferido em todas as larguras).
- **Banner CTA:** a frase 2 termina com o `_` azul (0.42em × 0.12em, a proporção do logo, na linha de base, `aria-hidden`), que pisca 2 vezes quando a frase acende. No mesmo pin (scrub): o azul aparece exatamente sobre o `_` (que some por baixo), estica até a largura do texto da frase (25% do trecho) e cresce em todas as direções até `inset(0)` (raio 8 → 0); com a tela azul, texto e botão entram (fade + y 16px). A faixa de tecnologias saiu do banner; as bolinhas azul-700 continuam.
  - **Como:** retângulos medidos no `onRefreshInit` (pin desfeito): o do `_`, o do texto da frase 2 (`Range`, não a caixa do `h2`, que era mais larga) e o do palco, com o deslocamento da frase zerado só durante a leitura. O recorte é um objeto com 4 insets + raio, interpolado em números e escrito no `onUpdate`: interpolar a string do `clip-path` desalinhava os números (o navegador normaliza a string e o raio virava o inset da esquerda, e o azul começava na borda da tela). A borda ondulada (`path()`) ficou de fora: não seria leve.
- **Projetos:** saíram os números "01"–"06" e o contador do mobile. Entrada em pontos, inclinação, brilho e painel iguais.
- **CTA, assets:** 8 miniaturas (120–240px, `hero-220/440`) e 8 pílulas (+ Tailwind CSS e Vite, nomes de `stack.ts`) numa lista de posições que cobre os 4 quadrantes e as laterais, sangrando 24–30px nas bordas; área central livre de 44% × 34%. Profundidades: longe = menor e opacidade .45, perto = maior e mais rápido. Mobile: 4 + 4 nas faixas de cima e de baixo (posições próprias, via `--xm/--ym`). Quando o azul começa a crescer, cada asset foge do centro (onde está o cursor) para fora da tela e some.
  - Paralaxe (pelo progresso do pin) e flutuação agora vão no mesmo callback do loop único, que para fora da tela.
  - **Conferido no pin (com flutuação e paralaxe):** nenhum asset na área central nem sobre as frases; distância mínima entre assets de 28–71px em 1920/1500/1440/1280 e 40px em 390. Em 1024 (fora da lista) dois pares ficam a 17–19px.
- **Revisão** (1920/1500/1440/1280/390 e 1440 com movimento reduzido): sem rolagem horizontal, sem erro de console, sem números nos cards; barras no pé (0px), 32/20px até o nome; o recorte do azul segue o `_` → largura da frase → tela.
- **CPU 4x (1440×900):** hero → fim de Projetos: 3–8 tarefas > 50ms (rodada 5: 3–7); página inteira: 6–8 (rodada 5: 2–5), p95 34–50 ms. As tarefas longas são as de sempre (ticker do Lenis/ScrollTrigger, Layerize, o handler de scroll que já aparecia antes); nenhuma categoria nova, mas a página inteira ficou um pouco acima da rodada anterior.

### Rodada 7 da home (08/12)
- **Preloader:** fundo preto liso (saíram a grade de bolinhas e a máscara radial, e o CSS `.pre-pontos`). O logo continua desenhando contorno + preenchimento; o `_` fica no logo piscando (`cursor-pisca`) e não vira mais a barra. 24px abaixo do logo: barra de 200px (160px no mobile), 2px, trilho `#1f232b`, preenchimento azul por `scaleX` (origem à esquerda) e a porcentagem 0%–100% abaixo (Archivo 500, 13px, névoa, `tabular-nums`; o texto só é escrito quando o número inteiro muda). Progresso real (fontes + imagens da 1ª dobra), suavizado, nunca volta. Em 100%: barra e porcentagem somem (0.2s), a tela abre de baixo para cima e o logo voa até o header (Flip), como antes. Só na 1ª visita da sessão; `aria-busy` no `<main>`.
  - **Decisões:** o "chunk do hero" já vem carregado quando o preloader assume (o Hero está no módulo da rota); forçar o chunk do three.js puxaria 244 KB gzip em aparelhos onde o hero não o usa, então ele não entra na conta. Com movimento reduzido, segue logo parado + fade de 0.3s, sem a barra.
- **Roda do hero:** com ponteiro fino (pointerenter/leave) ou foco (focus/blur), o card ganha `.aceso` e a roda `.tem-hover`: o card aceso fica com cor cheia, opacidade 1, a escala do destaque e um brilho azul (pseudo-elemento com `box-shadow` fixo, azul 35% + contorno azul-claro; só a opacidade anima); o central volta ao estado dos outros. 0.35s nas duas direções (o destaque do central também passou a 0.35s). Ao sair da roda, o destaque volta ao central. A roda continua girando: se o card aceso passa de 70° do topo (fora do arco visível), o destaque volta ao central; a conta é só com o ângulo da roda, no ticker que já existia (sem ler layout nem setState). Clique no card aceso abre o case. Toque: sem mudança. Movimento reduzido: sem transição.
- **Trajetória em ordem crescente** (dados e tela): MW Online (2023 — 2025) → Prime2B (2025 — hoje, selo azul "Atual") → Grupo de Embaixadores Estudantis Google (2026) → UNIRP (formação, "Cursando", ano grande 2026). O ano gigante começa em 2023 e os dígitos rolam para cima a cada bloco; o contador e o preenchimento azul acompanham. Mobile: mesma ordem, com o ano em cima de cada bloco.
  - *(Resolvido na rodada de conteúdo: sem o item dos Embaixadores, a ordem crescente já termina na Prime2B.)* **Conflito no pedido:** "da mais antiga para a mais recente" e "a atual por último" não cabiam juntos: a experiência atual (Prime2B, desde 2025) começou antes do Embaixador Google (2026). Mantive a ordem crescente pelo ano de início (o ano gigante só sobe) e a formação por último; Prime2B fica em 2º com o selo "Atual". **Mario: se preferir Prime2B por último, o ano vai descer de 2026 para 2025 nessa troca.**
- **Revisão** (1920/1500/1440/1280/390 e 1440 com movimento reduzido): sem rolagem horizontal, sem erro de console; preloader sem bolinhas, com a porcentagem chegando a 100%; hover num card lateral acende 1 card, liga `.tem-hover` e tira a escala do central, e sair da roda desfaz; anos 2023 → 2025 → 2026 → 2026 e contador 01–04.
- **CPU 4x (1440×900):** hero → fim de Projetos: 1–3 tarefas > 50ms (rodada 6: 3–8); página inteira: 4–6 (rodada 6: 6–8). Sem tarefas longas novas.

### Rodada 8 da home (08/12)
- **Viradas (`app/lib/viradas.ts`):** cada seção declara o tema (`data-tema` = claro | escuro | azul) num único lugar: a lista `SECOES` da home (com `sai` quando a seção termina noutra cor: o CTA entra preto e sai azul) e o `handle.temaFim` de cada rota para o footer (lido no Shell com `useMatches`). `temVirada(anterior, atual)` decide; as seções só recebem `virada`. A classe é `relative z-10 -mt-7 rounded-t-[28px] md:-mt-12 md:rounded-t-section` (o mobile passou a subir 28px, como pede a regra). Os cantos mostram o fundo da seção de cima, que continua por baixo (conferido na emenda Trajetória → Perguntas).
  - **Emendas da home:** Hero → Sobre **reta** (escuro/escuro) · Sobre → O que eu faço **arredondada** · O que eu faço → Projetos **arredondada** (nova: claro → escuro) · Projetos → Como eu trabalho **arredondada** · Como eu trabalho → Faixa **reta** · Faixa → Trajetória **reta** · Trajetória → Perguntas **arredondada** · Perguntas → Frases do CTA **reta** · CTA (termina azul) → Footer **arredondada**.
  - `/projetos`: lista escura → CTA reta; CTA (azul) → footer arredondada. Cases e 404: tudo escuro, nenhuma virada (o footer também reto).
- **Footer:** 8px entre a base de "MARIO OTAVIO" e o topo da área das barras (6px no mobile); `line-height .82` e sem o padding inferior das letras; o nome com `z-10` por cima das barras. As barras oscilam dentro da própria área (pico 1.12 da coluna mais alta = 96% da área), então nunca chegam ao nome.
- **Perguntas frequentes (`app/sections/Faq.tsx`, `#perguntas`):** fundo preto liso, tema escuro. Desktop: col 1–5 presas (sticky 96px) com a pílula, H2 "Antes da gente conversar", texto em névoa e o botão azul do WhatsApp; col 7–12 o acordeão (linhas de 1px `#1f232b`, pergunta Archivo 600 20–24px, círculo de 40px com "+" que gira 45° para "×", resposta em névoa até 60ch abrindo por grid-template-rows em 0.5s, hover com fundo azul 6% entrando da esquerda). Só uma aberta por vez; a primeira começa aberta. Mobile: uma coluna, botão no fim em largura total. Acessibilidade: `<button aria-expanded aria-controls>` dentro de `h3`, resposta em `<section aria-labelledby>` (região nomeada), Enter/Espaço nativos, ↑ ↓ (e Home/End) movem o foco; movimento reduzido sem animação.
  - **JSON-LD:** a home agora publica `@graph` com Person + FAQPage. Entram só as perguntas sem pendência: **1** (tipos de projeto) e **5** (Google).
  - **Pendentes (selo amarelo "a confirmar", fora do JSON-LD) — Mario confirma:** 2. prazos médios por tipo · 3. forma de pagamento e entrada · 4. a resposta inteira (só design / só desenvolvimento) · 6. suporte incluído e plano de manutenção · 7. como funciona a atualização de conteúdo em cada tipo de projeto (hoje a resposta é só o selo).
  - O selo usa um amarelo fora da paleta (`#f5c542`) porque o pedido pede amarelo; é provisório, some quando as respostas forem confirmadas.
- **CTA:** saiu a grade de bolinhas do fundo preto das frases; o brilho, os símbolos, os assets e o `_` que vira o banner continuam. No banner azul, as bolinhas azul-700 continuam.
- **Roda do hero:** todos os cards com borda 1px branca a 10% e raio 16, sem sombra; saíram o brilho azul e a borda brilhante do card aceso. Hover/foco: o card sob o mouse só acende (as camadas de cinza e escurecimento somem, 0.35s), e o central volta ao estado apagado; ao sair, o destaque volta ao central. A etiqueta "ver projeto ↗" do cursor continua no card aceso.
- **oxlint:** `handle` entrou em `allowExportNames` (é export de rota do React Router, como `meta`).
- **Revisão** (1920/1500/1440/1280/390 e 1440 com movimento reduzido): sem rolagem horizontal, sem erro de console; emendas conferidas como na lista acima; nome a 8px (6px no mobile) e a barra mais alta sempre abaixo dele; JSON-LD com Person e FAQPage (2 perguntas); no FAQ, ↓ leva o foco à 2ª pergunta e Enter abre ela fechando a 1ª; nenhuma bolinha no fundo das frases; hover da roda acende 1 card e apaga o central.
- **CPU 4x (1440×900):** hero → fim de Projetos: 8–9 tarefas > 50ms (rodada 7: 1–3; a medida oscila muito entre rodadas, de 1 a 12 nas mesmas condições); página inteira: 6–11 (rodada 7: 4–6). Categorias de sempre (ticker do Lenis/ScrollTrigger, Layerize, o handler de scroll do cursor); nada novo apareceu no trace.

### Correção pós-rodada 30: localhost da /projetos (15/12)
- **Erro:** "Cannot find module '~/sections/FechamentoPixels' imported from app/routes/projetos.tsx" no `npm run dev`. No servidor que estava aberto (porta 5173), todas as rotas (home, /projetos e cases) davam 500.
- **Causa:** o `app/sections/FechamentoPixels.tsx` existe, com esse nome e nessa pasta, e foi versionado no commit `9d9b009`; o import está certo. Na rodada 30 o `projetos.tsx` passou a importar o componente alguns minutos antes de o arquivo ser criado, e o servidor de desenvolvimento que já estava rodando guardou a falha de resolução do módulo (o Vite não tenta de novo sozinho).
- **Correção:** nenhuma mudança de código. Um servidor novo abriu tudo sem erro; no servidor aberto, salvar de novo o `projetos.tsx` (sem mudar o conteúdo) fez o Vite resolver o import. Se acontecer de novo: reiniciar o `npm run dev` (ou salvar o arquivo que importa).
- **Outros imports da rodada:** `tsc --noEmit` sem erro e `npm run build` completo (15 rotas no sitemap); nenhum import quebrado.
- **Revisão no localhost** (`npm run dev`, 1920/1500/1440/1280/390): home e /projetos sem erro de console e sem rolagem horizontal; na /projetos o azul sobe em pixels (a 70% da tela só o pé azul e o texto escondido; a 15% tudo azul e o texto visível). Case do Amparo app também abre.

### Rodada 30: /projetos com capas em 3 formatos e CTA em pixels (15/12)
- **Card da /projetos** (`CardProjeto variante="card"`): só uma `<img>` da capa gerada (3:4, raio 16, borda a 6%), `srcset` 480w/960w, os 3 primeiros eager e o 1º com prioridade alta; nome 22px, descrição 15px, linha de tipo e tags. Hover só com mouse: zoom 1.04 (0.8s) e a pílula branca "Ver projeto ↗" (0.35s, também no foco do teclado). A bolha azul do cursor saiu. Grade de 3 colunas (≥ 1280), 2 (768–1279) e 1, gap 24 × 56px. Entrada e Flip dos filtros sem mudança (o clip agora com raio 16).
- **Capas geradas** (`npm run capas`): `CapaComposta` na rota interna `/capa-preview/:slug` fotografada pelo Chrome em `public/projetos/<slug>/capa-card.webp` (86–189 KB) e `-480` (22–55 KB), e os og:image (`public/og/<slug>.png` e `projetos.png`). Recortes do mosaico cortados com sharp em `assets/projetos/<slug>/recortes/`. As 13 conferidas numa folha de contato: nada cortado no meio do texto, nenhum recorte vazio, nenhum vizinho repetido.
- **Distribuição dos formatos** (ordem de `projetos.ts`, 3 por linha; nenhum vizinho de linha ou de coluna repete):

  | Linha | Col. 1 | Col. 2 | Col. 3 |
  |---|---|---|---|
  | 1 | Amparo landing · navegador | Amparo app · título | Vision2B · mosaico |
  | 2 | Boi Delivery · mosaico | Cardio Dherma · navegador | Originare · título |
  | 3 | Polimetal · título | Maestralle · mosaico | Mportes · navegador |
  | 4 | Allentare · navegador | DIH Studio · título | Play Arte · mosaico |
  | 5 | Lava Jato · mosaico | | |

  Totais: navegador 4, título 4, mosaico 5 (Lava Jato no mosaico de telas: 9 telas em 3 colunas a −12°, fundo #0B0C0E). Amparo app no título: "Amparo", "App · Em desenvolvimento" e o leque com abertura, SOS e rede de apoio.
- **CTA em pixels** (`app/sections/FechamentoPixels.tsx`, só na /projetos): canvas com quadrados de 24/16px virando #2B59FF de baixo para cima com scrub 0.6 (topo da seção de 90% a 30% da tela), atraso aleatório por coluna; o título (SplitText, 0.8s), o texto, o botão do WhatsApp (`MSG.projetos`) e os símbolos de pontos só entram com 100% azul. Medido nas 5 larguras: a 70% só o pé está azul, a 50% o meio, a 20% tudo azul e o texto visível; voltando a 70% o texto sai e a onda recua. Movimento reduzido: fundo azul, canvas oculto, texto com fade.
- **Home intacta:** `Projetos.tsx`, `Fechamento.tsx` e `home.tsx` idênticos a `63b3c5a`.
- **Revisão** (1920/1500/1440/1280/390, e 1024 para as 2 colunas): 3 colunas até 1280, 2 em 1024, 1 no 390; sem rolagem horizontal, sem erro de console, sem bolha no cursor; hover com zoom 1.04 e pílula; Tab chega ao card ("Ver o projeto Amparo") com a pílula. Verificação manual: as skills frontend-design, web-design-guidelines e seo-audit não estão instaladas.
- **Lighthouse mobile /projetos** (servidor local com gzip, 2 medidas): Performance 80, Acessibilidade 100, Boas práticas 100, SEO 100; **CLS 0,002** ✅; capas da 1ª dobra 373 KB somando as 3 eager (no 390 só a 1ª aparece: 97 KB) ✅; **LCP 4,2–4,3s** ❌ (meta < 2,5s). O LCP é a capa do 1º card, mas a primeira pintura já fica em 2,6–2,7s (fonte + JS, o mesmo limite das rodadas 10, 18 e 28): a capa nova não mudou o quadro. Próximos passos de sempre: recortar a fonte e medir na Netlify com HTTP/2 + brotli.

### Rodada 29: a home volta com os cards próprios (15/12)
- **Correção da rodada 28:** a seção Projetos da home não era para mudar. `app/sections/Projetos.tsx` voltou de `63b3c5a` (`git checkout 63b3c5a -- app/sections/Projetos.tsx`, sem reverter o commit), com o bloco de CSS da faixa (`.card-projeto`, `.grade-projetos`, `.capa-pontos`, `@property --r`) e os textos `projetosHome` ("PROJETOS EM DESTAQUE", intro, "Ver todos os projetos" no fim). O brilho azul do topo voltou. Os campos novos de `projetos.ts` continuam; os 6 destaques e a ordem não tinham mudado.
- **/projetos e cases sem mudança:** hero, filtros, Flip, grade de CardProjeto, fundo liso, pontos no topo, CTA, SEO e og:image como na 28. O card da apresentação passou de `.card-projeto` para `.card-apresentacao`, para não pegar o CSS da home.
- **Comparação com `63b3c5a`** (build antigo numa worktree temporária, já removida): em 1920/1500/1440/1280/390 o HTML da seção é idêntico e os pixels batem (≤ 0,01% de diferença, o grão), em repouso e com o hover expandindo o 1º card. /projetos: 13 cards, palcos com os mesmos tamanhos da rodada 28, nada da home vazando, sem rolagem horizontal, sem erro de console. Nada ficou órfão (`CardProjeto`/`animarCards` seguem na /projetos e nos cases; `hero-600/1200` e `TelaExplodida` voltam a ser usados pela home). Verificação manual: as skills frontend-design, web-design-guidelines e seo-audit não estão instaladas.

### Rodada 28: Projetos (home) e /projetos com capas em "mini apresentação" (15/12)
- **`CapaApresentacao`** (`app/components/projeto/CapaApresentacao.tsx`, CSS `.palco` no `index.css`): um componente para o card da home, o card da /projetos, o "Próximo projeto" (variante `grande`) e as og:image. Palco 4:3 / 4:5 no mobile / 2:1 no grande, #111318, brilho radial único na cor do projeto (0.18 → 0.28 no hover), granulado (`/images/ruido.png`) e pontos estáticos; nome no canto (sem logos, ver Pendências) e pílula do tipo ("Em desenvolvimento" com ponto pulsando no Amparo app). Sites: navegador (só ele, 84%, porque não há captura mobile). Apps: 3 celulares em leque.
- **`CardProjeto`** + `animarCards.ts`: card = um link só (`aria-label` "Ver o projeto X"); nome + círculo ↗, descrição, "Tipo · Categoria · Papel" e até 3 tags + "+N". Entrada com `ScrollTrigger.batch` (clip do palco, dispositivos +40px, textos +16px, uma vez); hover só com mouse (e foco de teclado) com os deslocamentos pedidos e a bolha azul "Ver projeto" no cursor do site (estado novo no `Cursor`). Movimento reduzido: fade de 0.3s e só a cor do círculo.
- **Home:** pílula + "Projetos selecionados" à esquerda, "Ver todos os projetos (13)" à direita; 6 destaques em 2 colunas (32 × 72px; 1 coluna e 48px no mobile), fundo preto liso (saiu o brilho azul do topo).
- **/projetos:** fundo liso (sem `GridLines`); campo de pontos a 7% só atrás do título, sumindo até o fim do hero. H1 "PROJETOS" com "(13)" em sobrescrito #8FB0FF (letras sobem com SplitText, stagger 0.03; números com ScrambleText, que voltou a ser registrado só para isso). Filtros em pílulas (`aria-pressed`, contagem em 12px) colados abaixo do header com fundo preto a 70% + blur só quando colados, rolando na horizontal com snap no mobile; `?tipo=` via `history.replaceState`; Flip (0.6s power3.inOut; os que saem: opacidade + escala 0.96; os que entram: o clip do card) e Lenis/ScrollTrigger remedidos no fim. O breadcrumb visível saiu do topo. CTA azul no fim com a mensagem nova (`MSG.projetos`, prop `mensagem` do `Fechamento`).
- **Case:** "Próximo projeto" com `CardProjeto variante="grande"`. O `NextProject` e o `ProjectTile` foram apagados; o `GridLines` continua (cases).
- **Dados e assets:** `projetos.ts` ganhou `logo`, `capa` (gerada) e `capaTelas`; `cor` cai na sugestão do script se faltar. `scripts/capas.mjs` (no `prebuild`, só gera o que falta): `capa-desktop` 1440×1600 + 720w, `capa-mobile` quando houver, telas de app em 390w, `ruido.png` e `app/content/cores-projetos.json` (cores dominantes sugeridas; as cores à mão continuam valendo). Saíram `build-capas.mjs` e as `capa-900`.
- **og:image:** `scripts/build-og.mjs` reescrito: depois do build, abre a /projetos no Chrome (playwright-core), copia o palco de cada projeto para 1200×630 e salva `public/og/<slug>.png` e `public/og/projetos.png` (sem Chrome, como na Netlify, mantém as versionadas). Os antigos `og-<slug>.png` saíram; o `og-home.png` ficou.
- **SEO:** title "Projetos | Mario Otavio — Full-stack & UX/UI Designer", description (≤155) mantida, canonical, JSON-LD ItemList com os 13 (+ `numberOfItems`), os 13 cards no HTML pré-renderizado.
- **Acessibilidade:** o `aria-label` proibido no `<p>` do nome gigante do footer virou uma cópia `sr-only` (estava em todas as páginas).
- **Revisão** (1920/1500/1440/1280/390): sem rolagem horizontal, sem erro de console; palco 704×528 em 1920, 624×468 em 1440, 592×444 em 1280, 350×438 no 390; as imagens dos 2 primeiros cards começam dentro do 1º viewport em 1440 (y≈780 de 900). Tab: pular conteúdo → header → 4 filtros → cards na ordem; Enter abre o case. `?tipo=apps` direto mostra 2. Movimento reduzido sem clip. Verificação manual: as skills frontend-design, web-design-guidelines e seo-audit não estão instaladas.
- **Lighthouse mobile /projetos** (servidor local com gzip, 3 medidas): Performance 74–79, Acessibilidade 100, Boas práticas 100, SEO 100; **CLS 0–0,002** ✅; **LCP 4,2–4,3s** ❌ (meta < 2,5s). O LCP é a imagem do 1º card: ela chega cedo (prioridade alta), mas a primeira pintura do site já fica em ~2,7s no 4G lento simulado (fonte de 88 KB + JS, o mesmo limite medido nas rodadas 10 e 18) e quase todo o resto é "atraso de renderização". Testei sem a entrada dos cards e o LCP não mudou. Os próximos passos são os mesmos já listados (recortar a fonte, medir na Netlify com HTTP/2 + brotli).

### Rodada 27 da home (15/12)
- **"Tem um projeto em mente?" acende de novo:** a rodada 25 tinha deixado a frase branca dentro da caixa com blur (prop `branco` do `Palavras`), e o acender sumia. A prop saiu: a frase 1 volta a usar o mesmo `Palavras` da frase 2 (cada palavra em 2 camadas: névoa #8A909A embaixo e branco por cima, só com opacity) e o tween de acender que já estava na timeline do pin (scrub, sem easing, uma palavra depois da outra). Não há SplitText: as duas frases são divididas por palavra pelo mesmo componente. Medido: começa cinza, a 1ª palavra acende no começo do pin e fica 100% branca em ~25% da timeline, antes de a caixa sair (28%).
- A caixa com blur, a borda #8FB0FF e a transição para o azul não mudaram. Movimento reduzido: texto já branco, sem a camada que acende.
- **Revisão** (1920/1500/1440/1280/390): sem rolagem horizontal, sem erro de console. Verificação manual: as skills frontend-design, web-design-guidelines e seo-audit não estão instaladas.

### Rodada 26 da home (15/12)
- **Caixa com blur em "Vamos tirar ele do papel."** (teste, a mesma `TITLE_GLASS`): a mesma classe `.titulo-vidro` das duas caixas (fundo, blur, borda, raio, fallback e o mesmo padding por variáveis). Na frase 1 a caixa envolve o texto (`--envolve`, como na rodada 25). Na frase 2 ela é uma camada atrás do texto, do mesmo tamanho (`--fundo`), para não mudar o layout do banner (o h2 vira o título do CTA). A camada entra com fade junto da frase 2 (0.39, mesmo tempo) e sai com fade em 0.535–0.565, logo antes de o azul nascer no "_" (0.56): com ela por cima, o bloco azul que estica sob a frase ficava escondido. A animação do título, o "_" e o bloco azul não mudaram. No mobile a camada não passa de 8px da borda da tela. Saiu o apagar dos itens atrás da frase 2 (rodada 25): agora eles ficam atrás da caixa, a no máximo 0,6.
- **Borda das caixas:** 1px rgba(143,176,255,.35) (#8FB0FF a 35%), sem brilho, sombra ou gradiente.
- **Ícones do banner = os de "O que eu faço"** (`posicionarSimbolos` + `DotSymbol` com `passo`/`matriz`): os pontos vêm da mesma matriz (`amostrar(forma, n)` com o n do bloco de "O que eu faço" nesta tela, lido de `[data-simbolo-servicos]`), sem amostrar de novo. Saiu a amostragem por cobertura da rodada 24, que era o que deixava o `</>` torto e falhado. Só muda o passo (px inteiros entre os pontos), e o tamanho do ponto acompanha. Cada ponto fica centrado num pixel inteiro. Medido: mesma quantidade de pontos que lá (`</>` 209 em 1920/1500, 184 em 1440, 158 em 1280; tela 502/438/376), todos do mesmo tamanho, espaçamento regular. O mouse empurra os pontos e eles voltam idênticos (comparado pixel a pixel antes e depois). A montagem termina com o desenho no lugar.
- **Tamanho:** o passo parte do que dá ~320px de largura no `</>` e ~360px na tela, e desce 1px até nenhum ponto ficar a menos de 20px do texto (16 no mobile) nem no menu. O `</>` começa a 8px abaixo da altura do menu (88px). Ver Pendências.
- **Decisão (revisar):** abaixo de 1024px o ícone usa a matriz de "O que eu faço" no desktop em 1440 (39×39). A do mobile de lá (21×21) ampliada ficava com traço de um ponto e falhas.
- **Movimento reduzido:** a caixa da frase 2 não aparece (o banner já é azul); a da frase 1 tem a borda nova. Sem erro.
- **Revisão** (1920/1500/1440/1280/390, e 820 para o tablet): sem rolagem horizontal, sem erro de console. Verificação manual: as skills frontend-design, web-design-guidelines e seo-audit não estão instaladas.

### Rodada 25 da home (15/12)
- **Só capturas de sites:** saíram as 2 telas de celular (Amparo app e Lava Jato). Ficam as 11 capturas desktop (`hero-220/440`), uma de cada, com a mesma moldura e raio. São todas as capturas desktop que existem.
- **Fundo todo, inclusive atrás da frase** (`espalharAssets`): com a caixa ligada, nada é reservado em volta das frases (só o header continua livre). O "melhor candidato" da rodada 24 agora usa a tela inteira. Postos: 36 em 1920×1080, 34 em 1500 e 1440, 32 em 1280×800 (todas as 11 capturas) e 12 no 390 (5 capturas), com item nas 9 regiões da tela (o meio incluído) e nada cortado. O que fica atrás da caixa ou da frase 2 vai a no máximo 0,6 de opacidade (os de 0,45 ficam como estão).
- **Frase 2:** "Vamos tirar ele do papel." não tem caixa. Com itens atrás dela, as pílulas apareciam entre as letras, então o que está atrás da frase 2 some quando ela entra (0.36, junto da troca das frases). O resto fica e foge em 0.56, como antes. Os outros tempos não mudaram.
- **Caixa com blur (teste, `TITLE_GLASS = true`):** `.titulo-vidro` (index.css): fundo rgba(10,11,13,.55) + `backdrop-filter: blur(16px)`, borda 1px rgba(255,255,255,.10), raio 20px, padding 40px 64px (24px abaixo de 768px). Sem suporte a backdrop-filter, o fundo é rgba(10,11,13,.85). Sem gradiente nem brilho. O título dentro dela é branco. A caixa é o bloco que sai na timeline (o mesmo yPercent e o fade de antes, agora com a caixa junto).
- **Decisão (revisar):** com o título branco, o acender palavra por palavra (névoa → branco) não aparece mais na frase 1; a frase 2 continua acendendo. *(Desfeito na rodada 27: a frase 1 voltou a acender.)* Com `TITLE_GLASS = false` tudo volta à rodada 24.
- **Movimento reduzido:** os itens também passam atrás da caixa (16 em 1440, 4 no 390), sem erro.
- **Revisão** (1920/1500/1440/1280/390): sem rolagem horizontal, sem erro de console; título legível na caixa; os itens somem atrás da frase 2, fogem no azul e voltam ao rolar para cima. Verificação manual: as skills frontend-design, web-design-guidelines e seo-audit não estão instaladas.

### Rodada 24 da home (15/12)
- **Fase preta mais cheia e espalhada** (`fechamentoLayout.ts` → `espalharAssets`): troquei a grade de células por "melhor candidato" (amostragem de Poisson). Para cada item são sorteados 400 pontos pela tela, e ele fica no que está mais longe dos itens já postos. Os primeiros vão para os cantos e o resto preenche os maiores vãos, com espaçamento parecido. Abaixo de 30px de vão (22 no mobile) o item não entra, e assim a quantidade se ajusta à tela. As capturas entram antes das pílulas (são maiores) e escalam com a largura da tela (`--ec`). Contra o texto vale o caminho todo da paralaxe; entre itens, a posição parada e a do fim da subida. Antes, cada item reservava a faixa inteira da subida, o que esvaziava a tela.
- **Itens:** as 13 capturas (11 sites com `hero-220` e os 2 apps com a tela `roda-300`) e as 25 tecnologias do `stack.ts` com logo, intercaladas. Logos novos do devicon (MIT) em `public/images/stack/`: Laravel, PostgreSQL, MySQL, PHP, jQuery, FastAPI, Supabase, Netlify e scikit-learn; o do Framer foi desenhado (3 formas). React Native usa o logo do React. Design system e DNS/SSL ficaram de fora (não têm logo).
- **Postos:** 1920×1080: 28 (13 capturas); 1500×900: 26 (10); 1440×900: 23 (11); 1280×800: 18 (8); 390×844: 10 (5 capturas, acima e abaixo do texto). Folga de 60px (40 no mobile) em volta das frases, nada cortado em repouso (no máximo um corte leve em cima, quando o item sobe). No mobile a paralaxe é 60% da do desktop, porque com a do desktop a faixa livre em volta do texto ficava grande demais. A faixa logo acima do título fica vazia de propósito: é onde a frase 2 ("Vamos tirar ele do papel.") aparece.
- **Hover do banner azul em toda a seção** (`PontosMouse`): a regra que deixava o brilho a 15% na área do texto saiu (no desktop essa área era quase a faixa toda do meio). O canvas já cobria 100% da seção; o `seguirPonteiro` agora também recalcula a posição na rolagem e no resize. Medido: o mesmo pico (~90%) no topo, no meio, nas laterais e embaixo, nas 5 larguras.
- **Ícones do banner** (`posicionarSimbolos`): o teste agora é ponto a ponto (nenhum ponto a menos de 28px do texto, 20 no mobile, nem no menu), então o vazio da forma pode passar ao lado do título e eles cresceram (ver Pendências). O `</>` começa logo abaixo da altura do menu; a tela fica no canto de baixo à direita. Giro 0°. Pontos brancos a 50%. Nos tamanhos menores que o de "O que eu faço", a amostragem centro-da-célula deixava falhas nos traços: no banner a forma é amostrada por cobertura (`amostrar(…, cobertura)`: acende a célula com ≥30% de traço). "O que eu faço" e o FAQ não mudaram. O `DotSymbol` remonta quando a posição muda (a malha fica alinhada). Mouse: os pontos fogem e voltam à forma, como lá.
- **Movimento reduzido:** sem pin, o banner tem só a altura do texto e os ícones não cabem (ficam de fora); a fase preta mostra poucos itens em volta da frase 1. Sem erro.
- **Revisão** (1920/1500/1440/1280/390): sem rolagem horizontal, sem erro de console; nenhum item nem ponto de ícone sobre o texto. Verificação manual: as skills frontend-design, web-design-guidelines e seo-audit não estão instaladas.

### Rodada 23 da home (15/12)
- **Transição para o CTA azul revertida** à da rodada 20 (conferido com `git show 4fa71e0`): o `_` da frase volta a ser azul, o bloco azul (`data-banner-fundo`) aparece sobre ele em 0.56, estica até a largura da frase até 0.64 e cresce até a tela cheia até 0.88 (clip-path com 4 recortes e raio 8→0); o CTA entra em 0.9. Mesmos tempos e elementos; nada mais da transição mudou.
- **Prime2B (Trajetória):** cargo "Web Designer" (`copy.ts` e COPY.md) e sem a tag "Design system" (as tags saem de `stack.ts` → `experiencias`, que era a fonte real do card). Ficam React, TypeScript, JavaScript, HTML, CSS e Figma, em 1 linha de 1280 a 1920; no 390 elas quebram em 3 linhas (a coluna do card tem ~300px). A ficha do Sobre ("Hoje: Prime2B · Web Designer & Dev Front-End") não foi mexida, porque o pedido era só o card.
- **Fase preta espalhada** (`fechamentoLayout.ts` → `espalharAssets`): as 11 capturas e as 14 tecnologias (`FechamentoFundo.tsx`) são distribuídas por uma grade de células com sorteio fixo (mesma posição a cada carga), cada item com rotação e escala levemente diferentes. Um item só entra se a caixa girada ficar a ≥60px (40px no mobile) das frases e do header, sem encostar em outro item e com no máximo 12% de corte nas laterais e na base. Itens que não cabem ficam ocultos (`data-posto`). Colocados: 25 em 1920×1080, 23 em 1500×900, 22 em 1440×900, 17 em 1280×800 e 10 no 390, acima e abaixo do texto. A paralaxe e a fuga da animação continuam iguais, e as posições são recalculadas no resize. Não há azul.
- **Banner azul:** os símbolos agora são os de "O que eu faço": a forma 0 (`</>`, Desenvolvimento Full-stack) em cima à esquerda e a 8 (tela com cursor, UX/UI) embaixo à direita, em branco a 40%, a ≥60px do título, do texto e do botão (`posicionarSimbolos`). O `DotSymbol` é o mesmo componente; o modo "brilho" da rodada 21 saiu, e entrou a prop `alvo` (o palco recebe o mouse, já que o texto fica por cima), então os pontos fogem e voltam igual a "O que eu faço". As formas 9 e 10 (dev e tela da rodada 21) saíram. A grade de fundo e o destaque reforçado do cursor ficaram iguais, e não há three.js. No 390 fica só o `</>`, menor, no alto.
- **Revisão** (1920/1500/1440/1280/390): sem rolagem horizontal, sem erro de console; transição com o recorte pequeno em volta da frase em ~60%; nenhum item da fase preta sobre o texto; símbolos com 40% e mouse empurrando os pontos. Verificação manual: as skills frontend-design, web-design-guidelines e seo-audit não estão instaladas.

### Rodada 22 da home (15/12)
- **Fundo branco contínuo:** "Como eu trabalho" (era #F4F5F7) e a seção da faixa diagonal passaram a #FFFFFF, como a Trajetória. As três têm `data-tema="branco"` (e o tema `branco` na lista de seções da home), então pela regra das viradas a Trajetória não arredonda mais nem sobe 48px sobre a anterior: a emenda é reta (a de baixo sobe só 1px, como entre seções da mesma cor; a regra do CSS ganhou o `branco`). Nenhuma das três tinha sombra de seção. Projetos → "Como eu trabalho" continua com a virada arredondada (lá a cor muda).
- **Grade de pontos sem emenda** (`lib/gradeContinua.ts`): cada `.fundo-pontos` começava a malha no topo da própria seção, e na emenda o passo pulava. Agora o fundo das três é deslocado em y pelo resto da posição da seção na página (malha presa ao topo da página), recalculado quando a página muda de altura, no refresh do ScrollTrigger e no resize. Cor dos pontos igual (#d9dde4): no branco eles têm um pouco mais de contraste que no #F4F5F7, então não precisaram escurecer.
- **Faixa diagonal:** posição, rotação, texto e animação iguais; só o fundo atrás dela ficou branco (com a mesma grade de pontos das vizinhas, para não ter emenda).
- **Cards da Trajetória:** borda 1px rgba(10,11,13,.08) e sem sombra (saiu a 0 8px 24px a 6%); o card ativo segue com a barra azul de 3px à esquerda. "Como eu trabalho" não tem cards; o miolo dos nós da linha do tempo, que era #F4F5F7, agora usa o fundo da seção.
- **Revisão** (1920, 1500, 1440, 1280 e 390, build de produção): as três seções em rgb(255,255,255), Trajetória sem raio e com margem de −1px, malha em fase nas três (passo de 13px, 10px no mobile, atravessando as duas emendas), cards com a borda nova e sem sombra; sem rolagem horizontal, sem erro de console; tsc, lint e build sem erro. As skills `frontend-design`, `web-design-guidelines` e `seo-audit` não estão instaladas: as checagens foram manuais.

### Rodada 21 da home (15/12)
- **Banner azul sem three.js:** saiu a camada React Three Fiber (`components/three/ObjetosCta.tsx` apagado, junto com o lazy import, o teste de WebGL e o observer que carregava o chunk). O three.js agora só existe no campo do hero: no celular/toque, o CTA deixou de baixar os ~242 KB (gzip) do three.js + R3F; no desktop ele já vinha com o hero.
- **Símbolos de pontos no banner** (o mesmo `DotSymbol` de "O que eu faço" e do FAQ, com props novas: `cor`, `alfa`, `brilho` e forma `-1` = vazia):
  - 2 formas novas em `formasPontos.ts`, diferentes das 5 de "O que eu faço": **9 dev** (faixa larga ~2,2:1: `</>` à esquerda e 3 linhas de código à direita) e **10 tela** (navegador com barra de 3 bolinhas, um bloco de destaque na largura toda e 3 cards).
  - Pontos brancos a 35%, encaixados na grade do banner (a mesma da camada de pontos). Ficam vazios até o azul cobrir a tela (88% da timeline) e aí se montam como na troca de frente (pontos que nascem perto e vêm para a forma); ao voltar a rolagem, somem.
  - Também reagem ao cursor como a grade: perto do mouse vão a 90% e crescem até 1,6× (na grade é 2,2×; nos quadradinhos do símbolo, 2,2× fazia os pontos se encostarem num bloco branco). Mesmo ponteiro suavizado da grade (`lib/ponteiro.ts`), sem empurrar os pontos.
  - **Posição medida** (`sections/fechamentoLayout.ts`): do maior tamanho (até 520px, ~30% da largura) para o menor, a parte desenhada da forma encosta no canto e fica a ≥ 80px (+1 passo da grade) do título, do subtítulo e do botão (retângulos do texto) e fora da pílula do header. Tela: canto de baixo à direita (299px em 1280×800, 390 em 1440, 416 em 1500 e 1920×900, 520 em 1920×1080). Dev: canto de cima à esquerda só se couber com ≥ 360px (1920×1080: 442px); senão canto de baixo à esquerda (377–520px). Mobile: só o dev, no alto (210px, grade de 10px, a 48px do título).
  - Medido no navegador: distância entre os pontos e o texto de 94 a 186px em todas as larguras desktop e 111px no mobile.
- **Destaque do cursor na grade do banner** (`PontosMouse`, só existe nesta seção): raio 170px (era 140), pontos a 90% (eram 70%) e 2,2× o tamanho de repouso (0,75 → 1,65px; era até 2px), com queda suave (1 − d²/R²)² no lugar da quadrática. Repouso igual (12%). A entrada e a saída seguem o lerp do ponteiro (força 0 → 1 e posição suavizadas, sem piscar). Na área do texto o brilho continua limitado (contraste igual).
- **Fase preta sem azul** (`FechamentoFundo`): saíram os 4 símbolos de pontos azuis (e o `simboloDataURL`, que só eles usavam) e o brilho radial azul que estava desligado (com o CSS `brilho-pulsa`). O `_` da frase 2 ficou branco e continua piscando (não some mais). O banner não nasce mais de um retângulo azul atrás da frase: o azul sobe da borda de baixo como um painel com os cantos de cima arredondados (raio 48 → 0) até cobrir a tela, no mesmo trecho da timeline.
- **Itens da fase preta espalhados:** 7 miniaturas e 7 pílulas (a pílula NestJS saiu), tamanhos um pouco diferentes (capas de 136 a 210px, pílulas de 0,9 a 1,1×), em posições fixas e soltas: as 2 maiores nos cantos de cima, fora da pílula do header; 3 pílulas numa faixa abaixo do header; o resto em duas linhas desencontradas na faixa de baixo, até as bordas. Nada nas laterais do título (lá só cabe ~100px em 1280–1500). Os itens de baixo usam as profundidades que sobem menos com a paralaxe. Mobile: 4 miniaturas e 3 pílulas (React, Figma, Node.js) nas bordas de cima e de baixo. Paralaxe, flutuação e fuga iguais.
  - **Guarda:** a cada refresh, um item que cruzaria a área das frases (+80px, ou 48px no mobile, contando a subida da paralaxe até a fuga e a flutuação) ou o header fica escondido naquele tamanho. Em 1920×1080, 1920×900, 1500×900, 1440×900, 1280×800 e 390×844 todos aparecem; em 1280×720 ficam 5 de 14 (o texto ocupa quase a altura toda); com movimento reduzido (sem pin, frases empilhadas) ficam fora os que cairiam sobre o texto.
- **Desempenho:** a grade e cada símbolo têm um canvas e rodam no loop único do site (um `requestAnimationFrame`, o ticker do GSAP, para tudo), só com a seção na tela (IntersectionObserver). Os símbolos dormem quando nada se mexe e acordam com o mouse; nada é desenhado sem mudança. Movimento reduzido: sem pin, sem loop, símbolos já montados e parados.
- **HANDOFF-PORTFOLIO.md** (em Downloads, fora do repositório): nota da rodada 21 no item 8 (CTA final) da home.
- **Revisão** (1920×1080 e 1920×900, 1500×900, 1440×900, 1280×800 e 1280×720, 390×844, build de produção; 1440 e 390 com movimento reduzido): medidas acima; o cursor leva a grade a 91% e os pontos do símbolo a 90%; nenhum chunk do three.js no mobile; sem rolagem horizontal, sem erro de console; tsc, lint e build sem erro. As skills `frontend-design`, `web-design-guidelines` e `seo-audit` não estão instaladas: as checagens foram manuais.

### Rodada 20 da home (15/12)
- **FAQ, textos** (copy.ts e COPY §2.7.1): "E depois que o projeto vai ao ar?" sem a última frase; pergunta nova logo depois, "Você faz ajustes em sites que já existem?"; resposta nova em "Você faz só o design ou só o desenvolvimento?". O JSON-LD FAQPage sai do `faq.itens` e agora tem as 7 perguntas.
- **FAQ, respostas:** em md+ a linha da resposta é uma grade de 12 colunas; o balão fica da coluna 6 à 11, encostado à direita, com 560px em todas as respostas (os textos longos quebram linha). O avatar MO_ fica na coluna 12, a 10px do balão, alinhado pela base. O "digitando" fica no mesmo lugar (só os 3 pontos, encostado à direita). Perguntas iguais (borda esquerda, até a coluna 8). Mobile: recuo fixo de 40px, balão na largura restante e o avatar no fim.
- **FAQ, emenda com o CTA:** o brilho radial e o símbolo de pontos ficam numa camada com máscara vertical, da largura da tela, que termina na borda de baixo da seção e zera no padding inferior (de `100% − clamp(80px, 9vw, 140px)` até 100%). Na emenda as duas seções ficam em #0A0B0D liso, sem borda nem sombra. A outra emenda escura (Hero → Sobre) também foi conferida.
- **Revisão** (1920/1500/1440/1280/390, build de produção): as 7 respostas com 560px e a borda direita no fim da coluna 11 (1558 em 1920, 1346 em 1500, 1251 em 1440, 1145 em 1280), avatar a 10px e alinhado pela base; no mobile, a resposta começa 40px depois do container (268px de largura em 390). Nas duas emendas, as linhas logo acima e logo abaixo ficam em #0A0B0D puro, com a resposta mais longa aberta e com tudo fechado. Sem rolagem horizontal, sem erro de console; tsc, lint e build sem erro. As skills `frontend-design`, `web-design-guidelines` e `seo-audit` não estão instaladas: as checagens foram manuais.

### Rodada 19 da home (14/12)
- **Trajetória, tags com logo:** cada tag tem a logo da tecnologia antes do nome (SVG inline do Simple Icons 16.41, CC0, 14px, na cor do texto da tag, sem cor de marca), em `app/content/icones.ts` (só o `d` dos paths: React, TypeScript, JavaScript, HTML, CSS, Figma, WordPress, PHP, Laravel, MySQL). "Design system" e "DNS/SSL" não têm logo lá: só texto. Tags com 28px de altura, fonte 12px, padding 0 8px, 4px entre logo e nome, 6px entre tags, e quebram de linha normalmente quando não cabem (sem rolagem lateral). **Em 1 linha:** MW Online (as duas) em todas as larguras desktop; Prime2B (7 tags) só a partir de ~1500px (1920 e 1500 ok); em 1440 e 1280 a "Design system" desce (faltam ~60px em 1440 e ~95px em 1280). Pendência do Mario.
- **Trajetória, espaçamentos do card:** 8px entre o rótulo "ANO · TIPO" e o cargo (e o período no mobile); 12px entre empresa/selo e a descrição.
- **Cabeçalhos de seção:** 24px entre a pílula e o título no desktop (≥ 1024px), 16px no mobile, em todas as seções da home (Sobre, O que eu faço, Projetos, Como eu trabalho, Trajetória, Perguntas frequentes) e no topo de `/projetos` e dos cases. Sobre tinha 48/64px; O que eu faço, 32px (o título agora fica no topo da linha, sem descer quando a coluna da direita é mais alta).
- **Cards de Projetos 12% mais altos:** `clamp(336px, 28vw + 22px, 515px)`: 380 em 1280, 425 em 1440, 442 em 1500, 515 em 1920. Mobile segue 4:3.
- **O que eu faço, símbolo acompanha o tópico aberto (desktop):** o símbolo fica numa caixa que desce em y (GSAP, 0.5s power3.out, junto com a troca da forma). O alvo é o centro do item aberto na posição final (soma das alturas fechadas dos itens de cima + a metade do item aberto; a posição do momento está no meio da troca), limitado entre a posição original (não sobe) e o fim da lista (não passa). O passo é múltiplo de 13px, então os pontos seguem encaixados na grade do fundo. Recalcula quando a lista muda de tamanho. Mobile: sem mudança. Movimento reduzido: vai direto. Como o símbolo é grande (até 560px) e a lista tem ~630–670px, o curso é curto: em 1440 ele acompanha do 2º ao 4º item; no 1º fica no topo e no 5º para no fim da lista.
- **FAQ, grade:** a conversa usa a grade de 12 colunas do container (mesmos gaps do cabeçalho). Perguntas na borda esquerda (alinhadas ao título), no máximo até a coluna 8; respostas da coluna 3 à 10, todas da mesma largura, com o avatar MO_ no fim da coluna 10 em todas. Mobile: largura total, respostas com recuo fixo de 24px.
- **FAQ, textos** (copy.ts e COPY §2.7.1): resposta nova em "Que tipos de projeto você faz?", "Você faz só o design ou só o desenvolvimento?" (sem a frase do resultado) e "E depois que o projeto vai ao ar?"; "Quanto tempo leva" e "Como funciona o orçamento" confirmados; saiu "Consigo atualizar o conteúdo sozinho?". O selo "a confirmar" saiu do código. O JSON-LD FAQPage agora tem as 6 perguntas.
- **CTA final, fundo do banner azul em 2 camadas** (as duas `aria-hidden`, sem clique, dentro do recorte do azul):
  - **Pontos que reagem ao mouse** (`components/ui/PontosMouse.tsx`, canvas 2D): a mesma grade do `.fundo-pontos` (13px; 10px abaixo de 1024px), brancos a 12%; num raio de 140px do cursor crescem (raio 0,75 → 2px) e vão a 70%, com queda quadrática. O ponteiro suavizado é o mesmo do campo do hero: a lógica saiu do `DitherField` para `lib/ponteiro.ts` e os dois usam. (O campo do hero é WebGL; o pedido era canvas 2D, então o desenho é novo e o ponteiro e a curva de queda são os mesmos.) A grade parada é desenhada uma vez fora da tela; a cada quadro só a região do brilho é recomposta, e nada é desenhado sem mudança. Loop no ticker único do site, só com a seção na tela e o banner visível. Sem cursor (toque): a cada 7s uma faixa diagonal leve (até ~35%) cruza a tela em 2,6s. Na área do texto e do botão o brilho fica fraco (no máx. ~21%), para o contraste não mudar.
  - **Objetos 3D em linhas** (`components/three/ObjetosCta.tsx`, React Three Fiber, `React.lazy`, carregado quando a seção chega a 400px da tela): `</>`, `{ }` (2 vezes), janela de navegador com barra e 3 pontos, wireframe de layout e cursor de seta, só em linhas brancas a 20–35%. Os caracteres são traços com espessura "extrudados" finos (contorno na frente, atrás e arestas ligando os cantos); uma geometria por forma, compartilhada. Rotação e deriva lentas (balanço, sem giro completo, para o `</>` não ficar de perfil); paralaxe do grupo pelo mouse (até 4°) e cada objeto se afasta até 28px quando o cursor chega a 220px dele. Ficam nas bordas e cantos; nenhum encosta no texto ou no botão (medido a cada tamanho; sem pin, com o banner mais baixo, o objeto fica menor e vai para a borda ou o canto, e só some se ainda não couber). `frameloop="demand"`, DPR até 1.5, sem sombra nem pós-processamento, desenhado só com a seção na tela e o banner visível. Mobile (< 768px): 3 objetos, sem paralaxe. Movimento reduzido: pontos parados e 1 quadro do 3D.
  - A grade de bolinhas azul-700 (CSS) do banner saiu (os pontos brancos do canvas entram no lugar). Texto, botão e contraste iguais.
- **Peso extra de JS** (gzip, contra o build da rodada 18): na carga da home, +9,1 KB (rota da home +6,5 KB, a maior parte as logos das tags; `Fechamento` +2,7 KB com a camada de pontos). Sob demanda: `ObjetosCta` 2,5 KB. O three.js + R3F (240 KB) agora é um chunk compartilhado entre o `DitherField` e o `ObjetosCta`: no desktop com mouse ele já vinha pelo hero, então o 3D do CTA custa só os 2,5 KB; **no celular/toque** o hero não carrega three.js, então é o CTA que baixa os ~242 KB quando a seção chega perto.
- **Desempenho medido:** CTA no fim do pin, 1440×900, build de produção, mouse andando: 16,7ms por quadro (60fps) com CPU normal e com CPU 4x.
- **Revisão** (1920/1500/1440/1280/390, 1440 com movimento reduzido, 390 com toque): medidas acima conferidas; FAQ alinhado à grade nas 4 larguras desktop (perguntas na borda do título, respostas de col 3 a 10, avatar no mesmo x) e com recuo de 24px no mobile; símbolo do O que eu faço acompanhando o item; CTA com os 6 objetos fora do texto em 1920, 1500, 1440 e 1280, 3 no mobile, onda no toque, nada se mexendo com movimento reduzido; 3D fora da carga inicial (só baixa perto do CTA); sem rolagem horizontal; sem erro de console; tsc, lint e build sem erro.

### Rodada 18 da home (14/12)
- **Boi Delivery:** duas exportações novas da landing (`LP Franquia Boi Delivery.png`, 2120 × 12191 com 100px de margem cinza do Figma). Recortada para 1920 × 11990, virou o `original/home.png`; regerados só os arquivos do Boi Delivery (fatias do case, capa, capa-900, roda e heros). A 2ª exportação mudou só trechos de texto.
- **Cards de Projetos ~25% mais baixos:** a linha tem `clamp(300px, 25vw + 20px, 460px)`: 460 em 1920, 395 em 1500, 380 em 1440, 340 em 1280. Mobile: área do card em 4:3 (374 × 281 em 390). Moldura, expansão e informações só no hover iguais.
- **Preloader novo** (`sections/Preloader.tsx`):
  - **Só o logo** (o Mario pediu para não escrever o nome): ~165 pontos espalhados se juntam na grade do MO_ (passo de 4 unidades do viewBox, a mesma linguagem de pontos do site), uma onda passa por eles da esquerda para a direita, o M e o O se preenchem e o `_` azul entra piscando. Os pontos são desenhados num canvas só, com um tween de tempo (animar 165 `<circle>` em SVG pesava no Lighthouse mobile).
  - **Contador 0–100% ligado ao carregamento real:** fontes, imagens da 1ª dobra e as capturas dos 3 primeiros cards de Projetos (por `<link rel=preload>` com o mesmo srcset/sizes do `<picture>`; mexer no `loading` do `<img>` dava erro de hidratação). O número nunca passa do relógio nem da montagem do logo, persegue o alvo com easing e velocidade mínima (sem a cauda "97, 98, 99") e nunca volta. A barra e o "0%" já vêm no HTML (antes do JS).
  - **Tempos** (contados do início da navegação): mínimo 2,8s, máximo 6s. No build local, 100% em ~2,9s e a saída termina em ~4s.
  - **Saída:** o painel sobe (transform, 1s expo.inOut) e o logo voa até o header (Flip.fit); a entrada do hero começa em 75% da subida.
  - Só na 1ª visita da sessão (`sessionStorage`); nas navegações internas, nada. Lenis parado e `overflow: clip` no `<html>` enquanto está na tela (conferido: a rolagem não anda). A trava do script do `<head>` subiu de 4s para 8s (o máximo agora é 6s). **Movimento reduzido:** logo parado e um fade de 0.3s quando a página fica pronta, sem tempo mínimo.
- **Desempenho:**
  - **Header:** não anima mais `max-width`, `padding` nem a altura do logo. A barra fica sempre na largura do container; a pílula (920px) é uma camada atrás, clara ou escura, trocada por opacidade, e o logo e os botões da direita entram até a borda dela por transform (deslocamentos medidos no resize). Saiu o `backdrop-blur` de 16px: a pílula ficou 97% opaca.
  - **Faixa do hero:** saiu o `backdrop-blur` (a roda gira atrás dela, então o desfoque era refeito a cada quadro); fundo preto a 95%.
  - **Roda do hero:** o preto e branco deixou de ser `filter: grayscale` com transição; agora é uma camada com blend "saturation" que some por opacidade no card aceso.
  - **Cards de Projetos:** a expansão continua em `flex-grow` (em transform, a captura e o texto esticariam). Medido na faixa de 1440: 60fps cravados com CPU normal; ~50fps com CPU 4x (média de 19–20ms por quadro). `will-change: transform` na captura só com o mouse na linha. `contain: layout` na linha foi testado e piorou (35 quadros lentos contra 14).
  - **Imagens:** `decoding="async"` e `srcset`/`sizes` onde faltava ("Próximo projeto", pílulas e símbolos do CTA). `fetchpriority="high"` continua só no card do topo da roda do hero.
  - **Já estava certo (conferido, sem mudança):** fontes (preload da Archivo latin, `font-display: swap`, só o subset latin baixa); canvas de pontos (`DotSymbol`) com DPR até 2, pausado fora da tela e com a aba oculta; three.js lazy, só no desktop depois do 1º movimento do mouse, `frameloop="demand"`, DPR até 1.5 e pausado fora da tela; ScrollTriggers no `useGSAP` (limpos no unmount), scrub de 0.4–0.6 e `ScrollTrigger.refresh()` depois das fontes, do `load` e quando a altura muda; o code splitting por rota já vinha do React Router.
  - **Testado e descartado: seções abaixo da dobra em `React.lazy`** (com hidratação seletiva). No Lighthouse mobile piorou (mediana 64 contra 75 sem): o chunk chegava tarde e a hidratação dele virava uma tarefa de ~1s. As seções ficam no chunk da rota; a montagem das animações delas continua no ocioso (`useGSAPOcioso`).
  - **Exceções mantidas** (não são transform/opacidade): a entrada em pontos das capturas (máscara radial, uma vez), o acordeão do FAQ (`grid-template-rows`, no clique) e as trocas de cor no hover de links/botões (só pintura, sem layout).
- **Lighthouse** (build de produção, servidor local com gzip, mediana de 3, home em sessão nova, ou seja, com o preloader):

  | | Performance | LCP | CLS | TBT |
  |---|---|---|---|---|
  | Mobile antes | 73 | 4,40s | 0 | 223ms |
  | Mobile depois | 75 | 4,25s | 0 | 287ms |
  | Desktop antes | 96 | 0,93s | 0,015 | 48ms |
  | Desktop depois | 98 | 0,99s | 0 | 30ms |

  **Meta mobile ≥ 90 não batida.** O LCP é o card do topo da roda, e ele só aparece depois do preloader (mín. 2,8s) e da entrada do hero; com o 4G lento simulado, o LCP fica em ~4,3s, e isso sozinho segura a nota em ~75. CLS < 0,1 batido. **Opções para o Mario:** (a) aceitar (o preloader é só na 1ª visita da sessão; nas outras o hero aparece direto); (b) baixar o mínimo do preloader; (c) deixar o hero pintado por baixo do painel desde o início, entrando só com movimento (sem começar invisível): o LCP passa a contar na 1ª pintura, mas o visitante não vê diferença, então é mais um ajuste de métrica que de experiência.
- **Revisão** (1920/1500/1440/1280/390 e 1440 com movimento reduzido, no build de produção): preloader aparece, trava a rolagem, contador monotônico, some e devolve a rolagem; não aparece numa navegação interna; cards e header medidos como acima; sem rolagem horizontal, sem erro de console; build e lint sem erro.

### Rodada 17 da home (14/12)
- **Boi Delivery (capturas novas):** o conector do Figma não conectou (InvalidHTTPResponse), então o Mario exportou a página à mão (`LP Franquia Boi Delivery.png`, 2120 × 12191, com 100px de margem cinza do Figma em volta). Recortei a página (1920 × 11990) e ela substituiu `assets/projetos/boi-delivery/original/home.png`. Regerados só os arquivos do Boi Delivery: fatias do visualizador (`npm run slices boi-delivery`: 5 fatias, 1440 e 1920, manifest com altura 8993), capa, capa-900, roda e heros. O visualizador do case lê o manifest, então já mostra a versão nova (conferido em 1440 e 390, todas as fatias carregam). **Mobile:** não veio captura mobile (e não havia antes); o case segue só com o desktop. A conferência do fim do `slices` acusa os heros e a capa-900 como "sobrando": já era assim, porque eles saem de outros scripts.
- **Moldura igual para todos:** o card de app (Amparo app) agora usa a mesma moldura dos sites: borda escura #14161A com padding, barra com os 3 pontos e, na área da captura, a cor do app com a TelaExplodida (a arte não mudou). Lava Jato não está entre os destaques da home; nada mudou na /projetos.
- **Informações só no ativo:** em repouso, só a captura (sem nome, tipo nem fade). No hover/foco, junto com a expansão, entram à esquerda sobre o pé da captura: nome (Archivo 600, até 28px, branco), tipo (até 16px, branco 80%) e até 3 tags da stack em pílulas (fundo rgba(10,11,13,.6), borda 1px rgba(255,255,255,.18)). O fade #14161A → transparente entra junto com o texto (opacidade 0.4s e o texto sobe 12px, ease-out-expo). Sem resumo nem "Ver projeto". As tags ficam numa linha só: a que não coubesse iria para uma 2ª linha escondida (em nenhuma largura isso aconteceu).
  - **Decisão (revisar): altura do fade.** ~30% da captura, mas no mínimo 140px, para cobrir nome + tipo + tags. No desktop dá 23–33%; no mobile (captura de 217px) cobre ~64%, senão o texto ficaria sobre a captura sem fundo.
  - **Mobile:** nome, tipo e tags sempre visíveis. **Teclado:** aparecem no foco. **Movimento reduzido:** aparecem sem animação (e a expansão segue seca, sem zoom).
- **Mantido:** faixa de borda a borda, linhas de 3, gap 8px, raio 16, expansão (1440: 469 → 738px). Trajetória sem mudança.
- **Revisão** (1920/1500/1440/1280/390 e 1440 com movimento reduzido): repouso com opacidade 0 nos 6 cards; hover e foco com opacidade 1 e o texto no lugar; 390 sempre visível; 3 tags e a barra de 3 pontos em todos; sem rolagem horizontal, sem erro de console (fora o recarregamento de dependências do Vite na 1ª carga), sem "Netlify Functions"; build e lint sem erro.

### Rodada 16 da home (14/12)
- **Cards de Projetos: volta à estética da rodada 14, só com a área de informações trocada.**
  - **Revertido:** as cores por projeto e o notebook da rodada 15. `app/content/cores.ts` foi apagado. Volta o card #14161A com a captura na moldura de navegador (3 pontos), raio 16, a faixa de borda a borda em linhas de 3 com gap 8px e a altura `clamp(440px, 36vw, 640px)`; a expansão continua igual (flex-grow 2.2, GSAP 0.6s power3.out).
  - **Informações:** saiu a faixa preta abaixo da captura, e com ela as tags, o resumo e o "Ver projeto". A moldura ocupa o card inteiro. Nome (Archivo 600, até 28px, branco) e tipo (até 16px, branco 80%) ficam centralizados sobre o pé da captura, já em repouso, com um fade curto #14161A → transparente e um text-shadow leve. O resto da captura fica com a cor original; nada escurece o card nem a seção.
  - **Decisão (revisar): altura do fade.** ~25% da captura, mas no mínimo 104px: no mobile e nos cards baixos 25% não cobre nome + tipo. Dentro dele, 90% da cor até 55% da altura (por trás do texto) e transparente no topo.
  - **Hover/foco:** a captura do card ativo vai a 1.03. O card inteiro é o link, com `aria-label="Ver projeto: nome"`, a etiqueta "ver projeto" do cursor e o contorno azul no foco. App (Amparo app): a cor do app com a TelaExplodida, com a mesma legenda no pé.
  - **Mobile:** empilhados em largura total (16:11), sem expansão, texto sempre visível. **Movimento reduzido:** expansão seca e sem zoom.
  - Medido: 1440 469 → 738 / 335px; 1920 629 → 989 / 450; 1500 489 → 769 / 350; 1280 416 → 654 / 297; o foco do teclado faz a mesma expansão. "Netlify Functions": nenhuma ocorrência nas páginas.
- **Trajetória:** sem mudança desde a rodada 15 (fundo branco com a mesma grade de pontos e a virada arredondada; cards brancos com borda 1px #E3E6EB e sombra 0 8px 24px a 6%; Prime2B sem GSAP). Tags em 1 linha de 1280px para cima, sem nenhuma tag removida; entre 1024 e 1279px as 7 da Prime2B quebram linha (ver a decisão da rodada 15).
- **Revisão** (1920/1500/1440/1280/390 e 1440 com movimento reduzido): sem rolagem horizontal, sem erro de console; build e lint sem erro.

### Rodada 15 da home (14/12)
- **Cards de Projetos (home), novo card:**
  - **Saíram** a faixa preta do rodapé (título, categoria, tags, resumo e "Ver projeto") e a moldura de navegador com bolinhas.
  - **Cor por projeto:** `app/content/cores.ts` é o único lugar com a cor do card de cada projeto (os 13). Origem: a cor principal do site (a `cor` de `projetos.ts` ou a cor saturada que mais aparece na captura, medida com sharp), escurecida só na luminosidade (mesma matiz) até o branco a 80% passar de 4.5:1. Amparo #92496B · Vision2B #B82500 · Boi Delivery #761616 (o vermelho que cobre 29% da página; o amarelo é só o CTA) · Polimetal #061845 (o azul-marinho da página; o verde é só o CTA) · Originare #8A5736 · Cardio Dherma #7D5E12 · Maestralle #686349 · Mportes #065C9F · DIH Studio #B8190B · Play Arte #00698C. **TODO (#14161A):** Allentare (verde do CTA × pôr do sol que domina a página) e Lava Jato (o amarelo escurecido vira oliva).
  - **Notebook:** tampa escura (#0A0B0D, raio 12) com a tela 16:10 e uma base fina, centralizado e encostado no pé do card. Captura em `object-fit: cover` + `object-position: top`.
  - **Texto:** nome (Archivo 600, até 28px, branco) e tipo (até 16px, branco 80%) centralizados no pé da tela, sobre um fade da **cor do próprio card** para transparente e um text-shadow leve. O resto da captura fica com a cor original. Sem tags, resumo nem botão.
  - **Link:** o card inteiro, com `aria-label="Ver projeto: nome"`, a etiqueta "ver projeto" do cursor e o contorno azul no foco.
  - **Comportamento mantido:** faixa de borda a borda, linhas de 3, gap 8px, raio 16. O card ativo (hover/foco) estica (flex-grow 2.2, GSAP 0.6s power3.out) e os vizinhos encolhem; no ativo o notebook sobe 8px e a captura vai a 1.03. Mobile: empilhados em largura total, sem expansão, texto sempre visível. Movimento reduzido: expansão seca, sem subida nem zoom.
  - **Decisão (revisar): tamanho do notebook.** Com 85% da largura e a linha com altura fixa, o notebook em repouso ocupava só a metade de baixo do card. Agora a altura da linha acompanha a largura dos cards (3/4 da largura de um card em repouso) e o notebook tem 85% da largura, mas nunca fica mais alto que o card menos 40px (container query). Em repouso fica nos 85%; no card esticado cresce até a altura do card, sem cortar a tampa.
  - **Decisão (revisar): fade.** O pedido diz ~30% de baixo da tela. Nos cards encolhidos a tela é baixa e nome + tipo ocupavam mais que isso, com o nome caindo onde o fade já era fraco. O fade agora ocupa 32% da tela (no mínimo 104px), com 90% da cor até 62% da altura (por trás do texto) e transparente no topo.
  - **Decisão (revisar): app.** O Amparo (app) não tem captura de site: fica a TelaExplodida no meio do card (sobre a cor do card) e o nome e o tipo no pé, sem notebook.
  - **"Netlify Functions":** nenhuma tag em lugar nenhum. A lista de ferramentas do case do Vision2B dizia "Netlify Functions + Node.js — envio do lead por e-mail" e virou "Node.js — envio do lead por e-mail" (aqui e no COPY §4). Ficam só os apelidos de busca em `stack.ts` (não aparecem na tela) e as frases do resumo e do "O que fiz" que citam a Netlify Function (texto, não tag).
- **Trajetória:**
  - **Fundo branco** (`#FFFFFF`) com a mesma grade de pontos (`#d9dde4`, visível no branco; não precisou mudar). O tema das viradas ganhou `branco`: como o Faixa acima é `#F4F5F7`, a Trajetória agora sobe com o topo arredondado (48px; 28px no mobile), pela regra "virada só onde a cor muda" da rodada 8. Antes não tinha virada (as duas eram `claro`).
  - **Cards:** continuam brancos, com borda 1px `#E3E6EB` e sombra `0 8px 24px rgb(10 11 13 / .06)`. Os marcadores usam o fundo da seção (agora branco).
  - **Prime2B sem GSAP:** ficam React, TypeScript, JavaScript, HTML, CSS, Figma e Design system (o GSAP continua em `stack.ts` para a faixa do hero, só sem a marca da Prime2B).
  - **Tags em 1 linha:** medido em 1920/1500/1440/1280, todas cabem numa linha (nenhuma tag precisou sair). **Decisão (revisar):** a linha única vale a partir de 1280px. Entre 1024 e 1279px as 7 tags da Prime2B passam do card (114px a mais em 1024; tirar só "JavaScript" não bastaria). Ali elas quebram, como no mobile, em vez de tirar duas tags da lista que você definiu. Se preferir 1 linha desde 1024, as candidatas a sair são "JavaScript" e "HTML".
- **Revisão** (1920/1500/1440/1280/390 e 1440 com movimento reduzido): sem rolagem horizontal, sem erro de console; build e lint sem erro.

### Rodada 14 da home (14/12)
- **Trajetória (commit próprio):**
  - **Fundo:** igual ao de antes da rodada 13: `#F4F5F7` com a grade de pontos original (`ThemeSection` e as regras de `.fundo-pontos` não mudaram em nenhum momento; conferido com `git diff b07f45a`). Saiu o ano gigante contornado e a paralaxe. Nenhuma outra seção clara foi mexida.
  - **Cards mantidos** (branco, borda, raio 16, rótulo "ANO · TIPO" em azul, borda esquerda azul no ativo, inativos a 50%). Saiu a subida de 4px do ativo: com ela o vão visível variava (44/52px).
  - **Vão fixo:** os cards não têm mais altura mínima de 62vh; ficam num `flex-col` com gap de 48px no desktop e 32px no mobile, de borda a borda (medido: 48/48/48/48 em 1920/1500/1440/1280 e 32/32/32/32 em 390). Padding interno igual em todos (28px; 32px a partir de 768px).
  - **Linha do tempo:** linha de 1px `#D5DAE1` que vai do centro do 1º marcador ao centro do último, com o trecho percorrido em azul `#2B59FF`. Um marcador fixo por card (10px, borda 2px `#D5DAE1`, fundo `#F4F5F7`) na altura do rótulo; o do card ativo vira azul cheio com anel `0 0 0 6px rgb(43 89 255 / .15)`. Um único ponto azul anda em cima da linha (mesmo x da linha e dos marcadores, medido) e passa exatamente sobre cada marcador no momento em que o card dele acende: o trecho azul, o ponto e o card ativo saem da mesma conta (o meio da tela comparado aos centros dos marcadores, guardados no refresh). O ativo agora é o último marcador que o meio da tela já passou (antes: o card mais perto do meio).
  - **Ponto duplicado:** o ponto antigo ficava dentro do `<ol>` (HTML inválido) e no mobile aparecia solto ao lado do 1º ano; agora linha e ponto estão num trilho fora da lista e existe um só.
  - **Mobile:** linha à esquerda, os mesmos marcadores e o vão fixo. **Decisão (revisar):** saiu o ano gigante acima de cada card no mobile (o ano já está no rótulo, e com ele o vão entre os cards não seria fixo); 28px da subheadline ao 1º card.
  - **Movimento reduzido:** linha e marcadores parados, sem trecho azul, sem ponto e sem troca de cor do marcador (o card ativo continua marcado no desktop, sem animação).
  - Correção: `gsap.matchMedia` com objeto de condições só chama a função quando alguma é verdadeira; ganhou a condição `sempre` para rodar no mobile sem redução.
  - **Revisão** (1920/1500/1440/1280/390 e 1440/390 com movimento reduzido): sem rolagem horizontal, sem erro de console; build e lint sem erro.
- **Projetos em destaque — faixa expansível (commit próprio):**
  - **Desfeito:** o hover da rodada 13 (scrim, degradê, desfoque), o escurecimento dos outros cards a 55%, a inclinação 3D, o brilho seguindo o cursor e o carrossel do mobile com o card do centro. Nada de degradê sobre a captura.
  - **Faixa de borda a borda** (fora do container; 8px nas laterais e entre os cards), linhas de 3, cards com raio 16 e altura `clamp(440px, 36vw, 640px)` no desktop. Inspirada só na estrutura e no movimento de valkeer.com.
  - **Expansão (≥ 1024px):** em repouso os 3 cards da linha têm a mesma largura (flex 1). No hover (mouse) ou no foco (teclado), o card ativo estica (`flex-grow` 2.2) e os vizinhos encolhem, com GSAP 0.6s `power3.out`; sair da linha (ou o foco sair dela) volta ao repouso. Medido: em 1440, 469 → 738 / 335px; em 1280, 416 → 654 / 297; em 1920, 629 → 989 / 450. A captura fica em `object-fit: cover` + `object-position: top`.
  - **Card:** fundo #14161A, captura numa moldura de navegador simples (barra com 3 pontos). **Decisão (revisar):** o app (Amparo app) não tem captura de site; usa a TelaExplodida na cor do app, sem barra de navegador (celular não é navegador).
  - **Texto fora da imagem:** faixa sólida #0A0B0D no rodapé com título (#F4F5F7), tipo · categoria (#8A909A, ~6:1) e até 3 tags numa linha (a que não cabe some inteira). No ativo (ou no foco) a faixa abre também o resumo (2 linhas) e "Ver projeto" (0.5s; a área da captura diminui por cima, sem distorcer).
  - **Mobile/tablet (< 1024px):** cards empilhados em largura total (captura 16:11), sem expansão, faixa completa sempre visível.
  - **Teclado:** o card inteiro é o link; o foco faz a mesma expansão e mostra o contorno azul de 2px.
  - **Movimento reduzido:** a expansão acontece sem animação; sem pontos na entrada.
  - "Netlify Functions": confirmado que não aparece (0 ocorrências no HTML da home e na página renderizada).
  - **Revisão** (1920/1500/1440/1280/390 e 1440 com movimento reduzido): sem rolagem horizontal, sem erro de console; build e lint sem erro.

### Rodada 13 da home (14/12)
- **O que eu faço, UX/UI:** símbolo refeito para ler "interface + clique" de cara (forma 8 de `formasPontos.ts`; mesma grade de pontos, mesmo azul, mesma troca). Janela simples no alto à esquerda (barra de topo com 3 pontos, bloco de imagem e 2 linhas de texto) e uma seta de cursor maior e mais cheia (43% do lado do símbolo, com um traço que engorda a cauda), fora da janela, com o bico sobre o canto inferior direito. Um halo apagado de 11 unidades em volta da seta corta a moldura, então a seta nunca encosta na borda. Saíram a seleção pontilhada e as alças. No mobile (grade de ~20 pontos) a seta fica mais grossa, como os outros símbolos, mas a leitura janela + seta continua.
- **Cards de projetos:** a tag "Netlify Functions" saiu do Vision2B (era o único projeto com ela; `projetos.ts` e a tabela do COPY §4). A linha "Netlify Functions + Node.js — envio do lead por e-mail" das ferramentas do case continua (não é tag).
- **Hover legível (home, `#projetos`):** o degradê fixo do pé saiu. O scrim e o desfoque agora são do próprio painel (`.card-painel::before/::after`, com `isolation: isolate`): preto #0A0B0D a 92% no pé, 86% até o topo do texto e transparente 96px acima; por baixo do conteúdo, `backdrop-filter: blur(6px)` só com o painel aberto. Título branco; categoria e descrição em `gelo` a 80%; tags com fundo `rgb(10 11 13 / .6)` e borda 1px `rgb(255 255 255 / .18)`. Sem azul→roxo.
  - **Decisão (revisar): scrim preso ao painel, não fixo em 65% do card.** O conteúdo aberto (título, categoria, descrição e tags) ocupa de 58% (1920) a 80% (390) da altura do card. Com o scrim fixo em 65%, o título ficava sobre captura sem escurecer. Preso ao painel, o texto nunca fica sobre menos de 86% de preto: sobre captura toda branca dá ~14:1 no título e ~8,7:1 na categoria/descrição (mínimo 4.5:1). Conferido no hover do Polimetal (branco), Vision2B (escuro) e Originare (foto).
  - **Tags:** no máximo 3, numa linha de 28px com `flex-wrap` e o resto escondido: a que não cabe vai inteira para a 2ª linha (invisível), nunca cortada no meio. Em 390 o Amparo (app) mostra só "TypeScript".
  - **/projetos:** os cards da lista (`ProjectTile`) não têm texto sobre a captura (título, descrição e tags ficam abaixo, no fundo escuro), então não havia problema de contraste; as tags lá já quebram em linhas inteiras. Nada mudou além da tag do Vision2B.
- **Revisão** (1920/1440/390): sem rolagem horizontal, sem erro de console; build e lint sem erro.
- **Trajetória — TESTE (commit separado, para reverter isolado: `git revert <hash do commit "teste Trajetória">`):**
  - **Bloco da esquerda:** 16px entre a headline e a subheadline (era 32px). Da subheadline ao topo dos dígitos do ano: 40px no desktop e 28px no mobile (até o 1º ano). A margem desconta o vazio da fonte acima dos dígitos (0,135em na Archivo, medido), então os 40/28px são até o desenho do número, não até a caixa.
  - **Cards:** cada etapa é um card branco, borda 1px `#E3E6EB`, raio 16px, padding 28px (32px a partir de 768px) e sombra bem leve. Rótulo no topo em azul `#2B59FF`, caixa alta, 12px: "2023 · Formação", "2023 · Trabalho"… O tipo vem do campo novo `tipo` em `copy.ts` (Formação nos dois itens da UNIRP, Trabalho nos três empregos: só os dados que já estavam no site). Título, local e descrição como antes. No desktop, o card ativo (o mais perto do meio da tela) ganha a borda esquerda azul de 3px (sombra interna, sem mexer no layout) e sobe 4px; os outros ficam a 50% (era 40%). No mobile, o período ("jun/2023 — 2024") continua no card, mas some quando é igual ao ano do rótulo.
  - **Fundo:** grade de pontos mantida. Linha vertical de 1px `#D5DAE1` ligando os cards, com um ponto azul de 9px que desce acompanhando a rolagem (ScrollTrigger com scrub, do topo da linha no meio da tela até o fim dela). O ano atual (2026, o do último item) gigante, só contorno de 1px `#E3E6EB`, atrás da headline, com paralaxe leve (±10%) no desktop.
  - **Movimento reduzido:** sem ponto, sem paralaxe e sem a subida do card; a linha e o ano contornado ficam parados. **Mobile:** cards em coluna única, linha à esquerda (o ponto também desce), sem o ano contornado; cada card mantém o ano grande acima dele.
  - As certificações saíram de dentro da lista (agora um bloco logo depois, com o mesmo recuo dos cards), para a linha ligar só os cards.
  - **Decisão (revisar): rótulo em Archivo, não em mono.** O pedido diz "em mono", mas a fonte mono saiu do site em 08/12 (decisão aprovada) e não há mono carregada. Usei Archivo 600 com números tabulares e espaçamento de 0,12em, que dá o mesmo ar de etiqueta. Se quiser mono mesmo, é só trocar a classe do `<p>` do rótulo em `Experiencia.tsx` (a fonte mono teria que voltar ao projeto).
  - **Decisão (revisar): "ano atual" = 2026.** Entendi como o ano corrente, que é o do último item (conclusão do bacharelado), lido de `copy.ts` (sem data do navegador, para o pré-render bater). O ano ativo já está no número azul preenchido; repetir o mesmo ano em contorno ficaria redundante.
  - **Decisão (revisar): local em `chumbo` (era `névoa`).** Sobre o card branco, a névoa (#8a909a) dá ~3,3:1, abaixo do AA para texto de 16px; o chumbo dá ~6,4:1.
  - **Revisão** (1920/1500/1440/1280/390 e 1440 com movimento reduzido): sem rolagem horizontal, sem erro de console; card ativo troca com o ano gigante; ponto no meio da tela em cima da linha; certificações entram no fim. Build e lint sem erro; o HTML pré-renderizado já traz os rótulos dos cards.

### Rodada 12 da home (08/12)
- **O que eu faço, UX/UI:** a caneta de vetor virou um wireframe de tela (moldura, bloco de imagem e 3 linhas de texto) com caixa de seleção pontilhada em volta do bloco, 4 alças e cursor de seta (forma 8 de `formasPontos.ts`; mesmo grid, cor e troca). Na 1ª versão a borda de cima da seleção colava na moldura e virava uma fileira de tracinhos parecida com a barra do navegador; desci o bloco e afastei a seleção. No mobile (grid mais grosso) o símbolo perde detalhe, como os outros.
- **Trajetória:** saiu o H2 "Trajetória" (o rótulo fica). Headline `h2-secao` "Uma caminhada construída aos poucos." (3 linhas; pode ocupar a coluna 6) e subheadline "Da faculdade ao mercado, cada etapa somou algo ao que eu entrego hoje." com 32px de respiro. A coluna presa cabe na tela (717 de 800px em 1280). Certificações e cursos voltaram para o fim, depois da "Conclusão do Bacharelado": último item da lista, mesma coluna e recuo dos blocos (não conta como bloco ativo), 2 colunas no desktop e 1 no mobile, Archivo 14px com ponto azul, entrada fade + y 24px uma vez (`.entra-y`).
  - **Decisão (revisar): cor da subheadline e da lista.** O pedido diz "névoa"; na seção clara usei o tom secundário do tema (chumbo, `texto-2`), porque o névoa (#8a909a) sobre o fundo claro fica abaixo do contraste AA para texto de 14–18px.
  - Correção: o `SectionLabel` já usa `data-entra` na pílula; o bloco das certificações usa `data-certs` (com `data-entra` a entrada ligava a pílula, não a lista).
- **Sobre:** bio nova ("…e coloco no ar. Gosto de projetos em que design e código andam juntos: o que eu desenho é o que vai para a tela. Hoje também crio e orquestro agentes de IA e chatbots dentro dos produtos."); sem certificações. Big numbers de volta à faixa final, em largura total abaixo da bio, da ficha e da foto: 4 · anos em tecnologia | +300 · projetos entregues | +20 · tecnologias na stack | +10 · cursos e certificações (números do Mario). 4 colunas no desktop, 2×2 no mobile, com divisores; contam até o valor uma vez, com o "+" fixo fora da contagem; movimento reduzido mostra o valor final.
- **Revisão** (1920/1500/1440/1280/390 e 1440 com movimento reduzido): sem rolagem horizontal, sem erro de console; números "4 | +300 | +20 | +10" numa linha (2 no mobile); certificações (6, 14px, 2 colunas; 1 no mobile) depois da conclusão.

### Rodada 11 da home (08/12)
- **Perguntas frequentes:** todas começam fechadas, com o "?" ao fundo. Clicar abre ("digitando" → balão); clicar de novo na aberta fecha e o símbolo volta ao "?"; abrir outra fecha a anterior. JSON-LD FAQPage igual (as 2 respostas confirmadas).
- **Trajetória:** H2 "Trajetória" + "Uma caminhada construída aos poucos." (sem lista de tecnologias e sem agentes de IA no cabeçalho). 5 itens revisados, com o texto do pedido: início do bacharelado (2023, UNIRP — Centro Universitário de São José do Rio Preto), estágio na MW Online (jun/2023 — 2024), Desenvolvedor Web (WordPress) na MW Online (2024 — fev/2025), Prime2B (mar/2025 — atual, selo "Atual", texto mantido) e conclusão do bacharelado (2026). Sem TCC; as certificações saíram daqui. Ano gigante 2023 → 2023 → 2024 → 2025 → 2026, contador até "05". O link "Baixar CV" continua na conclusão.
  - **Decisão (revisar): chips.** O estágio mostra os chips do próprio texto (PHP, Laravel, MySQL, WordPress); o PJ e a Prime2B seguem com as tecnologias de `stack.ts` marcadas com a empresa; os dois itens da UNIRP, sem chips.
- **O que eu faço com 5 frentes:** Sites & Landing Pages (navegador: janela com barra de 3 pontos e blocos), Desenvolvimento Full-stack (`</>`), UX/UI Design (**caneta de vetor**, bézier com 2 alças: a janela + cursor de antes ficava parecida demais com o navegador), IA & Automação (grafo) e SEO & Performance (velocímetro). Formas novas em `formasPontos.ts` (7 e 8); a frente diz a sua forma em `copy.ts` (`forma`). Subtítulo "Cinco frentes…". A troca automática percorre as 5.
  - **Altura constante:** a lista reserva a altura com a maior frente aberta (medida só quando a largura muda), então trocar de frente não mexe na altura da seção (conferido: 1173/1147/1174/1131/1484px nas 5 trocas, em 1920/1500/1440/1280/390). A troca automática agora para com a seção fora da tela.
- **Certificações no Sobre:** "Certificações e cursos" abaixo da ficha (col 1–7; mobile em largura total), 6 itens, Archivo 14px em névoa, um por linha com ponto azul.
- **CV:** o PDF mais novo (`Downloads/mario-otavio-cv-2026.pdf`, 08/12 15:34) é idêntico byte a byte ao que já está em `public/cv/mario-otavio-cv-2026.pdf` (copiado na rodada de conteúdo). Nada a trocar. **Mario: se existe um CV mais novo que esse, mande o arquivo.**
- **Roda do hero:** todos os cards em preto e branco (`grayscale(1)`), mesma opacidade, sem escala nem elevação; saiu o card central destacado (e o `data-on`). Só o card sob o mouse (ponteiro fino) ou em foco ganha cor e sobe (-12px, 1.04), 0.3s, só transform e filter; ao sair volta. No toque, todos em preto e branco. Selo "ver projeto ↗": a etiqueta do cursor no mouse e um selo azul no card com foco de teclado. Movimento reduzido: só a cor. As camadas de cinza/escurecimento (mix-blend) saíram.
- **CTA / pins: diagnóstico.** Gravei a posição do palco e das frases quadro a quadro na entrada e na saída do pin (roda do mouse passando pelo Lenis, 1440 e 390, descendo e subindo). O pin em si estava correto (pinSpacing normal, sem SplitText no CTA, Lenis já integrado com `lenis.on('scroll', ScrollTrigger.update)` + ticker + `lagSmoothing(0)`, frases e banner já empilhados com `absolute inset-0`). **A causa era a página mudando de altura sem o ScrollTrigger recalcular:**
  1. a troca automática de O que eu faço (a cada 6s, mesmo fora da tela) abria frentes de alturas diferentes: a seção variava ~90px e empurrava tudo abaixo; no teste em 390, logo depois de soltar o pin o palco quase parou por dois quadros (o conteúdo de cima cresceu 86px no meio da rolagem);
  2. abrir uma resposta do FAQ (logo acima do CTA) também mudava a altura;
  3. com as posições velhas, o pin do CTA e a Trajetória (sticky + posições medidas no refresh) começavam e terminavam fora do lugar: o texto "pulava".
- **Correções:** O que eu faço com altura constante e parado fora da tela; `vigiarAltura()` (`lib/gsap.ts`, ligado no Shell): `ScrollTrigger.refresh()` depois de `document.fonts.ready` e do `load`, e (com espera de 250ms) sempre que a altura do documento muda (ResizeObserver); a fila de montagem (`useGSAPOcioso`) só começa depois das fontes (os SplitText com `autoSplit`/`onSplit` já existiam); pin do CTA com `anticipatePin: 1` (scrub 0.6 mantido); `will-change` nos assets flutuantes só enquanto o palco está preso (`data-preso`). Depois: palco acompanha a rolagem pixel a pixel na entrada e na saída (desktop e 390, nos dois sentidos) e a altura das seções não muda mais durante a rolagem. O pin em 390 ficou estável, então segue com pin. O header (pílula de 64px no topo) não encosta na headline do banner (centrada). Movimento reduzido: sem pin (como antes).
  - **Outros pins da home:** O que eu faço não tem pin; a Trajetória usa sticky + posições medidas no refresh, que agora são refeitas quando a altura muda. Nenhum outro pin.
- **Revisão** (1920/1500/1440/1280/390 e 1440 com movimento reduzido): sem rolagem horizontal, sem erro de console; FAQ "-------" ao carregar, abre a 2ª e fecha de novo; roda toda em cinza e só o card sob o mouse colorido (matrix 1.04, -12); 5 frentes; certificações (6, 14px); Trajetória sem TCC nem certificações. CPU 4x na rolagem: 2–3 tarefas > 50ms, nenhuma acima de 69ms (igual à rodada 10).

### Ajuste de conteúdo pós-rodada 10 (08/12)
Só texto e dados; layout e animações iguais.
- **O que eu faço, item 3:** "IA & Automação" (no lugar de "Agentes de IA & Chatbots"), com o texto e as 5 tags do pedido (automação de processos, agentes de IA, chatbots, orquestração de agentes, integração com APIs). O símbolo de pontos da frente (o grafo de 4 nós) continua.
- **"IA e automação" no nome da frente:** Faixa B "UX/UI · Full-stack · Apps · Sistemas · IA e automação" e resposta 1 do FAQ "…sistemas com API e banco de dados, e IA e automação. …" (vírgula antes do "e IA" para não ler "banco de dados e IA"). O subtítulo e a etapa 03 de Como eu trabalho continuam com "agentes de IA" (o pedido não citou; ali não é o nome da frente).
- **Trajetória em ordem cronológica crescente** (`copy.ts` agora guarda `ano`, `atual` e `formacao` em cada item; `Experiencia.tsx` monta os blocos direto da lista): 1. 2023 UNIRP, início do bacharelado (sem texto e sem chips) · 2. 2023 MW Online, Estagiário de Desenvolvimento (jun/2023) · 3. 2024 MW Online, Desenvolvedor WordPress (PJ), até fev/2025 · 4. 2025 Prime2B, atual, selo "Atual" · 5. 2026 UNIRP, bacharelado concluído, com o TCC, as certificações e o link do CV. Ano gigante 2023 → 2023 → 2024 → 2025 → 2026; contador "01 / 05" a "05 / 05" (conferido em 1920, 1500, 1440 e 1280; no mobile cada bloco tem o seu ano).
  - **Decisão (revisar): textos da MW Online.** "Adaptada ao estágio": o estágio ficou com a primeira frase da descrição (sites e landing pages em WordPress e Elementor, customizações em HTML, CSS e PHP); o PJ ficou com a descrição inteira (inclui SEO on-page, performance, hospedagem, DNS, SSL e segurança). Os dois itens usam os chips da MW Online.
  - *(Resolvido na rodada 11: o pedido trouxe "jun/2023 — 2024" e "2024 — fev/2025".)* **[CONFIRMAR]:** o mês em que o estágio virou PJ em 2024 (o período mostra "2024 — 2025"; o mês de fim do estágio não está no pedido).
- **Coerência:** a ficha do Sobre ("Hoje: Prime2B · Web Designer & Dev Front-End") e o JSON-LD (`worksFor` Prime2B, `alumniOf` UNIRP) seguem certos com a ordem nova.
- **COPY.md:** §2.3.1, §2.4, §2.7 e §2.7.1 iguais ao código.
- **Revisão** (1920/1500/1440/1280/390): sem rolagem horizontal, sem erro de console; frente 3, faixa, FAQ 1, os 5 blocos e o selo "Atual" só na Prime2B conferidos.

### Rodada 10 da home (08/12)
- **Sobre sem as linhas:** saiu a exceção `fundo="linhas"` (as 12 linhas verticais que desciam ao entrar): o Sobre usa `fundo="liso"`, preto liso como as outras seções escuras da home (Hero tem o campo de pontos; Projetos, Perguntas e CTA são lisos). A variante `linhas` saiu do `ThemeSection`, do `GridLines` (prop `desenhar`) e do CSS (`.grade-desenha`). DESIGN.md atualizado.
- **Sobre com a foto:** desktop em 2 colunas (bio, ficha e números nas col 1–7; `FotoSobre` nas col 8–12, alinhada ao topo da bio); mobile: bio → foto (até 420px) → ficha → números. `FotoSobre`: 4:5, raio 20, borda 1px branca 10%, `<img>` com width/height, lazy, decoding async, srcset 480w/960w, alt "Mario Otavio"; entra uma vez com fade + y 24px (`.foto-entra` + `data-visto`, CSS), sem paralaxe. Enquanto `TEM_FOTO = false`: placeholder #16191f com o `MO_` no centro. Números agora numa grade de 3 dentro da col 1–7 (2 por linha no mobile).
- **Roda do hero:** giro só em CSS (`@keyframes roda-gira`, 40s por volta = 9°/s, linear, infinito, `will-change: transform` só no contêiner). Saíram o `gsap.ticker` da roda, a desaceleração no hover e a inércia. Pausa por `animation-play-state` (atributos na roda): antes da intro, fora da tela (IntersectionObserver), com a aba oculta, com foco num card (o teclado pula a roda até o card, sem animação) e durante o arrasto (o arrasto só reposiciona o tempo da animação; ao soltar, segue na mesma velocidade). O card do topo (`data-on`) e o card aceso que sai do arco são conferidos por um timer, uma vez por passo (2,5s), lendo o tempo da animação (Web Animations); sem setState. Hover acende o card (`.aceso`) sem mudar a velocidade (medido: 9,0–9,3°/s com e sem hover). Imagens: só WebP (300w/600w), decoding async, width/height; os 8 cards do arco visível carregam de cara (o do topo com `fetchpriority="high"`, é o LCP no mobile) e o resto no ocioso. Movimento reduzido: roda parada.
  - **Botão de pausar:** a roda não tem (nem tinha nesta versão) um botão de pausar; o do pé do hero saiu em 07/12 a pedido do Mario. Não criei um botão novo. Hoje ela para fora da tela, com a aba oculta e com foco de teclado. **Mario: se quiser o botão de volta (WCAG 2.2.2 pede um jeito de pausar movimento automático > 5s), é só falar.**
- **Otimização:**
  - **Loop único:** o `DotSymbol` (O que eu faço e Perguntas) e o campo de pontos do hero (`DitherField`) saíram do `gsap.ticker` próprio e entraram no loop único (`lib/loop.ts`, novos `ligarLoop`/`desligarLoop`). No ticker ficam só o loop único, o Lenis (motor da rolagem) e, na abertura, o preloader. Tudo pausa fora da tela: DotSymbols (dormem parados e fora da tela), barras e xadrez do footer, faixas, assets e símbolos do CTA (`registrarLoop` com IntersectionObserver), campo do hero e a roda.
  - **Montagem das seções no ocioso (`lib/useGSAPOcioso.ts`):** antes, todas as animações da home eram montadas juntas no commit da hidratação (uma tarefa de ~2s com CPU 4x). Agora Sobre, O que eu faço, Como eu trabalho, Faixa, Trajetória, CTA e Footer entram numa fila, uma por tarefa, no `requestIdleCallback`, em ordem de cima para baixo (cada pin novo só empurra o que ainda vai ser montado). O Hero continua imediato.
  - **Bio do Sobre:** os ~430 tweens de cor (um por letra) viraram um tween de progresso que só escreve a cor das letras cujo alfa mudou (a janela de ~25 que acende); mesma curva. Um teste intermediário com uma variável CSS herdada (`--p`) foi descartado: recalculava o estilo das 430 letras a cada quadro (~20 tarefas longas na rolagem).
  - **Rolagem hero → rodapé (CPU 4x, 1440×900, 3 medidas):** 1–4 tarefas > 50ms, nenhuma acima de 65ms (rodada 9: 2–12, com tarefas de até ~170ms). As que sobram ficam no limite e são pintura/handler de scroll do ScrollTrigger e do Lenis.
  - **Lighthouse mobile (home, 3 medidas cada, servidor local, sessão nova = com preloader):** antes 48–65 de Performance, TBT 570–1351ms, FCP 2,8–3,2s, LCP 4,1–4,6s. Depois: 66–73 de Performance, TBT 192–453ms, FCP 2,8–2,9s, LCP 4,3–4,6s (a prioridade alta na imagem do topo da roda não mudou o LCP: ela fica sob o preloader). Acessibilidade 96, Boas práticas 100, SEO 100 nos dois.
  - **Meta não batida (Performance ≥ 90):** o que segura é o **preloader da primeira visita**. Antes do JS ele mostra só o fundo preto (decisão da rodada 4/7: "antes do JS assumir, só o fundo"), então a primeira pintura com conteúdo (FCP) espera o JS, e o resto vem depois. As tarefas que sobram na carga são o primeiro layout da página (~0,5s com CPU 4x) e a hidratação do React. **Propostas para o Mario decidir:** (a) deixar a barra/0% do preloader visível já no HTML (FCP na primeira pintura); (b) pular o preloader quando o navegador está lento; (c) manter como está (o preloader só aparece na primeira visita da sessão).
- **Footer sem radius:** exceção registrada no helper (`FOOTER_RETO` + `viradaFooter()` em `lib/viradas.ts`, usados no Shell) e no DESIGN.md. A emenda CTA azul → footer é reta, com a faixa xadrez encostando reta (conferido em 1920, 1440 e 390, 100% e 110%).
- **Trajetória:** H2 "DO WORDPRESS AOS AGENTES DE IA." (`h2-secao`), rótulo "Trajetória". Para caber em 2 linhas, o H2 ocupa 6 colunas no desktop (a coluna 6 é o vão antes dos blocos) com `text-balance`: 2 linhas em 1920, 1500, 1440, 1280 e 390. COPY.md atualizado.
- **CTA sem o brilho azul (teste a aprovar):** o brilho radial e a pulsação saíram de trás das frases; o fundo fica preto liso. Atrás da flag `BRILHO_CTA = false` em `FechamentoFundo.tsx` (o tween do brilho no Fechamento cai num objeto vazio quando ele não existe). Miniaturas, pílulas, símbolos e o `_` que vira o banner iguais.
- **Revisão** (1920/1500/1440/1280/390 e 1440 com movimento reduzido): sem rolagem horizontal, sem erro de console; roda a 9°/s com e sem hover, 1 card central, 16 imagens carregadas, parada com movimento reduzido; Sobre sem linhas, foto 4:5 nas col 8–12 (350×438 no mobile, entre a bio e a ficha); sem brilho no CTA; footer com raio 0.

### Rodada de conteúdo (08/12)
Só texto e dados; layout e animações iguais (as duas exceções estão abaixo).
- **Varredura** (código, dados, COPY.md, JSON-LD, meta, alt, FAQ, `llms.txt`) por n8n, OpenAI, Claude, Gemini, Embaixador(es), Google no contexto do programa, webhook, cursando, estudante, "Estudo Ciência" e "8º período". Depois das mudanças, a busca no HTML gerado de `/`, `/projetos` e dos cases, e no build inteiro, não encontra nada (as únicas "ocorrências" são bytes aleatórios dentro de imagens e o manifesto base64 de um SVG de marca que o site não usa). Mockups, prompts e o CONTEXTO antigos não vão para o site e ficaram como estão. O que mudou, por arquivo:
  - `app/content/copy.ts`: bio nova do Sobre (formado, 4 anos, UX/UI + desenvolvimento, agentes de IA e chatbots; saiu "Estudo…" e "automações em n8n"); saiu o `destaque` (parágrafo dos Embaixadores); ficha com "Ciência da Computação · UNIRP (formado em 2026)" e sem a linha "Destaque"; saiu o número "2026 Embaixador Google"; faixa B "… · Agentes de IA"; O que eu faço: item 1 "Sites & Desenvolvimento" (texto e 8 tags novos) e item 3 "Agentes de IA & Chatbots" (texto e tags novos; saíram OpenAI, Claude, Gemini, n8n e Webhooks); Como eu trabalho: subtítulo e etapa 03 com "agentes de IA"; Trajetória: última frase da Prime2B nova (sem OpenAI, Claude, n8n e webhooks), saiu o item dos Embaixadores, UNIRP "2023 — 2026 · Bacharelado em Ciência da Computação (concluído)" com a linha do TCC; FAQ resposta 1 com "agentes de IA e chatbots".
  - `app/content/stack.ts`: saíram OpenAI, Claude, Gemini e n8n (somem também da busca Ctrl K e dos chips da Prime2B); a área "IA & Automação" virou "IA" (só scikit-learn, do Amparo).
  - `app/components/ui/TechMarquee.tsx` + `public/images/stack/claude.svg`: logo do Claude fora da faixa do hero (arquivo apagado).
  - `app/sections/Sobre.tsx`: sem o parágrafo dos Embaixadores.
  - `app/sections/Experiencia.tsx`: 3 blocos, contador `01 / 03`, anos 2023 → 2023 → 2025; download com o nome do CV novo.
  - `app/routes/home.tsx`: JSON-LD Person com `knowsAbout` (React, TypeScript, Node.js, React Native, Figma, UX/UI Design, SEO, Agentes de IA); `jobTitle` e `alumniOf` UNIRP já estavam certos. Title, description e Open Graph não citavam nada da lista (conferidos).
  - `app/routes/kit.tsx`: a página interna do kit mostrava o `destaque`; agora mostra a bio.
  - `app/lib/config.ts`: `CV = '/cv/mario-otavio-cv-2026.pdf'`; o PDF novo entrou no git e o antigo (`mario-otavio-cv.pdf`) saiu de `public/`, para o CV desatualizado não continuar no ar. O download no navegador traz o arquivo novo (136.520 bytes).
  - `llms.txt`: gerado da bio no build, já sai com o texto novo.
  - `COPY.md`: §1.1 (CV), §2.3, §2.3.1, §2.4, §2.5.2, §2.7, §2.7.1 e a nota de JSON-LD, iguais ao código.
- **Cases:** nenhum citava n8n, OpenAI, Claude ou Gemini; nada a tirar, nenhuma funcionalidade ficou sem explicação.
- **Decisão (revisar): ordem da Trajetória.** MW Online e UNIRP começam em 2023; mantive MW Online primeiro (jun/2023; a UNIRP não tem mês no COPY), depois a UNIRP e por último a Prime2B (2025, atual). O ano gigante fica em 2023 nos dois primeiros e sobe para 2025. Isso resolve o conflito da rodada 7: a atual agora é a última.
- **Exceções de layout (mínimas, por causa do conteúdo):** os números do Sobre passaram de 4 para 3, então cada um ocupa 4 colunas no desktop (eram 3) para a linha continuar cheia; no mobile seguem 2 por linha. A Trajetória tem 3 blocos (era 4).
- **[CONFIRMAR] desta rodada:** nenhum (o pedido não trouxe trechos pendentes). Continuam os do FAQ (rodada 8): 2 prazos médios · 3 forma de pagamento e entrada · 4 a resposta inteira · 6 suporte e manutenção · 7 atualização de conteúdo.
- **Fora do pedido, para o Mario ver:** `contato.texto` no `copy.ts` ainda diz "site, app, interface ou automação", mas não aparece em nenhuma página (sobra do CTA antigo); não mexi.
- **Revisão** (1920/1500/1440/1280/390): sem rolagem horizontal, sem erro de console; ficha, números (4 · 2 · 13), as 4 frentes, os 3 blocos e a faixa de logos (sem Claude) conferidos em todas as larguras; JSON-LD com o `knowsAbout`.

### Rodada 9 da home (08/12)
- **Perguntas frequentes em conversa (`app/sections/Faq.tsx`):** mesmas perguntas, respostas, selos "a confirmar" e JSON-LD (Person + FAQPage com as perguntas 1 e 5).
  - Cabeçalho: pílula + H2 nas col 1–7; texto em névoa + botão "Chamar no WhatsApp" nas col 9–12, alinhados pela base (no mobile, embaixo do H2, 32px abaixo dele, botão em largura total).
  - Conversa numa coluna central de até 880px, 12px entre as perguntas. Pergunta: balão à esquerda (#16191f, borda #1f232b, raio 16 com o canto inferior esquerdo 4, Archivo 600 15/16px), `<button aria-expanded aria-controls>` dentro de `h3`; a ativa ganha borda azul-claro. Resposta: balão à direita começando na coluna 4 de 12 (24px no mobile), borda azul-claro 22%, raio 16 com o canto inferior direito 4, texto #d6dae1 15px, e o avatar MO_ de 32px (raio 8, fundo preto, borda #1f232b).
  - Clicar fecha a aberta e mostra, embaixo da clicada, o balão "digitando" (3 pontos pulsando, 450ms) e depois a resposta (fade + y 8px, 0.35s); as alturas abrem por grid-template-rows 0fr → 1fr (o "digitando" fecha enquanto a resposta abre, sem salto). Clicar na aberta fecha. ↑ ↓ (e Home/End) andam entre as perguntas; Enter/Espaço abrem.
  - Entrada: as perguntas chegam da esquerda (x −16px + fade, 60ms entre elas), uma vez (`data-visto` + CSS).
  - Fundo: o `DotSymbol` (agora com `secao` opcional e a lista de `formas`) atrás da conversa, 520–680px no desktop (centrado na conversa) e 300px no mobile (atrás do topo), opacidade .55, com brilho radial azul 16%. Formas novas em `formasPontos.ts`: 4 "?" (nenhuma aberta), 5 três pontos (digitando), 6 balão de fala (resposta aberta). Mesma mola de "O que eu faço"; o loop dorme parado e fora da tela.
  - Movimento reduzido: sem "digitando" e sem entrada; símbolo parado no "?".
  - **Decisão (revisar): balão da resposta opaco.** O fundo pedido é rgba(43,89,255,.10); usei a cor opaca que dá o mesmo resultado sobre o preto (#0d1325). Transparente, os pontos do símbolo apareciam atrás do texto e atrapalhavam a leitura.
  - **Decisão (revisar): anúncio para leitor de tela.** As respostas continuam no HTML (inclusive no pré-render, bom para busca); as fechadas ficam `inert`. A resposta que aparece é anunciada numa região `aria-live="polite"` única da seção (texto da resposta + "a confirmar" quando for o caso), em vez de uma região por balão: assim ela é lida quando chega, e não ao carregar a página.
- **Emendas sem risco:** não havia borda, `hr` nem pseudo-elemento de divisória entre seções; todas as escuras usam o mesmo token `preto` (#0a0b0d) e os brilhos terminam em transparente. A varredura (1920, 1440 e 390, com zoom 100% e 110%) achou uma fresta de 1px nas emendas retas entre seções da mesma cor com zoom 110% (Como eu trabalho → Faixa → Trajetória). Correção em CSS: `[data-tema=X] + [data-tema=X] { margin-top: -1px }` (a de baixo cobre a de cima). Depois disso, as emendas retas ficam lisas; nas arredondadas só sobra a linha de antialiasing da borda curva (tom intermediário entre as duas cores, não uma linha clara). `/projetos` conferida também.
  - **Ponto branco solto no topo das frases:** era o símbolo `</>` do canto de cima à esquerda (FechamentoFundo). No desktop ele ficava atrás da miniatura do Amparo e só a ponta da barra escapava acima dela, como um ponto avulso. Não era intencional: o símbolo agora só aparece no mobile, onde fica inteiro à vista.
- **Banner CTA:** frase, subtítulo e botão já estavam num bloco em fluxo (flex column, centralizado). Agora 28px entre a caixa do título e o subtítulo (20px no mobile), 32px até o botão, subtítulo até 46ch em branco 85%. O ícone do botão tem 18px (botão grande).
  - **H2 → texto de apoio** medido em todas as seções da home (1920–390): nenhum abaixo de 24px (o menor é Projetos, 24px).
- **Trajetória:** o ano gigante fica sempre preenchido em azul (saíram o contorno azul-200 e o preenchimento subindo por clip-path); só os dígitos rolam na troca de experiência, em ordem crescente. No mobile, o ano de cada bloco também já vem preenchido (saiu o IntersectionObserver que o enchia).
- **Ícone do WhatsApp (`app/components/ui/IconeWhatsApp.tsx`):** o SVG `bi-whatsapp` do Bootstrap Icons, com o path enviado copiado sem alteração (`xmlns`, 16×16, `fill="currentColor"`, `class="bi bi-whatsapp"`, `aria-hidden`, `focusable="false"`). O ícone antigo (traço) saiu. Está à esquerda do rótulo em: O que eu faço, Como eu trabalho, Perguntas frequentes, banner CTA (18px), footer (link "WhatsApp"), menu mobile, Hero, fim dos cases, `/kit` e a ação "Chamar no WhatsApp" da paleta (Ctrl K). Todos com 16px, menos o banner. O header no desktop não tem CTA de WhatsApp (decisão anterior). Busca por `wa.me`/`whatsapp` conferida.
- **Revisão** (1920/1500/1440/1280/390 e 1440 com movimento reduzido): sem rolagem horizontal, sem erro de console. No FAQ, a 1ª começa respondida; clicar na 3ª mostra "digitando" em 200ms e a resposta em ~1s, com a anterior fechada; ↓ + Enter abre a 4ª com o foco nela; o anúncio aparece na região `aria-live`; resposta recuada 220px de 880 (coluna 4) e 24px no mobile; símbolo 680px em 1920, 563px em 1280 e 300px em 390. Todos os links `wa.me` com o ícone (home, `/projetos` e case). Ano em rgb(43,89,255) e nenhum contorno.
- **CPU 4x (1440×900), página inteira, 4 medidas cada, A/B com o build da rodada 8 nas mesmas condições:** rodada 9: 2–12 tarefas > 50ms; rodada 8: 3–19. Mesmas categorias de sempre (ticker do Lenis/ScrollTrigger, Layerize, handler de scroll); nenhuma tarefa nova.

## Plano da seção atual
**Rodada 30: /projetos em 3 formatos + CTA em pixels (15/12)**
1. Referência: o pedido de 15/12 (capas de portfólio em navegador, bento de recortes e capa de título; nada copiado).
2. Composição: grade 3/2/1 de capas 3:4 com o texto abaixo; formatos alternados sem vizinhos iguais.
3. Memorável: cada capa com uma linguagem diferente e o azul do CTA subindo em pixels antes do título.
4. Técnica: capas compostas em HTML e fotografadas (imagem única no card), canvas desenhado só no `onUpdate` do scrub.
5. Não vai ter: telas inventadas, placeholders, mudança na home ou no CTA dela.

**Rodada 29 (15/12)**
1. Referência: a seção Projetos da home no commit `63b3c5a` (rodada 27).
2. Composição: a da rodada 27, sem mudança; a /projetos fica como na 28.
3. Memorável: a faixa expansível de sempre na home; a apresentação só na /projetos.
4. Técnica: `git checkout` só dos arquivos da seção + o bloco de CSS e os textos dela; classe própria no card novo.
5. Não vai ter: revert do commit inteiro nem mudança no hero, na roda ou em outras seções.

**Rodada 28: Projetos (home) e /projetos (15/12)**
1. Referência: o pedido de 15/12 (capas em "mini apresentação", padrão de portfólios premium; nada copiado).
2. Composição: cabeçalho à esquerda (pílula, H2, botão à direita) e grade de 2 colunas iguais; na /projetos, hero com o H1 gigante, filtros colados e a mesma grade.
3. Memorável: cada projeto montado num palco escuro com o brilho da própria cor, os dispositivos se mexendo no hover e a bolha azul no cursor.
4. Técnica: um componente de capa com geometria em % por variáveis CSS; GSAP batch na entrada, Flip no filtro, og:image fotografada da própria capa.
5. Não vai ter: destaque visual, ano, texto sobre a imagem, barras de fundo, gradiente entre duas cores, logos ou capturas inventadas.

**Rodada 27 da home (15/12)**
1. Referência: o pedido de 15/12 (frase 1 acendendo de cinza para branco, igual à frase 2).
2. Composição: sem mudança; a frase dentro da caixa com blur.
3. Memorável: a pergunta se acendendo dentro do vidro enquanto o fundo passa borrado.
4. Técnica: o mesmo `Palavras` e o mesmo tween de opacity no pin (scrub).
5. Não vai ter: código novo de preenchimento, mudança na caixa ou na transição.

**Rodada 26 da home (15/12)**
1. Referência: o pedido de 15/12 (caixa com blur na frase 2, borda azul-clara, ícones iguais aos de "O que eu faço" e maiores).
2. Composição: as duas frases da fase preta em caixas de vidro iguais; no azul, `</>` em cima à esquerda e tela embaixo à direita.
3. Memorável: os mesmos desenhos de pontos de "O que eu faço", agora no azul, nítidos e reagindo ao mouse.
4. Técnica: uma classe com variáveis para as duas caixas; matriz da forma reaproveitada com passo inteiro.
5. Não vai ter: brilho, sombra ou gradiente nas caixas; ponto em subpixel, fora do lugar ou perto do texto.

**Rodada 25 da home (15/12)**
1. Referência: o pedido de 15/12 (só sites, fundo todo, frase numa caixa com blur).
2. Composição: capturas e pílulas pela tela inteira; no meio, a caixa de vidro com o título branco.
3. Memorável: o trabalho todo passando borrado atrás da pergunta.
4. Técnica: espalhamento sem área reservada, opacidade menor atrás da caixa; `backdrop-filter` com fallback; uma constante liga e desliga o teste.
5. Não vai ter: tela de celular, gradiente ou brilho atrás da caixa, azul na fase preta.

**Rodada 24 da home (15/12)**
1. Referência: o pedido de 15/12 (fase preta mais cheia, hover na seção inteira, ícones maiores e retos).
2. Composição: itens com espaçamento parecido em toda a área livre (cantos, laterais do título, meio-baixo e base); no azul, `</>` logo abaixo do menu à esquerda e tela embaixo à direita, o maior possível.
3. Memorável: a pergunta cercada por todos os trabalhos e ferramentas, e o azul que acende em qualquer ponto sob o mouse.
4. Técnica: "melhor candidato" (Poisson) com colisão ao longo da paralaxe; teste ponto a ponto dos símbolos; amostragem por cobertura só no banner.
5. Não vai ter: aglomerado embaixo, item cortado em repouso, ponto de ícone perto do texto, azul na fase preta, three.js no CTA.

**Rodada 23 da home (15/12)**
1. Referência: o pedido de 15/12 (transição revertida, Prime2B, fase preta espalhada, símbolos de "O que eu faço" no azul).
2. Composição: na fase preta, itens por toda a seção com uma área livre de ~60px em volta das frases; no azul, `</>` em cima à esquerda e tela embaixo à direita.
3. Memorável: a seção preta cheia de trabalhos e ferramentas em volta da pergunta, e os mesmos símbolos de "O que eu faço" reaparecendo no azul.
4. Técnica: layout medido (Range + caixa girada) com grade de células e sorteio fixo; `DotSymbol` com `alvo` no palco.
5. Não vai ter: item atrás ou sobre o texto, corte forte nas bordas, azul na fase preta, three.js no CTA.

**Rodada 22 da home (15/12)**
1. Referência: o pedido de 15/12 ("Como eu trabalho" e Trajetória em branco contínuo).
2. Composição: as três seções (com a faixa no meio) num fundo branco só, sem virada entre elas.
3. Memorável: a faixa azul e preta cruzando um branco sem costura, com a malha de pontos seguindo por baixo.
4. Técnica: tema `branco` na lista de seções (a regra das viradas resolve a emenda) e malha alinhada à origem da página.
5. Não vai ter: topo arredondado, sombra ou costura entre as três; sombra nos cards.

**Rodada 21 da home (15/12)**
1. Referência: o pedido de 15/12 (CTA sem three.js, símbolos de pontos no azul, cursor mais visível, fase preta sem azul); os símbolos de "O que eu faço".
2. Composição: no azul, dev em cima à esquerda (ou embaixo à esquerda quando não cabe grande) e tela embaixo à direita, a ≥ 80px do texto; na fase preta, itens nas faixas de cima e de baixo e nos cantos, fora da área das frases.
3. Memorável: os pontos que se montam no dev e na tela quando o azul cobre a tela e acendem junto com a grade em volta do cursor.
4. Técnica: `DotSymbol` reaproveitado (cor, alfa, brilho, forma vazia); posição medida pelo texto (Range); guarda que esconde item sobre o texto; loop único e IO.
5. Não vai ter: three.js no CTA, azul na fase preta, símbolo ou item atrás do texto, loop fora da tela.

**Rodada 20 da home (15/12)**
1. Referência: o pedido de 15/12 (pergunta nova no FAQ, respostas mais estreitas à direita, emenda sem linha).
2. Composição: perguntas nas colunas 1–8; respostas da 6 à 11 (até 560px) e o avatar na 12; mobile com recuo de 40px.
3. Memorável: pergunta de um lado e resposta do outro, como numa conversa de verdade, e o brilho que some antes da emenda.
4. Técnica: grade de 12 colunas na linha da resposta; camada com máscara que termina na borda da seção.
5. Não vai ter: balões de larguras diferentes, linha ou sombra na emenda, texto fora do copy.ts.

**Rodada 19 da home (14/12)**
1. Referência: o pedido de 14/12 (tags com logo, espaçamentos, FAQ na grade, fundo do CTA); Simple Icons (CC0); o ponteiro do campo do hero.
2. Composição: tags com logo em 1 linha onde couber; 24/16px pílula → título em todas as seções; FAQ nas colunas 1–8 (perguntas) e 3–10 (respostas); no banner azul, pontos em toda a área e objetos 3D só nas bordas e cantos.
3. Memorável: os pontos brancos acendendo em volta do cursor no azul, com os objetos de "código" e "interface" flutuando e se afastando do mouse.
4. Técnica: canvas 2D com recomposição só da região do brilho; R3F lazy com `frameloop="demand"` no loop único; ponteiro compartilhado (`lib/ponteiro.ts`); o símbolo de O que eu faço com o passo da grade (13px).
5. Não vai ter: cor de marca nas logos, logo inventada, objeto sobre o texto, sombra/pós-processamento, 3D na carga inicial, loop rodando fora da tela.

**Rodada 18 da home (14/12)**
1. Referência: o pedido de 14/12 (preloader útil, cards mais baixos, desempenho); a linguagem de pontos do site; skills `gsap-*`.
2. Composição: preloader só com o MO_ no centro (sem o nome escrito, pedido do Mario) e a barra com o contador; cards de Projetos ~25% mais baixos (4:3 no mobile).
3. Memorável: os pontos espalhados que se juntam no monograma e a onda que passa por eles antes do preenchimento, e o painel que sobe entregando o hero já em movimento.
4. Técnica: contador preso ao carregamento real e ao relógio (mín. 2,8s, máx. 6s, contados do início da navegação); pontos num canvas só; seções abaixo do hero num chunk lazy (testado e descartado: piorou o mobile); header, roda e faixa sem blur nem filter/largura animados.
5. Não vai ter: preloader nas navegações internas, barra que pula ou volta, blur em elemento que anima, propriedade de layout animada (fora as exceções registradas).

**Rodada 17 da home (14/12)**
1. Referência: o pedido de 14/12; a moldura e a faixa da rodada 16.
2. Composição: a mesma faixa de 2 linhas de 3; todo card com a mesma moldura de navegador, apps incluídos.
3. Memorável: a captura limpa em repouso, e as informações subindo só no card que estica.
4. Técnica: a mesma expansão em GSAP; a entrada do texto só em CSS, ligada ao `data-ativo` do card e ao foco; sempre visível abaixo de 1024px.
5. Não vai ter: texto em repouso no desktop, resumo, botão, escurecimento fora do fade, telas do Boi Delivery inventadas.

**Rodada 15 da home (14/12)**
1. Referência: o pedido de 14/12 (hover igual à referência); valkeer.com só como estrutura e movimento; skills `gsap-*`.
2. Composição: Projetos na mesma faixa de borda a borda, cada card na cor do projeto com um notebook no pé; Trajetória igual, sobre branco e com a virada arredondada.
3. Memorável: o card que estica e o notebook que sobe na cor da marca, com o nome lido na própria tela.
4. Técnica: cores num arquivo só, escurecidas até o branco passar AA; notebook dimensionado por container query; o mesmo GSAP de flex-grow; zoom e subida só em CSS.
5. Não vai ter: faixa preta, tags, resumo ou botão no card, escurecimento da captura, moldura de navegador.

**Rodada 14 da home (14/12)**
1. Referência: o pedido de 14/12; valkeer.com só como estrutura e movimento (cards que esticam na linha), nada copiado; skills `gsap-*`.
2. Composição: Trajetória igual (col 1–5 presa, cards nas col 7–12) com a linha do tempo à esquerda dos cards; Projetos numa faixa de borda a borda, fora do container, 2 linhas de 3 cards.
3. Memorável: o card de projeto que abre de lado e empurra os vizinhos; o ponto que passa por cima de cada marcador na hora em que o card acende.
4. Técnica: `flex-grow` com GSAP por linha (mouse e foco), faixa de texto com `grid-template-rows`; a linha do tempo inteira sai de uma conta só, com as posições guardadas no refresh.
5. Não vai ter: degradê ou desfoque sobre as capturas, escurecimento dos outros cards, ano em contorno, vão variável entre os cards.

**Rodada 13 da home (14/12)**
1. Referência: o pedido de 14/12; skills `gsap-*` (ScrollTrigger com scrub, matchMedia).
2. Composição: Trajetória com a coluna 1–5 presa (headline, subheadline e o ano) e os cards nas colunas 7–12, ligados por uma linha vertical; mobile em coluna única com a linha à esquerda.
3. Memorável: o ponto azul descendo pela linha junto com a rolagem, e o 2026 em contorno quase invisível atrás da headline.
4. Técnica: só transform e opacity; o ponto e a paralaxe em scrub com `invalidateOnRefresh`; o card ativo com estado em CSS (sombra interna, sem mexer no layout); espaçamentos medidos até o desenho dos dígitos.
5. Não vai ter: texto ou dado novo (os tipos Formação/Trabalho saem do que já está no site), azul→roxo, ano contornado no mobile, movimento com `prefers-reduced-motion`.

**Rodada 11 da home (08/12)**
1. Referência: o pedido de 08/12; skills `gsap-*` (ScrollTrigger: refresh, anticipatePin).
2. Composição: O que eu faço com 5 frentes na mesma grade; certificações abaixo da ficha no Sobre; o resto igual.
3. Memorável: a roda inteira em preto e branco, com cor só onde o mouse passa.
4. Técnica: diagnosticar o pin medindo quadro a quadro antes de mexer; altura constante no acordeão; refresh quando a altura muda.
5. Não vai ter: TCC na Trajetória, card central destacado, texto pulando no pin.

**Rodada 10 da home (08/12)**
1. Referência: o pedido de 08/12; skills `gsap-*` como guia.
2. Composição: Sobre em 2 colunas (texto col 1–7, foto col 8–12); o resto igual.
3. Memorável: a roda girando sem nunca travar; a foto entrando ao lado da bio.
4. Técnica: giro em CSS; montagem das seções no ocioso; um tween de progresso na bio; loop único no ticker.
5. Não vai ter: paralaxe na foto, desaceleração da roda, linhas no Sobre, radius no footer.

**Rodada 9 da home (08/12)**
1. Referência: o pedido de 08/12; skills `gsap-*` como guia.
2. Composição: FAQ com cabeçalho em duas pontas (H2 à esquerda, texto + botão à direita pela base) e a conversa numa coluna central de até 880px, com o símbolo de pontos atrás.
3. Memorável: a resposta que chega depois do "digitando", com o símbolo virando "?" → três pontos → balão de fala.
4. Técnica: alturas e entradas em CSS (grid-template-rows, classe + transição); o símbolo reaproveita o `DotSymbol` (loop que dorme); emendas retas sobrepostas 1px por regra de CSS, sem classe à mão.
5. Não vai ter: acordeão com linhas, texto novo, linhas entre seções, contorno no ano.

**Rodada 8 da home (08/12)**
1. Referência: o pedido de 08/12.
2. Composição: viradas só nas trocas de cor; Perguntas frequentes com coluna presa + acordeão; footer com o nome quase nas barras.
3. Memorável: as emendas que só se curvam quando a cor muda.
4. Técnica: tema declarado num lugar e decidido por função; FAQ com teclado e JSON-LD só do que está confirmado.
5. Não vai ter: prazo, valor ou condição inventados; classe de virada à mão.

**Rodada 7 da home (08/12)**
1. Referência: o pedido de 08/12; skills `gsap-*`.
2. Composição: preloader com logo + barra centralizados; roda igual; Trajetória do mais antigo ao atual.
3. Memorável: a roda respondendo ao mouse sem parar de girar.
4. Técnica: só classes e CSS no hover da roda (checagem do arco no ticker existente); texto da porcentagem escrito só quando muda.
5. Não vai ter: bolinhas no preloader, o `_` virando barra.

**Rodada 6 da home (08/12)**
1. Referência: o pedido de 08/12; skills `gsap-*`.
2. Composição: barras no pé do footer; assets nas bordas e quadrantes, centro livre; o banner nasce no fim da frase.
3. Memorável: o `_` do logo que vira a tela azul.
4. Técnica: geometria medida no refresh; recorte interpolado em números; paralaxe + flutuação no callback único.
5. Não vai ter: faixa de tecnologias no banner, números nos cards, borda ondulada pesada.

**Rodada 5 da home (08/12)**
1. Referência: o pedido de 08/12; skills `gsap-*` como guia.
2. Composição: roda só com capturas; Projetos 3×2 no container; 3 seções-âncora arredondadas; CTA com o centro livre e os assets nas bordas.
3. Memorável: as capas acendendo em pontos; o CTA cheio de peças flutuando que somem quando o azul toma a tela.
4. Técnica: `@property` + máscara só na entrada; quickTo na inclinação; loops no callback único; transform nos contêineres de profundidade.
5. Não vai ter: barra de navegador nos cards, cantos arredondados em todas as seções, texto novo.

**Rodada 4 da home (08/12)**
1. Referência: o pedido de 08/12 e as imagens do footer que o Mario mandou (só estrutura e movimento); valkeer.com como ideia; skills `gsap-*` como guia.
2. Composição: seções retas; Projetos 3×3 no container; Trajetória col 1–5 presas + col 7–12; banner em tela cheia; footer com 4 colunas + nome na largura toda + colunas de luz.
3. Memorável: o logo que se desenha e pousa no header; o ano que rola dígito a dígito; as frases que viram o banner azul.
4. Técnica: só transform/opacity/clip-path; loops num callback único do ticker; posições medidas no refresh; CSS para revelar.
5. Não vai ter: virada arredondada, pilha de cartas, "Você recebe", textos inventados (os novos estão no COPY como rascunho).

**Pílula, h2-secao, faixa, Projetos em grade e Como eu trabalho (08/12)**
1. Referência: o pedido de 08/12; valkeer.com só como ideia de movimento (faixas cruzadas, linha do tempo que enche), nada copiado.
2. Composição: faixa em largura total (sangra); Projetos com cabeçalho centralizado e mosaico 6+6 / 3+3+3+3; Como eu trabalho com cabeçalho col 1–7 + subtítulo col 9–12 e 4 etapas em colunas iguais.
3. Memorável: as duas faixas cruzadas reagindo ao scroll e a linha do processo acendendo cada etapa.
4. Técnica: um callback no ticker para as faixas, CSS para revelar/hover da grade, ScrollTrigger com limiares medidos no refresh.
5. Não vai ter: Framer Motion, pilha de cartas, cursor "arraste", texto inventado.

**3 ajustes na home (08/12)**
1. Referência: o pedido de 08/12; nenhuma referência externa.
2. Composição: Sobre com as 12 linhas da grade; O que eu faço igual, com azul nos tópicos; Projetos com cabeçalho em largura total (col 1–8 + 9–12) e a pilha centralizada (col 3–10) com a barra do projeto atual embaixo.
3. Memorável: as linhas do Sobre descendo uma a uma e a pilha em leque.
4. Técnica: linhas por transição CSS + IntersectionObserver de uma vez; tópicos só com classes (transform/cor); leque recalculado só na troca de largura.
5. Não vai ter: Framer Motion, GSAP nas linhas, texto novo.

**Visual sem terminal + pilha de projetos + TelaExplodida (08/12)**
1. Referência: o pedido de 08/12; valkeer.com só como ideia de estrutura (pilha de cartas com texto ao lado), nada copiado.
2. Composição: #projetos escuro sobe 48px; texto nas col 1–5 (rótulo, H2, contador, projeto atual, botões, setas), pilha 4:3 de até 640px nas col 6–12; abaixo de 1024px, rótulo/H2, pilha 4:5 e o texto embaixo.
3. Memorável: a pilha que se descarta arrastando, e os apps desmontados em 4 camadas 3D que se separam quando chegam ao topo.
4. Técnica: Draggable (sem InertiaPlugin), só transform/opacity, largura lida no resize, imagens do topo e do próximo primeiro.
5. Não vai ter: pin, Framer Motion, captura rolando no hover, filtros, comandos de terminal, mockup de dois celulares.

**Ajuste de #servicos + site mais leve (08/12)**
1. Referência: o pedido de 08/12 (símbolo azul à direita, sem quadro; troca em ~450ms; carrossel e página mais leves) e a medição feita antes de mexer.
2. Serviços: lista nas col 1–7; símbolo quadrado nas col 8–12 (até 560px, 40px acima do topo da lista); abaixo de 1024px entre o cabeçalho e a lista, à direita, 60% (até 320px). Grade de pontos da seção em CSS; os pontos azuis do símbolo encaixam nela.
3. Memorável: o símbolo continua feito da mesma grade de pontos da seção, só que azul, e a troca ficou seca e rápida.
4. Técnica: medir primeiro (Performance com CPU 4x + Lighthouse mobile), atacar o que pesa (hit-test por quadro, nós de efeito na bio, camadas 3D, loops que não dormem), medir de novo.
5. Não vai ter: Framer Motion, bibliotecas novas, mudança de texto, fonte, cor ou do comportamento do carrossel.

**Remodelagem de #servicos e #projetos (08/12, aprovada pelo Mario; substitui os prompts 06 e 07)**
1. Referência: `mockup/secoes.html` versão A. **O arquivo não está no projeto**: construído pela especificação do pedido (que descreve medidas, cores, curvas e comportamentos).
2. Serviços: claro, acordeão de 4 frentes nas col 1–7 com barra de 6s e troca automática; ao fundo, sem moldura, um símbolo de pontos em canvas (`DotSymbol`) que se reorganiza na forma de cada frente.
3. Projetos: escuro, carrossel horizontal preso no desktop (a rolagem vertical move o trilho), filtros, contador que rola, régua de progresso, cursor-bolha "arraste"/"ver ↗"; mobile com scroll nativo e snap.
4. Técnica: canvas 2D sem bibliotecas (rAF só visível, DPR ≤ 2); carrossel com sticky + progresso por ScrollTrigger (mais estável com o Lenis que o pin).
5. Não vai ter: versão B, seletor A/B, Framer Motion.

## Ajustes pendentes
(o Mario escreve aqui o que quer mudar)

## Como retomar em outro computador
```bash
git pull
npm install
cp .env.example .env
```
Abrir o Claude Code e dizer: "leia o PROGRESSO.md e continue".
