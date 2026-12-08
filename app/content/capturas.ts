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
