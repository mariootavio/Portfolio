# Handoff: Portfólio do Mario (aprendizados da landing do Amparo)

> Cole este arquivo no início do novo chat (e depois salve na raiz do projeto como `CONTEXTO.md`).
> Ele resume tudo o que funcionou na landing page do Amparo para reaproveitar no portfólio.

---

## 1. Quem sou e o que quero

- **Mario Otavio Viudes Alves**, estudante de Ciência da Computação (UNIRP, EAD, 8º período em 2026).
- Projeto anterior: **Amparo**, TCC de uma plataforma com IA para proteção de mulheres. Tem app (web app) e landing page, publicada na Netlify em `lp.amparo-sos.com.br`.
- **Objetivo agora:** um site portfólio pessoal, **mais objetivo** que a landing do Amparo, com a mesma stack e a mesma hospedagem.
- **O que muda:** identidade visual (nova paleta, tipografia e "logo", que hoje não existe), tom de voz e quantidade de conteúdo.
- **Posicionamento:** **Desenvolvedor Full-stack & UX/UI Designer** (o foco é full-stack, não só front-end/mobile), com IA & automação e SEO & performance como frentes complementares. O CV diz "Desenvolvedor Web, UX/UI Designer & Soluções com IA"; detalhes na seção 7.1.
- **Proposta:** um site com pegada **tecnológica, meio hacker**, no mesmo nível de acabamento do Amparo, mas com outra proposta. Ele **não pode ter cara de site feito por IA**.
- **Foco:** me apresentar, mostrar minhas especificações e meus projetos. Cada seção tem um propósito claro, sem seções de enchimento, mas também sem ser um site minúsculo (ver a estrutura na seção 7).
- **O que eu vou enviar no novo chat:**
  - meu currículo (fonte para bio, experiência, formação e skills);
  - referências visuais novas, do nicho de portfólio;
  - fotos minhas e a paleta de cores;
  - os projetos exportados do Figma e as telas atualizadas do app Amparo;
  - o código final da landing do Amparo, para reaproveitar a base técnica: **https://github.com/ccriascco/lp-amparo**.
- **Os 5 sites de referência do Amparo continuam valendo, mas só para as animações:** gaianutri.app, gardance.framer.website, eduzz.framer.website, nextpay.framer.website e yurifitpay.framer.website.

---

## 2. Stack (conferida no repositório `ccriascco/lp-amparo`)

| Camada | Ferramenta (versão usada no Amparo) |
|---|---|
| Build | **Vite 8** + `@vitejs/plugin-react` (template `react-ts`) |
| Base | **React 19** + **TypeScript 7** (front-end puro: não há backend Node; o Node 22 é só o ambiente de build) |
| Estilo | **Tailwind CSS 4.3** via `@tailwindcss/vite` (tokens em `@theme` no `index.css`) + `clsx` |
| Animação | **GSAP 3.15** + `@gsap/react` (`useGSAP`), com os plugins **ScrollTrigger, SplitText, DrawSVGPlugin e MotionPathPlugin**, todos gratuitos desde a 3.13. Para o portfólio, somar o **ScrambleTextPlugin** |
| Scroll suave | **Lenis 1.3** no ticker do GSAP (`src/lib/gsap.ts`) |
| 3D | **three 0.187 + @react-three/fiber 9**, com o componente carregado por `React.lazy` (`AiSphere`) |
| Ícones | `lucide-react` |
| Fontes | `@fontsource/*` (self-hosted, sem Google Fonts) |
| Imagens | `sharp` + script `npm run images` (gera WebP e tamanhos responsivos, favicons) |
| Qualidade | `oxlint` (lint), Prettier + `prettier-plugin-tailwindcss`, `playwright-core` para scripts de checagem (grid, scroll, performance) |
| Deploy | **Netlify**: `npm run build` (`tsc -b && vite build`), publish `dist`, `NODE_VERSION = 22`, cache imutável em `/assets/*` e de 7 dias em `/images/*` |
| Ambiente | variáveis `VITE_*`; só o `.env.example` é versionado |

**Reaproveitar do repositório do Amparo** (copiar e adaptar, não reescrever):
- `src/lib/gsap.ts`: registro de plugins, `MQ` do `matchMedia`, Lenis + ticker e `scrollToHash` com foco acessível;
- `src/lib/appear.ts`: sistema de `data-appear`, `data-appear-stagger` e `data-words` (blur reveal);
- `src/lib/useReducedMotion.ts`;
- `scripts/process-images.mjs` e `scripts/check-grid.mjs`;
- `netlify.toml`, `.oxlintrc.json`, `.prettierrc.json`, `tsconfig*`;
- o padrão de `React.lazy` para o 3D e para páginas pesadas.

**Skills que estavam instaladas no Amparo** (`skills-lock.json`): frontend-design, design-taste-frontend, web-design-guidelines, copywriting, ui-taste, ios-design e remotion-best-practices. Para o portfólio, somar a **seo-audit**. As pastas das skills ficam fora do git, e o `skills-lock.json` é versionado.

---

## 3. Kit de arquivos que funcionou (recriar no portfólio)

```
/portfolio
  CLAUDE.md        → regras para o Claude Code (stack, rotina, proibições). Começa com "Leia o PROGRESSO.md antes de tudo".
  DESIGN.md        → identidade: cores, tipografia, raios, sombras, espaçamento, grid, padrões de movimento.
  COPY.md          → TODOS os textos, com um mapa de seções e âncoras. É a fonte da verdade (o copy.ts espelha esse arquivo).
  PROGRESSO.md     → o que está pronto, o que falta e as decisões tomadas (handoff entre PCs e entre sessões).
  assets/
    brand/         → logo/monograma, favicon
    fotos/         → minhas fotos tratadas
    projetos/      → uma pasta por projeto, com as exportações do Figma
    referencias/   → prints de referência + LEIA-ME.md dizendo o que pegar de cada um
```

**Fluxo entre PCs:** commit e push → no outro PC, `git pull`, `npm install`, criar o `.env` → abrir o Claude Code ("leia o PROGRESSO.md").

---

## 4. Skills do Claude Code (instalar no projeto)

```bash
npx skills add https://github.com/anthropics/skills --skill frontend-design
npx skills add https://github.com/vercel-labs/agent-skills --skill web-design-guidelines
npx skills add https://github.com/coreyhaines31/marketingskills --skill seo-audit
```

| Skill | Para quê |
|---|---|
| `frontend-design` | direção visual, composição e hierarquia de cada seção |
| `web-design-guidelines` | revisão de acessibilidade, UX e boas práticas de interface |
| `seo-audit` | auditoria de SEO técnico e on-page (metadados, estrutura, indexação, performance) |
| `design-taste-frontend` | acabamento, se já estiver instalada da época do Amparo |

## 4.1 Rotina obrigatória por seção (5 passos)

1. **Planejar** com a skill `frontend-design` (direção, hierarquia, composição).
2. **Construir** com o acabamento da skill `design-taste-frontend`.
3. **Animar** comparando lado a lado com a referência (estrutura e tempo de movimento).
4. **Revisar** no navegador, no **desktop (1920, 1500, 1440 e 1280) e no mobile (390)**: layout, grid, quebras de texto e animações. **Não é preciso salvar screenshots.**
5. **Checar** com a skill `web-design-guidelines` (acessibilidade, contraste, foco, semântica) e com a `seo-audit` → commit, push e atualizar o PROGRESSO.md.

**Como trabalhamos:** um prompt por seção. Eu colo no Claude Code, mando prints no chat quando quiser ajustar algo e recebo o prompt de ajuste. Os prompts finais sempre **consolidam todos os ajustes** (não ficam remendos espalhados).

---

## 5. Padrões técnicos que deram certo

> **As animações NÃO precisam ser as mesmas do Amparo.** O que se mantém é o *jeito* de fazer: three.js/R3F, GSAP, ScrollTrigger, SplitText, Lenis, com o mesmo nível de fluidez. Os efeitos em si devem ser novos, combinando com a proposta tech/hacker (ver seção 7).

- **Lenis + GSAP:** `lenis.on('scroll', ScrollTrigger.update)`, `gsap.ticker.add(t => lenis.raf(t*1000))`, `gsap.ticker.lagSmoothing(0)`.
- **`useGSAP` com `scope`** em cada seção (o cleanup é automático).
- **`gsap.matchMedia()`** para separar desktop e mobile e para `prefers-reduced-motion` (nesse caso, tudo estático e visível).
- **`overflow: clip`** em vez de `hidden` nos shells, senão o `position: sticky` quebra.
- **Imagens:** `<picture>` com uma versão mobile própria (`max-width: 767px`), WebP/AVIF, `loading="lazy"` fora da primeira dobra e `width`/`height` definidos (sem CLS).
- **Loops só quando visíveis:** ScrollTrigger `onToggle` → play/pause de cada timeline.
- **Animar apenas** `transform`, `opacity` e `strokeDashoffset`; `will-change` só durante a animação.

### Padrões de movimento usados (reaproveitáveis)

| Padrão | Uso |
|---|---|
| Preloader | logo + contador grande 0→100 no canto + saída com fade (manter curto, < 1,5s) |
| Header pill | o header compacta em uma pílula de vidro (~920px) ao rolar e continua visível |
| Texto saindo do blur | H2 palavra por palavra (SplitText, y + blur → 0) |
| Appear em stagger | cartões e itens entram em sequência (y 24, blur 6px) |
| Sticky stage | seção presa com etapas trocando no scroll + barras de progresso (estilo Gardance) |
| Parallax de imagem | scale 1.1→1 com scrub + y leve |
| Ilustrações-UI animadas | mini-interfaces em camadas com timelines em loop (look "fintech") |
| Marquee infinito | duas cópias + `xPercent 0 → -50`, repeat -1, pausa fora da tela |
| Botão magnético | deslocamento máximo de 8px, desligado no mobile e em reduced motion |
| Rodapé de vidro sobre foto | um bloco com foto de fundo: CTA em cima e cartão com `backdrop-filter` embaixo |
| FAQ em chat | accordion acessível desenhado como balões, com "digitando…" antes da resposta |

---

## 6. Minhas preferências (aprendidas no Amparo)

- Siga as **referências com fidelidade na estrutura e no movimento**, mas **sem copiar** código, texto ou imagens, e **sem mudar a identidade** (cores e fontes só do design system).
- Nada de site "branco demais" ou vazio: use fundos alternados, shells coloridos e manchas e gradientes suaves. Mas também **sem excesso de conteúdo**: enxuto e objetivo.
- Raios **menos arredondados** (20/16/12px). Nada de topos em arco ou pílula exagerados em cartões grandes.
- Fotos com **cores naturais**, sem filtros coloridos por cima quando eu pedir foto natural.
- Ilustrações **premium e animadas** (mini-UI em camadas), não clip-art, ícones soltos nem 3D genérico.
- **Nada de depoimentos ou prova social falsos.** Nada de imitar marcas reais.
- **Sem ferramentas pagas.** Imagens geradas no ChatGPT, com prompts que já prevejam faixas escuras ou limpas onde vai texto, mais versões desktop (3:2) e mobile (2:3).
- **Grid (novo para o portfólio):**
  - viewport **≥ 1500px** → container de **1440px**;
  - viewport **abaixo de 1500px** → container de **1280px** (max-width 1280 + padding lateral de 32px, encolhendo naturalmente em telas menores);
  - **mobile** → fluido, com padding lateral de 20px.
  - Defina isso como token no Tailwind (breakpoint próprio `min-width: 1500px`) e use o mesmo container em TODAS as seções.
- Prompts e conversas **em português**.

---

## 7. O portfólio: decisões e recomendações iniciais

### Projetos e links
- **Amparo, landing page:** o único com link ao vivo (`lp.amparo-sos.com.br`).
- **Amparo, app:** case com as telas atualizadas (exportadas do Figma). Sem link público, porque o app é real e sensível; só imagens e vídeo curto.
- **Sites feitos na agência: sem link externo.** Foram feitos sob contrato e alguns já saíram do ar (ex.: Diih Studio). Todos são apresentados **completos pelas capturas do Figma**, na visualização full width. Não usar selo "no ar" nem "fora do ar": o site não expõe o status do cliente.
- **Único link externo:** a landing do Amparo (projeto próprio), com "Ver site ↗".
- Para **trabalhos de cliente**, confirmar se o contrato com a agência permite mostrar o trabalho e o nome do cliente (se não permitir, anonimizar o nome e a marca). Não inventar métricas nem resultados. Na página do case, é possível indicar "Projeto desenvolvido na Prime2B" ou "na MW Online", se fizer sentido.

### Lista de projetos e stacks
| Projeto | Tipo | Stack |
|---|---|---|
| Cardio Dherma | Institucional / LP (conforme o Figma) | WordPress, HTML, CSS, JavaScript, GSAP |
| Mportes | Institucional / LP | WordPress, HTML, CSS, JavaScript, GSAP |
| Allentare | Institucional / LP | WordPress, HTML, CSS, JavaScript, GSAP |
| Diih Studio | Institucional / LP | WordPress, HTML, CSS, JavaScript, GSAP |
| Play Laser | Institucional / LP | WordPress, HTML, CSS, JavaScript, GSAP |
| Evento Vision2B | LP de evento | React 19, TypeScript, Vite 8, Tailwind CSS 4, GSAP (ScrollTrigger, SplitText), **three.js** (modelo 3D GLB com GLTFLoader + Meshopt, carregado sob demanda), vídeo de intro, **Netlify Functions em Node** (formulário de lead com envio de e-mail via SMTP/Resend, máscara de WhatsApp, UTMs e honeypot), otimização de assets com sharp, ffmpeg e gltf-transform · fotos e vídeos gerados com IA |
| Franquia Boi Delivery | LP de franquia | **Site estático: HTML, CSS e JavaScript (jQuery)**, animações de entrada com IntersectionObserver (sem GSAP), formulário que envia o lead pelo WhatsApp, página de obrigado, Consent Mode v2 + banner de cookies (LGPD), Google Tag Manager, páginas legais, SEO técnico (JSON-LD, sitemap, robots, `llms.txt` para buscadores de IA), design system próprio (styleguide) · hospedagem Apache (`.htaccess`), não Netlify · imagens geradas com IA |
| Amparo (landing) | LP · projeto próprio/TCC | React 19, TypeScript, Vite 8, Tailwind CSS 4, GSAP 3.15 (ScrollTrigger, SplitText, DrawSVG, MotionPath), Lenis, three.js + React Three Fiber, Netlify · fotos geradas com IA · **link: lp.amparo-sos.com.br** |
| Amparo (app) | App · TCC | telas do Figma (em finalização) |
| Lava Jato Carlinhos | App | telas do Figma (finalizado) |

> O tipo exato (LP ou Institucional), a categoria e o papel de cada um estão no nome e nas informações do Figma. As stacks do Amparo, do Vision2B e do Boi Delivery foram **conferidas no código**. Os sites em WordPress foram informados pelo Mario. Bons pontos para destacar nos cases: o 3D e a Netlify Function do Vision2B, e o SEO para IA (`llms.txt`) e a LGPD do Boi Delivery.
> A geração de fotos e vídeos com IA pode aparecer no case como parte do processo ("direção de arte com IA generativa"), o que conversa com a frente "Soluções com IA".


### 7.1 Dados do currículo (fonte para o COPY.md)
- **Nome completo:** Mário Otávio Viudes Alves. No site, a assinatura é "Mario Otavio" (confirmar se vai com ou sem acento).
- **Título:** Desenvolvedor Web, UX/UI Designer & Soluções com IA.
- **Local:** São José do Rio Preto, SP.
- **Contatos:** WhatsApp (17) 98816-0500 · mariootaviova@gmail.com · linkedin.com/in/mario-otavio · github.com/mariootavio.
- **CTAs:** **todos os CTAs do site levam para o WhatsApp**: `https://wa.me/5517988160500?text=<mensagem pronta, URL-encoded>`, abrindo em nova aba. A mensagem muda conforme o contexto (ex.: hero: "Olá, Mario! Vi seu portfólio e quero conversar sobre um projeto."; página de case: "…vi o projeto <nome>…"). E-mail, LinkedIn e GitHub aparecem só como links secundários no contato e no rodapé. Centralizar o número e as mensagens em um `config.ts`.
- **Resumo:** estudante de Ciência da Computação na UNIRP, **há 4 anos na área de tecnologia**, com foco em desenvolvimento web, mobile e UX/UI. Une design funcional e implementação técnica: interfaces modernas, responsivas e centradas no usuário.
- **Objetivo:** atuar como Desenvolvedor Full-Stack/Front-End, UX/UI Designer ou em projetos que unam software e IA, do planejamento visual e da UX até a implementação e a automação.

**Stack (agrupada como no CV):**

| Área | Tecnologias |
|---|---|
| Linguagens & Frameworks | JavaScript (ES6+), TypeScript, React, React Native, Node.js, NestJS, PHP, Laravel (MVC), HTML5 semântico, CSS3 |
| Front-end & Estilização | Tailwind CSS, Flexbox, CSS Grid, design responsivo, GSAP, APIs RESTful |
| UX/UI Design | Figma (Auto Layout, componentes, variáveis, protótipos, design system), Framer, wireframes, UX Research, jornada do usuário, Design Thinking, testes de usabilidade |
| IA & Automação | APIs de LLMs (OpenAI, Claude, Gemini), agentes e fluxos com n8n e webhooks, prototipação com Lovable, Bolt e Cursor |
| Bancos, CMS & Infra | MySQL, PostgreSQL, WordPress (Elementor), Git/GitHub, DNS, SSL, SEO técnico, performance |

> No site, acrescentar three.js/R3F e Lenis à stack, porque o próprio portfólio é a prova.

**Experiência:**
- **Prime2B · Web Designer & Desenvolvedor Front-End · mar/2025 – atual (trabalho atual):** wireframes, protótipos e design systems no Figma; interfaces responsivas com HTML, CSS, JS, TS, React e GSAP; prototipação rápida com IA (Cursor, Lovable, Bolt); integração de APIs de IA (OpenAI, Claude) e automações n8n para triagem de contatos e fluxos internos.
- **MW Online · Desenvolvedor WordPress · jun/2023 – fev/2025:** sites institucionais e landing pages em WordPress/Elementor; customizações com HTML, CSS e PHP; SEO on-page e performance; hospedagem, DNS, SSL e segurança básica.

**Formação:** Bacharelado em Ciência da Computação (cursando) na UNIRP · Ensino Médio no Colégio Agostiniano São José.

**Certificações e reconhecimentos:**
- **Grupo de Embaixadores Estudantis Google (2026):** representante oficial no campus, liderando workshops de IA generativa e do ecossistema Google (Gemini). **É o destaque mais forte; merece aparecer na seção Sobre.**
- Fundamentos de Programação Web (Rocketseat) · Intuitive Pixel (UX/UI Design) · UX/UI na Área Z (imersão presencial) · Workshop do Figma ao Framer · Workshop DevArt · AI Experience Brasil 2026 (participação).
- Do contexto do TCC: apresentação do Amparo no XXIII Congresso Científico da UNIRP.

**Idiomas:** português nativo; inglês intermediário (leitura e escrita técnica fluentes, conversação em desenvolvimento).

**Ajustes na estrutura a partir do CV:**
- A seção **"O que eu faço"** tem **4 frentes, com o full-stack em primeiro**: Desenvolvimento Full-stack (front-end, mobile, APIs, back-end e banco) · UX/UI Design · IA & Automação · SEO & Performance.
- **Provas reais de full-stack para usar no conteúdo:** Node.js/NestJS, PHP/Laravel, MySQL/PostgreSQL e APIs REST (CV); o app Amparo com banco de dados e IA, hospedado via Cloudflare Tunnel; a Netlify Function de lead com e-mail do Vision2B; DNS, SSL e hospedagem (MW Online).
- "Soluções com IA" é uma **competência** que aparece no conteúdo. A regra de "não ter cara de site feito por IA" continua valendo só para o **visual**.
- Os números da seção Sobre podem vir do CV, porque são reais: "4 anos em tecnologia", "2 empresas desde 2023", a quantidade de projetos no Figma e "Embaixador Google 2026".

### Fonte dos projetos (Figma)
- Arquivo: **https://www.figma.com/design/byk8ROGILfNjWthvYkU9LL/Projetos?node-id=85-4016**
- Todos os projetos estão lá, capturados com o plugin. O app Amparo (com as telas atualizadas) e a landing do Amparo também entram.
- **Nenhum projeto é mais importante que outro:** todos ganham o mesmo peso na lista (sem "destaque" e sem hierarquia de tamanho).
- O Figma está conectado ao Claude por MCP: no novo chat, o Claude pode ler os frames e exportar as imagens direto do arquivo.

### Projetos do tipo aplicativo
- **App Amparo:** as telas no Figma **ainda não estão 100% finalizadas**.
  - Pasta do Figma com o app e todas as informações: https://www.figma.com/files/team/1276519839544124984/folder/629795504?fuid=1276519834658363580
  - Esse link é de uma **pasta**, e as ferramentas do Figma leem **arquivos**. Se o Claude não conseguir abrir, enviar o link do arquivo de design do app (formato `figma.com/design/...`).
- **App Lava Jato Carlinhos:** finalizado.
  - Figma: https://www.figma.com/design/LQ4b9oAoLUcHCUiNwg57Lg/Lava-Jato-Carlinhos?node-id=0-1
- **Decisão: não usar PDF nem link do Figma.** Os apps são apresentados **dentro da página do projeto**, com três recursos:
  1. **Jornada em scroll (principal):** um celular sticky no centro, e as telas trocam conforme a pessoa rola, acompanhadas de um texto curto por etapa (ex.: Abrir o app → Cadastro → Home → Ação principal → Confirmação). Mesmo padrão "sticky stage" da landing do Amparo, com barra de progresso.
  2. **Galeria por fluxo:** todas as telas finalizadas, agrupadas por fluxo (Onboarding, Home, Funcionalidade X…), em grade de celulares. Clicar abre a tela em tela cheia (lightbox com setas e ESC).
  3. **Vídeo curto (opcional):** gravação do protótipo do Figma rodando (MP4/WebM, mudo, em loop, 15–30s) dentro de um mockup de celular. Mostra a interação sem expor o Figma.
- PDF só como extra opcional ("Baixar apresentação"), nunca como forma principal: é pesado, ruim no mobile e invisível para o SEO.
- **Amparo com telas incompletas:** mostrar **só os fluxos finalizados** (de 6 a 10 telas bem acabadas valem mais que muitas pela metade). O status fica `EM DESENVOLVIMENTO · TCC 2026`, e o case inclui o link da landing (que está no ar). Quando as telas forem finalizadas, basta trocar os assets.

### Página de cada projeto (a partir da análise das referências)
O que observei nas referências:
- **thaynarossoni.com:** os cases de app (ex.: Banco Pernambucanas) têm categoria, ano, cliente, papel e duração no topo, abas de âncora (Visão geral, Desafio, Processo, Solução, Resultado) e as telas como sequências de fluxo.
- **digitaldynamus.com.br:** breadcrumb, seções numeradas 01–06, botões "Acessar o site ↗" e "Ver o projeto", **screenshot de página inteira com rolagem ao passar o mouse** e "Veja também" no fim.
- **mourabuild.dev:** a categoria aparece como "Tipo · Categoria", com seções 01 O desafio, 02 O que construí, 03 Por dentro e 04 Ferramentas, e o bloco "Próximo projeto" no fim.
- **vsmacedodev.com:** a lista de projetos é filtrada por categoria, com contagem (Produtos, Landing pages).

**Estrutura proposta** (rota `/projetos/<slug>`):
1. Breadcrumb: Início / Projetos / Nome.
2. **Hero do case:**
   - categoria e tipo (ex.: `App mobile · UX/UI + Front-end`), título e resumo de 1 linha;
   - grade de metadados em fonte mono: **Tipo · Categoria · Papel · Stack** (sem ano). Status só nos apps em andamento (`EM DESENVOLVIMENTO`);
   - botões "Ver projeto completo" (âncora para a visualização) e "Acessar site ↗" (só na landing do Amparo);
   - imagem de capa (mockup).
3. **Abas de âncora sticky:** Visão geral · Desafio · Solução · Visualização · Ferramentas.
4. **01 Visão geral:** contexto e objetivo.
5. **02 O desafio:** o problema.
6. **03 O que eu fiz:** a solução e as decisões de UX/UI e de código.
7. **04 Visualização:**
   - **sites:** página inteira em full width, com toggle Desktop/Mobile e abas por página (detalhes abaixo);
   - **apps:** jornada em scroll, galeria por fluxo e vídeo.
8. **05 Ferramentas:** a stack com uma linha explicando o uso de cada uma.
9. **06 Resultado:** só se for real (entregue, publicado, apresentado no congresso etc.). Se não houver, a seção não aparece.
10. **Próximo projeto:** card grande com hover, mais "Voltar para todos os projetos".

**Lista de projetos:**
- Home: grade com todos os projetos com o mesmo peso, mais "Ver todos".
- Página `/projetos`: filtro por categoria com contagem (Todos, Sites & Landing pages, Apps, UX/UI…). Cada card mostra capa, número (`01 /`), tipo e categoria, título, descrição de 1 linha, tags de stack e status. **Sem ano.**

### Visualização completa de cada projeto (sites, requisito)
- Cada projeto deve poder ser **visto inteiro dentro do portfólio**, **sem link externo, sem embed e sem protótipo do Figma**. Só os assets exportados.
- A visualização é **full width**: a página do projeto aparece em largura total, rolando como se fosse o site real. Referência de comportamento: https://moura-portfolio-luismoura3002-4848s-projects.vercel.app/
- Sugestão de implementação:
  - rota `/projetos/<slug>` com um cabeçalho curto (nome, tipo, categoria, papel e stack; sem ano e sem status de no ar ou fora do ar);
  - logo abaixo, a página do projeto em largura total, como imagem longa;
  - toggle **Desktop / Mobile**; no mobile, o frame de 390px fica centralizado;
  - abas por página do projeto, se houver mais de uma (Home, Sobre, Contato…);
  - **Institucionais:** mostrar a Home e mais 2–3 páginas internas que tenham layout diferente (ex.: Sobre, Serviços/Produto, Contato). Páginas que repetem o mesmo template não entram. **LPs:** só a página única.
  - barra de progresso de leitura, botão "próximo projeto" no fim e ESC/voltar para sair;
  - link "Ver site ↗" só na landing do Amparo; os demais são vistos só pela visualização.
- Performance: páginas longas exportadas em **fatias de cerca de 2000px de altura** (WebP), com lazy loading por fatia, `width`/`height` definidos e `srcset` 1x/2x. Assim a página não trava nem pesa.

### Exportação do Figma
- Frames em **WebP, 2x**, largura de 1440 para desktop e 390 para mobile.
- Páginas longas: exportar a página inteira e mostrar dentro de um **mockup de navegador com scroll interno** (ou um vídeo curto em MP4/WebM de 6–10s, mudo, em loop, gravado do protótipo).
- Nomenclatura: `assets/projetos/<slug>/capa.webp`, `desktop-01.webp`, `mobile-01.webp`…

### Estrutura e design: proposta v1 (validar no início do novo chat)

**Conceito: "terminal editorial".** Base preta com tipografia gigante (editorial) e uma camada fina de interface técnica (grade visível, rótulos em mono, colchetes, cursor, `Ctrl K`). Junta a força visual do "3D Jack", a organização de produto do Nasck e a pegada hacker, num site de **dev full-stack** e não de designer.

**Tipografia (sugestão, gratuita e self-hosted):**
- **Display:** *Archivo* variável, com eixo de largura: condensada e pesada para os títulos gigantes (MARIO OTAVIO, PROJETOS, nome do case);
- **Texto:** *Geist* (sans neutra, ótima leitura);
- **Mono:** *Geist Mono* ou *JetBrains Mono* para rótulos, números `[01]`, tags de stack, comandos e breadcrumb.

**Sistema visual:**
- **Grid de 12 colunas** com linhas verticais finíssimas visíveis no fundo escuro (`linha-escura`), e rótulos em mono nas bordas de cada seção: `[01] SOBRE · 0x01`.
- **Azul só como sinal:** cursor, seleção de texto, foco, barra de progresso, destaques de palavras e hover. Nunca como fundo grande.
- **Imagens com "colchetes" nos cantos** (`⌜ ⌟`), como uma câmera ou mira de interface, e legenda em mono.
- **Seções claras** (gelo `#F4F5F7`) com **topo arredondado (40–60px) sobrepondo** a seção escura anterior, ritmo vindo do "3D Jack".
- **Raios:** 12/16/20px nos componentes, e 40px+ só nas viradas de seção.

**Assinatura de movimento (GSAP + ScrollTrigger + Lenis):**
- preloader "boot": linhas de log em mono e o nome sendo montado por **ScrambleText**;
- títulos gigantes entram por máscara (linha por linha) e os rótulos em mono embaralham no hover;
- foto do hero com efeito **magnético** (desktop);
- marquee de projetos em 2 linhas **ligado ao scroll**;
- bio revelada **letra por letra** no scroll;
- **cards de projeto empilhados** (pin + scale);
- **cursor customizado** com rótulo ("ver projeto") sobre os cards;
- three.js: **um** elemento próprio e discreto (ex.: campo de partículas/pontos em dithering azul que reage ao mouse, atrás do nome ou no CTA final), carregado com lazy e pausado fora da tela.

**Navegação:** header em pílula no topo (logo MO, links, botão `Ctrl K`, CTA WhatsApp em azul), que compacta no scroll (padrão do Amparo). **Sem sidebar fixa**, para o nome gigante ocupar a largura inteira. A **command palette `Ctrl K`** busca projetos, tecnologias e ações (Abrir WhatsApp, Baixar CV, Copiar e-mail).

**Páginas:** `/` (home) · `/projetos` (lista com filtros LP · Institucional · App) · `/projetos/<slug>` (case) · 404 em estilo terminal. Todas pré-renderizadas.

**Home, seção por seção** (E = escura, C = clara):
0. **Preloader boot** (E, < 1,5s).
1. **Hero** (E):
   - **"MARIO OTAVIO" gigante**, foto recortada e magnética, e a função "**Desenvolvedor Full-stack & UX/UI Designer**";
   - uma frase ("Do layout no Figma ao deploy: interface, API e banco");
   - CTA WhatsApp + "Ver projetos" + "Baixar CV".
2. **Marquee de projetos** (E): 2 linhas de capturas dos sites do Figma, em sentidos opostos com o scroll. Abaixo, uma faixa fina de stack em mono.
3. **Sobre / `whoami`** (E): bio do CV revelada letra por letra, e ao lado uma "ficha técnica" em mono (local, formação UNIRP, 4 anos na área, Embaixador Google 2026, idiomas).
4. **O que eu faço** (C, topo arredondado): lista numerada com números gigantes:
   - 01 **Desenvolvimento Full-stack**;
   - 02 **UX/UI Design**;
   - 03 **IA & Automação**;
   - 04 **SEO & Performance**.
5. **Projetos** (E, topo arredondado): cards empilhados com capas do Figma, tipo, categoria e stack, mais "Ver todos os projetos".
6. **Stack "aplicada em"** (E): chips por área (Front-end · Back-end & APIs · Banco & Infra · Design · IA), cada um com o número de projetos; ao clicar, mostra onde foi usado.
7. **Experiência** (C): timeline com Prime2B (mar/2025–atual), MW Online (jun/2023–fev/2025), UNIRP (Ciência da Computação) e Embaixador Google 2026, mais um link para o CV.
8. **CTA final** (E): frase gigante ("VAMOS CONSTRUIR ALGO?") + botão WhatsApp + partículas three.js.
9. **Rodapé** (E): links, ©, "built with React · GSAP · three.js" e o nome "MARIO OTAVIO" passando em marquee.

> Primeiro passo recomendado no novo chat: montar **um mockup do hero + uma seção clara** com essa direção e validar o visual **antes** de escrever o kit e os prompts.

### Identidade: decisões já tomadas
- **Assinatura e nome no site:** **Mario Otavio**. O monograma ou logo será criado a partir disso (não existe logo ainda).
- **Fundo:** base **escura**, com **seções claras** intercaladas para dar ritmo (ex.: hero, projetos e contato escuros; sobre e processo claros). Isso precisa estar no DESIGN.md como tokens de tema por seção.
- **Paleta: azul, preto e branco.** Proposta inicial, a refinar no novo chat:

| Token | Hex | Uso |
|---|---|---|
| `preto` | `#0A0B0D` | fundo base das seções escuras |
| `grafite` | `#121419` | cards e superfícies sobre o escuro |
| `linha-escura` | `#1F232B` | bordas, grade e divisórias no escuro |
| `branco` | `#FFFFFF` | texto principal no escuro, cards no claro |
| `gelo` | `#F4F5F7` | fundo das seções claras |
| `linha-clara` | `#E2E5EA` | bordas e grade no claro |
| `cinza-escuro` | `#8A909A` | texto secundário no escuro |
| `cinza-claro` | `#5B616B` | texto secundário no claro |
| `azul` | `#2B59FF` | cor de ação: botões, links, destaques |
| `azul-claro` | `#8FB0FF` | labels em mono, detalhes e realces de texto no escuro |
| `azul-profundo` | `#0B1B4D` | blocos de destaque e brilhos sutis no escuro |

  - **Regras:**
    - o azul é cor de **sinal**, não de fundo: no máximo cerca de 10% da tela;
    - **nada de gradiente azul→roxo** (é o clichê de "site de IA"); brilhos só de azul para preto;
    - selo `EM DESENVOLVIMENTO` (só nos apps em andamento) em cinza com borda.
  - **Contraste conferido:**
    - branco sobre `#2B59FF` ≈ 5,3:1 e `#2B59FF` sobre branco ≈ 5,3:1, ambos OK para texto;
    - `#2B59FF` sobre o preto ≈ 3,7:1, só para texto grande, ícones e botões, nunca para texto corrido no escuro (para isso, use `azul-claro`, ≈ 9:1).

### Referências do portfólio (novas)
- https://br.pinterest.com/pin/677088125275224567/
- https://br.pinterest.com/pin/583568064255914922/
- https://www.thaynarossoni.com/
- https://gabrielportugalcastilho.com.br/
- https://digitaldynamus.com.br/
- https://www.vsmacedodev.com/
- https://framer.com/projects/Portfolio-Framer-copy--h2ZMOHLV9W6583IjrvKI-iy29R?node=augiA20Il (projeto Framer; pode exigir login, e se não abrir, pedir prints)
- https://mourabuild.dev/pt/
- https://motionsites.ai/?prompt=3d-jack-portfolio-hero (referência de hero 3D)
- https://moura-portfolio-luismoura3002-4848s-projects.vercel.app/ (referência da visualização full width dos projetos)

- **https://nasck.vercel.app/ (referência favorita, analisada no navegador em 30/11)**, veja abaixo.

#### Análise do Nasck: o que o torna diferente
Em vez de uma landing longa, o site funciona como **um app/produto**: um "shell" fixo com várias páginas.
- **Shell de app (desktop):**
  - **sidebar fixa** à esquerda com o logo, uma busca com atalho `Ctrl K`, navegação agrupada ("Trabalho": Projetos, Design, Código…; "Sobre mim": Habilidades, Experiência, Contato) e a lista de **projetos como "Apps"**, cada um com um quadradinho na cor própria do projeto;
  - no rodapé da sidebar: status "Aberto a novas oportunidades", GitHub/LinkedIn e o seletor de cor de destaque.
- **Barra superior em pílula, sticky:** breadcrumb (Projetos / Juntos), **abas de âncora da página** (Visão geral · O que faz · Engenharia · Provas · Telas), botões GitHub e "Entrar em contato", e uma **barra de progresso de leitura** na borda inferior.
- **Command palette (`Ctrl K`):** modal para "buscar projeto, tecnologia, experiência ou ação", navegável pelo teclado. É o detalhe mais "dev" do site.
- **Painel "Aparência":** tema (automático/claro/escuro), cor de destaque (5 opções), cantos (redondos/retos) e movimento (automático/completo/suave). Mostra domínio de design tokens.
- **Hero em bento:**
  - status com ponto verde e a hora local ("São Paulo, 10:10");
  - título forte em 4 linhas e um parágrafo factual (anos de experiência, quantos produtos);
  - CTAs (Ver projetos, Entrar em contato, GitHub, Currículo);
  - **foto em duotone na cor de destaque com as iniciais gigantes** por trás;
  - card "Stack principal" com chips clicáveis ("selecione para ver onde foi aplicada");
  - card "Agora / Antes" com o emprego atual e o anterior.
- **Tipografia:** uma **grotesca condensada gigante** em caixa alta para títulos de página (PROJETOS, JUNTOS, INSIGHTHUB) + uma sans neutra para o texto. Muito contraste de escala.
- **Habilidades interativas:**
  - chips agrupados por área com o **número de projetos em que cada habilidade foi usada**;
  - ao selecionar uma habilidade, um painel lateral mostra "**Aplicada em**", com a lista de projetos e experiências que levam ao case;
  - "Áreas de atuação" em 5 cards, cada um com "Ver onde foi aplicada".
- **"Prova ao vivo":** um componente real e interativo dentro do portfólio (ex.: alternar os estados Carregando/Vazio/Erro/Parcial/Sucesso de uma lista). Mostra o trabalho em vez de descrevê-lo.
- **Lista de projetos:**
  - título gigante, filtros em chips com contagem (Todos 8, React 5…) e toggle grade/lista;
  - cada card tem **fundo na cor do projeto** com mockup desktop + celular, nome, categoria, frase-título, descrição, status e tags.
- **Página do projeto:**
  - nome gigante, resumo em 1 linha, "Atuação: Produto, UX e arquitetura", botões "Acessar o app" e "Código-fonte";
  - mockup grande no fundo da cor do projeto;
  - grade de funcionalidades com check, depois stack e decisões técnicas;
  - **números grandes** (testes, cobertura, cenários), cards de Acessibilidade e Testes;
  - "**Telas**" em carrossel horizontal com legenda e clique para ampliar;
  - card grande colorido "**Próximo projeto**".
- **Navegação entre páginas:** cards "Página anterior / Próxima página" no fim de cada página e um **CTA final gigante** repetido ("PROCURANDO UM ENGENHEIRO…") com chips de resumo (função, stack, anos, modalidade).
- **Técnica:** React 19 + TypeScript + Vite, rotas pré-renderizadas (uma página por rota), hospedado na Vercel e com tema por tokens.

#### O que levar para o portfólio do Mario (adaptar, não copiar)
- **Arquitetura multipágina com shell de app.** Isso muda a estrutura da seção 7: em vez de uma página única longa, ter Início, Projetos, Projeto/<slug>, Habilidades, Experiência e Contato, sempre dentro do mesmo shell (sidebar no desktop e menu/bottom bar no mobile). Combina com o SEO (uma página pré-renderizada por rota).
- **Command palette `Ctrl K`** (ou `/`) para projetos, tecnologias e ações ("Abrir WhatsApp", "Baixar CV"). Reforça a pegada tech/hacker.
- **Habilidades com "Aplicada em":** cada tecnologia mostra em quantos projetos aparece e leva para eles. Os dados reais vêm da tabela de projetos e stacks.
- **Cor própria por projeto,** usada no fundo do card, no hero do case e no "Próximo projeto". Com a paleta azul, preto e branco, a cor de cada projeto pode vir da **marca do cliente** (só no card do projeto), e o resto do site fica em azul, preto e branco.
- **Abas de âncora + barra de progresso** na página do projeto (já previsto), e "Próximo projeto" como card grande.
- **Títulos gigantes condensados** nas páginas internas, combinados com a fonte mono da direção hacker.
- ~~Hero em bento~~ **descartado pelo Mario:** sem bento no hero, sem status "disponível", sem hora local e sem card "Agora/Antes".
- **Uma "prova ao vivo"**, por exemplo uma mini-demo real de animação GSAP ou de um componente, para mostrar que o próprio site é código.
- **Painel de aparência:** opcional. Se entrar, que seja só Movimento (completo/suave) e talvez Tema. Trocar a cor de destaque conflita com a paleta definida.
- **Não trazer:** as métricas de testes que não forem reais e a seção "Jogo". Os números só entram se existirem (ex.: o Lighthouse do próprio portfólio).

#### Análise do "3D Jack portfolio" (motionsites.ai, a partir do prompt enviado em 30/11)
Estrutura: **Hero → Marquee → About → Services → Projects**. O que é reaproveitável:
- **Hero com nome gigante:** "HI, I'M JACK" ocupando a largura inteira (cerca de 17vw), com um texto em gradiente cinza→gelo; um retrato recortado centralizado na base, com **efeito magnético** que segue o mouse; nav em 4 links espaçados no topo; uma frase curta à esquerda e o botão de contato à direita, na base.
- **Marquee de duas linhas ligado ao scroll:** linhas de miniaturas (420×270, cantos arredondados) que andam em direções opostas conforme a página rola, e não em loop automático.
- **About com texto revelado letra por letra no scroll** (a opacidade vai de 0.2 a 1 conforme o progresso), objetos 3D decorativos nos cantos e um título gigante em gradiente.
- **Serviços em seção branca com topo arredondado** (raio de 40–60px) sobreposta à seção escura, em lista numerada 01–05 com números gigantes, nome em caixa alta, descrição com 60% de opacidade e divisórias finas.
- **Projetos em cards empilhados (stacking):** cards sticky que diminuem de escala (até cerca de 0.97×) conforme o próximo cobre, cada um com número, categoria, nome, botão "Live Project" e uma grade de 3 imagens (2 empilhadas a 40% e 1 alta a 60%), com bordas grandes arredondadas.

**Como adaptar para o Mario:**
- **Técnica:** o prompt usa Framer Motion. No portfólio, fazer o **mesmo efeito com GSAP + ScrollTrigger** (scrub nas linhas do marquee, SplitText por caractere no About, pin e scale nos cards empilhados), mantendo a stack do Amparo.
- **Hero:** nome "MARIO OTAVIO" gigante (gradiente cinza→branco ou só branco, com o azul em um detalhe), foto recortada com efeito magnético no desktop e desligada no mobile e com movimento reduzido. **Este é o hero definido** (o hero em bento do Nasck foi descartado).
- **Marquee:** usar **capturas dos próprios projetos do Figma** (os sites clonados), nunca os GIFs nem as imagens do motionsites. É uma vitrine rápida de tudo o que você já fez.
- **Sobre:** reveal letra por letra com a bio real do CV.
- **Serviços:** as **4 frentes** (Full-stack · UX/UI · IA & Automação · SEO & Performance) na seção clara com topo arredondado. Isso já resolve as "seções claras" dentro da base escura.
- **Projetos na home:** cards empilhados com capas do Figma. O botão "Live Project" vira "Ver projeto" (página interna), e "Acessar site ↗" fica só no Amparo.
- **Não usar:** o botão de contato em gradiente roxo/magenta/laranja (contradiz a paleta e o "sem cara de IA"), a fonte Kanit (escolher uma própria), os objetos 3D genéricos dos cantos (se entrar 3D, que seja um elemento próprio em three.js) e nenhuma URL de imagem do prompt.

> Na landing do Amparo, o Pinterest bloqueou a leitura automática. Para ver Pinterest e sites com animação, use o Claude in Chrome, observando estrutura e movimento, sem copiar código, texto ou imagens.

### Domínio
- Ainda não comprado: a ideia é **comprar um domínio próprio**.
- Opções: `.com.br` pelo **registro.br** (oficial e geralmente o mais barato), ou `.dev`/`.com` num registrador internacional. Exemplos: `mariootavio.com.br`, `mariootavio.dev`. Verificar a disponibilidade antes.
- Depois, apontar o domínio para a Netlify (DNS da Netlify ou registro CNAME/A) e ativar o HTTPS automático. Até lá, usar o subdomínio gratuito `*.netlify.app`.

### Direção visual: tech/hacker, sem cara de IA
**Fazer:**
- **Tipografia:** uma sans de personalidade para os títulos + uma **monoespaçada** (ex.: JetBrains Mono, IBM Plex Mono ou Geist Mono) para labels, metadados, números de seção (`01 /`), tags de stack e status.
- **Linguagem de interface técnica:** linhas de grade finas visíveis, coordenadas e anotações nas bordas, colchetes `[ ]`, cursor piscando, prompts estilo terminal (`> ver_projetos`), contadores e indicadores de status.
- **Animações tech:**
  - texto que embaralha até formar a palavra (ScrambleText do GSAP, hoje gratuito);
  - preloader de "boot" com linhas de log rápidas (< 1,5s);
  - shader ou partículas em three.js com efeito de dithering/ASCII reagindo ao mouse;
  - reveals por máscara e scanline;
  - cursor customizado com rótulo nos projetos;
  - hover dos cases com distorção leve da imagem (shader) ou troca de imagens.
- **Fundo:** escuro como base, com seções claras intercaladas, sempre com camadas de textura (grade, ruído, pontos) para não ficar chapado.
- **Autoria:** detalhes que mostrem uma pessoa real por trás, como os números dos meus projetos, um easter egg no console (`console.log` com mensagem para recrutadores) e o atalho de teclado `/` para abrir a busca ou comandos.

**Evitar (é o que denuncia site feito por IA):**
- gradiente roxo-azul genérico, glassmorphism em tudo, ícones de "brilho/sparkles", emoji como ícone;
- tudo centralizado e simétrico, bento de "features" genéricas, cards iguais em sequência;
- Inter como única fonte, títulos do tipo "Transformando ideias em realidade", textos vagos;
- depoimentos inventados, logos de empresas que não atendi, métricas que não existem.

### Tom de voz
- Direto, técnico e humano. Frases curtas, primeira pessoa, sem jargão vazio ("apaixonado por tecnologia").
- Cada case responde: **qual era o problema, o que eu fiz, com o quê e o que resultou.**
- Os microtextos em mono podem ter humor técnico leve (`status: compilando ideias`), mas com moderação.

### SEO (instalar e configurar no projeto)
- **Skill:** `seo-audit` (comando na seção 4), rodada no passo 5 de cada seção e numa auditoria final antes do deploy.
- **Pré-renderização:** como é SPA, gere HTML estático das páginas (ex.: `vite-react-ssg` ou um plugin de prerender) para os buscadores lerem o conteúdo sem depender do JS.
- **Metadados:** `<title>` e `meta description` únicos por página/case, canonical, Open Graph e Twitter Card com imagem OG 1200×630, `lang="pt-BR"`.
- **Dados estruturados:** JSON-LD `Person` (nome, cargo, sameAs com LinkedIn e GitHub) e `CreativeWork` em cada case.
- **Arquivos:** `sitemap.xml`, `robots.txt`, favicon e `manifest`.
- **Performance (Core Web Vitals):** imagens WebP/AVIF responsivas, fontes self-hosted com `font-display: swap` e preload, three.js carregado sob demanda (lazy) e pausado fora da tela, e meta de Lighthouse ≥ 90 nas 4 categorias.
- **Semântica:** um `h1` por página, headings em ordem, `alt` descritivo nas imagens dos projetos.

---

## 8. O que levar para o novo chat

- [ ] Este arquivo
- [x] Código da landing do Amparo: https://github.com/ccriascco/lp-amparo (o Claude deve anexar o repositório e analisar a configuração do Lenis + GSAP, do container, dos componentes de animação e do Netlify)
- [x] Referências novas (links na seção 7). Se puder, mande também uma frase do que gostou em cada uma.
- [x] Link do Figma com os projetos (seção 7)
- [ ] Minhas fotos
- [x] Paleta (azul, preto e branco: proposta na seção 7). As fontes serão definidas no novo chat.
- [x] Projetos de sites organizados no Figma: o nome indica o tipo (**LP** ou **Institucional**), e cada um já tem categoria e papel. Sem ano.
- [x] Stack de cada site (tabela "Lista de projetos e stacks") e decisão de não usar links externos, exceto a landing do Amparo
- [x] Figma do app Amparo (pasta) e do app Lava Jato Carlinhos (links na seção 7)
- [x] Currículo (dados na seção 7.1). Anexar o PDF de novo no novo chat, porque ele vira o botão "Baixar CV".
- [x] Períodos: MW Online jun/2023 – fev/2025 · Prime2B mar/2025 – atual
- [x] Todos os CTAs levam para o WhatsApp
- [ ] (Recomendado) Importar 2–3 páginas internas dos sites institucionais no Figma

**Primeira mensagem sugerida no novo chat:**
> "Vou criar meu site portfólio com a mesma stack e o mesmo fluxo da landing do Amparo (contexto no arquivo anexo). A proposta é tech, com pegada hacker, focada em UX/UI e desenvolvimento front-end, objetiva e sem cara de IA. Anexei meu currículo, as referências, minhas fotos, a paleta e os projetos. O código da landing do Amparo está em https://github.com/ccriascco/lp-amparo. Primeiro analise tudo e defina a identidade visual (tipografia e um monograma/logo simples a partir da paleta), o tom de voz e a estrutura. Depois monte o kit (CLAUDE.md, DESIGN.md, COPY.md e PROGRESSO.md) e os prompts por seção para o Claude Code."
