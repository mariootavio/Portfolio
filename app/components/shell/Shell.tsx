import { useEffect, type ReactNode } from 'react'
import { useMatches } from 'react-router'
import { consoleEasterEgg } from '~/content/copy'
import { startSmoothScroll, vigiarAltura } from '~/lib/gsap'
import { viradaFooter, type HandleRota } from '~/lib/viradas'
import { CommandPalette } from './CommandPalette'
import { Cursor } from './Cursor'
import { Footer } from './Footer'
import { Header } from './Header'
import { PageTransition } from './PageTransition'
import { SkipLink } from './SkipLink'
import { Toast } from '~/components/ui/Toast'

let consoleMostrado = false

/** Easter egg do COPY §1.6: uma vez por carregamento, só no cliente. */
function mostrarConsole() {
  if (consoleMostrado) return
  consoleMostrado = true
  const [titulo, ...linhas] = consoleEasterEgg
  console.log(
    `%c${titulo}`,
    'font: 700 14px "IBM Plex Mono", monospace; color: #8fb0ff; background: #0a0b0d; padding: 6px 10px;',
  )
  console.log(`%c${linhas.join('\n')}`, 'font: 12px "IBM Plex Mono", monospace; line-height: 1.6;')
}

/**
 * Layout raiz (prompt 02): SkipLink, Header, `<main id="conteudo">` (vem de cada rota), Footer,
 * Cursor, CommandPalette, PageTransition e Toast. O Lenis nasce aqui (nunca com movimento
 * reduzido); a cada rota o PageTransition faz o `resize` dele e o `ScrollTrigger.refresh()`.
 */
export function Shell({ children }: { children: ReactNode }) {
  // O footer (preto) sobe com virada se a página termina noutra cor (`handle.temaFim` da rota).
  const matches = useMatches()
  const temaFim = (matches.at(-1)?.handle as HandleRota | undefined)?.temaFim ?? 'escuro'
  useEffect(() => {
    mostrarConsole()
    const pararLenis = startSmoothScroll()
    const pararAltura = vigiarAltura()
    return () => {
      pararLenis()
      pararAltura()
    }
  }, [])

  return (
    <>
      <SkipLink />
      <Header />
      {children}
      <Footer virada={viradaFooter(temaFim)} />
      <Cursor />
      <CommandPalette />
      <PageTransition />
      <Toast />
    </>
  )
}
