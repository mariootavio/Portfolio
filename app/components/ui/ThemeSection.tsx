import clsx from 'clsx'
import { VIRADA } from '~/lib/viradas'
import type { ComponentPropsWithRef, ReactNode } from 'react'
import { GridLines } from './GridLines'

export type Tema = 'escuro' | 'claro'

type Props = {
  tema: Tema
  children: ReactNode
  /**
   * Fundo: `grade` (12 colunas visíveis, padrão nas páginas internas), `pontos` (malha de pontos em
   * CSS, usada na home desde 08/12), `linhas` (a grade que desce ao entrar, no tom próprio: Sobre)
   * ou `liso`.
   */
  fundo?: 'grade' | 'pontos' | 'linhas' | 'liso'
  /**
   * Virada arredondada (rodada 8): decidida por `temVirada` (`lib/viradas.ts`) na lista de seções da
   * página, só onde a cor muda. Sobe 48px (28 no mobile) com topo de raio 48 (28).
   */
  virada?: boolean
  /** Classe do container interno (`container-site`). */
  containerClassName?: string
  className?: string
} & Omit<ComponentPropsWithRef<'section'>, 'children' | 'className'>

/**
 * Shell de seção (DESIGN §3.2 e §5): aplica `data-theme`, fundo e texto do tema, `container-site`
 * e `overflow: clip` (nunca `hidden`, senão o sticky quebra). Espaçamento padrão `py-20`/`py-28`.
 */
export function ThemeSection({
  tema,
  children,
  fundo = 'grade',
  virada,
  containerClassName,
  className,
  ...rest
}: Props) {
  return (
    <section
      data-theme={tema}
      data-tema={tema}
      className={clsx(
        'relative overflow-clip bg-fundo text-texto',
        fundo === 'pontos' && 'fundo-pontos',
        virada && VIRADA,
        className,
      )}
      {...rest}
    >
      {fundo === 'grade' && <GridLines />}
      {fundo === 'linhas' && <GridLines desenhar />}
      <div className={clsx('relative container-site py-20 md:py-28', containerClassName)}>
        {children}
      </div>
    </section>
  )
}
