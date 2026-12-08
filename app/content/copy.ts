/**
 * Textos do site (COPY.md §1 e §2). Espelho fiel: texto novo entra primeiro no COPY.md.
 * Números que dependem dos projetos são funções que recebem a contagem calculada.
 */

export type LinkNav = { rotulo: string; href: string }

// ── §1 Global ────────────────────────────────────────────────────────────────

export const header = {
  links: [
    { rotulo: 'Sobre', href: '/#sobre' },
    { rotulo: 'Serviços', href: '/#servicos' },
    { rotulo: 'Projetos', href: '/projetos' },
    { rotulo: 'Contato', href: '/#contato' },
  ] satisfies LinkNav[],
  busca: { rotulo: 'Ctrl K', rotuloMac: '⌘ K', ariaLabel: 'Abrir busca e atalhos' },
  whatsapp: { rotulo: 'WhatsApp', ariaLabel: 'Chamar Mario no WhatsApp (abre em nova aba)' },
  menu: { abrir: 'Menu', fechar: 'Fechar' },
} as const

export const skipLink = 'Pular para o conteúdo'

export const palette = {
  placeholder: 'buscar projeto, tecnologia ou ação…',
  grupos: { projetos: 'Projetos', tecnologias: 'Tecnologias', secoes: 'Seções', acoes: 'Ações' },
  acoes: {
    whatsapp: 'Chamar no WhatsApp',
    cv: 'Baixar CV',
    email: 'Copiar e-mail',
    github: 'Abrir GitHub',
    linkedin: 'Abrir LinkedIn',
  },
  copiado: 'e-mail copiado ✓',
  semResultado: (termo: string) => `nenhum resultado para "${termo}". tente "react" ou "landing".`,
  rodape: '↑↓ navegar · ↵ abrir · esc fechar',
} as const

/** §1.5: a cortina mostra a rota em mono. */
export const rotaCortina = (pathname: string) => pathname

export const consoleEasterEgg = [
  'MO_  mario otavio',
  'Oi! Se você abriu o console, a gente já tem assunto.',
  'Este site: React 19 + TypeScript + GSAP + three.js, pré-renderizado na Netlify.',
  'Conversa direta: https://wa.me/5517988160500',
] as const

// ── §2 Home ──────────────────────────────────────────────────────────────────

export const preloader = {
  linhas: (total: number) => [
    { texto: '> boot mario-otavio', ok: false },
    { texto: '> carregando interface ......', ok: true },
    { texto: '> conectando api ............', ok: true },
    { texto: `> indexando projetos [${total}] ...`, ok: true },
  ],
  nome: 'MARIO OTAVIO',
  contador: { de: '000', ate: '100' },
  aria: 'Carregando',
} as const

export const hero = {
  rotulo: '[00] INÍCIO',
  terminal: (total: number) => `~/mario-otavio $ ls projetos/ → ${total} itens`,
  h1: 'MARIO OTAVIO',
  papeis: {
    ariaLabel: 'Desenvolvedor Full-stack e UX/UI Designer',
    itens: [
      { legenda: '// código · front + back', titulo: 'Desenvolvedor Full-stack', icone: '</>' },
      { legenda: '// interface · Figma', titulo: 'UX/UI Designer', icone: '◇' },
    ],
  },
  botoes: { whatsapp: 'Chamar no WhatsApp', projetos: 'Ver projetos' },
  roda: {
    ariaLabel: 'Projetos',
    card: (n: number, total: number, nome: string, tipo: string) =>
      `${String(n).padStart(2, '0')} de ${total}: ${nome}, ${tipo}`,
  },
} as const

/** Frase que saiu do hero; usada na meta description e no Sobre se fizer falta. */
export const fraseResumo = 'Do layout no Figma ao deploy: interface, API e banco.'

export const sobre = {
  rotulo: '[01] SOBRE',
  indice: 'whoami',
  h2: 'EU DESENHO A INTERFACE E ESCREVO O CÓDIGO QUE FAZ ELA FUNCIONAR.',
  bio: 'Estudo Ciência da Computação na UNIRP e trabalho com tecnologia há 4 anos. Comecei montando sites em WordPress, passei para o front-end com React e GSAP e hoje cuido do caminho inteiro: pesquisa e protótipo no Figma, interface, API, banco e deploy. Também coloco IA para trabalhar nos projetos, com APIs de LLMs e automações em n8n.',
  destaque:
    'Em 2026, faço parte do Grupo de Embaixadores Estudantis Google: represento o programa no campus da UNIRP e conduzo workshops de IA generativa com o Gemini.',
  ficha: [
    ['local', 'São José do Rio Preto, SP'],
    ['formação', 'Ciência da Computação · UNIRP (8º período)'],
    ['na área', '4 anos'],
    ['hoje', 'Prime2B · Web Designer & Dev Front-End'],
    ['destaque', 'Embaixador Estudantil Google 2026'],
    ['idiomas', 'português (nativo) · inglês (intermediário)'],
  ] as const,
  foto: { src: '/images/eu/sobre.webp', alt: 'Mario Otavio' },
  numeros: (totalProjetos: number) => [
    { valor: 4, rotulo: 'anos em tecnologia' },
    { valor: 2, rotulo: 'empresas desde 2023' },
    { valor: totalProjetos, rotulo: 'projetos no portfólio' },
    { valor: 2026, rotulo: 'Embaixador Google' },
  ],
} as const

export const servicos = {
  rotulo: '[02] O QUE EU FAÇO',
  indice: '4 frentes',
  h2: 'UM PROJETO INTEIRO, DO FIGMA AO SERVIDOR.',
  /** As 3 linhas do H2 (entram por máscara, uma a uma). */
  h2Linhas: ['UM PROJETO INTEIRO,', 'DO FIGMA', 'AO SERVIDOR.'],
  /** Subtítulo nas col 9–12 (texto do mockup/secoes.html, 08/12). */
  subtitulo: 'Quatro frentes que se encaixam no mesmo projeto. Passe o mouse ou toque em cada uma.',
  /** Selo mono à direita de cada frente. */
  selos: ['</>', '◇', '○—○', '◔'],
  itens: [
    {
      titulo: 'Desenvolvimento Full-stack',
      texto:
        'Front-end em React e TypeScript, apps em React Native, APIs em Node.js, NestJS e Laravel, bancos MySQL e PostgreSQL. Do componente ao endpoint.',
      tags: ['React', 'TypeScript', 'React Native', 'Node.js', 'NestJS', 'Laravel', 'PostgreSQL'],
    },
    {
      titulo: 'UX/UI Design',
      texto:
        'Pesquisa, jornada, wireframe e protótipo no Figma, com design system e componentes pensados para virar código sem retrabalho.',
      tags: ['Figma', 'Design system', 'Protótipo', 'UX Research', 'Framer'],
    },
    {
      titulo: 'IA & Automação',
      texto:
        'Integração com APIs de LLMs (OpenAI, Claude e Gemini) e fluxos em n8n com webhooks para triagem de contatos e processos internos.',
      tags: ['OpenAI', 'Claude', 'Gemini', 'n8n', 'Webhooks'],
    },
    {
      titulo: 'SEO & Performance',
      texto:
        'HTML semântico, dados estruturados, Core Web Vitals, DNS e SSL. Site rápido e que o buscador entende.',
      tags: ['SEO técnico', 'JSON-LD', 'Core Web Vitals', 'DNS/SSL'],
    },
  ],
} as const

export const projetosHome = {
  rotulo: '[03] PROJETOS',
  indice: (total: number) => `${total} itens · sem ordem de importância`,
  /** Carrossel (remodelagem de 08/12). */
  indiceCarrossel: 'sem ordem de importância',
  filtros: {
    todos: 'todos',
    landing: 'landing-pages',
    institucional: 'institucionais',
    app: 'apps',
  },
  comandoAtual: (n: string, slug: string) => `$ ls projetos/ → ${n} ${slug}`,
  setas: { anterior: 'Projeto anterior', proximo: 'Próximo projeto' },
  dica: '↔ role, arraste ou use ← →',
  rodape: 'landing pages, institucionais e apps · capturas completas em cada case',
  verProjeto: 'ver_projeto',
  bolha: { arraste: 'arraste', ver: 'ver ↗' },
  ariaCarrossel: 'Projetos',
  h2: 'PROJETOS',
  intro:
    'Landing pages, sites institucionais e apps. Cada um com a captura completa, a stack e o que eu fiz.',
  comando: '~/mario-otavio $ ls -la projetos/',
  anuncio: (n: number) => `${n} ${n === 1 ? 'projeto' : 'projetos'}`,
  cursor: 'ver projeto ↗',
  verTodos: 'Ver todos os projetos',
  selo: 'EM DESENVOLVIMENTO',
} as const

export const stack = {
  rotulo: '[04] STACK',
  indice: 'clique para ver onde foi usada',
  h2: 'ONDE CADA FERRAMENTA FOI USADA.',
  painelTitulo: 'Aplicada em',
  semCase: 'Usada em estudos e no trabalho. Ainda sem case publicado aqui.',
} as const

export const experiencia = {
  rotulo: '[05] EXPERIÊNCIA',
  indice: '2023 → hoje',
  h2: 'TRAJETÓRIA.',
  itens: [
    {
      periodo: 'mar/2025 — atual',
      onde: 'Prime2B',
      cargo: 'Web Designer & Desenvolvedor Front-End',
      texto:
        'Wireframes, protótipos e design systems no Figma. Interfaces responsivas em HTML, CSS, JavaScript, TypeScript, React e GSAP. Prototipação rápida com IA (Cursor, Lovable, Bolt), integração com as APIs da OpenAI e do Claude e automações em n8n para triagem de contatos e fluxos internos.',
    },
    {
      periodo: 'jun/2023 — fev/2025',
      onde: 'MW Online',
      cargo: 'Desenvolvedor WordPress',
      texto:
        'Sites institucionais e landing pages em WordPress e Elementor, com customizações em HTML, CSS e PHP. SEO on-page, performance, hospedagem, DNS, SSL e segurança básica.',
    },
    {
      periodo: 'cursando',
      onde: 'UNIRP',
      cargo: 'Bacharelado em Ciência da Computação',
      texto:
        'TCC: Amparo, plataforma com IA para proteção de mulheres, apresentada no XXIII Congresso Científico da UNIRP.',
    },
    {
      periodo: '2026',
      onde: 'Grupo de Embaixadores Estudantis Google',
      cargo: 'Embaixador no campus',
      texto: 'Workshops de IA generativa e do ecossistema Google (Gemini).',
    },
  ],
  certificacoes: [
    'Fundamentos de Programação Web · Rocketseat',
    'Intuitive Pixel · UX/UI Design',
    'UX/UI na Área Z · imersão presencial',
    'Do Figma ao Framer · workshop',
    'DevArt · workshop',
    'AI Experience Brasil 2026 · participação',
  ],
  certificacoesTitulo: 'Certificações',
  atual: 'atual',
  cv: 'Baixar CV completo (PDF)',
} as const

export const contato = {
  rotulo: '[06] CONTATO',
  indice: 'resposta pelo WhatsApp',
  h2: 'VAMOS CONSTRUIR ALGO?',
  texto: 'Me conta o que você precisa: site, app, interface ou automação. Respondo pelo WhatsApp.',
  botao: 'Chamar no WhatsApp',
  copiado: 'e-mail copiado ✓',
  linkedin: 'LinkedIn ↗',
  github: 'GitHub ↗',
} as const

export const rodape = {
  colunas: { navegacao: 'Navegação', projetos: 'Projetos', contato: 'Contato' },
  navegacao: [
    { rotulo: 'Início', href: '/#inicio' },
    { rotulo: 'Sobre', href: '/#sobre' },
    { rotulo: 'Serviços', href: '/#servicos' },
    { rotulo: 'Projetos', href: '/projetos' },
    { rotulo: 'Contato', href: '/#contato' },
  ] satisfies LinkNav[],
  projetosTodos: 'Todos',
  contato: {
    whatsapp: 'WhatsApp',
    email: 'e-mail',
    linkedin: 'LinkedIn',
    github: 'GitHub',
    cv: 'Baixar CV',
  },
  linha: '© 2026 Mario Otavio · feito com React, GSAP e three.js · São José do Rio Preto, SP',
  atalho: 'aperte / para buscar',
  marquee: 'MARIO OTAVIO — ',
} as const

// ── §3 /projetos ─────────────────────────────────────────────────────────────

export const paginaProjetos = {
  breadcrumb: ['Início', 'Projetos'],
  rotulo: '[ PROJETOS ]',
  indice: (total: number) => `${total} itens`,
  h1: 'PROJETOS',
  intro:
    'Tudo o que está aqui eu desenhei, desenvolvi ou os dois. Sites de clientes aparecem pelas capturas completas, sem link externo.',
  vazio: 'nenhum projeto nessa categoria ainda.',
} as const

// ── §4 Case /projetos/:slug ──────────────────────────────────────────────────

export const caseRotulos = {
  breadcrumb: (nome: string) => ['Início', 'Projetos', nome],
  meta: { tipo: 'TIPO', categoria: 'CATEGORIA', papel: 'PAPEL', stack: 'STACK' },
  botoes: { verCompleto: 'Ver projeto completo', acessar: 'Acessar site ↗' },
  abas: ['Visão geral', 'Desafio', 'O que eu fiz', 'Visualização', 'Ferramentas', 'Resultado'],
  secoes: [
    '01 Visão geral',
    '02 O desafio',
    '03 O que eu fiz',
    '04 Visualização',
    '05 Ferramentas',
    '06 Resultado',
  ],
  viewer: { desktop: 'Desktop', mobile: 'Mobile', telaCheia: 'Tela cheia', sair: 'Sair (Esc)' },
  app: { jornada: 'Jornada', telas: 'Telas por fluxo', video: 'Vídeo do protótipo' },
  selo: 'EM DESENVOLVIMENTO · TCC 2026',
  proximo: 'Próximo projeto',
  voltar: 'Voltar para todos os projetos',
  cta: 'Quero algo parecido',
} as const

// ── §5 404 ───────────────────────────────────────────────────────────────────

export const naoEncontrada = {
  terminal: (rota: string) => [`$ cd ${rota}`, `bash: cd: ${rota}: rota não encontrada`],
  h1: '404',
  texto: 'Essa página não existe, ou mudou de lugar.',
  botoes: { inicio: 'Voltar para o início', projetos: 'Ver projetos' },
  dica: 'ou aperte / para buscar',
} as const

// ── §6 SEO ───────────────────────────────────────────────────────────────────

export const seoTextos = {
  home: {
    title: 'Mario Otavio · Desenvolvedor Full-stack & UX/UI Designer',
    description:
      'Portfólio de Mario Otavio, desenvolvedor full-stack e UX/UI designer em São José do Rio Preto. Sites, landing pages e apps do Figma ao deploy.',
  },
  projetos: {
    title: 'Projetos · Mario Otavio',
    description:
      'Landing pages, sites institucionais e apps desenvolvidos por Mario Otavio, com capturas completas e a stack de cada projeto.',
  },
  case: (nome: string, tipo: string) => `${nome} · ${tipo} · Mario Otavio`,
  naoEncontrada: 'Página não encontrada · Mario Otavio',
} as const
