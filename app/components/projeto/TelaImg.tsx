import type { Tela } from '~/content/capturas'

type Props = {
  slug: string
  tela: Tela
  /** `alt` da tela (a legenda vira o texto alternativo). */
  alt?: string
  eager?: boolean
  className?: string
}

/** Uma tela do app (AVIF/WebP, 780px = 390 em 2x), com tamanho fixo para não causar CLS. */
export function TelaImg({ slug, tela, alt = '', eager, className }: Props) {
  const base = `/images/projetos/${slug}/${tela.arquivo}`
  return (
    <picture>
      <source type="image/avif" srcSet={`${base}.avif`} />
      <img
        src={`${base}.webp`}
        alt={alt}
        width={tela.largura}
        height={tela.altura}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className={className ?? 'size-full object-cover object-top'}
      />
    </picture>
  )
}
