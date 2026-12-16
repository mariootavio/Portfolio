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
    /** Selo do card com foco de teclado (rodada 11; o mesmo texto da etiqueta do cursor). */
    selo: 'ver projeto ↗',
    card: (n: number, total: number, nome: string, tipo: string) =>
      `${String(n).padStart(2, '0')} de ${total}: ${nome}, ${tipo}`,
  },
} as const

/** Frase que saiu do hero; usada na meta description e no Sobre se fizer falta. */
export const fraseResumo = 'Do layout no Figma ao deploy: interface, API e banco.'

export const sobre = {
  rotulo: 'Sobre',
  h2: 'EU DESENHO A INTERFACE E ESCREVO O CÓDIGO QUE FAZ ELA FUNCIONAR.',
  bio: 'Sou formado em Ciência da Computação pela UNIRP e trabalho com tecnologia há 4 anos. Começo pelas pessoas: pesquiso o público, desenho a jornada, faço wireframes e protótipos no Figma e monto design systems pensados para virar código sem retrabalho. Depois desenvolvo a interface, a API e o banco de dados, e coloco no ar. Gosto de projetos em que design e código andam juntos: o que eu desenho é o que vai para a tela. Hoje também crio e orquestro agentes de IA e chatbots dentro dos produtos.',
  ficha: [
    ['Local', 'São José do Rio Preto, SP'],
    ['Formação', 'Ciência da Computação · UNIRP (formado em 2026)'],
    ['Na área', '4 anos'],
    ['Hoje', 'Prime2B · Web Designer & Dev Front-End'],
    ['Idiomas', 'português (nativo) · inglês (intermediário)'],
  ] as const,
  /** Rodada 10: `base` + `-480.webp` / `-960.webp` (FotoSobre). A foto ainda não chegou. */
  foto: { base: '/images/sobre/mario', alt: 'Mario Otavio' },
  /** Rodada 12: 4 big numbers na faixa final (números do Mario); o "+" é fixo e não conta. */
  numeros: [
    { valor: 4, prefixo: '', rotulo: 'anos em tecnologia' },
    { valor: 300, prefixo: '+', rotulo: 'projetos entregues' },
    { valor: 20, prefixo: '+', rotulo: 'tecnologias na stack' },
    { valor: 10, prefixo: '+', rotulo: 'cursos e certificações' },
  ],
} as const

/** Faixa cruzada entre o Sobre e O que eu faço (08/12; COPY §2.3.1). */
export const faixa = {
  frase: 'Design e código na mesma mão',
  apoio: 'UX/UI · Full-stack · Apps · Sistemas · IA e automação',
} as const

export const servicos = {
  rotulo: 'O que eu faço',
  h2: 'UM PROJETO INTEIRO, DO FIGMA AO SERVIDOR.',
  /** As 3 linhas do H2 (entram por máscara, uma a uma). */
  h2Linhas: ['UM PROJETO INTEIRO,', 'DO FIGMA AO SERVIDOR.'],
  /** CTA ao lado do título (08/12): WhatsApp. */
  cta: 'Vamos conversar',
  /** Subtítulo nas col 9–12 (texto do mockup/secoes.html, 08/12). */
  subtitulo: 'Cinco frentes que se encaixam no mesmo projeto. Passe o mouse ou toque em cada uma.',
  /** Rodada 11: 5 frentes (Sites separado do Full-stack). `forma` = símbolo de pontos (formasPontos). */
  itens: [
    {
      titulo: 'Sites & Landing Pages',
      texto:
        'Sites institucionais e landing pages em WordPress ou React, com visual próprio, animações e foco em transformar visita em contato.',
      tags: ['WordPress', 'Elementor', 'React', 'GSAP', 'Landing pages'],
      forma: 7,
    },
    {
      titulo: 'Desenvolvimento Full-stack',
      texto:
        'Sistemas web e apps do front ao back: interfaces em React e TypeScript, apps em React Native, APIs em Node.js, NestJS e Laravel e bancos MySQL e PostgreSQL. Do componente ao endpoint.',
      tags: ['React', 'TypeScript', 'React Native', 'Node.js', 'NestJS', 'Laravel', 'PostgreSQL'],
      forma: 0,
    },
    {
      titulo: 'UX/UI Design',
      texto:
        'Pesquisa, jornada, wireframe e protótipo no Figma, com design system e componentes pensados para virar código sem retrabalho.',
      tags: ['Figma', 'Design system', 'Protótipo', 'UX Research', 'Framer'],
      forma: 8,
    },
    {
      titulo: 'IA & Automação',
      texto:
        'Automatizo processos e crio agentes de IA e chatbots integrados ao produto: atendimento, triagem, fluxos internos e tarefas repetitivas, conectados às APIs e ao banco de dados do sistema.',
      tags: [
        'Automação de processos',
        'Agentes de IA',
        'Chatbots',
        'Orquestração de agentes',
        'Integração com APIs',
      ],
      forma: 2,
    },
    {
      titulo: 'SEO & Performance',
      texto:
        'HTML semântico, dados estruturados, Core Web Vitals, DNS e SSL. Site rápido e que o buscador entende.',
      tags: ['SEO técnico', 'JSON-LD', 'Core Web Vitals', 'DNS/SSL'],
      forma: 3,
    },
  ],
} as const

/** Projetos em destaque (grade de capas, 08/12; COPY §2.5). */
/** Seção Projetos da home (como na rodada 27; a rodada 29 desfez a troca da 28). */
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

/** Card do projeto e palco da CapaApresentacao (rodada 28). */
export const cardProjeto = {
  aria: (nome: string) => `Ver o projeto ${nome}`,
  verProjeto: 'Ver projeto',
  selo: 'Em desenvolvimento',
  altSite: (nome: string, tipo: string, celular: boolean) =>
    `Apresentação do projeto ${nome}: ${tipo} em desktop${celular ? ' e celular' : ''}`,
  altApp: (nome: string) => `Apresentação do projeto ${nome}: telas do app ${nome}`,
  /** Capa composta do card da /projetos (rodada 30; apps: a mão com o celular, rodada 42). */
  altCapa: (nome: string, tipo: string, app: boolean) =>
    `Capa do projeto ${nome}: ${app ? `a tela inicial do app ${nome} num celular, na mão` : `trechos reais da ${tipo === 'Landing page' ? 'landing page' : 'página'} em mosaico`}`,
  proximo: 'Próximo projeto',
} as const

/** Como eu trabalho (seção nova de 08/12; COPY §2.5.2). */
export const processo = {
  rotulo: 'Como eu trabalho',
  h2: 'Do primeiro papo ao projeto no ar.',
  subtitulo:
    'Sites, apps, sistemas ou agentes de IA: quem desenha é quem programa, então nada se perde entre o design e o código.',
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
        'Transformo o design em código: landing page, site, app, sistema com API e banco de dados ou agentes de IA, conforme o projeto pede. Você acompanha num link de teste desde o começo.',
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
  /** Rodada 12: sem o H2 "Trajetória" (o rótulo fica); headline + subheadline. */
  h2: 'Uma caminhada construída aos poucos.',
  texto: 'Da faculdade ao mercado, cada etapa somou algo ao que eu entrego hoje.',
  /**
   * Ordem cronológica crescente (rodada 11): é a ordem da tela. `ano` é o ano do ano gigante;
   * `atual` marca o selo "Atual"; `formacao` é a conclusão (com o link do CV); `chips` fixa as
   * tecnologias do item (sem ele, as de `stack.ts` marcadas com a empresa). `tipo` (14/12) vai no
   * rótulo do card ("2023 · Formação").
   */
  itens: [
    {
      ano: '2023',
      tipo: 'Formação',
      periodo: '2023',
      onde: 'UNIRP — Centro Universitário de São José do Rio Preto',
      cargo: 'Início do Bacharelado',
      texto:
        'Comecei a graduação em Ciência da Computação na UNIRP, o Centro Universitário de São José do Rio Preto. Foi o início da jornada: lógica, algoritmos e as primeiras linhas de código que viraram profissão.',
      chips: [],
    },
    {
      ano: '2023',
      tipo: 'Trabalho',
      periodo: 'jun/2023 — 2024',
      onde: 'MW Online',
      cargo: 'Estagiário de Desenvolvimento',
      texto:
        'Primeiro contato com o dia a dia de uma equipe de desenvolvimento, trabalhando com PHP, Laravel, MySQL e WordPress.',
      chips: ['PHP', 'Laravel', 'MySQL', 'WordPress'],
    },
    {
      ano: '2024',
      tipo: 'Trabalho',
      periodo: '2024 — fev/2025',
      onde: 'MW Online',
      cargo: 'Desenvolvedor Web (WordPress)',
      texto:
        'Sites institucionais e landing pages em WordPress e Elementor, com customizações em HTML, CSS e PHP, SEO on-page, performance, hospedagem, DNS, SSL e segurança básica.',
    },
    {
      ano: '2025',
      tipo: 'Trabalho',
      periodo: 'mar/2025 — atual',
      onde: 'Prime2B',
      cargo: 'Web Designer',
      texto:
        'Wireframes, protótipos e design systems no Figma. Interfaces responsivas em HTML, CSS, JavaScript, TypeScript, React e GSAP. Criação e orquestração de agentes de IA de desenvolvimento, conectados a APIs internas, e prototipação rápida com IA (Cursor, Lovable e Bolt).',
      atual: true,
    },
    {
      ano: '2026',
      tipo: 'Formação',
      periodo: '2026',
      onde: 'UNIRP — Centro Universitário de São José do Rio Preto',
      cargo: 'Conclusão do Bacharelado',
      texto:
        'Conclusão da graduação em Ciência da Computação. Quatro anos de base em computação que hoje sustentam cada projeto, do design ao código.',
      chips: [],
      formacao: true,
    },
  ],
  /** Rodada 12: certificações e cursos de volta à Trajetória, depois da conclusão do bacharelado. */
  certificacoesTitulo: 'Certificações e cursos',
  certificacoes: [
    'Fundamentos de Programação Web — Rocketseat',
    'Intuitive Pixel (UX/UI Design)',
    'UX/UI na Área Z — imersão presencial',
    'Workshop do Figma ao Framer',
    'Workshop DevArt',
    'AI Experience Brasil 2026 — participação',
  ],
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
 * Perguntas frequentes (rodada 8; COPY §2.7.1). Rodada 19: todas as respostas confirmadas pelo Mario
 * (sem selo "a confirmar"); todas entram no JSON-LD (FAQPage).
 */
export const faq = {
  rotulo: 'Perguntas frequentes',
  h2: 'Antes da gente conversar',
  texto: 'Se a sua dúvida não estiver aqui, é só me chamar.',
  botao: 'Chamar no WhatsApp',
  itens: [
    {
      pergunta: 'Que tipos de projeto você faz?',
      resposta:
        'Landing pages, sites institucionais, apps e sistemas sob medida para o seu negócio. Do design no Figma até o projeto no ar.',
    },
    {
      pergunta: 'Quanto tempo leva um projeto?',
      resposta:
        'Depende do tamanho: uma landing page leva menos tempo que um site institucional, e um app ou sistema leva mais. O prazo é combinado no início, depois que eu entendo o escopo.',
    },
    {
      pergunta: 'Como funciona o orçamento?',
      resposta:
        'Você me conta a ideia pelo WhatsApp, eu faço algumas perguntas e envio uma proposta com escopo, prazo e valor.',
    },
    {
      pergunta: 'Você faz só o design ou só o desenvolvimento?',
      resposta:
        'Faço os dois separados também. Dá para contratar só o UX/UI: entrego o layout no Figma, com as telas desktop e mobile prontas para outro dev construir. Ou só o desenvolvimento: você me manda o layout pronto e eu transformo em site, rápido, responsivo e pronto para o Google.',
    },
    {
      pergunta: 'O site fica pronto para aparecer no Google?',
      resposta:
        'Sim. HTML semântico, dados estruturados, velocidade e configuração de domínio e SSL fazem parte do trabalho.',
    },
    {
      pergunta: 'E depois que o projeto vai ao ar?',
      resposta:
        'Ajustes simples entram no projeto, com a quantidade combinada antes de começar. Novas seções ou reformulações são orçadas à parte.',
    },
    {
      pergunta: 'Você faz ajustes em sites que já existem?',
      resposta:
        'Faço. Pode ser uma correção, uma seção nova, uma melhoria de layout ou de velocidade, em WordPress ou em código. Você me manda o link e o que precisa, eu avalio e passo o orçamento.',
    },
  ],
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
  rotulo: 'Portfólio',
  anuncio: (n: number) => `${n} ${n === 1 ? 'projeto' : 'projetos'}`,
  h1: 'PROJETOS',
  /** Rodada 28. */
  intro: 'Sites, landing pages e apps em que atuei no design, no código ou nos dois.',
  filtros: 'Filtrar projetos por tipo',
  /** Rodada 33: rótulos dos big numbers (os valores são calculados de `projetos.ts`; os anos vêm de `sobre.numeros`). */
  numeros: {
    total: 'Projetos',
    sites: 'Sites e landing pages',
    apps: 'Apps',
    anos: 'Anos em tecnologia',
  },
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
    title: 'Projetos | Mario Otavio — Full-stack & UX/UI Designer',
    description:
      'Landing pages, sites institucionais e apps desenvolvidos por Mario Otavio, com capturas completas e a stack de cada projeto.',
  },
  case: (nome: string, tipo: string) => `${nome} · ${tipo} · Mario Otavio`,
  naoEncontrada: 'Página não encontrada · Mario Otavio',
} as const
