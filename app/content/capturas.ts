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

export type Tela = { arquivo: string; largura: number; altura: number; legenda: string }
export type Fluxo = { id: string; nome: string; telas: Tela[] }
export type ManifestApp = {
  slug: string
  tipo: 'app'
  formatos: string[]
  larguraTela: number
  densidade: number
  fluxos: Fluxo[]
}

const apps = new Map<string, ManifestApp>()
for (const m of Object.values(arquivos) as unknown as (ManifestSite | ManifestApp)[])
  if (m.tipo === 'app') apps.set(m.slug, m)

export const manifestApp = (slug: string) => apps.get(slug)

/**
 * Jornada de cada app (PhoneJourney): telas na ordem sugerida no COPY §4.2.1. O texto de cada
 * etapa é a legenda da própria tela (vem do Figma, nada inventado).
 */
const JORNADAS: Record<string, string[]> = {
  'amparo-app': [
    'telas/acesso-01',
    'telas/acesso-05',
    'telas/cadastro-01',
    'telas/cadastro-06',
    'telas/home-01',
    'telas/rede-de-apoio-01',
    'telas/modo-disfarce-01',
  ],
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

export type Etapa = Tela & { fluxo: string }

export function jornada(m: ManifestApp): Etapa[] {
  const todas = new Map(
    m.fluxos.flatMap((f) => f.telas.map((t) => [t.arquivo, { ...t, fluxo: f.nome }])),
  )
  return (JORNADAS[m.slug] ?? []).flatMap((a) => (todas.has(a) ? [todas.get(a)!] : []))
}
