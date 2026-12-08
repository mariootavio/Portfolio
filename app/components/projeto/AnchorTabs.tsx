import clsx from 'clsx'
import { useEffect, useRef, useState } from 'react'
import { ScrollTrigger } from '~/lib/gsap'

export type Aba = { id: string; rotulo: string }

/**
 * AnchorTabs (DESIGN §6.15): abas do case grudadas logo abaixo do header, com o indicador azul
 * deslizando para a seção que está na tela. São links de âncora (a cortina de rota rola até a
 * seção sem trocar de página).
 */
export function AnchorTabs({ abas }: { abas: Aba[] }) {
  const [ativa, setAtiva] = useState(abas[0]?.id)
  const lista = useRef<HTMLUListElement>(null)
  const indicador = useRef<HTMLSpanElement>(null)

  // Altura das abas: a barra do visualizador gruda logo abaixo delas.
  useEffect(() => {
    document.documentElement.style.setProperty('--abas-h', '57px')
    return () => {
      document.documentElement.style.removeProperty('--abas-h')
    }
  }, [])

  useEffect(() => {
    const sts = abas.map((a) => {
      const el = document.getElementById(a.id)
      return ScrollTrigger.create({
        trigger: el,
        start: 'top 45%',
        end: 'bottom 45%',
        onToggle: (self) => self.isActive && setAtiva(a.id),
      })
    })
    return () => sts.forEach((s) => s.kill())
  }, [abas])

  // Indicador: posição e largura da aba ativa (só transform, sem layout).
  useEffect(() => {
    const el = lista.current?.querySelector<HTMLElement>(`[data-aba="${ativa}"]`)
    const ind = indicador.current
    if (!el || !ind) return
    ind.style.transform = `translateX(${el.offsetLeft}px) scaleX(${el.offsetWidth})`
    el.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  }, [ativa])

  return (
    <nav
      aria-label="Seções do projeto"
      className="sticky top-(--topo-fixo) z-20 h-[57px] border-b border-linha bg-preto/92 backdrop-blur-[8px]"
    >
      <div className="container-site">
        <ul ref={lista} className="relative flex [scrollbar-width:none] gap-1 overflow-x-auto">
          {abas.map((a) => (
            <li key={a.id}>
              <a
                href={`#${a.id}`}
                data-aba={a.id}
                aria-current={a.id === ativa ? 'location' : undefined}
                className={clsx(
                  'inline-flex h-14 items-center px-3 label whitespace-nowrap transition-colors duration-300 md:px-4',
                  a.id === ativa ? 'text-texto' : 'text-texto-2 hover:text-texto',
                )}
              >
                {a.rotulo}
              </a>
            </li>
          ))}
          <span
            ref={indicador}
            aria-hidden
            className="absolute bottom-0 left-0 h-0.5 w-px origin-left bg-azul transition-transform duration-500 ease-out-expo"
          />
        </ul>
      </div>
    </nav>
  )
}
