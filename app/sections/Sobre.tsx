import { useRef } from 'react'
import { Bracketed } from '~/components/ui/Bracketed'
import { SectionLabel } from '~/components/ui/SectionLabel'
import { ThemeSection } from '~/components/ui/ThemeSection'
import { sobre } from '~/content/copy'
import { projetos } from '~/content/projetos'
import { initAppear } from '~/lib/appear'
import { gsap, scrambleAoEntrar, SplitText, useGSAP } from '~/lib/gsap'

/** A foto do Sobre entra depois (COPY §2.3). Quando `public/images/eu/sobre.webp` existir, troque
 *  para `true`: ela aparece em `Bracketed` acima da ficha. */
const TEM_FOTO = false

/** "Grupo de Embaixadores Estudantis Google" em `azul-claro` dentro do destaque. */
const GRUPO = 'Grupo de Embaixadores Estudantis Google'
const [destaqueAntes, destaqueDepois] = sobre.destaque.split(GRUPO)

const NUMEROS = sobre.numeros(projetos.length)

/**
 * Sobre `#sobre` (prompt 05; DESIGN §7 Letra por letra, Contagem, Scramble; COPY §2.3).
 * Sem JS ou com movimento reduzido, tudo aparece pronto: os estados iniciais vêm do GSAP.
 */
export function Sobre() {
  const raiz = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const q = gsap.utils.selector(raiz)
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        initAppear(raiz.current!)

        // Rótulos embaralham ao entrar.
        scrambleAoEntrar(q('[data-scramble]'))

        // Bio letra por letra, presa ao scroll. Anima o alfa da cor (não `opacity`): o resultado é
        // o mesmo num texto de uma cor só, sem criar um nó de efeito por letra (com `opacity` cada
        // quadro da rolagem recompunha centenas de camadas de pintura).
        const bio = q('[data-bio]')[0]
        const split = SplitText.create(bio, { type: 'words,chars', aria: 'none' })
        const rgb =
          getComputedStyle(bio)
            .color.match(/[\d.]+/g)
            ?.slice(0, 3)
            .join(', ') ?? '255, 255, 255'
        gsap.fromTo(
          split.chars,
          { color: `rgba(${rgb}, 0.15)` },
          {
            color: `rgba(${rgb}, 1)`,
            ease: 'none',
            stagger: 0.02,
            scrollTrigger: { trigger: bio, start: 'top 75%', end: 'bottom 60%', scrub: true },
          },
        )

        // Números contam de 0 ao entrar, uma vez. Anos (2026) não contam: ficam estáticos.
        q('[data-numero]').forEach((el) => {
          const fim = Number(el.dataset.numero)
          if (fim > 1000) return
          const n = { v: 0 }
          el.textContent = String(n.v)
          gsap.to(n, {
            v: fim,
            duration: 1,
            ease: 'power2.out',
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
            onUpdate: () => {
              el.textContent = String(Math.round(n.v))
            },
          })
        })

        return () => split.revert()
      })
      return () => mm.revert()
    },
    { scope: raiz },
  )

  return (
    <ThemeSection ref={raiz} tema="escuro" id="sobre" aria-labelledby="sobre-titulo">
      <SectionLabel rotulo={sobre.rotulo} indice={sobre.indice} />

      <div className="mt-12 grid grid-cols-12 gap-4 md:mt-16 md:gap-6">
        <h2 id="sobre-titulo" data-lines className="col-span-12 display-l md:col-span-9">
          {sobre.h2}
        </h2>
      </div>

      <div className="mt-12 grid grid-cols-12 gap-x-4 gap-y-12 md:mt-16 md:gap-x-6">
        <div className="col-span-12 lg:col-span-7">
          <p
            data-bio
            aria-hidden
            className="font-sans text-[clamp(1.375rem,2.1vw,2rem)] leading-[1.35] font-normal text-pretty"
          >
            {sobre.bio}
          </p>
          {/* O texto animado letra por letra fica escondido do leitor de tela; ele lê esta cópia. */}
          <p className="sr-only">{sobre.bio}</p>
          <p data-appear className="mt-10 body text-texto-2">
            {destaqueAntes}
            <span className="text-azul-claro">{GRUPO}</span>
            {destaqueDepois}
          </p>
        </div>

        <div className="col-span-12 flex flex-col gap-10 md:col-span-8 lg:col-span-4 lg:col-start-9">
          {TEM_FOTO && (
            <Bracketed legenda="FIG.01 — MARIO" className="mx-2">
              <img
                src={sobre.foto.src}
                alt={sobre.foto.alt}
                width={800}
                height={1000}
                loading="lazy"
                decoding="async"
                className="aspect-4/5 w-full rounded-media object-cover"
              />
            </Bracketed>
          )}

          <div
            data-appear
            className="rounded-card border border-linha-escura bg-grafite p-5 code md:p-6"
          >
            <p className="text-texto-2">
              <span className="text-azul-claro">$</span> whoami
            </p>
            <dl className="mt-4 grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2.5">
              {sobre.ficha.map(([chave, valor]) => (
                <div key={chave} className="contents">
                  <dt className="text-nevoa">{chave}:</dt>
                  <dd className="break-words text-branco">{valor}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      <ul className="mt-16 grid grid-cols-12 gap-x-4 gap-y-10 md:mt-24 md:gap-x-6">
        {NUMEROS.map((n) => (
          <li
            key={n.rotulo}
            className="col-span-6 flex flex-col gap-4 border-l border-linha pl-4 md:col-span-3 md:pl-5"
          >
            <span data-numero={n.valor} className="numero tabular-nums">
              {n.valor}
            </span>
            <span className="label text-texto-2">{n.rotulo}</span>
          </li>
        ))}
      </ul>
    </ThemeSection>
  )
}
