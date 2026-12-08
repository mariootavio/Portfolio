/**
 * Helper de `meta` por rota (COPY.md §6). Cada rota exporta
 * `export const meta = () => seo({ title, description, path })`.
 */
import { SITE_URL } from './config'

type MetaDescriptor = Record<string, unknown>

type SeoInput = {
  title: string
  description?: string
  /** Caminho canônico (`/projetos/amparo-landing`). Sem ele, não gera canonical/og:url. */
  path?: string
  /** Imagem OG relativa a `public/` (`/og/og-home.png`). */
  image?: string
  noindex?: boolean
  type?: 'website' | 'article'
  /** Dados estruturados (JSON-LD), viram `<script type="application/ld+json">`. */
  jsonLd?: Record<string, unknown>
}

/** Corta a description em até 155 caracteres sem quebrar palavra. */
export function limitarDescricao(texto: string, max = 155) {
  if (texto.length <= max) return texto
  const corte = texto.slice(0, max - 1)
  return corte.slice(0, corte.lastIndexOf(' ')).replace(/[,.;:]$/, '') + '…'
}

export function seo({
  title,
  description,
  path,
  image = '/og/og-home.png',
  noindex,
  type = 'website',
  jsonLd,
}: SeoInput): MetaDescriptor[] {
  const desc = description ? limitarDescricao(description) : undefined
  const url = path ? new URL(path, SITE_URL).href : undefined
  const tags: MetaDescriptor[] = [
    { title },
    { property: 'og:type', content: type },
    { property: 'og:locale', content: 'pt_BR' },
    { property: 'og:site_name', content: 'Mario Otavio' },
    { property: 'og:title', content: title },
    { property: 'og:image', content: new URL(image, SITE_URL).href },
    { name: 'twitter:card', content: 'summary_large_image' },
  ]
  if (desc) {
    tags.push({ name: 'description', content: desc }, { property: 'og:description', content: desc })
  }
  if (url) {
    tags.push(
      { property: 'og:url', content: url },
      { tagName: 'link', rel: 'canonical', href: url },
    )
  }
  if (noindex) tags.push({ name: 'robots', content: 'noindex, nofollow' })
  if (jsonLd) tags.push({ 'script:ld+json': jsonLd })
  return tags
}
