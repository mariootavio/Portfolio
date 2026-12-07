/**
 * Os 13 projetos (COPY.md §4.2). Espelha a tabela: nada de texto novo aqui.
 * Campos marcados como [PREENCHER] no COPY ficam `undefined` e o componente esconde o campo.
 * Este arquivo também é lido pelo `react-router.config.ts` (slugs do prerender): sem imports de alias.
 */

export type Tipo = 'Landing page' | 'Institucional' | 'App'

export type Ferramenta = { nome: string; uso: string }

export type Projeto = {
  slug: string
  nome: string
  tipo: Tipo
  categoria: string
  papel: string
  stack: string[]
  /** Cor principal da marca do cliente (hex). `undefined` = [PREENCHER]. */
  cor?: string
  /** 1 linha, também é a meta description do case. */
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
}

const WP_STACK = ['WordPress', 'HTML', 'CSS', 'JavaScript', 'GSAP']
const WP_PAPEL = 'Desenvolvimento WordPress'

export const projetos: Projeto[] = [
  {
    slug: 'amparo-landing',
    nome: 'Amparo',
    tipo: 'Landing page',
    categoria: 'Projeto próprio · TCC',
    papel: 'UX/UI + Front-end',
    stack: [
      'React 19',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'GSAP',
      'Lenis',
      'three.js',
      'React Three Fiber',
      'Netlify',
    ],
    cor: '#954B6E',
    resumo:
      'Landing do app de proteção para mulheres, com esfera de partículas em three.js e calculadora que desbloqueia o app.',
    paginas: [],
    link: 'https://lp.amparo-sos.com.br',
  },
  {
    slug: 'amparo-app',
    nome: 'Amparo (app)',
    tipo: 'App',
    categoria: 'Projeto próprio · TCC',
    papel: 'UX/UI + Full-stack',
    stack: [
      'React Native',
      'Expo',
      'TypeScript',
      'TanStack Query',
      'Zustand',
      'NestJS',
      'Supabase (PostgreSQL)',
      'Python',
      'FastAPI',
      'scikit-learn',
      'Figma',
    ],
    cor: '#954B6E',
    resumo:
      'App de apoio a mulheres em situação de violência, com modo disfarce de calculadora, rede de guardiãs, SOS com localização e classificação de risco por IA.',
    status: 'em-desenvolvimento',
    paginas: [],
  },
  {
    slug: 'vision2b',
    nome: 'Vision2B',
    tipo: 'Landing page',
    categoria: 'Evento empresarial',
    papel: 'UX/UI + Full-stack',
    stack: [
      'React 19',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'GSAP',
      'three.js',
      'Netlify Functions',
      'Node.js',
    ],
    cor: '#FF3300', // extraída do CTA no Figma, conferir
    resumo: 'LP de evento com modelo 3D sob demanda e formulário de lead em Netlify Function.',
    paginas: [],
  },
  {
    slug: 'boi-delivery',
    nome: 'Boi Delivery',
    tipo: 'Landing page',
    categoria: 'Franquia',
    papel: 'UX/UI + Front-end',
    stack: ['HTML', 'CSS', 'JavaScript', 'jQuery', 'GTM', 'JSON-LD'],
    cor: '#FDD039', // extraída do CTA no Figma, conferir
    resumo:
      'LP de franquia com lead pelo WhatsApp, LGPD (Consent Mode v2) e SEO para buscadores de IA.',
    paginas: [],
  },
  {
    slug: 'cardio-dherma',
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
    nome: 'Lava Jato Carlinhos',
    tipo: 'App',
    categoria: 'Serviços automotivos',
    papel: 'UX/UI Design',
    stack: ['Figma'],
    cor: '#EEB61B', // extraída do CTA no Figma, conferir
    resumo:
      'App de lava jato com agendamento em 3 passos, histórico de serviços e telas de acesso em três temas (claro, escuro e amarelo).',
    paginas: [],
  },
]

export const getProjeto = (slug: string | undefined) => projetos.find((p) => p.slug === slug)

/** Número com 2 dígitos na ordem da lista (`03`). */
export const numeroProjeto = (slug: string) =>
  String(projetos.findIndex((p) => p.slug === slug) + 1).padStart(2, '0')

/** Próximo projeto (circular), para o card "Próximo projeto". */
export const proximoProjeto = (slug: string) => {
  const i = projetos.findIndex((p) => p.slug === slug)
  return projetos[(i + 1) % projetos.length]
}
