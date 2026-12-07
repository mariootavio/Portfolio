/**
 * Navegação do shell (prompt 02). O `PageTransition` registra aqui a função que toca a cortina e
 * navega; o Header, a palette e qualquer link interno passam por `irPara`.
 */
import { getLenis, prefersReducedMotion, scrollToHash } from './gsap'

type Navegar = (to: string) => void

let navegar: Navegar | null = null
export const registrarNavegacao = (fn: Navegar | null) => {
  navegar = fn
}

/** Abre a palette (botão do header, rodapé). */
export const PALETTE_EVENT = 'mo:palette'
export const abrirPalette = () => window.dispatchEvent(new Event(PALETTE_EVENT))

/** Toast global (`e-mail copiado ✓`). */
export const TOAST_EVENT = 'mo:toast'
export const mostrarToast = (texto: string) =>
  window.dispatchEvent(new CustomEvent<string>(TOAST_EVENT, { detail: texto }))

export function rolarAoTopo() {
  const lenis = getLenis()
  if (lenis) lenis.scrollTo(0, { duration: 1.2, force: true })
  else window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
}

/**
 * Vai para um caminho interno (`/projetos`, `/#sobre`, `/projetos/amparo-landing`).
 * Na mesma página, só rola até a âncora (ou ao topo); em outra rota, chama a cortina.
 */
export function irPara(href: string) {
  const url = new URL(href, location.href)
  if (url.pathname === location.pathname) {
    if (url.hash) {
      if (scrollToHash(url.hash)) history.replaceState(history.state, '', url.hash)
    } else rolarAoTopo()
    return
  }
  const destino = url.pathname + url.search + url.hash
  if (navegar) navegar(destino)
  else location.assign(destino)
}
