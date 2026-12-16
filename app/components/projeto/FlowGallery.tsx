import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { Fluxo, Tela } from '~/content/capturas'
import { getLenis } from '~/lib/gsap'
import { PhoneFrame } from './PhoneFrame'
import { TelaImg } from './TelaImg'

const nn = (i: number) => String(i).padStart(2, '0')

/**
 * FlowGallery + Lightbox (DESIGN §6.13): telas agrupadas por fluxo (título mono + grade de
 * celulares, 4 colunas / 2 no mobile). Clicar abre o `<dialog>` com setas, Esc, contador `03/16`,
 * swipe no toque e foco preso; ao fechar, o foco volta para a tela clicada.
 * Rodada 34: com `titulo`, a grade mostra o título curto e o lightbox o título + a legenda; com
 * `descricao`, o fluxo ganha uma linha de contexto; com `inteira`, o lightbox mostra a tela
 * inteira, rolando dentro do celular.
 */
export function FlowGallery({ slug, fluxos }: { slug: string; fluxos: Fluxo[] }) {
  const todas = useMemo(
    () => fluxos.flatMap((f) => f.telas.map((t) => ({ ...t, fluxo: f.nome }))),
    [fluxos],
  )
  const dialogo = useRef<HTMLDialogElement>(null)
  const origem = useRef<HTMLButtonElement | null>(null)
  const toque = useRef<number | null>(null)
  const [atual, setAtual] = useState(0)

  const abrir = (i: number, botao: HTMLButtonElement) => {
    origem.current = botao
    setAtual(i)
    dialogo.current?.showModal()
    getLenis()?.stop()
  }
  const fechar = () => dialogo.current?.close()
  const ir = useCallback(
    (d: number) => setAtual((i) => (i + d + todas.length) % todas.length),
    [todas.length],
  )

  useEffect(() => {
    const d = dialogo.current
    if (!d) return
    const onKey = (e: KeyboardEvent) => {
      if (!d.open) return
      if (e.key === 'ArrowRight') ir(1)
      if (e.key === 'ArrowLeft') ir(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [ir])

  // Índice da 1ª tela de cada fluxo na lista achatada (o lightbox navega por todas).
  const inicio = fluxos.map((_, k) => fluxos.slice(0, k).reduce((t, f) => t + f.telas.length, 0))
  const tela = todas[atual]

  return (
    <>
      <div className="flex flex-col gap-14">
        {fluxos.map((f, k) => (
          <div key={f.id}>
            <h3 className="label text-texto-2">
              {f.nome} <span className="text-texto-2">· {nn(f.telas.length)}</span>
            </h3>
            {f.descricao && <p className="mt-2 max-w-[60ch] small text-texto-2">{f.descricao}</p>}
            <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6 lg:grid-cols-4">
              {f.telas.map((t: Tela, j) => {
                const i = inicio[k] + j
                return (
                  <li key={t.arquivo}>
                    <button
                      type="button"
                      onClick={(e) => abrir(i, e.currentTarget)}
                      className="group block w-full text-left"
                    >
                      <PhoneFrame className="rounded-[28px] border-[6px] transition-transform duration-500 ease-out-expo group-hover:-translate-y-1">
                        <TelaImg
                          slug={slug}
                          tela={t}
                          alt=""
                          sizes="(min-width: 1024px) 300px, (min-width: 640px) 30vw, 45vw"
                        />
                      </PhoneFrame>
                      <span className="mt-3 block small text-texto-2 group-hover:text-texto">
                        {t.titulo ?? t.legenda}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </div>

      {/* Clique no fundo fecha e o swipe troca de tela: atalhos do mouse/toque (o teclado tem
          Esc e setas, e os botões estão no diálogo). */}
      {/* oxlint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions */}
      <dialog
        ref={dialogo}
        data-theme="escuro"
        aria-label={tela ? `${tela.fluxo}: ${tela.titulo ?? tela.legenda}` : undefined}
        onClose={() => {
          getLenis()?.start()
          origem.current?.focus({ preventScroll: true })
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) fechar()
        }}
        onPointerDown={(e) => {
          if (e.pointerType !== 'mouse') toque.current = e.clientX
        }}
        onPointerUp={(e) => {
          if (toque.current === null) return
          const dx = e.clientX - toque.current
          toque.current = null
          if (Math.abs(dx) > 50) ir(dx < 0 ? 1 : -1)
        }}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-preto/95 p-0 text-texto backdrop:bg-preto/80"
      >
        {tela && (
          <div className="flex h-full flex-col items-center justify-center gap-5 px-5 py-6">
            <div className="flex w-full max-w-[560px] items-center justify-between gap-4">
              <p className="text-xs text-texto-2 tabular-nums" aria-live="polite">
                {nn(atual + 1)}/{nn(todas.length)} · {tela.fluxo}
              </p>
              <button
                type="button"
                onClick={fechar}
                aria-label="Fechar"
                className="grid size-11 place-items-center rounded-full border border-linha transition-colors hover:border-destaque"
              >
                <X aria-hidden className="size-5" />
              </button>
            </div>
            <div className="flex min-h-0 w-full max-w-[560px] flex-1 items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => ir(-1)}
                aria-label="Tela anterior"
                className="grid size-11 shrink-0 place-items-center rounded-full border border-linha transition-colors hover:border-destaque"
              >
                <ChevronLeft aria-hidden className="size-5" />
              </button>
              <PhoneFrame className="h-full max-h-[min(78dvh,760px)] w-auto">
                {tela.inteira ? (
                  // Tela que rola: a versão inteira rola dentro do celular (roda do mouse, toque,
                  // e setas/PageDown com o foco nela).
                  <div
                    key={tela.inteira.arquivo}
                    // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex
                    tabIndex={0}
                    data-lenis-prevent
                    className="sem-barra absolute inset-0 overflow-y-auto overscroll-contain"
                  >
                    <img
                      src={`/images/projetos/${slug}/${tela.inteira.arquivo}.webp`}
                      alt={tela.legenda}
                      width={tela.inteira.largura}
                      height={tela.inteira.altura}
                      decoding="async"
                      className="block h-auto w-full"
                    />
                  </div>
                ) : (
                  <TelaImg slug={slug} tela={tela} alt={tela.legenda} eager sizes="360px" />
                )}
              </PhoneFrame>
              <button
                type="button"
                onClick={() => ir(1)}
                aria-label="Próxima tela"
                className="grid size-11 shrink-0 place-items-center rounded-full border border-linha transition-colors hover:border-destaque"
              >
                <ChevronRight aria-hidden className="size-5" />
              </button>
            </div>
            <div className="max-w-[560px] text-center">
              {tela.titulo && <p className="small text-texto">{tela.titulo}</p>}
              <p className="small text-texto-2">{tela.legenda}</p>
            </div>
          </div>
        )}
      </dialog>
    </>
  )
}
