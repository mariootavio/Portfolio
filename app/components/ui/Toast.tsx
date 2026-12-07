import { useEffect, useRef, useState } from 'react'
import { TOAST_EVENT } from '~/lib/navegacao'

/**
 * Toast global (COPY §1.4): mono, 2s, `aria-live="polite"`. A região fica sempre no DOM para o
 * leitor de tela anunciar a troca de texto. Disparado por `mostrarToast()`.
 */
export function Toast() {
  const [texto, setTexto] = useState('')
  const timer = useRef<number>(undefined)

  useEffect(() => {
    const on = (e: Event) => {
      setTexto((e as CustomEvent<string>).detail)
      clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setTexto(''), 2000)
    }
    window.addEventListener(TOAST_EVENT, on)
    return () => {
      window.removeEventListener(TOAST_EVENT, on)
      clearTimeout(timer.current)
    }
  }, [])

  return (
    <output
      aria-live="polite"
      data-theme="escuro"
      className="pointer-events-none fixed inset-x-0 bottom-6 z-[110] flex justify-center px-5"
    >
      {texto && (
        <p className="animate-[toast-in_.3s_var(--ease-out-expo)] rounded-sm border border-linha bg-grafite px-4 py-2.5 code text-texto motion-reduce:animate-none">
          {texto}
        </p>
      )}
    </output>
  )
}
