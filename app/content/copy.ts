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
  placeholder: 'Buscar projeto, tecnologia ou ação…',
  grupos: { projetos: 'Projetos', tecnologias: 'Tecnologias', secoes: 'Seções', acoes: 'Ações' },
  acoes: {
    whatsapp: 'Chamar no WhatsApp',
    cv: 'Baixar CV',
    email: 'Copiar e-mail',
    github: 'Abrir GitHub',
    linkedin: 'Abrir LinkedIn',
  },
  copiado: 'E-mail copiado ✓',
  semResultado: (termo: string) => `Nenhum resultado para "${termo}". Tente "react" ou "landing".`,
  rodape: '↑↓ navegar · ↵ abrir · esc fechar',
} as const

/** §1.5: a cortina mostra o nome da página (ajuste de 08/12: antes, a rota em mono). */
export const rotaCortina = {
  inicio: 'Início',
  projetos: 'Projetos',
  naoEncontrada: 'Página não encontrada',
} as const

export const consoleEasterEgg = [
  'MO_  mario otavio',
  'Oi! Se você abriu o console, a gente já tem assunto.',
  'Este site: React 19 + TypeScript + GSAP + three.js, pré-renderizado na Netlify.',
  'Conversa direta: https://wa.me/5517988160500',
] as const

// ── §2 Home ──────────────────────────────────────────────────────────────────

/** Abertura: o logo MO_ (rodada 4, 08/12). */
export const preloader = {
  aria: 'Carregando',
} as const

export const hero = {
  h1: 'MARIO OTAVIO',
  papeis: {
    ariaLabel: 'Desenvolvedor Full-stack e UX/UI Designer',
    itens: [
      { legenda: 'Código · front + back', titulo: 'Desenvolvedor Full-stack' },
      { legenda: 'Interface · Figma', titulo: 'UX/UI Designer' },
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
  rotulo: 'Sobre',
  h2: 'EU DESENHO A INTERFACE E ESCREVO O CÓDIGO QUE FAZ ELA FUNCIONAR.',
  bio: 'Estudo Ciência da Computação na UNIRP e trabalho com tecnologia há 4 anos. Comecei montando sites em WordPress, passei para o front-end com React e GSAP e hoje cuido do caminho inteiro: pesquisa e protótipo no Figma, interface, API, banco e deploy. Também coloco IA para trabalhar nos projetos, com APIs de LLMs e automações em n8n.',
  destaque:
    'Em 2026, faço parte do Grupo de Embaixadores Estudantis Google: represento o programa no campus da UNIRP e conduzo workshops de IA generativa com o Gemini.',
  ficha: [
    ['Local', 'São José do Rio Preto, SP'],
    ['Formação', 'Ciência da Computação · UNIRP (8º período)'],
    ['Na área', '4 anos'],
    ['Hoje', 'Prime2B · Web Designer & Dev Front-End'],
    ['Destaque', 'Embaixador Estudantil Google 2026'],
    ['Idiomas', 'português (nativo) · inglês (intermediário)'],
  ] as const,
  foto: { src: '/images/eu/sobre.webp', alt: 'Mario Otavio' },
  numeros: (totalProjetos: number) => [
    { valor: 4, rotulo: 'anos em tecnologia' },
    { valor: 2, rotulo: 'empresas desde 2023' },
    { valor: totalProjetos, rotulo: 'projetos no portfólio' },
    { valor: 2026, rotulo: 'Embaixador Google' },
  ],
} as const

/** Faixa cruzada entre o Sobre e O que eu faço (08/12; COPY §2.3.1). */
export const faixa = {
  frase: 'Design e código na mesma mão',
  apoio: 'UX/UI · Full-stack · Apps · Sistemas · Automação com IA',
} as const

export const servicos = {
  rotulo: 'O que eu faço',
  h2: 'UM PROJETO INTEIRO, DO FIGMA AO SERVIDOR.',
  /** As 3 linhas do H2 (entram por máscara, uma a uma). */
  h2Linhas: ['UM PROJETO INTEIRO,', 'DO FIGMA AO SERVIDOR.'],
  /** CTA ao lado do título (08/12): WhatsApp. */
  cta: 'Vamos conversar',
  /** Subtítulo nas col 9–12 (texto do mockup/secoes.html, 08/12). */
  subtitulo: 'Quatro frentes que se encaixam no mesmo projeto. Passe o mouse ou toque em cada uma.',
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

/** Projetos em destaque (grade de capas, 08/12; COPY §2.5). */
export const projetosHome = {
  rotulo: 'Projetos',
  h2: 'PROJETOS EM DESTAQUE',
  /** COPY §2.5 (texto do antigo índice, §2.5.1). */
  intro:
    'Landing pages, sites institucionais e apps. Cada um com a captura completa, a stack e o que eu fiz.',
  verProjeto: 'Ver projeto',
  verTodos: 'Ver todos os projetos',
  selo: 'Em desenvolvimento',
} as const

/** Como eu trabalho (seção nova de 08/12; COPY §2.5.2). */
export const processo = {
  rotulo: 'Como eu trabalho',
  h2: 'Do primeiro papo ao projeto no ar.',
  subtitulo:
    'Sites, apps, sistemas ou automações: quem desenha é quem programa, então nada se perde entre o design e o código.',
  cta: 'Vamos conversar',
  etapas: [
    {
      titulo: 'Entender',
      texto:
        'Antes de abrir o Figma, converso com você sobre o negócio, o público e o que o projeto precisa resolver. Olho concorrentes e referências e definimos juntos o que entra agora e o que fica para depois.',
    },
    {
      titulo: 'Desenhar',
      texto:
        'Wireframe primeiro, para acertar o fluxo. Depois o visual no Figma, com protótipo navegável para você testar e comentar antes de qualquer linha de código.',
    },
    {
      titulo: 'Desenvolver',
      texto:
        'Transformo o design em código: landing page, site, app, sistema com API e banco de dados ou automação com IA, conforme o projeto pede. Você acompanha num link de teste desde o começo.',
    },
    {
      titulo: 'Lançar e acompanhar',
      texto:
        'Coloco no ar, configuro domínio, SSL e integrações e confiro velocidade e SEO depois do lançamento. Se algo precisar de ajuste, eu continuo por perto.',
    },
  ],
} as const

export const experiencia = {
  /** Rótulo da seção (rodada 4: "Trajetória"). */
  rotulo: 'Trajetória',
  /** Período por extenso: o "atual" vira "hoje". */
  hoje: 'hoje',
  h2: 'TRAJETÓRIA.',
  /** Da mais antiga para a mais recente (rodada 7); a formação por último. */
  itens: [
    {
      periodo: 'jun/2023 — fev/2025',
      onde: 'MW Online',
      cargo: 'Desenvolvedor WordPress',
      texto:
        'Sites institucionais e landing pages em WordPress e Elementor, com customizações em HTML, CSS e PHP. SEO on-page, performance, hospedagem, DNS, SSL e segurança básica.',
    },
    {
      periodo: 'mar/2025 — atual',
      onde: 'Prime2B',
      cargo: 'Web Designer & Desenvolvedor Front-End',
      texto:
        'Wireframes, protótipos e design systems no Figma. Interfaces responsivas em HTML, CSS, JavaScript, TypeScript, React e GSAP. Prototipação rápida com IA (Cursor, Lovable, Bolt), integração com as APIs da OpenAI e do Claude e automações em n8n para triagem de contatos e fluxos internos.',
    },
    {
      periodo: '2026',
      onde: 'Grupo de Embaixadores Estudantis Google',
      cargo: 'Embaixador no campus',
      texto: 'Workshops de IA generativa e do ecossistema Google (Gemini).',
    },
    {
      periodo: 'cursando',
      onde: 'UNIRP',
      cargo: 'Bacharelado em Ciência da Computação',
      texto:
        'TCC: Amparo, plataforma com IA para proteção de mulheres, apresentada no XXIII Congresso Científico da UNIRP.',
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
  atual: 'Atual',
  cv: 'Baixar CV completo (PDF)',
} as const

export const contato = {
  rotulo: 'Contato',
  h2: 'VAMOS CONSTRUIR ALGO?',
  texto: 'Me conta o que você precisa: site, app, interface ou automação. Respondo pelo WhatsApp.',
  botao: 'Chamar no WhatsApp',
  copiado: 'E-mail copiado ✓',
  linkedin: 'LinkedIn ↗',
  github: 'GitHub ↗',
} as const

/**
 * Perguntas frequentes (rodada 8; COPY §2.7.1). `confirmar` = trecho pendente com o Mario: aparece
 * com o selo "a confirmar" e a pergunta fica fora do JSON-LD (só respostas confirmadas entram).
 */
export const faq = {
  rotulo: 'Perguntas frequentes',
  h2: 'Antes da gente conversar',
  texto: 'Se a sua dúvida não estiver aqui, é só me chamar.',
  botao: 'Chamar no WhatsApp',
  selo: 'a confirmar',
  itens: [
    {
      pergunta: 'Que tipos de projeto você faz?',
      resposta:
        'Landing pages, sites institucionais, apps, sistemas com API e banco de dados e automações com IA. Do design no Figma até o projeto no ar.',
    },
    {
      pergunta: 'Quanto tempo leva um projeto?',
      resposta:
        'Depende do tamanho: uma landing page leva menos tempo que um site institucional, e um app ou sistema leva mais. O prazo é combinado no início, depois que eu entendo o escopo.',
      confirmar: 'prazos médios por tipo',
    },
    {
      pergunta: 'Como funciona o orçamento?',
      resposta:
        'Você me conta a ideia pelo WhatsApp, eu faço algumas perguntas e envio uma proposta com escopo, prazo e valor.',
      confirmar: 'forma de pagamento e entrada',
    },
    {
      pergunta: 'Você faz só o design ou só o desenvolvimento?',
      resposta:
        'Dá para contratar só o UX/UI no Figma ou só o desenvolvimento a partir de um layout pronto. O resultado costuma ser melhor quando faço os dois.',
      confirmar: 'tudo',
    },
    {
      pergunta: 'O site fica pronto para aparecer no Google?',
      resposta:
        'Sim. HTML semântico, dados estruturados, velocidade e configuração de domínio e SSL fazem parte do trabalho.',
    },
    {
      pergunta: 'E depois que o projeto vai ao ar?',
      resposta: 'Eu continuo por perto para ajustes.',
      confirmar: 'suporte incluído e plano de manutenção',
    },
    {
      pergunta: 'Consigo atualizar o conteúdo sozinho?',
      resposta: '',
      confirmar: 'como funciona em cada tipo de projeto',
    },
  ] as { pergunta: string; resposta: string; confirmar?: string }[],
} as const

/** Frases + banner CTA antes do footer (rodada 4, 08/12; COPY §2.8). RASCUNHO: o Mario aprova. */
export const fechamento = {
  frase1: 'Tem um projeto em mente?',
  frase2: 'Vamos tirar ele do papel.',
  texto: 'Me chama no WhatsApp e a gente conversa sobre o seu projeto.',
  botao: 'Chamar no WhatsApp',
} as const

export const rodape = {
  colunas: {
    navegacao: 'Navegação',
    projetos: 'Projetos',
    contato: 'Contato',
    mario: 'Mario Otavio',
  },
  /** As seções da home (rodada 4). */
  navegacao: [
    { rotulo: 'Início', href: '/#inicio' },
    { rotulo: 'Sobre', href: '/#sobre' },
    { rotulo: 'Serviços', href: '/#servicos' },
    { rotulo: 'Projetos', href: '/#projetos' },
    { rotulo: 'Como eu trabalho', href: '/#processo' },
    { rotulo: 'Trajetória', href: '/#experiencia' },
    { rotulo: 'Contato', href: '/#contato' },
  ] satisfies LinkNav[],
  cidade: 'São José do Rio Preto, SP',
  copyright: '© 2026 Mario Otavio',
  topo: 'Voltar ao topo',
  nome: 'MARIO OTAVIO',
  contato: {
    whatsapp: 'WhatsApp',
    email: 'E-mail',
    linkedin: 'LinkedIn',
    github: 'GitHub',
  },
} as const

// ── §3 /projetos ─────────────────────────────────────────────────────────────

export const paginaProjetos = {
  breadcrumb: ['Início', 'Projetos'],
  rotulo: 'Projetos',
  anuncio: (n: number) => `${n} ${n === 1 ? 'projeto' : 'projetos'}`,
  h1: 'PROJETOS',
  intro:
    'Tudo o que está aqui eu desenhei, desenvolvi ou os dois. Sites de clientes aparecem pelas capturas completas, sem link externo.',
  vazio: 'Nenhum projeto nessa categoria ainda.',
} as const

// ── §4 Case /projetos/:slug ──────────────────────────────────────────────────

export const caseRotulos = {
  breadcrumb: (nome: string) => ['Início', 'Projetos', nome],
  meta: { tipo: 'Tipo', categoria: 'Categoria', papel: 'Papel', stack: 'Stack' },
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
  selo: 'Em desenvolvimento · TCC 2026',
  proximo: 'Próximo projeto',
  voltar: 'Voltar para todos os projetos',
  cta: 'Quero algo parecido',
} as const

// ── §5 404 ───────────────────────────────────────────────────────────────────

export const naoEncontrada = {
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
