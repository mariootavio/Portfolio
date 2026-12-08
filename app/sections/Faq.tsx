import clsx from 'clsx'
import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react'
import { Button } from '~/components/ui/Button'
import { DotSymbol } from '~/components/ui/DotSymbol'
import { IconeWhatsApp } from '~/components/ui/IconeWhatsApp'
import { Monogram } from '~/components/ui/Monogram'
import { SectionLabel } from '~/components/ui/SectionLabel'
import { faq } from '~/content/copy'
import { MSG, wa } from '~/lib/config'
import { useReducedMotion } from '~/lib/useReducedMotion'
import { VIRADA } from '~/lib/viradas'

/** Formas do símbolo ao fundo (`formasPontos`): "?" em repouso, três pontos, balão de fala. */
const FORMA = { repouso: 4, digitando: 5, resposta: 6 } as const
const FORMAS = [FORMA.repouso, FORMA.digitando, FORMA.resposta]
const DIGITANDO_MS = 450

/**
 * Balão da resposta (e do "digitando"): azul 10% sobre o preto, borda azul-claro 22%, canto inferior
 * direito 4. O fundo é a cor opaca equivalente (rgba(43,89,255,.10) sobre #0a0b0d = #0d1325): igual
 * à vista, mas os pontos do símbolo ao fundo não aparecem através do texto.
 */
const BALAO =
  'rounded-2xl rounded-br-[4px] border border-[rgb(143_176_255/0.22)] bg-[#0d1325]'

/** Avatar 32px com o monograma `MO_` (decorativo: quem responde é sempre o Mario). */
function Avatar() {
  return (
    <span
      aria-hidden
      className="grid size-8 shrink-0 place-items-center rounded-lg border border-[#1f232b] bg-preto text-branco"
    >
      <Monogram className="h-2!" />
    </span>
  )
}

/**
 * Perguntas frequentes `#perguntas` em formato de conversa (rodada 9; COPY §2.7.1). Fundo preto liso.
 * - Cabeçalho: rótulo + H2 à esquerda; texto e botão do WhatsApp à direita, alinhados pela base.
 * - Conversa (coluna central até 880px): cada pergunta é um balão à esquerda (<button aria-expanded
 *   aria-controls> dentro de um h3). A resposta é um balão à direita, recuado (começa na coluna 4 de
 *   12; 24px no mobile), com o avatar MO_. Só uma aberta; todas começam fechadas (rodada 11). Ao clicar,
 *   a aberta fecha e, abaixo da clicada, aparece o balão "digitando" (3 pontos, 450ms) e depois a
 *   resposta (fade + y 8px, 0.35s). Alturas por grid-template-rows 0fr → 1fr (CSS).
 * - Leitor de tela: a resposta que aparece é anunciada numa região `aria-live="polite"`; as
 *   fechadas ficam `inert`. ↑ ↓ (e Home/End) andam entre as perguntas; Enter/Espaço abrem.
 * - Entrada: os balões de pergunta chegam da esquerda (x −16px + fade, 0.06s entre eles), uma vez
 *   (`data-visto` + CSS).
 * - Fundo: símbolo de pontos (`DotSymbol`) atrás da conversa, com brilho azul: "?" em repouso,
 *   três pontos enquanto digita, balão de fala com a resposta aberta (mesma mola de "O que eu faço";
 *   o loop dorme parado e fora da tela).
 * - Movimento reduzido: sem "digitando" nem entrada; símbolo parado no "?".
 * - Trechos pendentes (`confirmar`) aparecem com o selo amarelo "a confirmar".
 */
export function Faq({ virada }: { virada?: boolean }) {
  const base = useId()
  const [aberta, setAberta] = useState<number | null>(null)
  const [digitando, setDigitando] = useState(false)
  const reduz = useReducedMotion()
  const [anuncio, setAnuncio] = useState('')
  const botoes = useRef<(HTMLButtonElement | null)[]>([])
  const lista = useRef<HTMLOListElement>(null)
  const espera = useRef(0)

  useEffect(() => {
    const el = lista.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        el.setAttribute('data-visto', '')
        io.disconnect()
      },
      { rootMargin: '0px 0px -15% 0px' },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      clearTimeout(espera.current)
    }
  }, [])

  const responder = (i: number) => {
    const it = faq.itens[i]
    setDigitando(false)
    setAnuncio(it.resposta + (it.confirmar ? ` (${faq.selo})` : ''))
  }

  const abrir = (i: number) => {
    clearTimeout(espera.current)
    if (aberta === i) {
      setAberta(null)
      setDigitando(false)
      return
    }
    setAberta(i)
    if (reduz) return responder(i)
    setDigitando(true)
    espera.current = window.setTimeout(() => responder(i), DIGITANDO_MS)
  }

  const navegar = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const n = faq.itens.length
    const alvo =
      e.key === 'ArrowDown'
        ? (i + 1) % n
        : e.key === 'ArrowUp'
          ? (i - 1 + n) % n
          : e.key === 'Home'
            ? 0
            : e.key === 'End'
              ? n - 1
              : null
    if (alvo === null) return
    e.preventDefault()
    botoes.current[alvo]?.focus()
  }

  const forma =
    reduz || aberta === null ? FORMA.repouso : digitando ? FORMA.digitando : FORMA.resposta

  return (
    <section
      id="perguntas"
      data-theme="escuro"
      data-tema="escuro"
      aria-labelledby="perguntas-titulo"
      className={clsx(virada && VIRADA, 'relative overflow-clip bg-preto text-texto')}
    >
      <div className="container-site py-[clamp(80px,9vw,140px)]">
        {/* Cabeçalho: H2 à esquerda; texto e botão à direita, pela base. */}
        <div className="grid grid-cols-12 gap-x-4 md:gap-x-6">
          <div className="col-span-12 lg:col-span-7">
            <SectionLabel rotulo={faq.rotulo} />
            <h2 id="perguntas-titulo" className="mt-6 h2-secao">
              {faq.h2}
            </h2>
          </div>
          <div className="col-span-12 mt-8 flex flex-col items-start gap-6 lg:col-span-4 lg:col-start-9 lg:mt-0 lg:self-end">
            <p className="max-w-[40ch] text-lg text-nevoa">{faq.texto}</p>
            <Button
              href={wa(MSG.padrao)}
              external
              iconeInicio={<IconeWhatsApp />}
              className="max-md:w-full"
            >
              {faq.botao}
            </Button>
          </div>
        </div>

        {/* Conversa, com o símbolo de pontos ao fundo */}
        <div className="relative mt-[clamp(56px,6vw,96px)]">
          <div
            aria-hidden
            className="pointer-events-none absolute top-0 left-1/2 size-[300px] -translate-x-1/2 lg:top-1/2 lg:size-[clamp(520px,44vw,680px)] lg:-translate-y-1/2"
          >
            <div className="absolute -inset-[20%] rounded-full bg-[radial-gradient(circle,rgb(43_89_255/0.16),transparent_62%)]" />
            <DotSymbol ativo={forma} formas={FORMAS} className="absolute inset-0 opacity-55" />
          </div>

          <ol ref={lista} className="chat-lista relative mx-auto flex max-w-[880px] flex-col gap-3">
            {faq.itens.map((it, i) => {
              const on = aberta === i
              const q = `${base}-q-${i}`
              const r = `${base}-r-${i}`
              const digita = on && digitando
              const responde = on && !digitando
              return (
                <li key={it.pergunta} style={{ '--i': i } as CSSProperties}>
                  <h3 className="chat-pergunta flex">
                    <button
                      ref={(el) => {
                        botoes.current[i] = el
                      }}
                      id={q}
                      type="button"
                      aria-expanded={on}
                      aria-controls={r}
                      onClick={() => abrir(i)}
                      onKeyDown={(e) => navegar(e, i)}
                      className={clsx(
                        'max-w-[min(100%,620px)] rounded-2xl rounded-bl-[4px] border bg-[#16191f] px-[18px] py-[14px] text-left text-[15px] leading-snug font-semibold text-branco transition-colors duration-300 md:text-base',
                        on ? 'border-azul-claro' : 'border-[#1f232b] hover:border-[#2c323d]',
                      )}
                    >
                      {it.pergunta}
                    </button>
                  </h3>

                  <section id={r} aria-labelledby={q}>
                    {/* Digitando */}
                    <div aria-hidden inert className={clsx('chat-altura', digita && 'is-on')}>
                      <div className="overflow-hidden">
                        <div className="flex items-end justify-end gap-2.5 pt-3 pl-6 md:pl-[25%]">
                          <span
                            data-on={digita || undefined}
                            className={clsx(
                              BALAO,
                              'chat-digitando flex gap-1.5 px-[18px] py-[18px]',
                            )}
                          >
                            <i />
                            <i />
                            <i />
                          </span>
                          <Avatar />
                        </div>
                      </div>
                    </div>
                    {/* Resposta */}
                    <div
                      inert={!responde || undefined}
                      className={clsx('chat-altura', responde && 'is-on')}
                    >
                      <div className="overflow-hidden">
                        <div className="flex items-end justify-end gap-2.5 pt-3 pl-6 md:pl-[25%]">
                          <p
                            data-on={responde || undefined}
                            className={clsx(
                              BALAO,
                              'chat-resposta flex-1 px-[18px] py-[14px] text-[15px] leading-relaxed text-[#d6dae1]',
                            )}
                          >
                            {it.resposta}
                            {it.confirmar && (
                              <span
                                className={clsx(
                                  'inline-flex h-5 items-center rounded-full border border-[#f5c542]/40 bg-[#f5c542]/12 px-2 align-middle text-[11px] font-medium text-[#f5c542]',
                                  it.resposta && 'ml-2',
                                )}
                              >
                                {faq.selo}
                              </span>
                            )}
                          </p>
                          <Avatar />
                        </div>
                      </div>
                    </div>
                  </section>
                </li>
              )
            })}
          </ol>
          {/* A resposta que aparece é anunciada aqui (as fechadas ficam inert). */}
          <p aria-live="polite" className="sr-only">
            {anuncio}
          </p>
        </div>
      </div>
    </section>
  )
}
