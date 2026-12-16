/**
 * Os 13 projetos (COPY.md §4.2). Espelha a tabela: nada de texto novo aqui.
 * Campos marcados como [PREENCHER] no COPY ficam `undefined` e o componente esconde o campo.
 * Este arquivo também é lido pelo `react-router.config.ts` (slugs do prerender): sem imports de alias.
 */

import capasGeradas from './cores-projetos.json'

export type Tipo = 'Landing page' | 'Institucional' | 'App'

/** Rótulo do tipo na pílula do palco e na linha "Tipo · Categoria · Papel" (rodada 28). */
export const ROTULO_TIPO: Record<Tipo, string> = {
  'Landing page': 'Landing page',
  Institucional: 'Site institucional',
  App: 'App',
}

export type Ferramenta = { nome: string; uso: string }

/**
 * Trecho de uma captura para a capa bento (rodada 32): página (`assets/projetos/<slug>/original/
 * <pagina>.png`, 1920 de largura), topo `y` e altura `h` em px da original; `x` (0–1) é o centro
 * horizontal do corte quando o trecho é mais largo que a célula (padrão 0.5).
 */
export type TrechoBento = { pagina: string; y: number; h: number; x?: number }
/** As 5 células do bento 12×12 (DESIGN §6.7.1): A hero, B impacto, C faixa alta, D e E seções. */
export type Bento = Record<'A' | 'B' | 'C' | 'D' | 'E', TrechoBento>

/** Capa dos apps na /projetos (rodada 40): fundo da marca, nome gigante e celular 3D (three.js). */
export type CenaApp = {
  /** Nome gigante ao fundo, como a marca escreve. */
  nome: string
  /** Quicksand 700 (Amparo) ou o display condensado do site. */
  fonte: 'quicksand' | 'display'
  /** Tamanho da fonte do nome (px no quadro); a largura é sempre 110% do quadro. */
  tamanhoNome: number
  corNome: string
  /** Gradiente linear a 135° (do canto de cima à esquerda ao de baixo à direita), na família da marca. */
  gradiente: string[]
  /** Tela real no celular da mão: a de abertura do app (não se repete nas fileiras). */
  tela: TelaCapa
  /**
   * As 3 fileiras de telas reais atrás da mão (rodada 43), de cima para baixo, sem extensão, na
   * versão pequena; 10 telas diferentes em cada fileira (podem se repetir entre fileiras).
   */
  fileiras: [string[], string[], string[]]
  /** Proporção das telas das fileiras (altura ÷ largura), para os cartões não cortarem a tela. */
  proporcaoFileiras: number
}
/**
 * Tela da capa, sem extensão. `de`/`ate`: a janela vertical que aparece, em fração da altura da
 * imagem (padrão: inteira, em "cover" do topo); serve para não cortar um elemento ao meio.
 */
export type TelaCapa = string | { tela: string; de?: number; ate?: number }

// capaMao:inicio (gerado por scripts/mao-capa.mjs; não editar à mão)
/** Mão das capas dos apps (rodadas 42 e 45): a foto recortada (verde transparente, manga
 * prolongada para a esquerda), tamanho, 1ª linha do aparelho (`topo`) e os 4 cantos da tela em px
 * da imagem (cima-esq, cima-dir, baixo-dir, baixo-esq). */
export const capaMao = {
  recortada: '/assets/projetos/_capas/mao-celular-recortada.png',
  largura: 1566,
  altura: 1448,
  topo: 57,
  cantos: [
    [777.3, 94.7],
    [1300.2, 75.1],
    [1285.4, 1207.1],
    [768.8, 1201.4],
  ] as [number, number][],
}
// capaMao:fim

export type Projeto = {
  slug: string
  nome: string
  tipo: Tipo
  categoria: string
  papel: string
  stack: string[]
  /**
   * Cor principal da marca do cliente (hex), usada só no brilho do palco e no "Próximo projeto".
   * Sem valor, vale a sugestão do `scripts/capas.mjs` (`cores-projetos.json`).
   */
  cor?: string
  /** Logo branco monocromático do cliente (SVG/PNG em `public/`). Sem ele, o palco mostra o nome. */
  logo?: string
  /** Capas da CapaApresentacao (sites e landings), sem extensão; geradas por `scripts/capas.mjs`. */
  capa?: { desktop: string; mobile?: string }
  /** As 3 telas do leque dos apps: abertura/home, ação principal, confirmação (sem extensão). */
  capaTelas?: [string, string, string]
  /** Capa dos sites na /projetos (rodada 32): os 5 trechos reais do bento (`scripts/gerar-capas.mjs`). */
  bento?: Bento
  /** Capa dos apps (rodada 42): a mão segurando o celular com a tela real, no fundo do app. */
  cena?: CenaApp
  /**
   * Capa do card da home (rodada 46), sem extensão. Sites: a captura do hero (`hero-600/1200`,
   * avif e webp, a mesma de antes da rodada 41); apps: a capa da /projetos (mão com o celular).
   * Preenchida pelo `completar()`; não misturar com `capaProjetos`.
   */
  capaHome?: { tipo: 'hero' | 'app'; base: string }
  /** Capa do card da /projetos, do topo dos cases dos apps e do og (bento nos sites, mão nos apps): `capa-card`. Preenchida pelo `completar()`. */
  capaProjetos?: string
  /** 1 linha, também é a meta description do case e a descrição do card (rodada 28). */
  resumo: string
  visaoGeral?: string
  desafio?: string
  oQueFiz?: string[]
  ferramentas?: Ferramenta[]
  /** Só fato verificável. Vazio = a seção 06 não aparece. */
  resultado?: string
  status?: 'em-desenvolvimento'
  /** Páginas capturadas para o SiteViewer (prompt 01). */
  paginas: string[]
  /** Único link externo permitido: a landing do Amparo. */
  link?: string
  /** Posição na grade de destaques da home (1–6, sem repetir). Sem valor = fora da home. */
  destaque?: number
}

const WP_STACK = ['WordPress', 'HTML', 'CSS', 'JavaScript', 'GSAP']
const WP_PAPEL = 'Desenvolvimento WordPress'

const lista: Projeto[] = [
  {
    slug: 'amparo-landing',
    bento: {
      A: { pagina: 'home', y: 0, h: 1257 },
      B: { pagina: 'home', y: 2384, h: 1216 },
      C: { pagina: 'home', y: 8560, h: 2900 },
      D: { pagina: 'home', y: 11540, h: 1620 },
      E: { pagina: 'home', y: 14150, h: 1000 },
    },
    destaque: 2,
    nome: 'Amparo',
    tipo: 'Landing page',
    categoria: 'Projeto próprio · TCC',
    papel: 'UX/UI + Front-end',
    // Rodada 38: só as tecnologias principais (sem bibliotecas, versões nem hospedagem).
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'GSAP', 'three.js'],
    cor: '#954B6E',
    resumo:
      'Landing do app de proteção para mulheres, com esfera de partículas em three.js e calculadora que desbloqueia o app.',
    // Textos do case: escritos a partir dos fatos do COPY §4.3 (revisar).
    visaoGeral:
      'Landing do Amparo, o app de proteção para mulheres do meu TCC. A página apresenta o projeto e dá acesso ao app por uma calculadora que funciona de verdade, o mesmo disfarce usado dentro dele.',
    // TODO(Mario): desafio
    oQueFiz: [
      'Esfera de partículas em three.js com React Three Fiber, carregada sob demanda para não pesar a abertura.',
      'Calculadora funcional que desbloqueia o app com o código.',
      'Rolagem suave com Lenis e animações com GSAP.',
      'Publicação na Netlify, em lp.amparo-sos.com.br.',
    ],
    ferramentas: [
      { nome: 'React', uso: 'base da página' },
      { nome: 'TypeScript', uso: 'linguagem de todo o código da página' },
      { nome: 'Vite', uso: 'build e servidor de desenvolvimento' },
      { nome: 'Tailwind CSS', uso: 'estilos' },
      { nome: 'GSAP', uso: 'animações' },
      { nome: 'three.js', uso: 'esfera de partículas, carregada sob demanda' },
    ],
    resultado:
      'No ar em lp.amparo-sos.com.br e apresentada no XXIII Congresso Científico da UNIRP.',
    paginas: [],
    link: 'https://lp.amparo-sos.com.br',
  },
  {
    slug: 'amparo-app',
    // Rodada 43: capa nos tokens do app (gradiente vinho, Quicksand); na mão, a 1ª tela do
    // carrossel de abertura. Fileiras: telas do manifest, fora as com CPF (entrada-08, mais-04,
    // mais-05), os tutoriais escuros, a câmera e a de abertura; nenhuma com o modo disfarce.
    cena: {
      nome: 'amparo',
      fonte: 'quicksand',
      tamanhoNome: 390,
      corNome: 'rgb(255 255 255 / 0.12)',
      gradiente: ['#B36A8C', '#954B6E', '#4B2A3F'],
      tela: 'telas/entrada-01-900',
      fileiras: (
        [
          // prettier-ignore
          ['entrada-02', 'ocorrencias-02', 'rede-01', 'entrada-05', 'mais-03', 'ocorrencias-07', 'sos-02', 'entrada-13', 'mais-08', 'ocorrencias-04'],
          // prettier-ignore
          ['entrada-03', 'inicio-07', 'ocorrencias-01', 'entrada-09', 'rede-02', 'mais-02', 'sos-04', 'entrada-06', 'ocorrencias-08', 'entrada-15'],
          // prettier-ignore
          ['entrada-04', 'ocorrencias-09', 'entrada-14', 'entrada-07', 'rede-03', 'ocorrencias-03', 'entrada-11', 'sos-01', 'mais-07', 'entrada-12'],
        ] as const
      ).map((f) => f.map((t) => `telas/${t}-450`)) as CenaApp['fileiras'],
      proporcaoFileiras: 1951 / 900,
    },
    destaque: 1,
    nome: 'Amparo (app)',
    tipo: 'App',
    categoria: 'Projeto próprio · TCC',
    papel: 'UX/UI + Full-stack',
    // Rodada 38: front-end confirmado (React Native com Expo); só as tecnologias principais.
    stack: [
      'TypeScript',
      'React Native (Expo)',
      'NestJS',
      'Supabase (PostgreSQL)',
      'Python',
      'scikit-learn',
      'Figma',
    ],
    cor: '#954B6E',
    resumo:
      'App de apoio a mulheres em situação de violência, com rede de guardiãs, SOS com localização e classificação de risco por IA.',
    status: 'em-desenvolvimento',
    // Rodada 34: o modo disfarce não aparece em lugar nenhum do portfólio (só trechos tirados).
    visaoGeral:
      'App de apoio a mulheres em situação de violência, em desenvolvimento como TCC 2026: rede de guardiãs, SOS com localização e classificação de risco por IA.',
    // TODO(Mario): desafio
    oQueFiz: [
      'Evidências com hash SHA-256 e link de download que expira em 5 minutos.',
      'SOS com uma emergência ativa por vez; acionamentos de até 30s são tratados como engano.',
      'Classificação de risco em baixo, médio ou alto por um modelo Random Forest (scikit-learn) servido em FastAPI.',
    ],
    ferramentas: [
      { nome: 'TypeScript', uso: 'linguagem do app e da API' },
      { nome: 'React Native (Expo)', uso: 'o app, também publicado como web app' },
      { nome: 'NestJS', uso: 'API com JWT, throttling, Helmet e bcrypt' },
      { nome: 'Supabase (PostgreSQL)', uso: 'banco com RLS e Storage privado' },
      { nome: 'Python', uso: 'serviço de IA que classifica o risco' },
      {
        nome: 'scikit-learn',
        uso: 'modelo Random Forest que classifica o risco em baixo, médio ou alto',
      },
      { nome: 'Figma', uso: 'telas e fluxos do app' },
    ],
    // Abertura com a foto, Início com o SOS e a rede de apoio (leque do "Próximo projeto").
    capaTelas: ['telas/entrada-01-900', 'telas/inicio-07-900', 'telas/rede-01-900'],
    paginas: [],
  },
  {
    slug: 'vision2b',
    bento: {
      A: { pagina: 'home', y: 0, h: 1257 },
      B: { pagina: 'home', y: 1330, h: 1216, x: 0.6 },
      C: { pagina: 'home', y: 4180, h: 2780 },
      D: { pagina: 'home', y: 8840, h: 1500 },
      E: { pagina: 'home', y: 14250, h: 1100 },
    },
    destaque: 3,
    nome: 'Vision2B',
    tipo: 'Landing page',
    categoria: 'Evento empresarial',
    papel: 'UX/UI + Full-stack',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'GSAP', 'three.js', 'Node.js'],
    cor: '#FF3300', // extraída do CTA no Figma, conferir
    resumo: 'LP de evento com modelo 3D sob demanda e formulário de lead em Netlify Function.',
    visaoGeral:
      'Landing page do Vision2B, um evento empresarial. A página apresenta o evento com um modelo 3D e capta os interessados por um formulário de lead.',
    // TODO(Mario): desafio
    oQueFiz: [
      'Modelo 3D em GLB (GLTFLoader + Meshopt) carregado sob demanda, e vídeo de intro.',
      'Netlify Function em Node que envia o lead por e-mail (SMTP/Resend), com máscara de WhatsApp, UTMs e honeypot.',
      'Imagens, vídeo e modelo 3D otimizados com sharp, ffmpeg e gltf-transform.',
      'Direção de arte com IA generativa.',
    ],
    ferramentas: [
      { nome: 'React', uso: 'base da página' },
      { nome: 'TypeScript', uso: 'linguagem de todo o código da página' },
      { nome: 'Vite', uso: 'build e servidor de desenvolvimento' },
      { nome: 'Tailwind CSS', uso: 'estilos' },
      { nome: 'GSAP', uso: 'animações' },
      { nome: 'three.js', uso: 'modelo 3D carregado sob demanda' },
      { nome: 'Node.js', uso: 'função que envia o lead por e-mail' },
    ],
    paginas: [],
  },
  {
    slug: 'boi-delivery',
    bento: {
      A: { pagina: 'home', y: 0, h: 1090 },
      B: { pagina: 'home', y: 8000, h: 960, x: 0.42 },
      C: { pagina: 'home', y: 1990, h: 2900 },
      D: { pagina: 'home', y: 5960, h: 1900 },
      E: { pagina: 'home', y: 8880, h: 1300 },
    },
    destaque: 4,
    nome: 'Boi Delivery',
    tipo: 'Landing page',
    categoria: 'Franquia',
    papel: 'UX/UI + Front-end',
    stack: ['HTML', 'CSS', 'JavaScript'],
    cor: '#FDD039', // extraída do CTA no Figma, conferir
    resumo:
      'LP de franquia com lead pelo WhatsApp, LGPD (Consent Mode v2) e SEO para buscadores de IA.',
    visaoGeral:
      'Landing page de franquia da Boi Delivery: apresenta o negócio e leva o interessado direto para o WhatsApp.',
    // TODO(Mario): desafio
    oQueFiz: [
      'Site estático em HTML, CSS e jQuery, com entradas por IntersectionObserver.',
      'Lead enviado pelo WhatsApp, com página de obrigado.',
      'Consent Mode v2, banner de cookies (LGPD), GTM e páginas legais.',
      'JSON-LD, sitemap, robots e llms.txt para buscadores de IA; styleguide próprio; hospedagem Apache.',
    ],
    ferramentas: [
      { nome: 'HTML', uso: 'site estático, com JSON-LD para buscadores' },
      { nome: 'CSS', uso: 'estilos, a partir de um styleguide próprio' },
      { nome: 'JavaScript', uso: 'interações, entradas no scroll e lead pelo WhatsApp' },
    ],
    paginas: [],
  },
  {
    slug: 'cardio-dherma',
    bento: {
      A: { pagina: 'home', y: 0, h: 1200 },
      B: { pagina: 'home', y: 1530, h: 720, x: 0.36 },
      C: { pagina: 'home', y: 4150, h: 2850 },
      D: { pagina: 'home', y: 3120, h: 1000 },
      E: { pagina: 'home', y: 2240, h: 760, x: 0.3 },
    },
    nome: 'Cardio Dherma',
    tipo: 'Landing page',
    categoria: 'Saúde · Clínica médica',
    papel: WP_PAPEL,
    stack: WP_STACK,
    cor: '#DAA520', // extraída do CTA no Figma, conferir
    resumo: 'Site de uma clínica de família fundada por três irmãs médicas.',
    paginas: [],
  },
  {
    slug: 'originare',
    bento: {
      A: { pagina: 'home', y: 0, h: 1045 },
      // Rodada 35: B, D e E das páginas internas (Galeria, Sobre Nós e Serviços).
      B: { pagina: 'galeria', y: 4400, h: 950 },
      C: { pagina: 'home', y: 5860, h: 2900 },
      D: { pagina: 'sobre-nos', y: 3110, h: 760, x: 0.7 },
      E: { pagina: 'servicos', y: 2150, h: 1200 },
    },
    destaque: 6,
    nome: 'Originare',
    tipo: 'Institucional',
    categoria: 'Móveis planejados',
    papel: WP_PAPEL,
    stack: WP_STACK,
    cor: '#BE8159', // extraída do CTA no Figma, conferir
    resumo: 'Site de móveis planejados com portfólio de ambientes e processo em etapas.',
    paginas: [],
  },
  {
    slug: 'polimetal',
    bento: {
      A: { pagina: 'home', y: 0, h: 1257 },
      // Rodada 35: B, D e E das páginas internas (Serviços, Sobre Nós e Exportação).
      B: { pagina: 'servicos', y: 660, h: 600, x: 0.7 },
      C: { pagina: 'home', y: 1500, h: 2900 },
      D: { pagina: 'sobre-nos', y: 3230, h: 1150, x: 0.45 },
      E: { pagina: 'exportacao', y: 600, h: 1200, x: 0.47 },
    },
    destaque: 5,
    nome: 'Polimetal',
    tipo: 'Institucional',
    categoria: 'Indústria',
    papel: WP_PAPEL,
    stack: WP_STACK,
    cor: '#2DFD9F', // extraída do CTA no Figma, conferir
    resumo: 'Site institucional de uma empresa com 38 anos de projetos executados.',
    paginas: [],
  },
  {
    slug: 'maestralle',
    bento: {
      A: { pagina: 'home', y: 0, h: 640, x: 0.4 },
      B: { pagina: 'home', y: 4070, h: 700 },
      C: { pagina: 'home', y: 1700, h: 2300 },
      D: { pagina: 'home', y: 4840, h: 760 },
      E: { pagina: 'home', y: 820, h: 900, x: 0.4 },
    },
    nome: 'Maestralle',
    tipo: 'Institucional',
    categoria: 'Design de interiores',
    papel: WP_PAPEL,
    stack: WP_STACK,
    cor: '#928B67', // extraída do CTA no Figma, conferir
    resumo: 'Site de design autoral de interiores, com missão, valores e projetos.',
    paginas: [],
  },
  {
    slug: 'mportes',
    bento: {
      A: { pagina: 'home', y: 0, h: 650, x: 0.38 },
      B: { pagina: 'home', y: 1480, h: 760, x: 0.3 },
      C: { pagina: 'home', y: 2330, h: 1734, x: 0.45 },
      D: { pagina: 'home', y: 650, h: 900, x: 0.42 },
      E: { pagina: 'home', y: 1760, h: 560, x: 0.82 },
    },
    nome: 'Mportes',
    tipo: 'Landing page',
    categoria: 'Imobiliária',
    papel: WP_PAPEL,
    stack: WP_STACK,
    cor: '#065C9F', // extraída do CTA no Figma, conferir
    resumo: 'LP de imobiliária com curadoria de imóveis em condomínios de Rio Preto.',
    paginas: [],
  },
  {
    slug: 'allentare',
    bento: {
      A: { pagina: 'home', y: 0, h: 640 },
      B: { pagina: 'home', y: 830, h: 900, x: 0.45 },
      C: { pagina: 'home', y: 1640, h: 1300 },
      D: { pagina: 'home', y: 2880, h: 800, x: 0.38 },
      E: { pagina: 'home', y: 3480, h: 470 },
    },
    nome: 'Allentare',
    tipo: 'Landing page',
    categoria: 'Varejo · Colchões',
    papel: WP_PAPEL,
    stack: WP_STACK,
    cor: '#89B146', // extraída do CTA no Figma, conferir
    resumo:
      'LP de colchões de marcas internacionais, com vitrine por modelo e contato com consultor.',
    paginas: [],
  },
  {
    slug: 'dih-studio',
    bento: {
      A: { pagina: 'home', y: 0, h: 1257 },
      B: { pagina: 'home', y: 1300, h: 700 },
      C: { pagina: 'home', y: 2040, h: 1960 },
      D: { pagina: 'home', y: 4720, h: 1050 },
      E: { pagina: 'home', y: 4000, h: 650, x: 0.3 },
    },
    nome: 'DIH Studio',
    tipo: 'Landing page',
    categoria: 'Produtora musical',
    papel: WP_PAPEL,
    stack: WP_STACK,
    cor: '#F1210F', // extraída do CTA no Figma, conferir
    resumo: 'LP de produtora com dois caminhos: produção musical e aluguel de paredão.',
    paginas: [],
  },
  {
    slug: 'play-arte',
    bento: {
      A: { pagina: 'home', y: 0, h: 620, x: 0.38 },
      B: { pagina: 'home', y: 650, h: 780 },
      C: { pagina: 'home', y: 2240, h: 1180 },
      D: { pagina: 'home', y: 3440, h: 560, x: 0.3 },
      E: { pagina: 'home', y: 1480, h: 760, x: 0.35 },
    },
    nome: 'Play Arte',
    tipo: 'Landing page',
    categoria: 'Brindes personalizados',
    papel: WP_PAPEL,
    stack: WP_STACK,
    cor: '#00AAE3', // extraída do CTA no Figma, conferir
    resumo: 'LP de brindes personalizados para empresas, com foco em orçamento.',
    paginas: [],
  },
  {
    slug: 'lava-jato-carlinhos',
    // Rodada 43: capa nas cores do frame "Cores" do Figma (gradiente amarelo); na mão, a "Tela
    // inicial" (frame 1:2, acesso-01). Fileiras: as outras 17 telas do Figma usadas no case.
    cena: {
      nome: 'LAVA JATO',
      fonte: 'display',
      tamanhoNome: 350,
      corNome: 'rgb(0 0 0 / 0.1)',
      gradiente: ['#F5C842', '#EEB61B', '#9A6A00'],
      // A captura (780×1864) é mais alta que a tela do celular da foto: a janela vai de 3% a 98%
      // da altura (logo e os 2 botões inteiros; corta 2,6% de cada lateral, onde não há nada).
      tela: { tela: 'telas/acesso-01', de: 0.03, ate: 0.98 },
      fileiras: (
        [
          // prettier-ignore
          ['home-02', 'acesso-02', 'agendamento-01', 'historico-02', 'acesso-05', 'agendamento-03', 'acesso-09', 'historico-04', 'acesso-04', 'home-01'],
          // prettier-ignore
          ['acesso-06', 'historico-01', 'agendamento-02', 'acesso-08', 'home-01', 'acesso-03', 'historico-03', 'agendamento-03', 'acesso-07', 'home-02'],
          // prettier-ignore
          ['acesso-04', 'agendamento-02', 'home-02', 'historico-04', 'acesso-05', 'historico-01', 'acesso-06', 'agendamento-01', 'acesso-08', 'historico-03'],
        ] as const
      ).map((f) => f.map((t) => `telas/${t}-390`)) as CenaApp['fileiras'],
      proporcaoFileiras: 1864 / 780,
    },
    nome: 'Lava Jato Carlinhos',
    tipo: 'App',
    categoria: 'Serviços automotivos',
    papel: 'UX/UI Design',
    stack: ['Figma'],
    cor: '#EEB61B', // extraída do CTA no Figma, conferir
    resumo:
      'App de lava jato com agendamento em 3 passos, histórico de serviços e telas de acesso em três temas (claro, escuro e amarelo).',
    capaTelas: ['telas/home-02', 'telas/agendamento-02', 'telas/agendamento-03'],
    paginas: [],
  },
]

/** Sites ganham a capa gerada (`capa-desktop`, e `capa-mobile` se existir); a cor cai na sugerida. */
const completar = (p: Projeto): Projeto & { cor: string } => {
  const pasta = `/images/projetos/${p.slug}`
  const comPasta = (t: TelaCapa): TelaCapa =>
    typeof t === 'string' ? `${pasta}/${t}` : { ...t, tela: `${pasta}/${t.tela}` }
  const cores: Record<string, string> = capasGeradas.cores
  return {
    ...p,
    cor: p.cor ?? cores[p.slug] ?? '#2B59FF',
    capa:
      p.capa ??
      (p.tipo === 'App'
        ? undefined
        : {
            desktop: `${pasta}/capa-desktop`,
            mobile: (capasGeradas.mobile as string[]).includes(p.slug)
              ? `${pasta}/capa-mobile`
              : undefined,
          }),
    capaTelas: p.capaTelas?.map((t) => `${pasta}/${t}`) as Projeto['capaTelas'],
    capaProjetos: p.capaProjetos ?? `/projetos/${p.slug}/capa-card`,
    capaHome:
      p.capaHome ??
      (p.tipo === 'App'
        ? { tipo: 'app', base: `/projetos/${p.slug}/capa-card` }
        : { tipo: 'hero', base: `${pasta}/hero` }),
    cena: p.cena && {
      ...p.cena,
      tela: comPasta(p.cena.tela),
      fileiras: p.cena.fileiras.map((f) => f.map((t) => `${pasta}/${t}`)) as CenaApp['fileiras'],
    },
  }
}

export const projetos = lista.map(completar)

export const getProjeto = (slug: string | undefined) => projetos.find((p) => p.slug === slug)

/** Número com 2 dígitos na ordem da lista (`03`). */
export const numeroProjeto = (slug: string) =>
  String(projetos.findIndex((p) => p.slug === slug) + 1).padStart(2, '0')

/** Próximo projeto (circular), para o card "Próximo projeto". */
export const proximoProjeto = (slug: string) => {
  const i = projetos.findIndex((p) => p.slug === slug)
  return projetos[(i + 1) % projetos.length]
}

/** Máximo de projetos na grade da home (3×2, rodada 5). */
export const MAX_DESTAQUES = 6

/**
 * Destaques da home, na ordem de `destaque`. Confere a regra (1 a 6, no máximo 6, sem repetir):
 * erro no build/dev em vez de um carrossel quebrado em silêncio.
 */
export const destaques: Projeto[] = (() => {
  const lista = projetos.filter((p) => p.destaque !== undefined)
  const vistos = new Set<number>()
  for (const p of lista) {
    const n = p.destaque!
    if (!Number.isInteger(n) || n < 1 || n > MAX_DESTAQUES)
      throw new Error(`projetos.ts: destaque de "${p.slug}" precisa ser de 1 a ${MAX_DESTAQUES}`)
    if (vistos.has(n)) throw new Error(`projetos.ts: destaque ${n} repetido ("${p.slug}")`)
    vistos.add(n)
  }
  if (lista.length > MAX_DESTAQUES)
    throw new Error(`projetos.ts: no máximo ${MAX_DESTAQUES} destaques (há ${lista.length})`)
  return lista.sort((a, b) => a.destaque! - b.destaque!)
})()
