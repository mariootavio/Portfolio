import type { Tela } from '~/content/capturas'

type Props = {
  slug: string
  tela: Tela
  /** `alt` da tela (a legenda vira o texto alternativo). */
  alt?: string
  eager?: boolean
  className?: string
  /** Largura exibida, para o navegador escolher entre 450w e 900w (telas novas). */
  sizes?: string
}

/**
 * Uma tela do app, com tamanho fixo para não causar CLS. Telas antigas (Figma): AVIF/WebP em 780px
 * (390 em 2x). Telas novas (rodada 34, `tamanhos`): WebP em 450w e 900w por `srcset`.
 */
export function TelaImg({ slug, tela, alt = '', eager, className, sizes }: Props) {
  const base = `/images/projetos/${slug}/${tela.arquivo}`
  const comum = {
    width: tela.largura,
    height: tela.altura,
    loading: eager ? ('eager' as const) : ('lazy' as const),
    decoding: 'async' as const,
    className: className ?? 'size-full object-cover object-top',
  }
  if (tela.tamanhos)
    return (
      <img
        src={`${base}-${tela.tamanhos[0]}.webp`}
        srcSet={tela.tamanhos.map((w) => `${base}-${w}.webp ${w}w`).join(', ')}
        sizes={sizes ?? '(min-width: 1024px) 300px, 50vw'}
        alt={alt}
        {...comum}
      />
    )
  return (
    <picture>
      <source type="image/avif" srcSet={`${base}.avif`} />
      <img src={`${base}.webp`} alt={alt} {...comum} />
    </picture>
  )
}
