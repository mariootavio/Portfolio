import clsx from 'clsx'
import { useRef, type CSSProperties } from 'react'
import camadasProntas from '~/content/camadas.json'
import type { Projeto } from '~/content/projetos'
import { gsap, ScrollTrigger, useGSAP } from '~/lib/gsap'

/**
 * TelaExplodida (08/12): a tela do app desmontada em 4 camadas empilhadas em 3D, substitui o
 * mockup de dois celulares no site todo (card de app da pilha da home, cards de app em
 * `/projetos` e topo dos cases de app).
 *
 * Camadas: 01 fundo (raio 28, sem moldura), 02 conteúdo, 03 ações principais (SOS no Amparo,
 * agendar no Lava Jato), 04 destaque solto (notificação/toast). Arquivos em
 * `public/images/projetos/<slug>/camadas/` (gerados por `npm run camadas`); enquanto não existem,
 * placeholders em blocos na cor do app e em branco 10%.
 *
 * Montagem: perspectiva 1800px; grupo em `rotateX(52deg) rotateZ(-32deg)`; camadas em translateZ
 * 0/50/100/150px. Sombra estática sob cada camada (retângulo preto 25%, mesmo raio, deslocado em
 * Y): sem `filter` nem `box-shadow` animados.
 *
 * Movimento: ao ficar ativa (topo da pilha) ou entrar na tela, as camadas se separam de 0 até o
 * final (0.9s expo.out, 0.08s entre elas). Com mouse fino, o hover abre 20% a mais e inclina até
 * ±6° seguindo o mouse (`quickTo`). Sem loop parado. Movimento reduzido: estática já separada.
 * Mobile (< 1024px): 70% menos separação e sem inclinação.
 */

const PASSO = 50 // px entre camadas
const CAMADAS = ['01-fundo', '02-conteudo', '03-acoes', '04-destaque'] as const
const PRONTAS = camadasProntas as Record<string, [number, number]>

type Props = {
  projeto: Projeto
  /**
   * `true`/`false`: controlada por fora (pilha da home: separa ao chegar no topo, fecha ao sair).
   * Sem valor: separa uma vez ao entrar na tela.
   */
  ativo?: boolean
  className?: string
}

export function TelaExplodida({ projeto: p, ativo, className }: Props) {
  const raiz = useRef<HTMLDivElement>(null)
  const real = PRONTAS[p.slug]
  const cor = p.cor ?? '#2B59FF'

  useGSAP(
    () => {
      const el = raiz.current!
      const camadas = gsap.utils.toArray<HTMLElement>('[data-camada]', el)
      const incl = el.querySelector<HTMLElement>('[data-inclina]')!
      const mm = gsap.matchMedia()

      mm.add(
        {
          desktop: '(min-width: 1024px)',
          reduzido: '(prefers-reduced-motion: reduce)',
          fino: '(hover: hover) and (pointer: fine)',
        },
        (ctx) => {
          const { desktop, reduzido, fino } = ctx.conditions!
          const fator = desktop ? 1 : 0.3
          const z = (i: number, extra = 1) => i * PASSO * fator * extra

          if (reduzido) {
            gsap.set(camadas, { z: (i: number) => z(i) })
            return
          }

          let aberta = false
          const abrir = () => {
            aberta = true
            gsap.fromTo(
              camadas,
              { z: 0 },
              {
                z: (i: number) => z(i),
                duration: 0.9,
                ease: 'expo.out',
                stagger: 0.08,
                overwrite: true,
              },
            )
          }

          gsap.set(camadas, { z: 0 })
          let st: ScrollTrigger | undefined
          if (ativo === undefined) {
            st = ScrollTrigger.create({ trigger: el, start: 'top 85%', once: true, onEnter: abrir })
          } else if (ativo) abrir()

          if (!(desktop && fino)) return () => st?.kill()

          // Hover: +20% de separação e inclinação de até ±6° seguindo o mouse.
          const rx = gsap.quickTo(incl, 'rotationX', { duration: 0.6, ease: 'power3.out' })
          const ry = gsap.quickTo(incl, 'rotationY', { duration: 0.6, ease: 'power3.out' })
          let caixa: DOMRect | null = null
          const entra = () => {
            if (!aberta) return
            caixa = el.getBoundingClientRect()
            gsap.to(camadas, {
              z: (i: number) => z(i, 1.2),
              duration: 0.6,
              ease: 'power3.out',
              overwrite: true,
            })
          }
          const move = (e: PointerEvent) => {
            if (!aberta || !caixa) return
            const nx = (e.clientX - caixa.left) / caixa.width - 0.5
            const ny = (e.clientY - caixa.top) / caixa.height - 0.5
            ry(gsap.utils.clamp(-6, 6, nx * 12))
            rx(gsap.utils.clamp(-6, 6, -ny * 12))
          }
          const sai = () => {
            caixa = null
            rx(0)
            ry(0)
            if (aberta)
              gsap.to(camadas, {
                z: (i: number) => z(i),
                duration: 0.6,
                ease: 'power3.out',
                overwrite: true,
              })
          }
          el.addEventListener('pointerenter', entra)
          el.addEventListener('pointermove', move)
          el.addEventListener('pointerleave', sai)
          return () => {
            st?.kill()
            el.removeEventListener('pointerenter', entra)
            el.removeEventListener('pointermove', move)
            el.removeEventListener('pointerleave', sai)
          }
        },
      )
      return () => mm.revert()
    },
    // Ao mudar `ativo`, tudo volta ao estado inicial (camadas juntas) e recomeça.
    { scope: raiz, dependencies: [ativo], revertOnUpdate: true },
  )

  const proporcao = real ? `${real[0]} / ${real[1]}` : '9 / 19.5'

  return (
    <div
      ref={raiz}
      aria-hidden
      className={clsx('pointer-events-auto grid place-items-center', className)}
      style={{ perspective: '1800px' }}
    >
      <div data-inclina className="w-full [transform-style:preserve-3d]">
        <div
          className="relative mx-auto w-full [transform-style:preserve-3d]"
          style={{ aspectRatio: proporcao, transform: 'rotateX(52deg) rotateZ(-32deg)' }}
        >
          {CAMADAS.map((c, i) => (
            <div key={c} data-camada className="absolute inset-0">
              {real ? (
                <>
                  {i === 0 && <Sombra className="inset-0 rounded-[28px]" />}
                  <img
                    src={`/images/projetos/${p.slug}/camadas/${c}.webp`}
                    alt=""
                    width={real[0]}
                    height={real[1]}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 size-full"
                  />
                </>
              ) : (
                <Placeholder camada={i} cor={cor} />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/** Sombra estática: retângulo preto 25%, mesmo raio, deslocado em Y. */
function Sombra({ className, style }: { className: string; style?: CSSProperties }) {
  return (
    <span className={clsx('absolute translate-y-[18px] bg-preto/25', className)} style={style} />
  )
}

/** Blocos que fazem as vezes das camadas exportadas do Figma. */
function Placeholder({ camada, cor }: { camada: number; cor: string }) {
  if (camada === 0)
    return (
      <>
        <Sombra className="inset-0 rounded-[28px]" />
        <span
          className="absolute inset-0 overflow-clip rounded-[28px] border border-branco/15"
          style={{ background: cor }}
        >
          <span className="absolute inset-0 bg-preto/30" />
        </span>
      </>
    )
  if (camada === 1)
    return (
      <>
        <Sombra className="inset-x-[8%] top-[12%] bottom-[30%] rounded-[20px]" />
        <span className="absolute inset-x-[8%] top-[12%] bottom-[30%] flex flex-col gap-[6%] rounded-[20px] bg-branco/10 p-[8%]">
          <i className="h-[9%] w-3/5 rounded-full bg-branco/10" />
          <i className="h-[22%] w-full rounded-[12px] bg-branco/10" />
          <i className="h-[9%] w-4/5 rounded-full bg-branco/10" />
          <i className="h-[9%] w-1/2 rounded-full bg-branco/10" />
        </span>
      </>
    )
  if (camada === 2)
    return (
      <>
        <Sombra className="inset-x-[14%] bottom-[9%] h-[13%] rounded-full" />
        <span
          className="absolute inset-x-[14%] bottom-[9%] h-[13%] rounded-full border border-branco/25"
          style={{ background: cor }}
        />
      </>
    )
  return (
    <>
      <Sombra className="top-[4%] right-[-12%] h-[8%] w-[70%] rounded-[14px]" />
      <span className="absolute top-[4%] right-[-12%] flex h-[8%] w-[70%] items-center gap-[8%] rounded-[14px] border border-branco/15 bg-grafite px-[6%]">
        <i className="aspect-square h-1/2 shrink-0 rounded-full" style={{ background: cor }} />
        <i className="h-[22%] flex-1 rounded-full bg-branco/10" />
      </span>
    </>
  )
}
