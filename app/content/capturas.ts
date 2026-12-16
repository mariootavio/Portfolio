import { amparoApp, TAMANHOS_TELA } from './gerado/amparo-app'

/**
 * Manifests das capturas (gerados pelo `npm run slices` em `public/images/projetos/<slug>/`),
 * lidos no build: o SiteViewer sabe largura/altura de cada fatia antes de carregar (sem CLS) e o
 * HTML pré-renderizado já traz a primeira fatia.
 */
export type Fatia = { arquivo: string; largura: number; altura: number; variantes?: string[] }
export type ManifestSite = {
  slug: string
  tipo: 'site'
  formatos: string[]
  largura: number
  altura: number
  larguras: number[]
  fatias: Fatia[]
}

const arquivos = import.meta.glob<ManifestSite>('../../public/images/projetos/*/manifest.json', {
  eager: true,
  import: 'default',
})

const porSlug = new Map<string, ManifestSite>()
for (const m of Object.values(arquivos)) if (m.tipo === 'site') porSlug.set(m.slug, m)

export const manifestSite = (slug: string) => porSlug.get(slug)

/**
 * Tela de app. Antigas (Figma, `npm run slices`): `arquivo` + `.avif/.webp` (780w) e `-390.webp`.
 * Novas (capturas do app, `npm run telas`, rodada 34): `tamanhos` diz as larguras geradas
 * (`arquivo` + `-450.webp` / `-900.webp`) e `inteira` é a tela inteira (só no lightbox).
 */
export type Tela = {
  arquivo: string
  largura: number
  altura: number
  legenda: string
  titulo?: string
  tamanhos?: readonly number[]
  inteira?: { arquivo: string; largura: number; altura: number }
}
export type Fluxo = { id: string; nome: string; descricao?: string; telas: Tela[] }
export type VideoApp = {
  webm: string
  mp4: string
  poster: string
  largura: number
  altura: number
}
export type ManifestApp = {
  slug: string
  tipo: 'app'
  formatos: string[]
  larguraTela: number
  densidade: number
  fluxos: Fluxo[]
  video?: VideoApp
}

const apps = new Map<string, ManifestApp>()
for (const m of Object.values(arquivos) as unknown as (ManifestSite | ManifestApp)[])
  if (m.tipo === 'app') apps.set(m.slug, m)

/** Amparo app (rodada 34): módulo gerado pelo `npm run telas`, fora do public. */
const comTamanhos = <T extends object>(t: T) => ({ ...t, tamanhos: TAMANHOS_TELA })
apps.set('amparo-app', {
  slug: 'amparo-app',
  tipo: 'app',
  formatos: ['webp'],
  larguraTela: amparoApp.telaBase.largura,
  densidade: 2,
  fluxos: amparoApp.fluxos.map((f) => ({ ...f, telas: f.telas.map(comTamanhos) })),
  video: amparoApp.video,
})

export const manifestApp = (slug: string) => apps.get(slug)

/**
 * Jornada de cada app (PhoneJourney): telas na ordem sugerida no COPY §4.2.1. O texto de cada
 * etapa é a legenda da própria tela (vem do Figma, nada inventado).
 */
const JORNADAS: Record<string, string[]> = {
  'lava-jato-carlinhos': [
    'telas/acesso-01',
    'telas/acesso-02',
    'telas/home-02',
    'telas/agendamento-01',
    'telas/agendamento-02',
    'telas/agendamento-03',
    'telas/historico-03',
  ],
}

export type Etapa = Tela & { fluxo: string; texto?: string }

export function jornada(m: ManifestApp): Etapa[] {
  // Amparo app: a jornada vem do manifest das capturas (título + texto de cada etapa).
  if (m.slug === 'amparo-app') return amparoApp.jornada.map(comTamanhos)
  const todas = new Map(
    m.fluxos.flatMap((f) => f.telas.map((t) => [t.arquivo, { ...t, fluxo: f.nome }])),
  )
  return (JORNADAS[m.slug] ?? []).flatMap((a) => (todas.has(a) ? [todas.get(a)!] : []))
}
