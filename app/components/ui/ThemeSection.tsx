import clsx from 'clsx'
import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import { GridLines } from './GridLines'

export type Tema = 'escuro' | 'claro'

type Props = {
  tema: Tema
  children: ReactNode
  /** Mostra a grade visível (padrão: sim). */
  grade?: boolean
  /** Seção que sobe 48px sobre a anterior com topo arredondado (claras e #projetos). */
  sobe?: boolean
  /** Classe do container interno (`container-site`). */
  containerClassName?: string
  className?: string
} & Omit<ComponentPropsWithoutRef<'section'>, 'children' | 'className'>

/**
 * Shell de seção (DESIGN §3.2 e §5): aplica `data-theme`, fundo e texto do tema, `container-site`
 * e `overflow: clip` (nunca `hidden`, senão o sticky quebra). Espaçamento padrão `py-20`/`py-28`.
 */
export function ThemeSection({
  tema,
  children,
  grade = true,
  sobe,
  containerClassName,
  className,
  ...rest
}: Props) {
  return (
    <section
      data-theme={tema}
      className={clsx(
        'relative overflow-clip bg-fundo text-texto',
        sobe && 'z-10 -mt-12 rounded-t-section',
        className,
      )}
      {...rest}
    >
      {grade && <GridLines />}
      <div className={clsx('relative container-site py-20 md:py-28', containerClassName)}>
        {children}
      </div>
    </section>
  )
}
