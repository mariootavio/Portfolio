import type { RefObject } from 'react'
import { gsap, useGSAP } from './gsap'

/**
 * `useGSAP` adiado (rodada 10): a montagem das animações de cada seção abaixo da dobra roda numa
 * fila, uma seção por tarefa, num momento livre (`requestIdleCallback`), na ordem da página (a
 * ordem dos efeitos do React). Antes, todas rodavam juntas no commit da hidratação: uma tarefa de
 * ~2s com CPU 4x (SplitText, timelines, pins e as leituras de layout do ScrollTrigger).
 * Cada ScrollTrigger criado depois da carga se mede sozinho; como a fila segue de cima para baixo,
 * um pin novo só empurra o que ainda vai ser montado.
 * A função pode devolver a limpeza (como no `useGSAP`); tudo é revertido ao desmontar.
 */
type Montar = () => void | (() => void)

const fila: (() => void)[] = []
let agendado = false

function proximo() {
  agendado = false
  const tarefa = fila.shift()
  tarefa?.()
  if (fila.length) agendar()
}

/** Rodada 11: a fila só começa depois das fontes (SplitText e medidas com a fonte certa). */
let fontes: Promise<unknown> | null = null

function agendar() {
  if (agendado) return
  agendado = true
  fontes ??= document.fonts?.ready ?? Promise.resolve()
  void fontes.then(pedirOcioso)
}

function pedirOcioso() {
  if ('requestIdleCallback' in window) window.requestIdleCallback(proximo, { timeout: 800 })
  else setTimeout(proximo, 16)
}

export function useGSAPOcioso(montar: Montar, { scope }: { scope: RefObject<Element | null> }) {
  useGSAP(
    () => {
      let ctx: gsap.Context | null = null
      let vivo = true
      const tarefa = () => {
        if (!vivo || !scope.current) return
        ctx = gsap.context(montar, scope.current)
      }
      fila.push(tarefa)
      agendar()
      return () => {
        vivo = false
        const i = fila.indexOf(tarefa)
        if (i >= 0) fila.splice(i, 1)
        ctx?.revert()
      }
    },
    { scope },
  )
}
