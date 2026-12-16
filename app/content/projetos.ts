/**
 * Os 13 projetos (COPY.md §4.2). Espelha a tabela: nada de texto novo aqui.
 * Campos marcados como [PREENCHER] no COPY ficam `undefined` e o componente esconde o campo.
 * Este arquivo também é lido pelo `react-router.config.ts` (slugs do prerender): sem imports de alias.
 */

import capasGeradas from './cores-projetos.json'
import { amparoApp } from './gerado/amparo-app'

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
  /** Capa dos apps na /projetos (rodada 32): 12 telas reais e diferentes do mosaico 3D (4 × 3). */
  capaMosaico?: string[]
  /** Fundo da capa dos apps (rodada 36): a cor principal, tirada do header das telas. */
  corCapa?: string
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
      { nome: 'three.js + R3F', uso: 'esfera de partículas, carregada sob demanda' },
      { nome: 'GSAP + Lenis', uso: 'animações e rolagem suave' },
      { nome: 'React 19 + Vite', uso: 'base da página, em TypeScript' },
      { nome: 'Tailwind CSS', uso: 'estilos' },
      { nome: 'Netlify', uso: 'publicação' },
    ],
    resultado:
      'No ar em lp.amparo-sos.com.br e apresentada no XXIII Congresso Científico da UNIRP.',
    paginas: [],
    link: 'https://lp.amparo-sos.com.br',
  },
  {
    slug: 'amparo-app',
    // Rodada 34: as 12 telas de `manifest.capa` das capturas do app (`npm run telas`), em 900w.
    capaMosaico: amparoApp.capa.map((id) => `telas/${id}-900`),
    // Ameixa do header das telas (degradê #64354E → #834362; este é o meio, o tom mais presente).
    corCapa: '#6E3A55',
    destaque: 1,
    nome: 'Amparo (app)',
    tipo: 'App',
    categoria: 'Projeto próprio · TCC',
    papel: 'UX/UI + Full-stack',
    // TODO(Mario): front-end do app a confirmar (React Native + Expo ou web app). Até lá, só o
    // que é certo no repositório.
    stack: [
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
      { nome: 'NestJS', uso: 'API com JWT, throttling, Helmet e bcrypt' },
      { nome: 'Supabase', uso: 'PostgreSQL com RLS e Storage privado' },
      { nome: 'Python + FastAPI', uso: 'serviço de IA que classifica o risco' },
      { nome: 'scikit-learn', uso: 'modelo Random Forest' },
      { nome: 'Figma', uso: 'telas e fluxos do app' },
    ],
    // Abertura com a foto (também o fundo desfocado da capa), Início com o SOS e a rede de apoio.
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
    stack: ['three.js', 'Node.js', 'React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'GSAP'],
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
      { nome: 'three.js', uso: 'modelo 3D carregado sob demanda' },
      { nome: 'Node.js', uso: 'envio do lead por e-mail' },
      { nome: 'sharp, ffmpeg, gltf-transform', uso: 'otimização de imagens, vídeo e 3D' },
      { nome: 'React 19 + Vite', uso: 'base da página, em TypeScript' },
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
    stack: ['HTML', 'CSS', 'JavaScript', 'jQuery'],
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
      { nome: 'jQuery', uso: 'interações e entradas no scroll' },
      { nome: 'GTM', uso: 'tags e Consent Mode v2' },
      { nome: 'JSON-LD', uso: 'dados estruturados para buscadores' },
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
    capaMosaico: [
      'telas/acesso-01',
      'telas/home-02',
      'telas/agendamento-01',
      'telas/historico-01',
      'telas/agendamento-02',
      'telas/acesso-03',
      'telas/home-01',
      'telas/historico-02',
      'telas/acesso-05',
      'telas/agendamento-03',
      'telas/historico-03',
      'telas/acesso-08',
    ],
    // Amarelo do header das telas (home e histórico). Rodada 36: conferido contra a base
    // preto-marrom do app (#100E0A) com o amarelo só na luz e na malha; o amarelo cheio dá mais
    // contraste com as telas escuras.
    corCapa: '#EFB61C',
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
    capaMosaico: p.capaMosaico?.map((t) => `${pasta}/${t}`),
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
