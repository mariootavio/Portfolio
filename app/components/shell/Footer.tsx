import clsx from 'clsx'
import { useRef, type ReactNode } from 'react'
import { Link } from 'react-router'
import { contato, fraseResumo, rodape } from '~/content/copy'
import { destaques } from '~/content/projetos'
import { EMAIL, GITHUB, LINKEDIN, MSG, wa } from '~/lib/config'
import { getLenis, gsap, MQ, ScrollTrigger } from '~/lib/gsap'
import { useGSAPOcioso } from '~/lib/useGSAPOcioso'
import { registrarLoop } from '~/lib/loop'
import { VIRADA } from '~/lib/viradas'
import { IconeWhatsApp } from '~/components/ui/IconeWhatsApp'
import { mostrarToast } from '~/lib/navegacao'

const QUADRO = 20 // px de cada quadrado do xadrez
const ALTURAS = [38, 52, 68, 86, 68, 52, 38] // % da área, degrau mais alto no centro
const PERIODOS = [3.4, 4.6, 2.8, 5.5, 3.1, 4.9, 3.9] // s de cada coluna (2.8–5.5)
const RUIDO =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.55'/%3E%3C/svg%3E\")"

const itemCls =
  'group/item flex min-h-9 items-center gap-2.5 text-texto-2 outline-offset-2 transition-colors duration-300 hover:text-branco focus-visible:text-branco'

/** Conector de árvore (L de 1px). Desenha ao entrar; fica azul no hover/foco do item. */
function Conector() {
  return (
    <svg aria-hidden viewBox="0 0 14 24" className="h-6 w-3.5 shrink-0 self-start overflow-visible">
      <path
        data-conector
        d="M0.5 0 V12.5 H14"
        fill="none"
        strokeWidth="1"
        className="stroke-[#2a2f3a] transition-[stroke] duration-300 group-hover/item:stroke-azul group-focus-visible/item:stroke-azul"
      />
    </svg>
  )
}

function Rotulo({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block transition-transform duration-300 ease-out-expo group-hover/item:translate-x-1 group-focus-visible/item:translate-x-1 motion-reduce:transition-none">
      {children}
    </span>
  )
}

function Coluna({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <nav aria-label={titulo}>
      <p className="font-semibold text-branco">{titulo}</p>
      <ul className="mt-4 flex flex-col">{children}</ul>
    </nav>
  )
}

/**
 * Footer animado (rodada 4, 08/12), fundo preto, de cima para baixo:
 * 1. faixa xadrez azul/preto (quadrados de 20px, 2 fileiras) correndo devagar e acelerando um
 *    pouco com a velocidade do scroll;
 * 2. 4 colunas de links (2 no mobile) com conectores de árvore em SVG que se desenham ao entrar
 *    (DrawSVG, em stagger) e ficam azuis no hover/foco, com o item andando 4px;
 * 3. "MARIO OTAVIO" do tamanho da largura (cálculo próprio no resize) com o cursor `_` azul; as
 *    letras sobem da máscara ao entrar;
 * 4. pé com 7 colunas de luz azul em degrau, lado a lado sem delimitador e encostadas no pé da
 *    página (rodada 6), mais perto do nome (ruído estático por cima, SVG renderizado uma vez como
 *    imagem): crescem do chão ao entrar (do centro para fora) e oscilam sem parar entre 55% e 100%
 *    (período próprio de 2.8 a 5.5s, fases defasadas; rodada 5); a coluna sob o mouse +12% (quickTo). "© 2026 Mario Otavio" e "Voltar ao topo" por cima.
 * Xadrez e colunas rodam no loop único (`lib/loop.ts`), parados fora da tela e com a aba oculta.
 * Movimento reduzido: tudo estático.
 */
export function Footer({ virada }: { virada?: boolean }) {
  const raiz = useRef<HTMLElement>(null)

  useGSAPOcioso(
    () => {
      const el = raiz.current!
      const q = gsap.utils.selector(el)
      const nome = q('[data-nome]')[0] as HTMLElement
      const caixaNome = q('[data-caixa-nome]')[0] as HTMLElement

      // Nome do tamanho da largura: mede uma vez numa fonte de 100px e escala (ResizeObserver).
      let razao = 0
      const ajustar = () => {
        if (!razao) {
          // Largura do conteúdo numa fonte de 100px (max-content só durante a medida).
          nome.style.width = 'max-content'
          nome.style.fontSize = '100px'
          razao = nome.offsetWidth / 100
          nome.style.width = ''
        }
        if (razao) nome.style.fontSize = `${Math.floor((nome.clientWidth / razao) * 0.995)}px`
      }
      void document.fonts?.ready.then(() => {
        razao = 0
        ajustar()
      })
      ajustar()
      const ro = new ResizeObserver(() => ajustar())
      ro.observe(caixaNome)

      const mm = gsap.matchMedia()
      // Movimento reduzido: colunas paradas na altura média.
      mm.add(MQ.reduce, () => {
        gsap.set(q('[data-luz]'), { scaleY: 0.775 })
      })
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // 1. Xadrez: anda e volta a cada 2 quadrados (loop sem emenda).
        const xadrez = q('[data-xadrez]')[0] as HTMLElement
        const setX = gsap.quickSetter(xadrez, 'x', 'px') as (v: number) => void
        let x = 0
        const pararXadrez = registrarLoop(xadrez, (_t, dt, vel) => {
          x -= ((18 + vel * 6) * dt) / 1000
          x %= QUADRO * 2
          setX(x)
        })

        // 2. Conectores se desenham em stagger.
        gsap.from(q('[data-conector]'), {
          drawSVG: '0%',
          duration: 0.6,
          ease: 'power2.out',
          stagger: 0.035,
          scrollTrigger: { trigger: q('[data-colunas]')[0], start: 'top 88%', once: true },
        })

        // 3. Letras sobem da máscara.
        gsap.from(q('[data-letra]'), {
          yPercent: 110,
          duration: 0.9,
          ease: 'expo.out',
          stagger: 0.04,
          scrollTrigger: { trigger: caixaNome, start: 'top 90%', once: true },
        })

        // 4. Colunas de luz: crescem do chão e depois respiram (+12% sob o mouse).
        const colunas = q('[data-luz]') as HTMLElement[]
        const area = q('[data-area-luz]')[0] as HTMLElement
        const setY = colunas.map((c) => gsap.quickSetter(c, 'scaleY') as (v: number) => void)
        const extra = colunas.map(() => ({ v: 0 }))
        const extraTo = extra.map((o) =>
          gsap.quickTo(o, 'v', { duration: 0.5, ease: 'power3.out' }),
        )
        // Sempre em movimento (rodada 5): cada coluna oscila entre 55% e 100% da altura, com
        // período próprio (2.8–5.5s) e fase defasada, multiplicada pelo "crescer do chão" (0 → 1
        // ao entrar, do centro para fora).
        const cresce = colunas.map(() => ({ v: 0 }))
        gsap.set(colunas, { scaleY: 0 })
        gsap.to(cresce, {
          v: 1,
          duration: 1.1,
          ease: 'expo.out',
          stagger: { each: 0.08, from: 'center' },
          scrollTrigger: { trigger: area, start: 'top 92%', once: true },
        })
        const pararLuz = registrarLoop(area, (t) => {
          for (let i = 0; i < colunas.length; i++) {
            const onda = 0.775 + 0.225 * Math.sin((t * Math.PI * 2) / PERIODOS[i] + i * 1.3)
            setY[i](cresce[i].v * (onda + extra[i].v))
          }
        })
        let caixa: DOMRect | null = null
        const fino = window.matchMedia('(hover: hover) and (pointer: fine)').matches
        const move = (e: PointerEvent) => {
          caixa ??= area.getBoundingClientRect()
          const i = Math.floor(((e.clientX - caixa.left) / caixa.width) * colunas.length)
          extraTo.forEach((f, k) => f(k === i ? 0.12 : 0))
        }
        const sai = () => {
          caixa = null
          extraTo.forEach((f) => f(0))
        }
        if (fino) {
          area.addEventListener('pointermove', move)
          area.addEventListener('pointerleave', sai)
        }
        const invalidar = () => (caixa = null)
        window.addEventListener('scroll', invalidar, { passive: true })

        return () => {
          pararXadrez()
          pararLuz()
          area.removeEventListener('pointermove', move)
          area.removeEventListener('pointerleave', sai)
          window.removeEventListener('scroll', invalidar)
        }
      })
      return () => {
        mm.revert()
        ro.disconnect()
      }
    },
    { scope: raiz },
  )

  const copiarEmail = () => {
    void navigator.clipboard?.writeText(EMAIL).then(
      () => mostrarToast(contato.copiado),
      () => {},
    )
  }
  const topo = () => {
    const l = getLenis()
    if (l && !window.matchMedia(MQ.reduce).matches) l.scrollTo(0)
    else window.scrollTo({ top: 0 })
    ScrollTrigger.update()
  }

  const externo = (href: string, rotulo: string, icone?: ReactNode) => (
    <li>
      <a href={href} target="_blank" rel="noopener" className={itemCls}>
        <Conector />
        <Rotulo>
          {icone && <span className="mr-2 inline-flex align-[-2px]">{icone}</span>}
          {rotulo}
          <span className="sr-only"> (abre em nova aba)</span>
        </Rotulo>
      </a>
    </li>
  )

  return (
    <footer
      ref={raiz}
      data-theme="escuro"
      data-tema="escuro"
      className={clsx(virada ? VIRADA : 'relative', 'overflow-clip bg-preto text-texto')}
    >
      {/* 1. Xadrez */}
      <div aria-hidden className="h-10 overflow-clip">
        <div
          data-xadrez
          className="h-full will-change-transform"
          style={{
            width: `calc(100% + ${QUADRO * 2}px)`,
            background: `repeating-conic-gradient(#2b59ff 0 25%, #0a0b0d 0 50%) 0 0 / ${QUADRO * 2}px ${QUADRO * 2}px`,
          }}
        />
      </div>

      {/* 2. Colunas de links */}
      <div
        data-colunas
        className="container-site grid grid-cols-2 gap-x-4 gap-y-12 pt-16 pb-14 md:gap-x-6 lg:grid-cols-4"
      >
        <Coluna titulo={rodape.colunas.navegacao}>
          {rodape.navegacao.map((l) => (
            <li key={l.href}>
              <Link to={l.href} className={itemCls}>
                <Conector />
                <Rotulo>{l.rotulo}</Rotulo>
              </Link>
            </li>
          ))}
        </Coluna>
        <Coluna titulo={rodape.colunas.projetos}>
          {destaques.slice(0, 4).map((p) => (
            <li key={p.slug}>
              <Link to={`/projetos/${p.slug}`} className={itemCls}>
                <Conector />
                <Rotulo>{p.nome}</Rotulo>
              </Link>
            </li>
          ))}
        </Coluna>
        <Coluna titulo={rodape.colunas.contato}>
          {externo(wa(MSG.padrao), rodape.contato.whatsapp, <IconeWhatsApp />)}
          <li>
            <button type="button" onClick={copiarEmail} className={itemCls}>
              <Conector />
              <Rotulo>{rodape.contato.email}</Rotulo>
            </button>
          </li>
          {externo(LINKEDIN, rodape.contato.linkedin)}
          {externo(GITHUB, rodape.contato.github)}
        </Coluna>
        <div>
          <p className="font-semibold text-branco">{rodape.colunas.mario}</p>
          <p className="mt-4 max-w-[30ch] text-texto-2">{fraseResumo}</p>
          <p className="mt-3 text-texto-2">{rodape.cidade}</p>
        </div>
      </div>

      {/* 3. Nome gigante */}
      <div data-caixa-nome className="container-site">
        <p
          data-nome
          className="relative z-10 flex items-end overflow-clip font-display text-[13vw] leading-[0.82] font-extrabold whitespace-nowrap text-branco uppercase [font-stretch:62%]"
        >
          {/* Rodada 28: `aria-label` não vale em <p> (Lighthouse); o leitor lê esta cópia. */}
          <span className="sr-only">{rodape.nome}</span>
          {rodape.nome.split('').map((l, i) => (
            <span key={i} aria-hidden className="inline-block overflow-clip">
              <span data-letra className="inline-block">
                {l === ' ' ? ' ' : l}
              </span>
            </span>
          ))}
          <span
            aria-hidden
            className="mb-[0.06em] ml-[0.06em] inline-block h-[0.12em] w-[0.42em] cursor-pisca bg-azul"
          />
        </p>
      </div>

      {/* 4. Colunas de luz */}
      <div data-area-luz className="relative mt-1.5 h-[clamp(160px,22vw,300px)] md:mt-2">
        <div aria-hidden className="absolute inset-0 flex">
          {ALTURAS.map((h, i) => (
            <div key={i} className="relative h-full flex-1">
              <div
                data-luz
                className="absolute inset-x-0 bottom-0 origin-bottom bg-[linear-gradient(to_bottom,transparent,#2b59ff_72%,#8fb0ff)] will-change-transform"
                style={{ height: `${h}%` }}
              />
            </div>
          ))}
        </div>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_top,#000_45%,transparent)] opacity-[0.07]"
          style={{ backgroundImage: RUIDO }}
        />
        <div className="absolute inset-x-0 bottom-0">
          <div className="container-site flex items-center justify-between gap-4 pb-5 text-sm text-branco">
            <p>{rodape.copyright}</p>
            <button
              type="button"
              onClick={topo}
              className="inline-flex min-h-11 items-center underline decoration-branco/40 underline-offset-4 hover:decoration-branco"
            >
              {rodape.topo}
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
