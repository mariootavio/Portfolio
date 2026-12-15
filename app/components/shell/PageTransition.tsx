import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { PrefetchPageLinks, useLocation, useNavigate, useNavigationType } from 'react-router'
import { getLenis, gsap, prefersReducedMotion, ScrollTrigger, scrollToHash } from '~/lib/gsap'
import { irPara, registrarNavegacao } from '~/lib/navegacao'

// No servidor (pré-render) o useLayoutEffect só gera aviso; o efeito é do cliente.
const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

const MAX_FAIXAS = 6
const EASE = 'power3.inOut'
/** Cobrir: cada faixa sobe em 0.4s, 0.04s depois da vizinha (esquerda → direita). */
const ENTRADA = { duracao: 0.4, stagger: 0.04 }
/** Revelar: continua subindo em 0.42s, 0.03s entre faixas (direita → esquerda). */
const SAIDA = { duracao: 0.42, stagger: 0.03 }
/** O máximo esperando a página nova (o "_" pisca enquanto isso). */
const ESPERA_MAX = 1200
/** Véu do movimento reduzido. */
const VEU = 0.2

/** 6 faixas no desktop, 4 de 768 a 1279px, 3 no mobile. */
const contarFaixas = () => (innerWidth >= 1280 ? 6 : innerWidth >= 768 ? 4 : 3)

/** Link interno que a transição deve interceptar (mesma origem, clique simples, sem nova aba). */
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

/** Foca o h1 da página nova sem rolar (leitor de tela). */
function focarH1() {
  const h1 = document.querySelector<HTMLElement>('main h1')
  if (!h1) return
  if (!h1.hasAttribute('tabindex')) h1.setAttribute('tabindex', '-1')
  h1.focus({ preventScroll: true })
}

/** Página nova pronta: imagens do 1º viewport decodificadas, no máximo 1.2s. */
function paginaPronta(main: HTMLElement | null) {
  const imgs = main
    ? [...main.querySelectorAll('img')].filter((i) => {
        const r = i.getBoundingClientRect()
        return r.bottom > 0 && r.top < innerHeight && r.width > 0
      })
    : []
  const decodificar = Promise.all(imgs.map((i) => i.decode().catch(() => {})))
  return Promise.race([decodificar, new Promise((ok) => setTimeout(ok, ESPERA_MAX))])
}

/** Toca uma timeline pausada "na mão" pelo ticker (a global fica pausada durante a troca). */
function tocar(tl: gsap.core.Timeline) {
  return new Promise<void>((ok) => {
    const passo = (_t: number, dt: number) => {
      tl.time(Math.min(tl.duration(), tl.time() + Math.min(dt, 50) / 1000))
      if (tl.progress() < 1) return
      gsap.ticker.remove(passo)
      ok()
    }
    gsap.ticker.add(passo)
  })
}

/**
 * Troca de página (rodada 31, site inteiro): uma cortina azul em faixas verticais (#2B59FF; 6 no
 * desktop, 4 no tablet, 3 no mobile) sobe cobrindo a tela da esquerda para a direita, segura com o
 * "_" do logo piscando no centro enquanto a rota nova carrega (rota renderizada + imagens do 1º
 * viewport, no máximo 1.2s) e continua subindo da direita para a esquerda, revelando a página
 * nova. Sem texto. A página antiga desce 40px e vai a 0.6; a nova sobe de 40px com fade.
 * - Intercepta, na captura, todo clique em link interno (`data-sem-cortina` desliga); externos,
 *   nova aba, Ctrl/Cmd/Shift/meio e âncoras na mesma página passam direto (`irPara`).
 * - As animações de entrada da página nova só começam depois que a última faixa sai: com a tela
 *   coberta, a timeline global do GSAP fica pausada (os tweens e ScrollTriggers da página nova
 *   nascem parados) e a saída é tocada à parte pelo ticker; no fim, `ScrollTrigger.refresh()` e a
 *   global volta. Os ScrollTriggers da página antiga morrem no `revert` do `useGSAP` de cada rota.
 * - Voltar/avançar: só a saída (as faixas já começam cobrindo). Primeira carga: nada.
 * - Rola ao topo com a tela coberta (Lenis `immediate`), foca o h1 e anuncia o título (aria-live).
 * - Movimento reduzido: um véu azul entra e sai com fade de 0.2s.
 * - Fora da troca o overlay fica `display: none`; só transform e opacidade.
 */
export function PageTransition() {
  const navigate = useNavigate()
  const location = useLocation()
  const tipo = useNavigationType()
  const raiz = useRef<HTMLDivElement>(null)
  const veu = useRef<HTMLDivElement>(null)
  const cursor = useRef<SVGSVGElement>(null)
  const anuncio = useRef<HTMLOutputElement>(null)
  const ocupado = useRef(false)
  const coberto = useRef(false)
  const primeira = useRef(true)
  const caminhoAnterior = useRef(location.pathname)
  const [prefetch, setPrefetch] = useState<string | null>(null)

  const faixas = () => [
    ...(raiz.current?.querySelectorAll<HTMLElement>('[data-transicao-faixa]') ?? []),
  ]

  /** Arma as faixas visíveis (largura com 1px de sobra, sem fresta) e mostra o overlay. */
  const armar = (y: number) => {
    const n = contarFaixas()
    const todas = faixas()
    todas.forEach((f, i) => {
      f.style.display = i < n ? 'block' : 'none'
      f.style.left = `${(i * 100) / n}%`
      f.style.width = `calc(${100 / n}% + 1px)`
    })
    gsap.set(todas.slice(0, n), { yPercent: y })
    raiz.current!.style.display = 'block'
    return todas.slice(0, n)
  }

  // Registra a navegação com a transição e intercepta os cliques em links internos.
  useEffect(() => {
    // Toda troca começa no topo, também no voltar/avançar (sem restauração do navegador).
    history.scrollRestoration = 'manual'
    registrarNavegacao((to) => {
      if (ocupado.current) return
      const el = raiz.current
      if (!el) return navigate(to)
      ocupado.current = true
      setPrefetch(new URL(to, window.location.href).pathname)

      if (prefersReducedMotion()) {
        const v = veu.current!
        el.style.display = 'block'
        gsap.fromTo(
          v,
          { opacity: 0 },
          {
            opacity: 1,
            duration: VEU,
            ease: 'none',
            onComplete: () => {
              coberto.current = true
              navigate(to)
            },
          },
        )
        return
      }

      const lista = armar(100)
      gsap.set(cursor.current, { opacity: 0 })
      const main = document.getElementById('conteudo')
      const total = ENTRADA.duracao + ENTRADA.stagger * (lista.length - 1)
      gsap
        .timeline({
          onComplete: () => {
            coberto.current = true
            // Com a tela coberta, nada da página nova anda até a última faixa sair.
            gsap.globalTimeline.pause()
            navigate(to)
          },
        })
        .to(lista, { yPercent: 0, duration: ENTRADA.duracao, ease: EASE, stagger: ENTRADA.stagger })
        .to(main, { y: 40, opacity: 0.6, duration: total, ease: EASE }, 0)
        // O "_" aparece assim que as faixas do meio cobrem o centro da tela.
        .set(
          cursor.current,
          { opacity: 1 },
          ENTRADA.duracao + ENTRADA.stagger * Math.floor(lista.length / 2) - 0.04,
        )
    })

    const onClick = (e: MouseEvent) => {
      const a = linkInterno(e)
      if (!a) return
      // Com o defaultPrevented, o <Link> do React Router não navega: quem navega é a transição.
      // O onClick do próprio link ainda roda (ex.: fechar o menu mobile); a navegação vem depois.
      e.preventDefault()
      const href = a.href
      setTimeout(() => irPara(href), 0)
    }
    window.addEventListener('click', onClick, { capture: true })
    return () => {
      registrarNavegacao(null)
      window.removeEventListener('click', onClick, { capture: true })
      gsap.globalTimeline.resume()
    }
  }, [navigate])

  // Rota nova montada: topo com a tela coberta, espera a página e revela.
  useIsoLayoutEffect(() => {
    if (primeira.current) {
      primeira.current = false
      return
    }
    // Mesma página (só a busca mudou, ex.: `?tipo=apps` no filtro): nada de transição nem topo.
    if (location.pathname === caminhoAnterior.current) return
    caminhoAnterior.current = location.pathname
    const el = raiz.current
    const main = document.getElementById('conteudo')
    const reduzido = prefersReducedMotion()

    const lenis = getLenis()
    const topo = () => {
      lenis?.resize()
      if (lenis) lenis.scrollTo(0, { immediate: true, force: true })
      window.scrollTo(0, 0)
    }
    topo()

    // Voltar/avançar: as faixas não subiram; já começam cobrindo e só saem.
    if (el && !coberto.current && !reduzido && tipo === 'POP') {
      ocupado.current = true
      armar(0)
      gsap.set(cursor.current, { opacity: 0 })
      gsap.globalTimeline.pause()
      coberto.current = true
    }

    const fim = () => {
      if (el) el.style.display = 'none'
      if (main) gsap.set(main, { clearProps: 'transform,opacity' })
      coberto.current = false
      ocupado.current = false
      setPrefetch(null)
      gsap.globalTimeline.resume()
      ScrollTrigger.refresh()
      if (!(location.hash && scrollToHash(location.hash))) focarH1()
      // O título novo já está no <title>; o anúncio vai para a região aria-live.
      requestAnimationFrame(() => {
        if (anuncio.current) anuncio.current.textContent = document.title
      })
    }

    if (!el || !coberto.current) {
      requestAnimationFrame(fim)
      return
    }

    if (reduzido) {
      gsap.to(veu.current, {
        opacity: 0,
        duration: VEU,
        ease: 'none',
        delay: 0.05,
        onComplete: fim,
      })
      return
    }

    // A página nova espera embaixo, 40px abaixo e transparente.
    if (main) {
      main.style.transform = 'translateY(40px)'
      main.style.opacity = '0'
    }
    let cancelado = false
    void paginaPronta(main).then(async () => {
      if (cancelado) return
      // De novo, ainda coberto: a limpeza da página antiga pode mexer na rolagem depois da troca.
      topo()
      const lista = faixas().filter((f) => f.style.display !== 'none')
      const total = SAIDA.duracao + SAIDA.stagger * (lista.length - 1)
      const tl = gsap
        .timeline({ paused: true })
        .to(lista, {
          yPercent: -100,
          duration: SAIDA.duracao,
          ease: EASE,
          stagger: { each: SAIDA.stagger, from: 'end' },
        })
        // Some quando as faixas do meio começam a descobrir o centro.
        .set(cursor.current, { opacity: 0 }, 0.12)
      if (main)
        tl.fromTo(
          main,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: total, ease: 'power3.out' },
          0,
        )
      await tocar(tl)
      tl.kill()
      fim()
    })
    return () => {
      cancelado = true
    }
  }, [location.key])

  return (
    <>
      <div
        ref={raiz}
        aria-hidden
        className="fixed inset-0 z-[140] overflow-clip"
        style={{ display: 'none' }}
      >
        {Array.from({ length: MAX_FAIXAS }, (_, i) => (
          <div
            key={i}
            data-transicao-faixa
            className="absolute -top-3 h-[calc(100%+12px)] rounded-t-[12px] bg-azul will-change-transform motion-reduce:hidden"
          />
        ))}
        <div ref={veu} className="absolute inset-0 hidden bg-azul opacity-0 motion-reduce:block" />
        <svg
          ref={cursor}
          viewBox="0 0 20 8"
          width="40"
          height="16"
          className="absolute top-1/2 left-1/2 -translate-1/2 fill-branco opacity-0 motion-reduce:hidden"
          focusable="false"
        >
          <rect width="20" height="8" className="transicao-cursor" />
        </svg>
      </div>
      <output ref={anuncio} aria-live="polite" className="sr-only" />
      {prefetch && <PrefetchPageLinks page={prefetch} />}
    </>
  )
}
