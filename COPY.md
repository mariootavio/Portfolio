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
export const CV = '/cv/mario-otavio-cv.pdf'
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
- Placeholder: `buscar projeto, tecnologia ou ação…`
- Grupos: `Projetos` · `Ações` (08/12: `Tecnologias` e `Seções` saíram; a busca ainda acha projetos pela tecnologia)
- Ações: `Chamar no WhatsApp` · `Baixar CV` · `Copiar e-mail` · `Abrir GitHub` · `Abrir LinkedIn`
- Feedback de copiar: `e-mail copiado ✓` (toast mono, 2s, `aria-live="polite"`)
- Sem resultado: `nenhum resultado para "<termo>". tente "react" ou "landing".`
- Rodapé: `↑↓ navegar · ↵ abrir · esc fechar`

### 1.5 Troca de página (cortina)
Mostra a rota em mono: `/` · `/projetos` · `/projetos/<slug>`

### 1.6 Console (easter egg)
```
MO_  mario otavio
Oi! Se você abriu o console, a gente já tem assunto.
Este site: React 19 + TypeScript + GSAP + three.js, pré-renderizado na Netlify.
Conversa direta: https://wa.me/5517988160500
```

## 2. Home `/`

### 2.0 Preloader (boot)
```
> boot mario-otavio
> carregando interface ...... ok
> conectando api ............ ok
> indexando projetos [13] ... ok
MARIO OTAVIO
```
Contador: `000` → `100`. `aria-hidden`; para leitor de tela, `aria-live`: "Carregando".

### 2.1 Hero `#inicio` (aprovado em 07/12, `mockup/hero.html`)
- Rótulo `[00] INÍCIO` e linha de terminal **saíram do hero** (pedido do Mario em 07/12). O rótulo continua como nome da seção na palette.
- Status: **saiu** (08/12). Não existe status, hora local nem card "Agora/Antes" no site.
- H1: `MARIO OTAVIO`
- Papéis (destaque):
  - legenda `// código · front + back` → `Desenvolvedor Full-stack` (ícone `</>`)
  - legenda `// interface · Figma` → `UX/UI Designer` (ícone `◇`)
  - `aria-label` do bloco: `Desenvolvedor Full-stack e UX/UI Designer`
  - Os dois em branco, digitados um de cada vez com o cursor de inserção (07/12)
- Botões: `Chamar no WhatsApp` (MSG.padrao) · `Ver projetos` (#projetos)
- Roda (só as landing pages, pedido do Mario em 07/12): `aria-label` `Projetos`; card `03 de 8: Vision2B, Landing page`
- Faixa do pé (07/12): carrossel com os logos e nomes das tecnologias de `stack.ts` (`aria-label` `Tecnologias`) passando sem parar (o botão `pausar` / `continuar` saiu a pedido do Mario em 07/12). A faixa do destaque (`$ open projetos/<slug>`, `02 / 13 · …`) e a dica de rotação saíram.
- A frase `Do layout no Figma ao deploy: interface, API e banco.` saiu do hero; use na meta description e no Sobre se fizer falta.

### 2.3 Sobre `#sobre`
- Rótulo: `[01] SOBRE` · direita: `whoami`
- H2: `EU DESENHO A INTERFACE E ESCREVO O CÓDIGO QUE FAZ ELA FUNCIONAR.`
- Bio (letra por letra):
  > Estudo Ciência da Computação na UNIRP e trabalho com tecnologia há 4 anos. Comecei montando sites em WordPress, passei para o front-end com React e GSAP e hoje cuido do caminho inteiro: pesquisa e protótipo no Figma, interface, API, banco e deploy. Também coloco IA para trabalhar nos projetos, com APIs de LLMs e automações em n8n.
- Destaque (parágrafo curto abaixo):
  > Em 2026, faço parte do Grupo de Embaixadores Estudantis Google: represento o programa no campus da UNIRP e conduzo workshops de IA generativa com o Gemini.
- Ficha técnica (mono, `chave: valor`):
  ```
  local:      São José do Rio Preto, SP
  formação:   Ciência da Computação · UNIRP (8º período)
  na área:    4 anos
  hoje:       Prime2B · Web Designer & Dev Front-End
  destaque:   Embaixador Estudantil Google 2026
  idiomas:    português (nativo) · inglês (intermediário)
  ```
- Foto: `sobre.webp`, alt `Mario Otavio`. **Entra depois**; enquanto não existir, o Sobre fica sem foto.
- Números (contagem):
  - `4` anos em tecnologia
  - `2` empresas desde 2023
  - `13` projetos no portfólio (calculado de `projetos.ts`)
  - `2026` Embaixador Google

### 2.4 O que eu faço `#servicos` (claro)
- Rótulo: `[02] O QUE EU FAÇO` · direita: `4 frentes`
- H2: `UM PROJETO INTEIRO, DO FIGMA AO SERVIDOR.`
- Itens:
  1. **Desenvolvimento Full-stack** — Front-end em React e TypeScript, apps em React Native, APIs em Node.js, NestJS e Laravel, bancos MySQL e PostgreSQL. Do componente ao endpoint.
     tags: `React` `TypeScript` `React Native` `Node.js` `NestJS` `Laravel` `PostgreSQL`
  2. **UX/UI Design** — Pesquisa, jornada, wireframe e protótipo no Figma, com design system e componentes pensados para virar código sem retrabalho.
     tags: `Figma` `Design system` `Protótipo` `UX Research` `Framer`
  3. **IA & Automação** — Integração com APIs de LLMs (OpenAI, Claude e Gemini) e fluxos em n8n com webhooks para triagem de contatos e processos internos.
     tags: `OpenAI` `Claude` `Gemini` `n8n` `Webhooks`
  4. **SEO & Performance** — HTML semântico, dados estruturados, Core Web Vitals, DNS e SSL. Site rápido e que o buscador entende.
     tags: `SEO técnico` `JSON-LD` `Core Web Vitals` `DNS/SSL`

- Remodelagem (08/12): H2 em 3 linhas `UM PROJETO INTEIRO, / DO FIGMA / AO SERVIDOR.`; subtítulo `Do layout no Figma ao deploy: interface, API e banco.` (a frase do §2.1; o mockup não estava no projeto); selos `</>` · `◇` · `○—○` · `◔`.

### 2.5 Projetos `#projetos` (carrossel, remodelagem de 08/12)
- Rótulo: `[03] PROJETOS` · direita: `sem ordem de importância` · H2 `PROJETOS` + `(13)` (calculado)
- Filtros: `todos` · `landing-pages` · `institucionais` · `apps` (contagem calculada)
- Comando: `$ ls projetos/ → 03 vision2b` (acompanha o card atual)
- Setas (aria-label): `Projeto anterior` · `Próximo projeto` · contador `01 / 13`
- Card: `01 / Tipo · Categoria`, nome, resumo, tags, `> ver_projeto` · cursor-bolha: `arraste` / `ver ↗`
- Dica: `↔ role, arraste ou use ← →` · rodapé: `landing pages, institucionais e apps · capturas completas em cada case` · botão `Ver todos os projetos`

### 2.5.1 (antigo) Projetos `#projetos` (índice, substituído em 08/12)
- Rótulo: `[03] PROJETOS` · direita: `13 itens · sem ordem de importância`
- H2 (display-xl): `PROJETOS`
- Intro: `Landing pages, sites institucionais e apps. Cada um com a captura completa, a stack e o que eu fiz.`
- Comando acima da lista: `~/mario-otavio $ ls -la projetos/`
- Filtros: `Todos` · `Landing pages` · `Institucionais` · `Apps` (contagem calculada); anúncio: `8 projetos`
- Linha: `01` · nome · `Tipo · Categoria` · até 3 tags · `→`; app em andamento com `EM DESENVOLVIMENTO`
- Cursor: `ver projeto ↗`
- Fim: `Ver todos os projetos`

### 2.6 Stack aplicada `#stack`
- Rótulo: `[04] STACK` · direita: `clique para ver onde foi usada`
- H2: `ONDE CADA FERRAMENTA FOI USADA.`
- Áreas (abas): `Front-end` · `Back-end & APIs` · `Banco & Infra` · `Design` · `IA & Automação`
- Chip: `<tecnologia> <n>` (n = projetos que usam, calculado)
- Painel: título `Aplicada em`, lista de projetos (link) e de experiências (`Prime2B`, `MW Online`).
- Tecnologia sem projeto no portfólio (ex.: Laravel): painel diz `Usada em estudos e no trabalho. Ainda sem case publicado aqui.` [CONFIRMAR por tecnologia]. NestJS, React Native, Supabase/PostgreSQL, Python e FastAPI já contam pelo app Amparo.

### 2.7 Experiência `#experiencia` (claro)
- Rótulo: `[05] EXPERIÊNCIA` · direita: `2023 → hoje`
- H2: `TRAJETÓRIA.`
- Itens:
  - `mar/2025 — atual` · **Prime2B** · Web Designer & Desenvolvedor Front-End
    Wireframes, protótipos e design systems no Figma. Interfaces responsivas em HTML, CSS, JavaScript, TypeScript, React e GSAP. Prototipação rápida com IA (Cursor, Lovable, Bolt), integração com as APIs da OpenAI e do Claude e automações em n8n para triagem de contatos e fluxos internos.
  - `jun/2023 — fev/2025` · **MW Online** · Desenvolvedor WordPress
    Sites institucionais e landing pages em WordPress e Elementor, com customizações em HTML, CSS e PHP. SEO on-page, performance, hospedagem, DNS, SSL e segurança básica.
  - `cursando` · **UNIRP** · Bacharelado em Ciência da Computação
    TCC: Amparo, plataforma com IA para proteção de mulheres, apresentada no XXIII Congresso Científico da UNIRP.
  - `2026` · **Grupo de Embaixadores Estudantis Google** · Embaixador no campus
    Workshops de IA generativa e do ecossistema Google (Gemini).
- Selo do item atual (Prime2B): `atual`
- Certificações (título `Certificações`, lista mono compacta): `Fundamentos de Programação Web · Rocketseat` · `Intuitive Pixel · UX/UI Design` · `UX/UI na Área Z · imersão presencial` · `Do Figma ao Framer · workshop` · `DevArt · workshop` · `AI Experience Brasil 2026 · participação`
- Link: `Baixar CV completo (PDF)`

### 2.8 CTA final `#contato`
- Rótulo: `[06] CONTATO` · direita: `resposta pelo WhatsApp`
- H2 (display-xl): `VAMOS CONSTRUIR ALGO?`
- Texto: `Me conta o que você precisa: site, app, interface ou automação. Respondo pelo WhatsApp.`
- Botão: `Chamar no WhatsApp` (MSG.cta)
- Secundários: `mariootaviova@gmail.com` (copia ao clicar: `e-mail copiado ✓`) · `LinkedIn ↗` · `GitHub ↗`

### 2.9 Rodapé
- Colunas: **Navegação** (Início, Sobre, Serviços, Projetos, Contato) · **Projetos** (5 primeiros + "Todos") · **Contato** (WhatsApp, e-mail, LinkedIn, GitHub, Baixar CV)
- Linha mono: `© 2026 Mario Otavio · feito com React, GSAP e three.js · São José do Rio Preto, SP`
- Atalho: `aperte / para buscar`
- Marquee: `MARIO OTAVIO — ` repetido

## 3. `/projetos`
- Breadcrumb: `Início / Projetos`
- Rótulo: `[ PROJETOS ]` · direita: `13 itens`
- H1: `PROJETOS`
- Intro: `Tudo o que está aqui eu desenhei, desenvolvi ou os dois. Sites de clientes aparecem pelas capturas completas, sem link externo.`
- Filtros (com contagem calculada): `Todos` · `Landing pages` · `Institucionais` · `Apps`
- Estado vazio: `nenhum projeto nessa categoria ainda.`
- CTA no fim: o mesmo bloco 2.8.

## 4. Página do case `/projetos/:slug`

### 4.1 Rótulos fixos
- Breadcrumb: `Início / Projetos / <nome>`
- Metadados (mono): `TIPO` · `CATEGORIA` · `PAPEL` · `STACK` (sem ano)
- Botões: `Ver projeto completo` (âncora #visualizacao) · `Acessar site ↗` (**só** Amparo landing)
- Abas: `Visão geral` · `Desafio` · `O que eu fiz` · `Visualização` · `Ferramentas` · (`Resultado` se existir)
- Seções: `01 Visão geral` · `02 O desafio` · `03 O que eu fiz` · `04 Visualização` · `05 Ferramentas` · `06 Resultado`
- Viewer: `Desktop` · `Mobile` · `Tela cheia` · `Sair (Esc)`
- App: `Jornada` · `Telas por fluxo` · `Vídeo do protótipo`
- Selo: `EM DESENVOLVIMENTO · TCC 2026`
- **Nunca** citar a empresa (Prime2B, MW Online) nos cases nem nos cards de projeto. Empresas só aparecem na Experiência e no painel da Stack (decisão de 07/12).
- Nomes e marcas de **todos** os clientes podem aparecer (confirmado em 07/12).
- Fim: `Próximo projeto` · `Voltar para todos os projetos`
- CTA WhatsApp: `Quero algo parecido` (MSG.case(nome))

### 4.2 Dados por projeto (`projetos.ts`)
Campos: `slug, nome, tipo, categoria, papel, stack[], cor, resumo (1 linha), visaoGeral, desafio, oQueFiz, ferramentas[{nome, uso}], resultado?, status?, paginas[], link?`.
**Regra:** nada de métrica ou resultado que não seja verificável. Se `resultado` estiver vazio, a seção 06 não aparece.

| # | slug | nome | tipo | categoria | papel | stack | cor | resumo |
|---|---|---|---|---|---|---|---|---|
| 01 | `amparo-landing` | Amparo | Landing page | Projeto próprio · TCC | UX/UI + Front-end | React 19, TypeScript, Vite, Tailwind CSS, GSAP, Lenis, three.js, React Three Fiber, Netlify | `#954B6E` | Landing do app de proteção para mulheres, com esfera de partículas em three.js e calculadora que desbloqueia o app. |
| 02 | `amparo-app` | Amparo (app) | App | Projeto próprio · TCC | UX/UI + Full-stack | **[CONFIRMAR front-end: React Native + Expo ou web app]** · TypeScript, TanStack Query, Zustand, NestJS, Supabase (PostgreSQL), Python, FastAPI, scikit-learn, Figma | `#954B6E` | App de apoio a mulheres em situação de violência, com modo disfarce de calculadora, rede de guardiãs, SOS com localização e classificação de risco por IA. |
| 03 | `vision2b` | Vision2B | Landing page | Evento empresarial | UX/UI + Full-stack | three.js, Netlify Functions, Node.js, React 19, TypeScript, Vite, Tailwind CSS, GSAP | [PREENCHER cor da marca] | LP de evento com modelo 3D sob demanda e formulário de lead em Netlify Function. |
| 04 | `boi-delivery` | Boi Delivery | Landing page | Franquia | UX/UI + Front-end | HTML, CSS, JavaScript, jQuery (GTM e JSON-LD em Ferramentas) | [PREENCHER] | LP de franquia com lead pelo WhatsApp, LGPD (Consent Mode v2) e SEO para buscadores de IA. |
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
- **Amparo app** (`figma.com/design/uq8ZErrErmrt2lCfLPq6j3/App`, página "Telas do App"): fluxos `Acesso` (Login) · `Cadastro` (Dados pessoais → Telefone → E-mail → Senha → Permissões) · `Home` · `Rede de apoio` (Cadastrar rede) · `Modo disfarce`. Jornada sugerida: Login → Cadastro → Permissões → Home → Rede de apoio → Modo disfarce.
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
- **Amparo app** (conferido no repositório `ccriascco/projeto-amparo`, privado: **não linkar**): monorepo com app em React Native + Expo (expo-router, TanStack Query, Zustand, Reanimated), também publicado como web app na Netlify; backend em NestJS 12 com JWT, throttling, Helmet e bcrypt; Supabase (PostgreSQL com RLS e Storage privado); serviço de IA em Python com FastAPI e um modelo Random Forest (scikit-learn) que classifica o risco em baixo, médio ou alto. Decisões que valem o case: login disfarçado por uma calculadora funcional (código de 4 dígitos + "="), ícone do app que vira "Calc" com o disfarce ligado, evidências com hash SHA-256 e link de download de 5 minutos, SOS com uma emergência ativa por vez e acionamentos de até 30s tratados como engano, e-mails às guardiãs com o visual do Amparo. Status: em desenvolvimento (TCC 2026); WhatsApp e SMS ainda simulados, então não citar como funcionando.
- **Vision2B:** modelo 3D GLB (GLTFLoader + Meshopt) carregado sob demanda; vídeo de intro; Netlify Function em Node que envia o lead por e-mail (SMTP/Resend), com máscara de WhatsApp, UTMs e honeypot; assets otimizados com sharp, ffmpeg e gltf-transform; direção de arte com IA generativa.
- **Boi Delivery:** site estático em HTML, CSS e jQuery, com entradas por IntersectionObserver; lead enviado pelo WhatsApp + página de obrigado; Consent Mode v2 e banner de cookies (LGPD); GTM; páginas legais; JSON-LD, sitemap, robots e `llms.txt` para buscadores de IA; styleguide próprio; hospedagem Apache.

#### 4.3.1 Textos já no site (08/12, escritos só com os fatos acima; **revisar**)
Desafio: **TODO** nos quatro (não há fato no handoff para o problema de cada um).

- **Amparo landing**
  - Visão geral: Landing do Amparo, o app de proteção para mulheres do meu TCC. A página apresenta o projeto e dá acesso ao app por uma calculadora que funciona de verdade, o mesmo disfarce usado dentro dele.
  - O que eu fiz: Esfera de partículas em three.js com React Three Fiber, carregada sob demanda para não pesar a abertura. · Calculadora funcional que desbloqueia o app com o código. · Rolagem suave com Lenis e animações com GSAP. · Publicação na Netlify, em lp.amparo-sos.com.br.
  - Ferramentas: three.js + R3F — esfera de partículas, carregada sob demanda · GSAP + Lenis — animações e rolagem suave · React 19 + Vite — base da página, em TypeScript · Tailwind CSS — estilos · Netlify — publicação
  - Resultado: No ar em lp.amparo-sos.com.br e apresentada no XXIII Congresso Científico da UNIRP.
- **Amparo app**
  - Visão geral: App de apoio a mulheres em situação de violência, em desenvolvimento como TCC 2026: modo disfarce de calculadora, rede de guardiãs, SOS com localização e classificação de risco por IA.
  - O que eu fiz: Login disfarçado por uma calculadora funcional (código de 4 dígitos + "="); com o disfarce ligado, o ícone do app vira "Calc". · Evidências com hash SHA-256 e link de download que expira em 5 minutos. · SOS com uma emergência ativa por vez; acionamentos de até 30s são tratados como engano. · Classificação de risco em baixo, médio ou alto por um modelo Random Forest (scikit-learn) servido em FastAPI.
  - Ferramentas: NestJS — API com JWT, throttling, Helmet e bcrypt · Supabase — PostgreSQL com RLS e Storage privado · Python + FastAPI — serviço de IA que classifica o risco · scikit-learn — modelo Random Forest · Figma — telas e fluxos do app
- **Vision2B**
  - Visão geral: Landing page do Vision2B, um evento empresarial. A página apresenta o evento com um modelo 3D e capta os interessados por um formulário de lead.
  - O que eu fiz: Modelo 3D em GLB (GLTFLoader + Meshopt) carregado sob demanda, e vídeo de intro. · Netlify Function em Node que envia o lead por e-mail (SMTP/Resend), com máscara de WhatsApp, UTMs e honeypot. · Imagens, vídeo e modelo 3D otimizados com sharp, ffmpeg e gltf-transform. · Direção de arte com IA generativa.
  - Ferramentas: three.js — modelo 3D carregado sob demanda · Netlify Functions + Node.js — envio do lead por e-mail · sharp, ffmpeg, gltf-transform — otimização de imagens, vídeo e 3D · React 19 + Vite — base da página, em TypeScript
- **Boi Delivery**
  - Visão geral: Landing page de franquia da Boi Delivery: apresenta o negócio e leva o interessado direto para o WhatsApp.
  - O que eu fiz: Site estático em HTML, CSS e jQuery, com entradas por IntersectionObserver. · Lead enviado pelo WhatsApp, com página de obrigado. · Consent Mode v2, banner de cookies (LGPD), GTM e páginas legais. · JSON-LD, sitemap, robots e llms.txt para buscadores de IA; styleguide próprio; hospedagem Apache.
  - Ferramentas: jQuery — interações e entradas no scroll · GTM — tags e Consent Mode v2 · JSON-LD — dados estruturados para buscadores
- **Demais 9 projetos:** **TODO** em todas as seções (sem fatos no handoff).

### 4.4 Alt das capturas
`Página <inicial|Sobre|…> do site <nome>, <categoria em minúscula>` na primeira fatia; demais fatias `alt=""`.

## 5. 404
```
$ cd <rota digitada>
bash: cd: <rota digitada>: rota não encontrada
```
- H1: `404`
- Texto: `Essa página não existe, ou mudou de lugar.`
- Botões: `Voltar para o início` · `Ver projetos` · dica mono: `ou aperte / para buscar`

## 6. SEO (metadados)
| Página | `<title>` | description |
|---|---|---|
| `/` | `Mario Otavio · Desenvolvedor Full-stack & UX/UI Designer` | `Portfólio de Mario Otavio, desenvolvedor full-stack e UX/UI designer em São José do Rio Preto. Sites, landing pages e apps do Figma ao deploy.` |
| `/projetos` | `Projetos · Mario Otavio` | `Landing pages, sites institucionais e apps desenvolvidos por Mario Otavio, com capturas completas e a stack de cada projeto.` |
| `/projetos/:slug` | `<nome> · <tipo> · Mario Otavio` | `<resumo>` (≤ 155 caracteres) |
| 404 | `Página não encontrada · Mario Otavio` | — (`noindex`) |

JSON-LD: `Person` na home (`name`, `jobTitle`, `address` São José do Rio Preto/SP, `alumniOf` UNIRP, `worksFor` Prime2B, `sameAs` LinkedIn e GitHub) e `CreativeWork` em cada case (`name`, `description`, `creator`, `image`).
