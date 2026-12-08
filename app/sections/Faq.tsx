import clsx from 'clsx'
import { useId, useRef, useState, type KeyboardEvent } from 'react'
import { Button } from '~/components/ui/Button'
import { IconeWhatsApp } from '~/components/ui/IconeWhatsApp'
import { SectionLabel } from '~/components/ui/SectionLabel'
import { faq } from '~/content/copy'
import { MSG, wa } from '~/lib/config'
import { VIRADA } from '~/lib/viradas'

/**
 * Perguntas frequentes `#perguntas` (rodada 8; COPY §2.7.1), entre a Trajetória e as frases do CTA.
 * Fundo preto liso. Desktop: col 1–5 presas (sticky 96px) com rótulo, H2, texto e o botão do
 * WhatsApp; col 7–12 o acordeão. Mobile: uma coluna, botão no fim em largura total.
 * - Cada pergunta é um <button aria-expanded aria-controls> dentro de um h3; a resposta é uma region
 *   com aria-labelledby. Só uma aberta por vez (a primeira começa aberta). Enter/Espaço abrem
 *   (nativo do botão); ↑ ↓ (e Home/End) movem entre as perguntas.
 * - Abertura por grid-template-rows 0fr → 1fr (0.5s); hover com fundo azul 6% entrando da esquerda
 *   (scaleX); o "+" gira 45° e vira "×". Movimento reduzido: sem animação.
 * - Trechos pendentes (`confirmar`) aparecem com o selo amarelo "a confirmar".
 */
export function Faq({ virada }: { virada?: boolean }) {
  const base = useId()
  const [aberta, setAberta] = useState<number | null>(0)
  const botoes = useRef<(HTMLButtonElement | null)[]>([])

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

  const botao = (cls?: string) => (
    <Button href={wa(MSG.padrao)} external iconeInicio={<IconeWhatsApp />} className={cls}>
      {faq.botao}
    </Button>
  )

  return (
    <section
      id="perguntas"
      data-theme="escuro"
      data-tema="escuro"
      aria-labelledby="perguntas-titulo"
      className={clsx(virada && VIRADA, 'relative bg-preto text-texto')}
    >
      <div className="container-site grid grid-cols-12 gap-x-4 gap-y-12 py-[clamp(80px,9vw,140px)] md:gap-x-6">
        <div className="col-span-12 lg:sticky lg:top-24 lg:col-span-5 lg:self-start">
          <SectionLabel rotulo={faq.rotulo} />
          <h2 id="perguntas-titulo" className="mt-6 h2-secao">
            {faq.h2}
          </h2>
          <p className="mt-6 max-w-[40ch] text-lg text-nevoa">{faq.texto}</p>
          <div className="mt-8 hidden lg:block">{botao()}</div>
        </div>

        <div className="col-span-12 lg:col-span-6 lg:col-start-7">
          <div className="border-t border-[#1f232b]">
            {faq.itens.map((it, i) => {
              const on = aberta === i
              const q = `${base}-q-${i}`
              const r = `${base}-r-${i}`
              return (
                <div key={it.pergunta} className="group relative border-b border-[#1f232b]">
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 origin-left scale-x-0 bg-[rgb(43_89_255/0.06)] transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-x-100 motion-reduce:transition-none"
                  />
                  <h3 className="relative">
                    <button
                      ref={(el) => {
                        botoes.current[i] = el
                      }}
                      id={q}
                      type="button"
                      aria-expanded={on}
                      aria-controls={r}
                      onClick={() => setAberta(on ? null : i)}
                      onKeyDown={(e) => navegar(e, i)}
                      className="flex w-full items-center justify-between gap-6 px-1 py-6 text-left text-[clamp(1.25rem,1.6vw,1.5rem)] leading-snug font-semibold text-branco md:px-3"
                    >
                      {it.pergunta}
                      <span
                        aria-hidden
                        className={clsx(
                          'grid size-10 shrink-0 place-items-center rounded-full transition-colors duration-300',
                          on ? 'bg-azul text-branco' : 'bg-[rgb(43_89_255/0.14)] text-azul-claro',
                        )}
                      >
                        <span
                          className={clsx(
                            'relative block size-3.5 transition-transform duration-300 ease-[cubic-bezier(.7,0,.3,1)] motion-reduce:transition-none',
                            on && 'rotate-45',
                          )}
                        >
                          <i className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 rounded-full bg-current" />
                          <i className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 rotate-90 rounded-full bg-current" />
                        </span>
                      </span>
                    </button>
                  </h3>
                  <section
                    id={r}
                    aria-labelledby={q}
                    className={clsx(
                      'relative grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.7,0,.3,1)] motion-reduce:transition-none',
                      on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                    )}
                  >
                    <div className="overflow-hidden" inert={!on || undefined}>
                      <p className="max-w-[60ch] px-1 pb-7 text-nevoa md:px-3">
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
                    </div>
                  </section>
                </div>
              )
            })}
          </div>
          <div className="mt-10 lg:hidden">{botao('w-full')}</div>
        </div>
      </div>
    </section>
  )
}
