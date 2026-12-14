import { Menu, Search, X } from 'lucide-react'
import { useEffect, useId, useRef, useState, useSyncExternalStore } from 'react'
import { Link, useLocation } from 'react-router'
import { Button } from '~/components/ui/Button'
import { IconeWhatsApp } from '~/components/ui/IconeWhatsApp'
import { Monogram } from '~/components/ui/Monogram'
import type { Tema } from '~/components/ui/ThemeSection'
import { header } from '~/content/copy'
import { MSG, wa } from '~/lib/config'
import { getLenis } from '~/lib/gsap'
import { abrirPalette } from '~/lib/navegacao'

const semInscricao = () => () => {}
/** `⌘ K` no Mac, `Ctrl K` no resto (e no pré-render). */
function useEhMac() {
  return useSyncExternalStore(
    semInscricao,
    () => /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent),
    () => false,
  )
}

/** Altura (px a partir do topo da janela) onde o header lê o tema da seção embaixo dele. */
const LINHA_TEMA = 44
const LIMITE_PILULA = 80
const PILULA = 920
const ehCase = (path: string) => /^\/projetos\/[^/]+\/?$/.test(path)

/**
 * Header (DESIGN §6.2, COPY §1.2). No topo, largura do container e transparente; a partir de 80px
 * vira pílula de 920px. Assume o `data-theme` da seção que está embaixo dele, então as cores
 * semânticas (`text-texto`, `border-linha`…) trocam sozinhas (0.3s). Mobile: busca + menu em
 * folha cheia escura, com foco preso e Esc para fechar.
 * Rodada 18 (desempenho): a barra não muda mais de largura nem de padding. Ela fica sempre na
 * largura do container; a pílula é uma camada atrás (uma clara e uma escura, trocadas por
 * opacidade) e o logo e os botões da direita entram até a borda dela por transform. Os
 * deslocamentos (`--esq`, `--dir`, `--k`) são medidos no resize. Saiu o vidro (backdrop-blur):
 * a pílula ficou 97% opaca.
 */
export function Header() {
  const { pathname, key } = useLocation()
  const ehMac = useEhMac()
  // A folha fica aberta só na rota em que foi aberta: trocar de rota fecha sem efeito extra.
  const [abertoEm, setAbertoEm] = useState<string | null>(null)
  const aberto = abertoEm === key
  const setAberto = (v: boolean | ((a: boolean) => boolean)) =>
    setAbertoEm((atual) => ((typeof v === 'function' ? v(atual === key) : v) ? key : null))
  const [pilula, setPilula] = useState(false)
  const [tema, setTema] = useState<Tema>('escuro')
  const raiz = useRef<HTMLElement>(null)
  const botaoMenu = useRef<HTMLButtonElement>(null)
  const progresso = useRef<HTMLSpanElement>(null)
  const barra = useRef<HTMLDivElement>(null)
  const folhaId = useId()
  const mostraProgresso = ehCase(pathname)

  // Tema da seção embaixo: IntersectionObserver numa linha de 1px a 44px do topo (sem hit-test a
  // cada quadro). Vale o último `[data-theme]` na ordem do documento que cruza a linha: o filho vem
  // depois do pai e a seção que sobe por cima da anterior vem depois dela.
  useEffect(() => {
    const vistos = new Set<Element>()
    let io: IntersectionObserver | null = null
    const escolher = () => {
      let topo: Element | null = null
      for (const el of vistos)
        if (!topo || topo.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING) topo = el
      setTema(topo?.getAttribute('data-theme') === 'claro' ? 'claro' : 'escuro')
    }
    const montar = () => {
      io?.disconnect()
      vistos.clear()
      const baixo = Math.max(0, window.innerHeight - LINHA_TEMA - 1)
      io = new IntersectionObserver(
        (es) => {
          for (const e of es) {
            if (e.isIntersecting) vistos.add(e.target)
            else vistos.delete(e.target)
          }
          escolher()
        },
        { rootMargin: `-${LINHA_TEMA}px 0px -${baixo}px 0px` },
      )
      for (const el of document.querySelectorAll('body [data-theme]'))
        if (!raiz.current?.contains(el)) io.observe(el)
    }
    let espera = 0
    const onResize = () => {
      clearTimeout(espera)
      espera = window.setTimeout(montar, 150)
    }
    montar()
    // A rota nova pinta depois da cortina: procura as seções de novo quando ela sai.
    const t = window.setTimeout(montar, 600)
    window.addEventListener('resize', onResize)
    return () => {
      io?.disconnect()
      clearTimeout(t)
      clearTimeout(espera)
      window.removeEventListener('resize', onResize)
    }
  }, [key])

  // Pílula e progresso de leitura: um cálculo por quadro de scroll, sem ler layout.
  useEffect(() => {
    let raf = 0
    let pilulaAtual: boolean | null = null
    const medir = () => {
      raf = 0
      const p = window.scrollY > LIMITE_PILULA
      if (p !== pilulaAtual) setPilula((pilulaAtual = p))
      if (progresso.current) {
        const max = document.documentElement.scrollHeight - window.innerHeight
        progresso.current.style.transform = `scaleX(${max > 0 ? Math.min(window.scrollY / max, 1) : 0})`
      }
    }
    const agendar = () => {
      if (!raf) raf = requestAnimationFrame(medir)
    }
    medir()
    window.addEventListener('scroll', agendar, { passive: true })
    window.addEventListener('resize', agendar)
    // A rota nova pinta depois da cortina; mede de novo quando ela sai.
    const t = window.setTimeout(medir, 600)
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(t)
      window.removeEventListener('scroll', agendar)
      window.removeEventListener('resize', agendar)
    }
  }, [key])

  // Deslocamentos da forma compacta (transform): logo e botões até a borda da pílula de 920px.
  useEffect(() => {
    const el = barra.current
    if (!el) return
    const medir = () => {
      const w = el.clientWidth
      const cs = getComputedStyle(el)
      const pl = parseFloat(cs.paddingLeft)
      const pr = parseFloat(cs.paddingRight)
      const pilulaW = Math.min(w, PILULA)
      const d = (w - pilulaW) / 2
      el.style.setProperty('--esq', `${d + 20 - pl}px`)
      el.style.setProperty('--dir', `${-(d + 8 - pr)}px`)
      el.style.setProperty('--k', String(w > 48 ? (pilulaW - 48) / (w - 48) : 1))
    }
    medir()
    const ro = new ResizeObserver(medir)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // Grão: 3% no escuro, 4% no claro (DESIGN §5).
  useEffect(() => {
    document.documentElement.style.setProperty(
      '--grao-opacidade',
      tema === 'claro' ? '0.04' : '0.03',
    )
  }, [tema])

  // Folha aberta: trava o scroll, foca o primeiro link, prende o Tab e fecha com Esc.
  useEffect(() => {
    if (!aberto) return
    const html = document.documentElement
    const antes = html.style.overflow
    html.style.overflow = 'hidden'
    getLenis()?.stop()
    raiz.current?.querySelector<HTMLElement>('[data-folha] a')?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setAbertoEm(null)
        botaoMenu.current?.focus()
        return
      }
      if (e.key !== 'Tab' || !raiz.current) return
      const focaveis = [
        ...raiz.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      ].filter((el) => el.getClientRects().length > 0)
      const primeiro = focaveis[0]
      const ultimo = focaveis.at(-1)
      if (e.shiftKey && document.activeElement === primeiro) {
        e.preventDefault()
        ultimo?.focus()
      } else if (!e.shiftKey && document.activeElement === ultimo) {
        e.preventDefault()
        primeiro?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    // Folha só existe abaixo de lg: se a janela crescer, fecha.
    const mq = window.matchMedia('(min-width: 1024px)')
    const onMq = () => mq.matches && setAbertoEm(null)
    mq.addEventListener('change', onMq)
    return () => {
      html.style.overflow = antes
      getLenis()?.start()
      window.removeEventListener('keydown', onKey)
      mq.removeEventListener('change', onMq)
    }
  }, [aberto])

  const temaAtivo: Tema = aberto ? 'escuro' : tema
  const compacto = pilula && !aberto

  return (
    <header
      ref={raiz}
      data-header
      data-theme={temaAtivo}
      className="fixed inset-x-0 top-3 z-50 px-3 md:top-4 md:px-4"
    >
      {/* Sempre na largura do container (alinhada ao container-site, descontado o padding do
          <header>); a forma compacta é só transform e opacidade (ver o comentário do componente). */}
      <div
        ref={barra}
        data-compacto={compacto || undefined}
        className="header-barra relative mx-auto flex h-16 max-w-[calc(var(--container)+var(--gutter)*2-1.5rem)] items-center justify-between gap-4 px-[calc(var(--gutter)-0.75rem)] text-texto transition-colors duration-300 md:max-w-[calc(var(--container)+var(--gutter)*2-2rem)] md:px-[calc(var(--gutter)-1rem)]"
      >
        <span
          aria-hidden
          className="header-pilula"
          data-tom="escuro"
          data-on={(compacto && temaAtivo !== 'claro') || undefined}
        />
        <span
          aria-hidden
          className="header-pilula"
          data-tom="claro"
          data-on={(compacto && temaAtivo === 'claro') || undefined}
        />
        <span className="header-esq relative">
          <Monogram link blink className="h-6" />
        </span>

        <nav aria-label="Principal" className="relative hidden lg:block">
          <ul className="flex items-center gap-1">
            {header.links.map((l) => (
              <li key={l.href}>
                <Link
                  to={l.href}
                  className="group relative inline-flex h-11 items-center px-3 label text-texto-2 transition-colors duration-300 hover:text-texto"
                >
                  {l.rotulo}
                  <span
                    aria-hidden
                    className="absolute inset-x-3 bottom-2.5 h-px origin-left scale-x-0 bg-destaque transition-transform duration-300 ease-out-expo group-hover:scale-x-100"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-dir relative flex items-center gap-2">
          {/* Busca: só a lupa, em todas as larguras (pedido do Mario, 08/12). O atalho Ctrl K / ⌘ K
              continua valendo e fica anunciado para o leitor de tela. Sem o CTA de WhatsApp aqui. */}
          <button
            type="button"
            onClick={abrirPalette}
            aria-label={header.busca.ariaLabel}
            aria-keyshortcuts={ehMac ? 'Meta+K' : 'Control+K'}
            title={ehMac ? header.busca.rotuloMac : header.busca.rotulo}
            className="grid size-11 place-items-center rounded-full text-texto-2 transition-colors duration-300 hover:text-texto"
          >
            <Search aria-hidden className="size-5" />
          </button>
          <button
            ref={botaoMenu}
            type="button"
            aria-expanded={aberto}
            aria-controls={folhaId}
            onClick={() => setAberto((v) => !v)}
            className="inline-flex h-11 items-center gap-2 rounded-sm px-2 label text-texto lg:hidden"
          >
            {aberto ? header.menu.fechar : header.menu.abrir}
            {aberto ? (
              <X aria-hidden className="size-5" />
            ) : (
              <Menu aria-hidden className="size-5" />
            )}
          </button>
        </div>

        {mostraProgresso && (
          <span
            aria-hidden
            className="header-progresso pointer-events-none absolute inset-x-6 -bottom-px h-0.5 overflow-hidden"
          >
            <span ref={progresso} className="block h-full origin-left scale-x-0 bg-azul" />
          </span>
        )}
      </div>

      {/* Folha cheia (mobile). Fica atrás da barra do header, que continua com o botão Fechar. */}
      <div
        id={folhaId}
        data-folha
        data-theme="escuro"
        hidden={!aberto}
        className="fixed inset-0 -z-10 overflow-y-auto overscroll-contain bg-preto px-5 pt-28 pb-10 text-texto lg:hidden"
      >
        <nav aria-label="Principal">
          <ul>
            {header.links.map((l, i) => (
              <li key={l.href}>
                <Link
                  to={l.href}
                  onClick={() => setAberto(false)}
                  className="flex min-h-16 items-baseline gap-4 border-b border-linha py-4 display-l"
                >
                  <span aria-hidden className="label text-texto-2">
                    0{i + 1}
                  </span>
                  {l.rotulo}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Button
          href={wa(MSG.padrao)}
          external
          aria-label={header.whatsapp.ariaLabel}
          iconeInicio={<IconeWhatsApp />}
          className="mt-10 w-full"
        >
          {header.whatsapp.rotulo}
        </Button>
      </div>
    </header>
  )
}
