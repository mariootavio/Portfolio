import clsx from 'clsx'
import { Maximize2, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { caseRotulos } from '~/content/copy'
import type { ManifestSite } from '~/content/capturas'
import { getLenis, gsap, ScrollTrigger, useGSAP } from '~/lib/gsap'

type Props = {
  slug: string
  manifest: ManifestSite
  /** `alt` da 1ª fatia (COPY §4.4); as outras são decorativas. */
  alt: string
  /** Há abas do case grudadas acima (o chrome gruda logo abaixo delas). */
  comAbas?: boolean
}

const base = (slug: string) => `/images/projetos/${slug}/`

/**
 * SiteViewer (DESIGN §6.11): a página do cliente em fatias empilhadas sem espaço, na largura do
 * container, dentro de um navegador mínimo (barra `grafite`, 3 pontos e a URL falsa
 * `projeto/<slug>`, nunca o domínio real). Largura e altura de cada fatia vêm do manifest (sem CLS),
 * lazy a partir da 2ª. Barra de progresso própria. "Tela cheia" vira uma camada fixa rolável;
 * Esc sai. Abas por página e o toggle Desktop/Mobile só aparecem quando houver mais de uma
 * página / capturas mobile (hoje: só a home desktop).
 */
export function SiteViewer({ slug, manifest, alt, comAbas }: Props) {
  const raiz = useRef<HTMLDivElement>(null)
  const rolagem = useRef<HTMLDivElement>(null)
  const barra = useRef<HTMLSpanElement>(null)
  const botaoCheia = useRef<HTMLButtonElement>(null)
  const [cheia, setCheia] = useState(false)

  // Progresso: na página, pelo scroll da janela; em tela cheia, pelo scroll da camada.
  useGSAP(
    () => {
      if (cheia) return
      const st = ScrollTrigger.create({
        trigger: rolagem.current,
        start: 'top 150px',
        end: 'bottom bottom',
        onUpdate: (self) => gsap.set(barra.current, { scaleX: self.progress }),
      })
      return () => st.kill()
    },
    { dependencies: [cheia], scope: raiz },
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

  return (
    <div
      ref={raiz}
      className={clsx(
        cheia
          ? 'fixed inset-0 z-[95] flex flex-col bg-preto'
          : 'relative overflow-clip rounded-media border border-linha',
      )}
    >
      {/* Chrome do navegador (fica grudado no topo enquanto a página rola). */}
      <div
        className={clsx(
          'z-10 flex h-11 items-center gap-3 border-b border-linha bg-grafite px-4',
          cheia
            ? 'relative shrink-0'
            : comAbas
              ? 'sticky top-[140px] md:top-[144px]'
              : 'sticky top-[84px] md:top-[88px]',
        )}
      >
        <span aria-hidden className="flex gap-1.5">
          <i className="size-2.5 rounded-full bg-linha-escura" />
          <i className="size-2.5 rounded-full bg-linha-escura" />
          <i className="size-2.5 rounded-full bg-linha-escura" />
        </span>
        <span className="min-w-0 flex-1 truncate rounded-md bg-preto px-3 py-1 font-mono text-xs text-nevoa">
          projeto/{slug}
        </span>
        <button
          ref={botaoCheia}
          type="button"
          onClick={() => setCheia((v) => !v)}
          className="inline-flex h-9 shrink-0 items-center gap-2 rounded-md border border-linha px-2.5 font-mono text-xs text-texto-2 transition-colors hover:border-destaque hover:text-texto"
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
        className={clsx(cheia && 'flex-1 overflow-y-auto overscroll-contain focus:outline-none')}
      >
        <div className={clsx('mx-auto', cheia && 'max-w-[1440px]')}>
          {manifest.fatias.map((f, i) => {
            const variante = f.variantes?.[0]
            const srcset = (ext: string) =>
              [
                `${base(slug)}${f.arquivo}.${ext} ${f.largura}w`,
                variante ? `${base(slug)}${variante}.${ext} 1920w` : null,
              ]
                .filter(Boolean)
                .join(', ')
            return (
              <picture key={f.arquivo} className="block">
                <source
                  type="image/avif"
                  srcSet={srcset('avif')}
                  sizes="(min-width: 1500px) 1440px, 100vw"
                />
                <img
                  src={`${base(slug)}${f.arquivo}.webp`}
                  srcSet={srcset('webp')}
                  sizes="(min-width: 1500px) 1440px, 100vw"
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
