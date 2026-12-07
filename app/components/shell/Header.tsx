import clsx from 'clsx'
import { Menu, Search, X } from 'lucide-react'
import { useEffect, useId, useRef, useState, useSyncExternalStore } from 'react'
import { Link, useLocation } from 'react-router'
import { Button } from '~/components/ui/Button'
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
const ehCase = (path: string) => /^\/projetos\/[^/]+\/?$/.test(path)

/**
 * Header (DESIGN §6.2, COPY §1.2). No topo, largura do container e transparente; a partir de 80px
 * vira pílula de 920px com vidro. Assume o `data-theme` da seção que está embaixo dele, então as
 * cores semânticas (`text-texto`, `border-linha`…) trocam sozinhas (0.3s). Mobile: busca + menu em
 * folha cheia escura, com foco preso e Esc para fechar.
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
  const folhaId = useId()
  const mostraProgresso = ehCase(pathname)

  // Pílula, tema da seção embaixo e progresso de leitura: um cálculo por frame no scroll.
  useEffect(() => {
    let raf = 0
    const medir = () => {
      raf = 0
      setPilula(window.scrollY > LIMITE_PILULA)
      let novo: Tema = 'escuro'
      for (const el of document.elementsFromPoint(window.innerWidth / 2, LINHA_TEMA)) {
        if (raiz.current?.contains(el)) continue
        const t = el.closest('[data-theme]')?.getAttribute('data-theme')
        if (t === 'claro' || t === 'escuro') novo = t
        break
      }
      setTema(novo)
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
      <div
        className={clsx(
          'relative mx-auto flex h-16 items-center justify-between gap-4 border text-texto',
          compacto
            ? [
                'max-w-[920px] rounded-full pr-2 pl-5 shadow-[0_24px_48px_-24px_rgb(0_0_0/0.6)] backdrop-blur-[16px]',
                temaAtivo === 'claro' ? 'border-linha bg-branco/85' : 'border-linha bg-grafite/80',
              ]
            : // Alinha o conteúdo ao container-site: descontado o padding do <header> (12/16px).
              'max-w-[calc(var(--container)+var(--gutter)*2-1.5rem)] rounded-[2rem] border-transparent bg-transparent px-[calc(var(--gutter)-0.75rem)] md:max-w-[calc(var(--container)+var(--gutter)*2-2rem)] md:px-[calc(var(--gutter)-1rem)]',
        )}
        style={{
          transition:
            'max-width .5s var(--ease-out-expo), padding .5s var(--ease-out-expo), box-shadow .5s var(--ease-out-expo), background-color .3s, border-color .3s, color .3s',
        }}
      >
        <Monogram
          link
          blink
          className={clsx('transition-[height] duration-500', compacto ? 'h-5' : 'h-6')}
        />

        <nav aria-label="Principal" className="hidden lg:block">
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

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={abrirPalette}
            aria-label={header.busca.ariaLabel}
            aria-keyshortcuts={ehMac ? 'Meta+K' : 'Control+K'}
            className="group hidden min-h-11 items-center px-1 lg:inline-flex"
          >
            <kbd className="rounded-md border border-linha px-2 py-1 tag text-texto-2 transition-colors duration-300 group-hover:border-destaque group-hover:text-texto">
              {ehMac ? header.busca.rotuloMac : header.busca.rotulo}
            </kbd>
          </button>
          <div className="hidden lg:block">
            <Button
              href={wa(MSG.padrao)}
              external
              icon={null}
              aria-label={header.whatsapp.ariaLabel}
              className="h-11!"
            >
              {header.whatsapp.rotulo}
            </Button>
          </div>

          <button
            type="button"
            onClick={abrirPalette}
            aria-label={header.busca.ariaLabel}
            className="grid size-11 place-items-center rounded-sm text-texto lg:hidden"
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
            className="pointer-events-none absolute inset-x-6 -bottom-px h-0.5 overflow-hidden"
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
                  <span aria-hidden className="label text-rotulo">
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
          className="mt-10 w-full"
        >
          {header.whatsapp.rotulo}
        </Button>
      </div>
    </header>
  )
}
