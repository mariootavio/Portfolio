import clsx from 'clsx'
import { ArrowUpRight } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import { Link } from 'react-router'
import { Chip } from '~/components/ui/Chip'
import { SectionLabel } from '~/components/ui/SectionLabel'
import { ThemeSection } from '~/components/ui/ThemeSection'
import { stack } from '~/content/copy'
import { AREAS, projetosQueUsam, tecnologias, tecnologiasDaArea, type Area } from '~/content/stack'
import { initAppear } from '~/lib/appear'
import { gsap, prefersReducedMotion, SCRAMBLE, useGSAP } from '~/lib/gsap'

const INICIAL = 'React'

/**
 * Stack aplicada `#stack` (prompt 08; DESIGN §6.4; COPY §2.6): abas por área, chips com a contagem
 * calculada (`projetosQueUsam`, a mesma da palette) e o painel "Aplicada em" com os projetos e as
 * experiências. Abas no padrão WAI-ARIA (setas, Home/End); chips com `aria-pressed`.
 */
export function Stack() {
  const raiz = useRef<HTMLElement>(null)
  const base = useId()
  const [area, setArea] = useState<Area>('Front-end')
  const [tecNome, setTecNome] = useState(INICIAL)
  const abas = useRef<(HTMLButtonElement | null)[]>([])
  const titulo = useRef<HTMLHeadingElement>(null)
  const lista = useRef<HTMLDivElement>(null)
  const primeiro = useRef(true)

  const tec = tecnologias.find((t) => t.nome === tecNome)!
  const usados = projetosQueUsam(tec)
  const daArea = tecnologiasDaArea(area)

  const trocarArea = (a: Area, focar = false) => {
    setArea(a)
    // A tecnologia escolhida só muda se não for desta área.
    if (tec.area !== a) setTecNome(tecnologiasDaArea(a)[0].nome)
    if (focar) abas.current[AREAS.indexOf(a)]?.focus()
  }

  const onKeyDownAbas = (e: React.KeyboardEvent) => {
    const i = AREAS.indexOf(area)
    const ir = (k: number) => {
      e.preventDefault()
      trocarArea(AREAS[(k + AREAS.length) % AREAS.length], true)
    }
    if (e.key === 'ArrowRight') ir(i + 1)
    else if (e.key === 'ArrowLeft') ir(i - 1)
    else if (e.key === 'Home') ir(0)
    else if (e.key === 'End') ir(AREAS.length - 1)
  }

  // Troca do painel: título embaralha e a lista entra em sequência.
  useEffect(() => {
    if (primeiro.current) {
      primeiro.current = false
      return
    }
    if (prefersReducedMotion()) return
    if (titulo.current)
      gsap.to(titulo.current, {
        duration: 0.4,
        overwrite: true,
        scrambleText: { text: tec.nome, chars: SCRAMBLE.botao, revealDelay: 0.05 },
      })
    const itens = lista.current?.querySelectorAll('[data-item]')
    if (itens?.length)
      gsap.fromTo(
        itens,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'expo.out', stagger: 0.05, overwrite: true },
      )
  }, [tec.nome])

  useGSAP(
    () => {
      const q = gsap.utils.selector(raiz)
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        initAppear(raiz.current!)
        q('[data-scramble]').forEach((el) => {
          const texto = el.textContent ?? ''
          gsap.to(el, {
            duration: 0.6,
            scrambleText: { text: texto, chars: SCRAMBLE.rotulo, revealDelay: 0.1 },
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          })
        })
      })
      return () => mm.revert()
    },
    { scope: raiz },
  )

  const painelId = `${base}-painel`

  return (
    <ThemeSection ref={raiz} tema="escuro" id="stack" aria-labelledby="stack-titulo">
      <SectionLabel rotulo={stack.rotulo} indice={stack.indice} />
      <div className="mt-12 grid grid-cols-12 gap-4 md:mt-16 md:gap-6">
        <h2 id="stack-titulo" data-lines className="col-span-12 display-l md:col-span-9">
          {stack.h2}
        </h2>
      </div>

      {/* Abas por área */}
      {/* Padrão de abas da WAI-ARIA: o foco fica nas abas (roving tabindex), não na lista. */}
      {/* oxlint-disable-next-line jsx-a11y/interactive-supports-focus */}
      <div
        role="tablist"
        aria-label={stack.rotulo.replace(/^\[[^\]]*\]\s*/, '')}
        onKeyDown={onKeyDownAbas}
        data-appear
        className="mt-14 flex [scrollbar-width:none] gap-1 overflow-x-auto border-b border-linha md:mt-20"
      >
        {AREAS.map((a, i) => {
          const sel = a === area
          return (
            <button
              key={a}
              ref={(el) => {
                abas.current[i] = el
              }}
              type="button"
              role="tab"
              id={`${base}-aba-${i}`}
              aria-selected={sel}
              aria-controls={painelId}
              tabIndex={sel ? 0 : -1}
              onClick={() => trocarArea(a)}
              className={clsx(
                'relative inline-flex h-12 shrink-0 items-center px-3 label whitespace-nowrap transition-colors duration-300 md:px-4',
                sel ? 'text-texto' : 'text-texto-2 hover:text-texto',
              )}
            >
              {a}
              <span
                aria-hidden
                className={clsx(
                  'absolute inset-x-3 -bottom-px h-0.5 origin-left bg-azul transition-transform duration-400 ease-out-expo md:inset-x-4',
                  sel ? 'scale-x-100' : 'scale-x-0',
                )}
              />
            </button>
          )
        })}
      </div>

      <div
        role="tabpanel"
        id={painelId}
        aria-labelledby={`${base}-aba-${AREAS.indexOf(area)}`}
        className="mt-10 grid grid-cols-12 gap-x-4 gap-y-10 md:gap-x-6"
      >
        {/* Chips da área */}
        <div className="col-span-12 lg:col-span-6">
          <div className="flex flex-wrap gap-2">
            {daArea.map((t) => (
              <Chip
                key={t.nome}
                count={projetosQueUsam(t).length}
                selected={t.nome === tecNome}
                onClick={() => setTecNome(t.nome)}
              >
                {t.nome}
              </Chip>
            ))}
          </div>
        </div>

        {/* Painel "Aplicada em" */}
        <div
          ref={lista}
          className="col-span-12 rounded-card border border-linha bg-grafite p-5 md:p-6 lg:col-span-5 lg:col-start-8"
        >
          <p className="label text-texto-2">{stack.painelTitulo}</p>
          <h3 ref={titulo} className="mt-2 h3">
            {tec.nome}
          </h3>

          {usados.length > 0 ? (
            <ul className="mt-6 flex flex-col">
              {usados.map((p) => (
                <li key={p.slug} data-item className="border-t border-linha first:border-t-0">
                  <Link
                    to={`/projetos/${p.slug}`}
                    data-cursor="ver projeto"
                    className="group flex items-center gap-4 py-3"
                  >
                    <img
                      src={`/images/projetos/${p.slug}/roda-300.webp`}
                      alt=""
                      width={64}
                      height={64}
                      loading="lazy"
                      className="size-16 shrink-0 rounded-lg bg-preto object-cover object-top"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-medium">{p.nome}</span>
                      <span className="mt-0.5 block truncate label text-texto-2">{p.tipo}</span>
                    </span>
                    <ArrowUpRight
                      aria-hidden
                      className="size-4 shrink-0 text-texto-2 transition-[color,translate] duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-azul-claro"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p data-item className="mt-6 body text-texto-2">
              {stack.semCase}
            </p>
          )}

          {tec.experiencias && tec.experiencias.length > 0 && (
            <ul data-item className="mt-6 flex flex-wrap gap-2 border-t border-linha pt-5">
              {tec.experiencias.map((x) => (
                <li
                  key={x}
                  className="inline-flex h-8 items-center rounded-lg border border-linha px-2.5 tag text-texto"
                >
                  {x}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </ThemeSection>
  )
}
