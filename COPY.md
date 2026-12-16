# COPY.md: portfólio Mario Otavio

> Fonte da verdade de **todos** os textos. `src/content/copy.ts` e `src/content/projetos.ts` espelham este arquivo; nada de texto novo direto no código.
> `[PREENCHER]` = dado que só o Mario tem. Enquanto estiver assim, o componente esconde o campo (não mostra placeholder).
> `[CONFIRMAR]` = decidido por suposição; trocar aqui se a resposta mudar.

## 0. Tom de voz (resumo)
Direto, técnico, humano. Primeira pessoa. Frase curta, verbo concreto. Número só se for real. No máximo um microtexto com humor técnico por tela. Nunca: "apaixonado", "transformando ideias", "soluções inovadoras", "experiências incríveis", "Saiba mais".

## 1. Global

### 1.1 `config.ts`
```ts
export const WHATSAPP = '5517988160500'
export const wa = (msg: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`
export const MSG = {
  padrao: 'Olá, Mario! Vi seu portfólio e quero conversar sobre um projeto.',
  case: (nome: string) => `Olá, Mario! Vi o projeto ${nome} no seu portfólio e quero conversar sobre algo parecido.`,
  cta: 'Olá, Mario! Quero tirar uma ideia do papel. Podemos conversar?',
  palette: 'Olá, Mario! Vim pelo seu portfólio.',
}
export const EMAIL = 'mariootaviova@gmail.com'
export const LINKEDIN = 'https://www.linkedin.com/in/mario-otavio'
export const GITHUB = 'https://github.com/mariootavio'
export const CV = '/cv/mario-otavio-cv-2026.pdf'
export const SITE_URL = 'https://mariootavio.netlify.app' // [CONFIRMAR] trocar pelo domínio quando comprar
```
Todo CTA de WhatsApp abre em nova aba.

### 1.2 Header
- Links: `Sobre` (#sobre) · `Serviços` (#servicos) · `Projetos` (/projetos) · `Contato` (#contato)
- Botão de busca: só a lupa (08/12); atalho `Ctrl K` (Mac: `⌘ K`) · aria-label "Abrir busca e atalhos"
- Botão `WhatsApp`: saiu da barra do header (08/12); fica só no menu mobile · aria-label "Chamar Mario no WhatsApp (abre em nova aba)"
- Menu mobile: `Menu` / `Fechar`

### 1.3 Skip link
`Pular para o conteúdo`

### 1.4 Command palette
- Placeholder: `Buscar projeto, tecnologia ou ação…`
- Grupos: `Projetos` · `Ações` (08/12: `Tecnologias` e `Seções` saíram; a busca ainda acha projetos pela tecnologia)
- Ações: `Chamar no WhatsApp` · `Baixar CV` · `Copiar e-mail` · `Abrir GitHub` · `Abrir LinkedIn`
- Feedback de copiar: `E-mail copiado ✓` (toast, 2s, `aria-live="polite"`)
- Sem resultado: `Nenhum resultado para "<termo>". Tente "react" ou "landing".`
- Rodapé: `↑↓ navegar · ↵ abrir · esc fechar`

### 1.5 Troca de página (cortina)
Mostra o nome da página (08/12; antes, a rota em mono): `Início` · `Projetos` · `<nome do projeto>` · `Página não encontrada`

### 1.6 Console (easter egg)
```
MO_  mario otavio
Oi! Se você abriu o console, a gente já tem assunto.
Este site: React 19 + TypeScript + GSAP + three.js, pré-renderizado na Netlify.
Conversa direta: https://wa.me/5517988160500
```

## 2. Home `/`

### 2.0 Preloader (boot)
Rodada 7 (08/12): fundo liso, o logo `MO_` desenhando (o `_` fica piscando no logo) e, abaixo, a barra com a porcentagem `0%`–`100%`; o logo voa até o header. (Rodada 4: o `_` virava a barra.) O painel é `aria-hidden`; texto para leitor de tela: "Carregando". (Antes: `MARIO OTAVIO` + contador `000` → `100`.)

### 2.1 Hero `#inicio` (aprovado em 07/12, `mockup/hero.html`)
- Rótulo `[00] INÍCIO` e linha de terminal **saíram do hero** (pedido do Mario em 07/12). O rótulo continua como nome da seção na palette.
- Status: **saiu** (08/12). Não existe status, hora local nem card "Agora/Antes" no site.
- H1: `MARIO OTAVIO`
- Papéis (destaque):
  - selo `Código · front + back` → `Desenvolvedor Full-stack`
  - selo `Interface · Figma` → `UX/UI Designer`
  - (08/12) saíram o `//`, os ícones `</>`/`◇` e a digitação com cursor; o selo é um ponto azul + texto
  - `aria-label` do bloco: `Desenvolvedor Full-stack e UX/UI Designer`
  - Os dois em branco; o sublinhado azul cresce uma vez depois da abertura
- Botões: `Chamar no WhatsApp` (MSG.padrao) · `Ver projetos` (#projetos)
- Roda (só as landing pages, pedido do Mario em 07/12): `aria-label` `Projetos`; card `03 de 8: Vision2B, Landing page`
- Faixa do pé (07/12): carrossel com os logos e nomes das tecnologias de `stack.ts` (`aria-label` `Tecnologias`) passando sem parar (o botão `pausar` / `continuar` saiu a pedido do Mario em 07/12). A faixa do destaque (`$ open projetos/<slug>`, `02 / 13 · …`) e a dica de rotação saíram.
- A frase `Do layout no Figma ao deploy: interface, API e banco.` saiu do hero; use na meta description e no Sobre se fizer falta.

### 2.3 Sobre `#sobre`
- Rótulo: `Sobre`
- H2: `EU DESENHO A INTERFACE E ESCREVO O CÓDIGO QUE FAZ ELA FUNCIONAR.`
- Bio (letra por letra):
  > Sou formado em Ciência da Computação pela UNIRP e trabalho com tecnologia há 4 anos. Começo pelas pessoas: pesquiso o público, desenho a jornada, faço wireframes e protótipos no Figma e monto design systems pensados para virar código sem retrabalho. Depois desenvolvo a interface, a API e o banco de dados, e coloco no ar. Gosto de projetos em que design e código andam juntos: o que eu desenho é o que vai para a tela. Hoje também crio e orquestro agentes de IA e chatbots dentro dos produtos.
- (Rodada de conteúdo, 08/12: saiu o parágrafo de destaque abaixo da bio.)
- Ficha técnica (lista de 2 colunas, sem `$ whoami` nem dois-pontos desde 08/12):
  ```
  Local       São José do Rio Preto, SP
  Formação    Ciência da Computação · UNIRP (formado em 2026)
  Na área     4 anos
  Hoje        Prime2B · Web Designer & Dev Front-End
  Idiomas     português (nativo) · inglês (intermediário)
  ```
- Foto (rodada 10): `assets/sobre/mario.webp` → `public/images/sobre/mario-480.webp` e `mario-960.webp`, alt `Mario Otavio`. **Pendente**; até chegar, placeholder grafite com o monograma `MO_`.
- Números (rodada 12: faixa final da seção, em largura total abaixo da bio, da ficha e da foto; 4 colunas no desktop, 2×2 no mobile, com divisores; contam até o valor, o "+" é fixo):
  - `4` anos em tecnologia
  - `+300` projetos entregues
  - `+20` tecnologias na stack
  - `+10` cursos e certificações
- (Rodada 12: as certificações saíram do Sobre e voltaram para o fim da Trajetória, §2.7.)

### 2.3.1 Faixa cruzada (rodada 4: entre Como eu trabalho e Trajetória)
- Faixa A (azul): `Design e código na mesma mão`, repetida, separada por um ponto branco
- Faixa B (preta): `UX/UI · Full-stack · Apps · Sistemas · IA e automação`, repetida
- Leitor de tela: só `Design e código na mesma mão`, uma vez

### 2.4 O que eu faço `#servicos` (claro)
- Rótulo: `O que eu faço`
- H2: `UM PROJETO INTEIRO, DO FIGMA AO SERVIDOR.`
- Subtítulo (rodada 11): `Cinco frentes que se encaixam no mesmo projeto. Passe o mouse ou toque em cada uma.`
- Itens (rodada 11: 5 frentes, Sites separado do Full-stack; símbolo de pontos de cada uma entre parênteses):
  1. **Sites & Landing Pages** — Sites institucionais e landing pages em WordPress ou React, com visual próprio, animações e foco em transformar visita em contato. (navegador)
     tags: `WordPress` `Elementor` `React` `GSAP` `Landing pages`
  2. **Desenvolvimento Full-stack** — Sistemas web e apps do front ao back: interfaces em React e TypeScript, apps em React Native, APIs em Node.js, NestJS e Laravel e bancos MySQL e PostgreSQL. Do componente ao endpoint. (`</>`)
     tags: `React` `TypeScript` `React Native` `Node.js` `NestJS` `Laravel` `PostgreSQL`
  3. **UX/UI Design** — Pesquisa, jornada, wireframe e protótipo no Figma, com design system e componentes pensados para virar código sem retrabalho. (wireframe de tela com seleção pontilhada, 4 alças e cursor; rodada 12)
     tags: `Figma` `Design system` `Protótipo` `UX Research` `Framer`
  4. **IA & Automação** — Automatizo processos e crio agentes de IA e chatbots integrados ao produto: atendimento, triagem, fluxos internos e tarefas repetitivas, conectados às APIs e ao banco de dados do sistema. (grafo)
     tags: `Automação de processos` `Agentes de IA` `Chatbots` `Orquestração de agentes` `Integração com APIs`
  5. **SEO & Performance** — HTML semântico, dados estruturados, Core Web Vitals, DNS e SSL. Site rápido e que o buscador entende. (velocímetro)
     tags: `SEO técnico` `JSON-LD` `Core Web Vitals` `DNS/SSL`

- H2 em 2 linhas (08/12): `Um projeto inteiro, / do Figma ao servidor.` (caixa alta pelo estilo). CTA à direita: `Vamos conversar` (WhatsApp, MSG.padrao).
- Remodelagem (08/12): subtítulo `Do layout no Figma ao deploy: interface, API e banco.` (a frase do §2.1; o mockup não estava no projeto). Os selos `</>` · `◇` · `○—○` · `◔` viraram `+` / `−` (08/12).

### 2.5 Projetos `#projetos` (grade de destaques, 08/12)
- Rótulo: `Projetos` · H2: `PROJETOS EM DESTAQUE` (a troca da rodada 28 foi desfeita na 29)
- Intro: `Landing pages, sites institucionais e apps. Cada um com a captura completa, a stack e o que eu fiz.` (o texto do antigo índice, §2.5.1)
- Card: nome + `Tipo · Categoria`; no hover/foco, pílula `Ver projeto ↗`
- Fim: `Ver todos os projetos`
- Cards da `/projetos` e do "Próximo projeto" (rodada 28): aria `Ver o projeto <nome>`, cursor `Ver projeto`, alt `Apresentação do projeto <nome>: <tipo> em desktop e celular` (apps: `telas do app <nome>`).
- Destaques (campo `destaque` em `projetos.ts`, 1–6, sem repetir; grade 3×2 desde a rodada 5): 1 Amparo (app) · 2 Amparo (landing) · 3 Vision2B · 4 Boi Delivery · 5 Polimetal · 6 Originare
- Painel do card (hover/foco; no mobile, o card do centro): o `resumo` do projeto (1 linha), até 3 itens da `stack` e a pílula `Ver projeto ↗`
- Sem numeração nos cards nem contador no mobile (rodada 6)
- Saíram (08/12): a pilha de cartas (contador, setas, barrinhas, cursor `arraste`/`ver`, anúncios).

### 2.5.2 Como eu trabalho `#processo` (claro, 08/12)
- Rótulo: `Como eu trabalho`
- H2: `Do primeiro papo ao projeto no ar.`
- Subtítulo: `Sites, apps, sistemas ou agentes de IA: quem desenha é quem programa, então nada se perde entre o design e o código.`
- Etapas (rodada 4: sem a pílula "Você recebe"):
  1. **Entender** — Antes de abrir o Figma, converso com você sobre o negócio, o público e o que o projeto precisa resolver. Olho concorrentes e referências e definimos juntos o que entra agora e o que fica para depois.
  2. **Desenhar** — Wireframe primeiro, para acertar o fluxo. Depois o visual no Figma, com protótipo navegável para você testar e comentar antes de qualquer linha de código.
  3. **Desenvolver** — Transformo o design em código: landing page, site, app, sistema com API e banco de dados ou agentes de IA, conforme o projeto pede. Você acompanha num link de teste desde o começo.
  4. **Lançar e acompanhar** — Coloco no ar, configuro domínio, SSL e integrações e confiro velocidade e SEO depois do lançamento. Se algo precisar de ajuste, eu continuo por perto.
- Botão: `Vamos conversar` (WhatsApp, MSG.padrao)

> A seção **Stack aplicada `#stack`** saiu da home em 08/12 (pedido do Mario). A lista de tecnologias de `stack.ts` continua na faixa de logos do hero.

### 2.7 Trajetória `#experiencia` (claro)
- Rótulo: `Trajetória` (rodada 4; antes `Experiência`)
- Layout (rodada 4): ano gigante preso + blocos. Ordem cronológica crescente, igual à lista abaixo; o ano gigante rola 2023 → 2023 → 2024 → 2025 → 2026 e o contador vai até `05`. Período por extenso (só anos): `2023`, `2023 — 2024`, `2024 — 2025`, `2025 — hoje` (o "atual" vira `hoje`), `2026`. Selo `Atual` só na Prime2B. Chips: os do estágio (`PHP` `Laravel` `MySQL` `WordPress`, do texto dele); no PJ e na Prime2B, as tecnologias de `stack.ts` marcadas com a empresa; nos itens da UNIRP, nenhum. A conclusão tem o link do CV.
- Headline (rodada 12, `h2-secao`): `Uma caminhada construída aos poucos.` (saiu o H2 `Trajetória`; o rótulo continua `Trajetória`). Subheadline: `Da faculdade ao mercado, cada etapa somou algo ao que eu entrego hoje.`
- Itens (rodada 11; ordem cronológica, é a ordem da tela):
  1. `2023` · **Início do Bacharelado** · UNIRP — Centro Universitário de São José do Rio Preto
     Comecei a graduação em Ciência da Computação na UNIRP, o Centro Universitário de São José do Rio Preto. Foi o início da jornada: lógica, algoritmos e as primeiras linhas de código que viraram profissão.
  2. `jun/2023 — 2024` · **Estagiário de Desenvolvimento** · MW Online
     Primeiro contato com o dia a dia de uma equipe de desenvolvimento, trabalhando com PHP, Laravel, MySQL e WordPress.
  3. `2024 — fev/2025` · **Desenvolvedor Web (WordPress)** · MW Online
     Sites institucionais e landing pages em WordPress e Elementor, com customizações em HTML, CSS e PHP, SEO on-page, performance, hospedagem, DNS, SSL e segurança básica.
  4. `mar/2025 — atual` · **Web Designer** · Prime2B (selo `Atual`)
     Wireframes, protótipos e design systems no Figma. Interfaces responsivas em HTML, CSS, JavaScript, TypeScript, React e GSAP. Criação e orquestração de agentes de IA de desenvolvimento, conectados a APIs internas, e prototipação rápida com IA (Cursor, Lovable e Bolt).
  5. `2026` · **Conclusão do Bacharelado** · UNIRP — Centro Universitário de São José do Rio Preto
     Conclusão da graduação em Ciência da Computação. Quatro anos de base em computação que hoje sustentam cada projeto, do design ao código.
- Sem TCC na Trajetória.
- Certificações e cursos (rodada 12: no fim da Trajetória, depois de "Conclusão do Bacharelado"; 2 colunas no desktop, 1 no mobile, ponto azul):
  - `Fundamentos de Programação Web — Rocketseat`
  - `Intuitive Pixel (UX/UI Design)`
  - `UX/UI na Área Z — imersão presencial`
  - `Workshop do Figma ao Framer`
  - `Workshop DevArt`
  - `AI Experience Brasil 2026 — participação`
- Link: `Baixar CV completo (PDF)`

### 2.7.1 Perguntas frequentes `#perguntas` (escuro, rodada 8; em formato de conversa desde a rodada 9, mesmos textos)
- Rótulo: `Perguntas frequentes` · H2: `Antes da gente conversar` · texto: `Se a sua dúvida não estiver aqui, é só me chamar.` · botão: `Chamar no WhatsApp` (MSG.padrao)
- Itens (rodada 19, 14/12: todos confirmados, sem selo; todos entram no JSON-LD FAQPage):
  1. **Que tipos de projeto você faz?** — Landing pages, sites institucionais, apps e sistemas sob medida para o seu negócio. Do design no Figma até o projeto no ar.
  2. **Quanto tempo leva um projeto?** — Depende do tamanho: uma landing page leva menos tempo que um site institucional, e um app ou sistema leva mais. O prazo é combinado no início, depois que eu entendo o escopo.
  3. **Como funciona o orçamento?** — Você me conta a ideia pelo WhatsApp, eu faço algumas perguntas e envio uma proposta com escopo, prazo e valor.
  4. **Você faz só o design ou só o desenvolvimento?** — Faço os dois separados também. Dá para contratar só o UX/UI: entrego o layout no Figma, com as telas desktop e mobile prontas para outro dev construir. Ou só o desenvolvimento: você me manda o layout pronto e eu transformo em site, rápido, responsivo e pronto para o Google.
  5. **O site fica pronto para aparecer no Google?** — Sim. HTML semântico, dados estruturados, velocidade e configuração de domínio e SSL fazem parte do trabalho.
  6. **E depois que o projeto vai ao ar?** — Ajustes simples entram no projeto, com a quantidade combinada antes de começar. Novas seções ou reformulações são orçadas à parte.
  7. **Você faz ajustes em sites que já existem?** — Faço. Pode ser uma correção, uma seção nova, uma melhoria de layout ou de velocidade, em WordPress ou em código. Você me manda o link e o que precisa, eu avalio e passo o orçamento.
  - Saiu (rodada 19): **Consigo atualizar o conteúdo sozinho?**

### 2.8 Frases + banner CTA `#contato` (rodada 4, 08/12) — RASCUNHO, o Mario aprova
- Frase 1: `Tem um projeto em mente?`
- Frase 2 (H2): `Vamos tirar ele do papel.`
- Texto do banner: `Me chama no WhatsApp e a gente conversa sobre o seu projeto.`
- Botão: `Chamar no WhatsApp` (MSG.cta)
- Fundo (decorativo; rodada 6): pílulas `React` · `TypeScript` · `Figma` · `Node.js` · `NestJS` · `GSAP` · `Tailwind CSS` · `Vite` (nomes de `stack.ts`) flutuando; a faixa de pílulas do banner saiu. A frase 2 termina com o cursor `_` azul do logo (visual, `aria-hidden`); sem texto novo.
- Saiu (rodada 4): o bloco antigo `VAMOS CONSTRUIR ALGO?` com e-mail/LinkedIn/GitHub (eles estão no rodapé). Também é o fim de `/projetos`.

### 2.9 Rodapé (rodada 4)
- Colunas: **Navegação** (Início, Sobre, Serviços, Projetos, Como eu trabalho, Trajetória, Contato) · **Projetos** (4 primeiros destaques) · **Contato** (WhatsApp, E-mail, LinkedIn, GitHub; não há Instagram no COPY) · **Mario Otavio** (`Do layout no Figma ao deploy: interface, API e banco.` + `São José do Rio Preto, SP`)
- Nome gigante: `MARIO OTAVIO` + o cursor `_`
- Pé: `© 2026 Mario Otavio` · `Voltar ao topo`
- Saíram: a linha `… feito com React, GSAP e three.js …`, a dica `aperte / para buscar` e o marquee `MARIO OTAVIO — `.

## 3. `/projetos`
- Breadcrumb: `Início / Projetos`
- Rótulo: `Projetos · 13 projetos` (contagem calculada)
- H1: `PROJETOS`
- Rótulo (rodada 28): `Portfólio` · H1: `PROJETOS` com `(13)` em sobrescrito · Subtítulo: `Sites, landing pages e apps em que atuei no design, no código ou nos dois.` · Filtros: `Todos · Sites institucionais · Landing pages · Apps` · WhatsApp do CTA azul: `Olá, Mario! Vi seus projetos no portfólio e quero conversar sobre um projeto.`
- Filtros (com contagem calculada): `Todos` · `Landing pages` · `Institucionais` · `Apps`
- Estado vazio: `Nenhum projeto nessa categoria ainda.`
- CTA no fim: o mesmo bloco 2.8.

## 4. Página do case `/projetos/:slug`

### 4.1 Rótulos fixos
- Breadcrumb: `Início / Projetos / <nome>`
- Metadados: `Tipo` · `Categoria` · `Papel` · `Stack` (sem ano)
- Botões: `Ver projeto completo` (âncora #visualizacao) · `Acessar site ↗` (**só** Amparo landing)
- Abas: `Visão geral` · `Desafio` · `O que eu fiz` · `Visualização` · `Ferramentas` · (`Resultado` se existir)
- Seções: `01 Visão geral` · `02 O desafio` · `03 O que eu fiz` · `04 Visualização` · `05 Ferramentas` · `06 Resultado`
- Viewer: `Desktop` · `Mobile` · `Tela cheia` · `Sair (Esc)`; barra do navegador mínimo: `<nome do projeto> · <página>` (08/12; antes `projeto/<slug>`)
- App: `Jornada` · `Telas por fluxo` · `Vídeo do protótipo`
- Selo: `Em desenvolvimento · TCC 2026`
- **Nunca** citar a empresa (Prime2B, MW Online) nos cases nem nos cards de projeto. Empresas só aparecem na Experiência e no painel da Stack (decisão de 07/12).
- Nomes e marcas de **todos** os clientes podem aparecer (confirmado em 07/12).
- Fim: `Próximo projeto` · `Voltar para todos os projetos`
- CTA WhatsApp: `Quero algo parecido` (MSG.case(nome))

### 4.2 Dados por projeto (`projetos.ts`)
Campos: `slug, nome, tipo, categoria, papel, stack[], cor, resumo (1 linha), visaoGeral, desafio, oQueFiz, ferramentas[{nome, uso}], resultado?, status?, paginas[], link?`.
**Regra:** nada de métrica ou resultado que não seja verificável.

**Stack (rodada 38):** nos projetos fora do WordPress, só as tecnologias principais (linguagens, frameworks principais, banco, IA e ferramenta de design), nesta ordem. Saem bibliotecas, versões, hospedagem/infra e utilitários (Lenis, React Three Fiber, TanStack Query, Zustand, FastAPI, jQuery, sharp, ffmpeg, GTM, Netlify, Apache); quando são fato, continuam no texto do case. Os projetos em WordPress não mudam. Se `resultado` estiver vazio, a seção 06 não aparece.

| # | slug | nome | tipo | categoria | papel | stack | cor | resumo |
|---|---|---|---|---|---|---|---|---|
| 01 | `amparo-landing` | Amparo | Landing page | Projeto próprio · TCC | UX/UI + Front-end | React, TypeScript, Vite, Tailwind CSS, GSAP, three.js | `#954B6E` | Landing do app de proteção para mulheres, com esfera de partículas em three.js e calculadora que desbloqueia o app. |
| 02 | `amparo-app` | Amparo (app) | App | Projeto próprio · TCC | UX/UI + Full-stack | TypeScript, React Native (Expo), NestJS, Supabase (PostgreSQL), Python, scikit-learn, Figma | `#954B6E` | App de apoio a mulheres em situação de violência, com rede de guardiãs, SOS com localização e classificação de risco por IA. |
| 03 | `vision2b` | Vision2B | Landing page | Evento empresarial | UX/UI + Full-stack | React, TypeScript, Vite, Tailwind CSS, GSAP, three.js, Node.js | [PREENCHER cor da marca] | LP de evento com modelo 3D sob demanda e formulário de lead em Netlify Function. |
| 04 | `boi-delivery` | Boi Delivery | Landing page | Franquia | UX/UI + Front-end | HTML, CSS, JavaScript | [PREENCHER] | LP de franquia com lead pelo WhatsApp, LGPD (Consent Mode v2) e SEO para buscadores de IA. |
| 05 | `cardio-dherma` | Cardio Dherma | Landing page | Saúde · Clínica médica | Desenvolvimento WordPress | WordPress, HTML, CSS, JavaScript, GSAP | [PREENCHER] | Site de uma clínica de família fundada por três irmãs médicas. |
| 06 | `originare` | Originare | Institucional | Móveis planejados | Desenvolvimento WordPress | WordPress, HTML, CSS, JavaScript, GSAP | [PREENCHER] | Site de móveis planejados com portfólio de ambientes e processo em etapas. |
| 07 | `polimetal` | Polimetal | Institucional | Indústria | Desenvolvimento WordPress | WordPress, HTML, CSS, JavaScript, GSAP | [PREENCHER] | Site institucional de uma empresa com 38 anos de projetos executados. |
| 08 | `maestralle` | Maestralle | Institucional | Design de interiores | Desenvolvimento WordPress | WordPress, HTML, CSS, JavaScript, GSAP | [PREENCHER] | Site de design autoral de interiores, com missão, valores e projetos. |
| 09 | `mportes` | Mportes | Landing page | Imobiliária | Desenvolvimento WordPress | WordPress, HTML, CSS, JavaScript, GSAP | [PREENCHER] | LP de imobiliária com curadoria de imóveis em condomínios de Rio Preto. |
| 10 | `allentare` | Allentare | Landing page | Varejo · Colchões | Desenvolvimento WordPress | WordPress, HTML, CSS, JavaScript, GSAP | [PREENCHER] | LP de colchões de marcas internacionais, com vitrine por modelo e contato com consultor. |
| 11 | `dih-studio` | DIH Studio | Landing page | Produtora musical | Desenvolvimento WordPress | WordPress, HTML, CSS, JavaScript, GSAP | [PREENCHER] | LP de produtora com dois caminhos: produção musical e aluguel de paredão. |
| 12 | `play-arte` | Play Arte | Landing page | Brindes personalizados | Desenvolvimento WordPress | WordPress, HTML, CSS, JavaScript, GSAP | [PREENCHER] | LP de brindes personalizados para empresas, com foco em orçamento. |
| 13 | `lava-jato-carlinhos` | Lava Jato Carlinhos | App | Serviços automotivos | UX/UI Design | Figma | [PREENCHER] | App de lava jato com agendamento em 3 passos, histórico de serviços e telas de acesso em três temas (claro, escuro e amarelo). |

> Papel nos sites WordPress: o Mario foi o desenvolvedor de todos (confirmado em 07/12). Se o layout também foi dele em algum, trocar para `Design + desenvolvimento WordPress`.
> Os números 38 (Polimetal) e "três irmãs" (Cardio Dherma) vêm do conteúdo do próprio site do cliente no Figma, não são métricas do Mario.

### 4.2.1 Telas dos apps (lidas no Figma em 07/12)
- **Amparo app** (rodada 34: capturas do próprio app em `assets/projetos/amparo-app/amparo-telas/`, `npm run telas`; o Figma antigo saiu): fluxos `Primeiros passos` · `Início e guia` · `Pedido de ajuda` · `Ocorrências` · `Rede de apoio` · `Conta e conteúdo`, com títulos, legendas, jornada e capa no `manifest.json` das capturas. **O modo disfarce não aparece em lugar nenhum do portfólio** (nem tela, nem texto do app).
- **Lava Jato Carlinhos** (`figma.com/design/LQ4b9oAoLUcHCUiNwg57Lg/Lava-Jato-Carlinhos`): fluxos `Acesso` (Tela inicial, Login, Cadastro, Sucesso; em versão clara, escura e amarela) · `Home` · `Agendamento` (3 passos) · `Histórico` (4 telas) · `Sobre nós`. Jornada sugerida: Tela inicial → Login → Home → Agendamento 1–3 → Histórico.

### 4.3 Textos dos cases (preencher um por vez)
Modelo para cada projeto, 40–80 palavras por bloco:
- **Visão geral:** quem é o cliente, o que a página precisava fazer.
- **O desafio:** o problema concreto (ex.: "captar leads de franqueados em várias regiões sem formulário pesado").
- **O que eu fiz:** 3–5 decisões, cada uma com o porquê. Uma de UX, uma de código, uma de performance/SEO quando houver.
- **Ferramentas:** cada item com uma linha de uso (`GSAP — entradas e contadores no scroll`).
- **Resultado:** só fato verificável (`publicado`, `apresentado no XXIII Congresso Científico da UNIRP`, `formulário integrado ao e-mail do cliente`).

Já dá para escrever agora (fatos conferidos no código pelo handoff):
- **Amparo landing:** esfera de partículas em three.js/R3F carregada sob demanda; calculadora que desbloqueia o app com o código; scroll com Lenis + GSAP; publicada em `lp.amparo-sos.com.br`; resultado: no ar e apresentada no XXIII Congresso Científico da UNIRP.
- **Amparo app** (conferido no repositório `ccriascco/projeto-amparo`, privado: **não linkar**): monorepo com app em React Native + Expo (expo-router, TanStack Query, Zustand, Reanimated), também publicado como web app na Netlify; backend em NestJS 12 com JWT, throttling, Helmet e bcrypt; Supabase (PostgreSQL com RLS e Storage privado); serviço de IA em Python com FastAPI e um modelo Random Forest (scikit-learn) que classifica o risco em baixo, médio ou alto. Decisões que valem o case: evidências com hash SHA-256 e link de download de 5 minutos, SOS com uma emergência ativa por vez e acionamentos de até 30s tratados como engano, e-mails às guardiãs com o visual do Amparo. Status: em desenvolvimento (TCC 2026); WhatsApp e SMS ainda simulados, então não citar como funcionando.
- **Vision2B:** modelo 3D GLB (GLTFLoader + Meshopt) carregado sob demanda; vídeo de intro; Netlify Function em Node que envia o lead por e-mail (SMTP/Resend), com máscara de WhatsApp, UTMs e honeypot; assets otimizados com sharp, ffmpeg e gltf-transform; direção de arte com IA generativa.
- **Boi Delivery:** site estático em HTML, CSS e jQuery, com entradas por IntersectionObserver; lead enviado pelo WhatsApp + página de obrigado; Consent Mode v2 e banner de cookies (LGPD); GTM; páginas legais; JSON-LD, sitemap, robots e `llms.txt` para buscadores de IA; styleguide próprio; hospedagem Apache.

#### 4.3.1 Textos já no site (08/12, escritos só com os fatos acima; **revisar**)
Desafio: **TODO** nos quatro (não há fato no handoff para o problema de cada um).

- **Amparo landing**
  - Visão geral: Landing do Amparo, o app de proteção para mulheres do meu TCC. A página apresenta o projeto e dá acesso ao app por uma calculadora que funciona de verdade, o mesmo disfarce usado dentro dele.
  - O que eu fiz: Esfera de partículas em three.js com React Three Fiber, carregada sob demanda para não pesar a abertura. · Calculadora funcional que desbloqueia o app com o código. · Rolagem suave com Lenis e animações com GSAP. · Publicação na Netlify, em lp.amparo-sos.com.br.
  - Ferramentas: React — base da página · TypeScript — linguagem de todo o código da página · Vite — build e servidor de desenvolvimento · Tailwind CSS — estilos · GSAP — animações · three.js — esfera de partículas, carregada sob demanda
  - Resultado: No ar em lp.amparo-sos.com.br e apresentada no XXIII Congresso Científico da UNIRP.
- **Amparo app**
  - Visão geral: App de apoio a mulheres em situação de violência, em desenvolvimento como TCC 2026: rede de guardiãs, SOS com localização e classificação de risco por IA.
  - O que eu fiz: Evidências com hash SHA-256 e link de download que expira em 5 minutos. · SOS com uma emergência ativa por vez; acionamentos de até 30s são tratados como engano. · Classificação de risco em baixo, médio ou alto por um modelo Random Forest (scikit-learn) servido em FastAPI.
  - Ferramentas: TypeScript — linguagem do app e da API · React Native (Expo) — o app, também publicado como web app · NestJS — API com JWT, throttling, Helmet e bcrypt · Supabase (PostgreSQL) — banco com RLS e Storage privado · Python — serviço de IA que classifica o risco · scikit-learn — modelo Random Forest que classifica o risco em baixo, médio ou alto · Figma — telas e fluxos do app
- **Vision2B**
  - Visão geral: Landing page do Vision2B, um evento empresarial. A página apresenta o evento com um modelo 3D e capta os interessados por um formulário de lead.
  - O que eu fiz: Modelo 3D em GLB (GLTFLoader + Meshopt) carregado sob demanda, e vídeo de intro. · Netlify Function em Node que envia o lead por e-mail (SMTP/Resend), com máscara de WhatsApp, UTMs e honeypot. · Imagens, vídeo e modelo 3D otimizados com sharp, ffmpeg e gltf-transform. · Direção de arte com IA generativa.
  - Ferramentas: React — base da página · TypeScript — linguagem de todo o código da página · Vite — build e servidor de desenvolvimento · Tailwind CSS — estilos · GSAP — animações · three.js — modelo 3D carregado sob demanda · Node.js — função que envia o lead por e-mail
- **Boi Delivery**
  - Visão geral: Landing page de franquia da Boi Delivery: apresenta o negócio e leva o interessado direto para o WhatsApp.
  - O que eu fiz: Site estático em HTML, CSS e jQuery, com entradas por IntersectionObserver. · Lead enviado pelo WhatsApp, com página de obrigado. · Consent Mode v2, banner de cookies (LGPD), GTM e páginas legais. · JSON-LD, sitemap, robots e llms.txt para buscadores de IA; styleguide próprio; hospedagem Apache.
  - Ferramentas: HTML — site estático, com JSON-LD para buscadores · CSS — estilos, a partir de um styleguide próprio · JavaScript — interações, entradas no scroll e lead pelo WhatsApp
- **Demais 9 projetos:** **TODO** em todas as seções (sem fatos no handoff).

### 4.4 Alt das capturas
`Página <inicial|Sobre|…> do site <nome>, <categoria em minúscula>` na primeira fatia; demais fatias `alt=""`.

## 5. 404
- Rótulo: a rota digitada (ex.: `/contatos`). O `$ cd …` / `bash: cd: …` e o cursor `_` saíram em 08/12.
- H1: `404`
- Texto: `Essa página não existe, ou mudou de lugar.`
- Botões: `Voltar para o início` · `Ver projetos` · dica: `ou aperte / para buscar`

## 6. SEO (metadados)
| Página | `<title>` | description |
|---|---|---|
| `/` | `Mario Otavio · Desenvolvedor Full-stack & UX/UI Designer` | `Portfólio de Mario Otavio, desenvolvedor full-stack e UX/UI designer em São José do Rio Preto. Sites, landing pages e apps do Figma ao deploy.` |
| `/projetos` | `Projetos \| Mario Otavio — Full-stack & UX/UI Designer` | `Landing pages, sites institucionais e apps desenvolvidos por Mario Otavio, com capturas completas e a stack de cada projeto.` |
| `/projetos/:slug` | `<nome> · <tipo> · Mario Otavio` | `<resumo>` (≤ 155 caracteres) |
| 404 | `Página não encontrada · Mario Otavio` | — (`noindex`) |

JSON-LD: `Person` na home (`name`, `jobTitle`, `address` São José do Rio Preto/SP, `alumniOf` UNIRP, `worksFor` Prime2B, `knowsAbout` React · TypeScript · Node.js · React Native · Figma · UX/UI Design · SEO · Agentes de IA, `sameAs` LinkedIn e GitHub; + `FAQPage` desde a rodada 8) e `CreativeWork` em cada case (`name`, `description`, `creator`, `image`).
