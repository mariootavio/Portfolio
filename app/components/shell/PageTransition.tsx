import { useEffect, useLayoutEffect, useRef } from 'react'
import { useLocation, useNavigate, useNavigationType } from 'react-router'
import { rotaCortina } from '~/content/copy'
import { projetos } from '~/content/projetos'
import { getLenis, gsap, prefersReducedMotion, ScrollTrigger, scrollToHash } from '~/lib/gsap'
import { irPara, registrarNavegacao } from '~/lib/navegacao'

// No servidor (pré-render) o useLayoutEffect só gera aviso; o efeito é do cliente.
const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

/** Nome da página de destino, mostrado na cortina (projeto pelo nome no case). */
function nomeDaRota(pathname: string) {
  const p = pathname.replace(/\/+$/, '') || '/'
  if (p === '/') return rotaCortina.inicio
  if (p === '/projetos') return rotaCortina.projetos
  const slug = p.match(/^\/projetos\/([^/]+)$/)?.[1]
  return projetos.find((x) => x.slug === slug)?.nome ?? rotaCortina.naoEncontrada
}

const DURACAO = 0.4
const EASE = 'power3.inOut'

/** Link interno que a cortina deve interceptar (mesma origem, clique simples, sem nova aba). */
function linkInterno(e: MouseEvent): HTMLAnchorElement | null {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
    return null
  const a = (e.target as Element | null)?.closest?.('a[href]')
  if (!(a instanceof HTMLAnchorElement)) return null
  if (a.target && a.target !== '_self') return null
  if (a.hasAttribute('download') || a.dataset.semCortina !== undefined) return null
  // Clique que encerra um arrasto (roda do hero) não navega.
  if (a.closest('[data-arrastando]')) return null
  const url = new URL(a.href)
  if (url.origin !== location.origin) return null
  // Arquivos estáticos (CV em PDF, imagens) seguem o navegador.
  if (/\.[a-z0-9]+$/i.test(url.pathname)) return null
  return a
}

/** Foca o h1 da página nova sem rolar (leitor de tela anuncia a página). */
function focarH1() {
  const h1 = document.querySelector<HTMLElement>('main h1')
  if (!h1) return
  if (!h1.hasAttribute('tabindex')) h1.setAttribute('tabindex', '-1')
  h1.focus({ preventScroll: true })
}

/**
 * Troca de página (DESIGN §7, COPY §1.5): cortina `preto` sobe 0.4s com a rota em mono, a rota
 * troca por baixo e a cortina continua subindo, revelando a página nova. Rola ao topo (ou até a
 * âncora) e foca o `h1`. Com movimento reduzido, troca seca.
 *
 * Intercepta, na fase de captura, todo clique em link interno: o efeito vale no site inteiro sem
 * cada componente saber da cortina. `data-sem-cortina` no link desliga.
 */
export function PageTransition() {
  const navigate = useNavigate()
  const location = useLocation()
  const tipo = useNavigationType()
  const cortina = useRef<HTMLDivElement>(null)
  const rotulo = useRef<HTMLParagraphElement>(null)
  const coberto = useRef(false)
  const primeira = useRef(true)
  const caminhoAnterior = useRef(location.pathname)

  // Registra a navegação com cortina e intercepta os cliques em links internos.
  useEffect(() => {
    registrarNavegacao((to) => {
      const el = cortina.current
      if (prefersReducedMotion() || !el) {
        navigate(to)
        return
      }
      if (rotulo.current)
        rotulo.current.textContent = nomeDaRota(new URL(to, window.location.href).pathname)
      coberto.current = true
      gsap.killTweensOf(el)
      gsap.fromTo(
        el,
        { yPercent: 100, visibility: 'visible' },
        { yPercent: 0, duration: DURACAO, ease: EASE, onComplete: () => navigate(to) },
      )
    })

    const onClick = (e: MouseEvent) => {
      const a = linkInterno(e)
      if (!a) return
      // Com o defaultPrevented, o <Link> do React Router não navega: quem navega é a cortina.
      // O onClick do próprio link ainda roda (ex.: fechar o menu mobile); a navegação vem depois.
      e.preventDefault()
      const href = a.href
      setTimeout(() => irPara(href), 0)
    }
    window.addEventListener('click', onClick, { capture: true })
    return () => {
      registrarNavegacao(null)
      window.removeEventListener('click', onClick, { capture: true })
    }
  }, [navigate])

  // Rota nova: topo/âncora, foco, Lenis e ScrollTrigger recalculados, cortina sai.
  useIsoLayoutEffect(() => {
    if (primeira.current) {
      primeira.current = false
      return
    }
    // Mesma página (só a busca mudou, ex.: `?tipo=apps` no filtro): nada de cortina nem topo.
    if (location.pathname === caminhoAnterior.current) return
    caminhoAnterior.current = location.pathname
    const el = cortina.current
    const lenis = getLenis()

    if (tipo !== 'POP') {
      if (lenis) lenis.scrollTo(0, { immediate: true, force: true })
      else window.scrollTo(0, 0)
    }
    lenis?.resize()

    // Voltar/avançar do navegador: a cortina não subiu antes; cobre já e revela.
    if (el && !coberto.current && !prefersReducedMotion()) {
      if (rotulo.current) rotulo.current.textContent = nomeDaRota(location.pathname)
      gsap.set(el, { yPercent: 0, visibility: 'visible' })
      coberto.current = true
    }

    const depois = () => {
      ScrollTrigger.refresh()
      if (!(location.hash && scrollToHash(location.hash))) focarH1()
    }

    if (el && coberto.current) {
      coberto.current = false
      gsap.to(el, {
        yPercent: -100,
        duration: DURACAO,
        ease: EASE,
        delay: 0.05,
        onComplete: () => {
          gsap.set(el, { visibility: 'hidden', yPercent: 100 })
          depois()
        },
      })
    } else requestAnimationFrame(depois)
  }, [location.key])

  return (
    <div
      ref={cortina}
      aria-hidden
      data-theme="escuro"
      className="invisible fixed inset-0 z-[100] flex items-center justify-center bg-preto"
    >
      <p ref={rotulo} className="h3 text-branco" />
    </div>
  )
}
