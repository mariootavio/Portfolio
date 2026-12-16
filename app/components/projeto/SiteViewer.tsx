import clsx from 'clsx'
import { Maximize2, X } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import type { Fatia, ManifestSite } from '~/content/capturas'
import { caseRotulos } from '~/content/copy'
import { getLenis, gsap, ScrollTrigger, useGSAP } from '~/lib/gsap'

type Props = {
  slug: string
  /** Nome do projeto, mostrado na barra do navegador mínimo. */
  nome: string
  manifest: ManifestSite
  /** `alt` da 1ª fatia (COPY §4.4); as outras são decorativas. */
  alt: string
}

type Modo = 'desktop' | 'mobile'

/** Nomes das páginas nas abas (o nome vem do arquivo: `desktop/sobre-01` → "Sobre"). */
const NOME_PAGINA: Record<string, string> = {
  home: 'Home',
  sobre: 'Sobre',
  'sobre-nos': 'Sobre Nós',
  servicos: 'Serviços',
  galeria: 'Galeria',
  exportacao: 'Exportação',
  contato: 'Contato',
}
const nomePagina = (id: string) => NOME_PAGINA[id] ?? id.charAt(0).toUpperCase() + id.slice(1)

/** `desktop/home-01` → modo `desktop`, página `home`. */
function agrupar(fatias: Fatia[]) {
  const grupos = new Map<Modo, Map<string, Fatia[]>>()
  for (const f of fatias) {
    const [modo, nome] = f.arquivo.split('/') as [Modo, string]
    const pagina = nome.replace(/-\d+$/, '')
    if (!grupos.has(modo)) grupos.set(modo, new Map())
    const pgs = grupos.get(modo)!
    if (!pgs.has(pagina)) pgs.set(pagina, [])
    pgs.get(pagina)!.push(f)
  }
  return grupos
}

const base = (slug: string) => `/images/projetos/${slug}/`

/**
 * SiteViewer (DESIGN §6.11): a página do cliente em fatias empilhadas, dentro de um navegador
 * mínimo (barra `grafite`, 3 pontos e o nome do projeto e da página, nunca o domínio real).
 * - Toggle Desktop/Mobile só quando houver capturas mobile (o mobile fica num frame de 390px);
 *   em tela de celular, abre no Mobile.
 * - Abas por página só quando houver mais de uma (Home, Sobre, Contato…).
 * - Tamanho de cada fatia vem do manifest (sem CLS); lazy a partir da 2ª.
 * - A barra gruda logo abaixo do header (e das abas do case), nunca por cima deles.
 * - "Tela cheia" vira uma camada fixa rolável; Esc sai.
 */
export function SiteViewer({ slug, nome, manifest, alt }: Props) {
  const raiz = useRef<HTMLDivElement>(null)
  const rolagem = useRef<HTMLDivElement>(null)
  const barra = useRef<HTMLSpanElement>(null)
  const botaoCheia = useRef<HTMLButtonElement>(null)
  const [cheia, setCheia] = useState(false)

  const grupos = useMemo(() => agrupar(manifest.fatias), [manifest])
  const temMobile = grupos.has('mobile')
  const [modo, setModo] = useState<Modo>('desktop')
  const paginasDe = (m: Modo) => [...(grupos.get(m)?.keys() ?? [])]
  const paginas = paginasDe(modo)
  const [pagina, setPagina] = useState(paginas[0] ?? 'home')
  const fatias = grupos.get(modo)?.get(pagina) ?? grupos.get(modo)?.get(paginas[0]) ?? []

  // No celular, abre no Mobile (quando existir), depois da hidratação.
  useEffect(() => {
    if (!temMobile || !window.matchMedia('(max-width: 767.98px)').matches) return
    const t = window.setTimeout(() => setModo('mobile'), 0)
    return () => clearTimeout(t)
  }, [temMobile])

  // Progresso: na página, pelo scroll da janela; em tela cheia, pelo scroll da camada.
  useGSAP(
    () => {
      if (cheia) return
      const st = ScrollTrigger.create({
        trigger: rolagem.current,
        start: 'top 160px',
        end: 'bottom bottom',
        onUpdate: (self) => gsap.set(barra.current, { scaleX: self.progress }),
      })
      return () => st.kill()
    },
    { dependencies: [cheia, modo, pagina], scope: raiz },
  )

  useEffect(() => {
    if (!cheia) return
    const el = rolagem.current
    const botao = botaoCheia.current
    const lenis = getLenis()
    lenis?.stop()
    const html = document.documentElement
    const antes = html.style.overflow
    html.style.overflow = 'hidden'
    el?.focus({ preventScroll: true })
    const onScroll = () => {
      if (!el) return
      const max = el.scrollHeight - el.clientHeight
      gsap.set(barra.current, { scaleX: max > 0 ? el.scrollTop / max : 0 })
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCheia(false)
    }
    el?.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('keydown', onKey)
    onScroll()
    return () => {
      el?.removeEventListener('scroll', onScroll)
      window.removeEventListener('keydown', onKey)
      html.style.overflow = antes
      lenis?.start()
      botao?.focus({ preventScroll: true })
      ScrollTrigger.refresh()
    }
  }, [cheia])

  const trocarModo = (m: Modo) => {
    setModo(m)
    if (!paginasDe(m).includes(pagina)) setPagina(paginasDe(m)[0])
    requestAnimationFrame(() => ScrollTrigger.refresh())
  }
  const trocarPagina = (pg: string) => {
    setPagina(pg)
    requestAnimationFrame(() => ScrollTrigger.refresh())
  }

  const segmento = 'inline-flex h-8 items-center rounded-md px-2.5 text-xs transition-colors'

  return (
    <div
      ref={raiz}
      className={clsx(
        cheia
          ? 'fixed inset-0 z-[95] flex flex-col bg-preto'
          : 'relative overflow-clip rounded-media border border-linha',
      )}
    >
      {/* Barra do navegador: gruda abaixo do header + abas (variáveis em index.css). */}
      <div
        className={clsx(
          'z-10 flex min-h-11 flex-wrap items-center gap-x-3 gap-y-2 border-b border-linha bg-grafite px-4 py-1.5',
          cheia ? 'relative shrink-0' : 'sticky top-[calc(var(--topo-fixo)+var(--abas-h))]',
        )}
      >
        <span aria-hidden className="flex gap-1.5">
          <i className="size-2.5 rounded-full bg-linha-escura" />
          <i className="size-2.5 rounded-full bg-linha-escura" />
          <i className="size-2.5 rounded-full bg-linha-escura" />
        </span>
        <span className="min-w-0 flex-1 truncate rounded-md bg-preto px-3 py-1 text-xs text-nevoa">
          {nome}
          {pagina !== 'home' ? ` · ${nomePagina(pagina)}` : ''}
        </span>

        {paginas.length > 1 && (
          // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role
          <div role="group" aria-label="Páginas" className="flex gap-1">
            {paginas.map((pg) => (
              <button
                key={pg}
                type="button"
                aria-pressed={pg === pagina}
                onClick={() => trocarPagina(pg)}
                className={clsx(
                  segmento,
                  pg === pagina ? 'bg-preto text-texto' : 'text-texto-2 hover:text-texto',
                )}
              >
                {nomePagina(pg)}
              </button>
            ))}
          </div>
        )}

        {temMobile && (
          // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role
          <div role="group" aria-label="Formato" className="flex gap-1 rounded-md bg-preto p-0.5">
            {(['desktop', 'mobile'] as const).map((m) => (
              <button
                key={m}
                type="button"
                aria-pressed={m === modo}
                onClick={() => trocarModo(m)}
                className={clsx(
                  segmento,
                  m === modo ? 'bg-grafite text-texto' : 'text-texto-2 hover:text-texto',
                )}
              >
                {m === 'desktop' ? caseRotulos.viewer.desktop : caseRotulos.viewer.mobile}
              </button>
            ))}
          </div>
        )}

        <button
          ref={botaoCheia}
          type="button"
          onClick={() => setCheia((v) => !v)}
          className="inline-flex h-9 shrink-0 items-center gap-2 rounded-md border border-linha px-2.5 text-xs text-texto-2 transition-colors hover:border-destaque hover:text-texto"
        >
          {cheia ? (
            <X aria-hidden className="size-3.5" />
          ) : (
            <Maximize2 aria-hidden className="size-3.5" />
          )}
          {cheia ? caseRotulos.viewer.sair : caseRotulos.viewer.telaCheia}
        </button>
        <span aria-hidden className="absolute inset-x-0 -bottom-px h-0.5 overflow-hidden">
          <span ref={barra} className="block h-full origin-left scale-x-0 bg-azul" />
        </span>
      </div>

      {/* Em tela cheia a camada rola sozinha: precisa de foco para as setas/Page Down funcionarem. */}
      <div
        ref={rolagem}
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex
        tabIndex={cheia ? 0 : undefined}
        data-lenis-prevent={cheia || undefined}
        className={clsx(
          modo === 'mobile' && 'bg-preto py-10',
          cheia && 'flex-1 overflow-y-auto overscroll-contain focus:outline-none',
        )}
      >
        <div
          className={clsx(
            'mx-auto',
            modo === 'mobile'
              ? 'w-[min(390px,100%)] overflow-hidden rounded-[40px] border-[12px] border-grafite'
              : cheia && 'max-w-[1440px]',
          )}
        >
          {fatias.map((f, i) => {
            const variante = f.variantes?.[0]
            const srcset = (ext: string) =>
              [
                `${base(slug)}${f.arquivo}.${ext} ${f.largura}w`,
                variante ? `${base(slug)}${variante}.${ext} 1920w` : null,
              ]
                .filter(Boolean)
                .join(', ')
            const sizes = modo === 'mobile' ? '390px' : '(min-width: 1500px) 1440px, 100vw'
            return (
              <picture key={f.arquivo} className="block">
                <source type="image/avif" srcSet={srcset('avif')} sizes={sizes} />
                <img
                  src={`${base(slug)}${f.arquivo}.webp`}
                  srcSet={srcset('webp')}
                  sizes={sizes}
                  width={f.largura}
                  height={f.altura}
                  alt={i === 0 ? alt : ''}
                  loading={i === 0 ? 'eager' : 'lazy'}
                  decoding={i === 0 ? 'auto' : 'async'}
                  className="block h-auto w-full"
                />
              </picture>
            )
          })}
        </div>
      </div>
    </div>
  )
}
