import clsx from 'clsx'
import { useRef, type CSSProperties } from 'react'
import type { Projeto } from '~/content/projetos'
import { gsap, MQ, useGSAP } from '~/lib/gsap'
import { CAPA_H, CAPA_W } from './capaTamanho'
import {
  COPIAS,
  FILEIRAS,
  GIRO_FILEIRAS,
  TIRA_H,
  TRILHA_X,
  VOLTA,
  ph,
  pw,
  tiraW,
} from './capaFileiras'
import { CENTRO_TELA } from './maoCapa'

/**
 * Capa viva dos apps (rodada 43): a mesma composição da `capa-card.webp`, montada por camadas
 * prontas (geradas pelo `npm run capas`) para as fileiras andarem. Usada nos cards da /projetos,
 * da home, no topo dos cases e, parada, na própria geração da capa estática e do og.
 * Camadas, de trás para a frente:
 * 1. `capa-fundo.webp`: gradiente da marca a 135°, linhas diagonais, grão e o nome gigante;
 * 2. 3 fileiras de telas reais (`capa-fileira-<n>.webp`, tiras transparentes) giradas −8°, a de
 *    cima e a de baixo a 90%, a 88% de opacidade; sentidos alternados, uma volta a cada 46–58s
 *    (GSAP, `xPercent` da trilha). Paradas com movimento reduzido e fora da tela;
 * 3. vinheta radial escurecendo só o miolo atrás do celular (preto a 40%);
 * 4. `capa-mao.webp` (transparente): a sombra, a tela de abertura em perspectiva, a mão e o selo.
 * Enquadramento como `object-fit: cover`, só com CSS (o HTML pré-renderizado já sai certo): o
 * quadro 4:3 cobre a caixa (`container-type: size`) e `posicao` faz o papel do
 * `object-position`. Tudo dentro do quadro em % (nada medido no JS).
 */

type Props = {
  projeto: Projeto
  /** Posição do quadro quando a caixa não é 4:3 (como `object-position`), em %. */
  posicao?: [number, number]
  prioridade?: boolean
  parado?: boolean
  className?: string
  /** Texto alternativo da capa inteira (`role="img"`); sem ele, decorativa. */
  rotulo?: string
}

export function CapaAppViva({
  projeto: p,
  posicao = [50, 50],
  prioridade,
  parado,
  className,
  rotulo,
}: Props) {
  const raiz = useRef<HTMLDivElement>(null)
  const cena = p.cena!
  const base = `/projetos/${p.slug}`
  const carregar = prioridade || parado ? 'eager' : 'lazy'

  useGSAP(
    () => {
      if (parado) return
      const mm = gsap.matchMedia()
      mm.add(MQ.movimento, () => {
        const trilhas = gsap.utils.toArray<HTMLElement>('[data-trilha]', raiz.current)
        const tl = gsap.timeline({ paused: true })
        trilhas.forEach((t, i) => {
          const sentido = FILEIRAS[i].sentido
          const volta = 100 / COPIAS
          tl.fromTo(
            t,
            { xPercent: sentido < 0 ? 0 : -volta },
            { xPercent: sentido < 0 ? -volta : 0, duration: VOLTA[i], ease: 'none', repeat: -1 },
            0,
          )
        })
        // Loop só quando a capa está na tela.
        const io = new IntersectionObserver(([e]) => (e.isIntersecting ? tl.play() : tl.pause()))
        io.observe(raiz.current!)
        return () => io.disconnect()
      })
      return () => mm.revert()
    },
    { scope: raiz },
  )

  const [px, py] = posicao
  const quadro: CSSProperties = {
    position: 'absolute',
    width: `max(100cqw, ${(100 * CAPA_W) / CAPA_H}cqh)`,
    aspectRatio: `${CAPA_W} / ${CAPA_H}`,
    left: `${px}%`,
    top: `${py}%`,
    translate: `-${px}% -${py}%`,
  }
  const largura = tiraW(cena.proporcaoFileiras, cena.fileiras[0].length)
  const [cx, cy] = CENTRO_TELA

  return (
    <div
      ref={raiz}
      className={clsx('capa-viva', className)}
      role={rotulo ? 'img' : undefined}
      aria-label={rotulo}
      aria-hidden={rotulo ? undefined : true}
      style={{ position: 'absolute', inset: 0, overflow: 'hidden', containerType: 'size' }}
    >
      <div style={quadro}>
        <img
          src={`${base}/capa-fundo.webp`}
          alt=""
          width={CAPA_W}
          height={CAPA_H}
          loading={carregar}
          decoding="async"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
        />
        {/* Fileiras: o grupo gira −8° em torno do centro do quadro. */}
        <div
          aria-hidden
          style={{ position: 'absolute', inset: 0, rotate: `${GIRO_FILEIRAS}deg`, opacity: 0.88 }}
        >
          {FILEIRAS.map((f, i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: pw(TRILHA_X),
                top: ph(f.centro - TIRA_H / 2),
                width: pw(largura * COPIAS),
                height: ph(TIRA_H),
                scale: f.escala,
                // Origem no centro do quadro (em % da própria trilha).
                transformOrigin: `${((CAPA_W / 2 - TRILHA_X) / (largura * COPIAS)) * 100}% 50%`,
              }}
            >
              <div
                data-trilha
                style={{
                  display: 'flex',
                  width: '100%',
                  height: '100%',
                  transform: `translateX(${f.sentido < 0 ? 0 : -100 / COPIAS}%)`,
                  willChange: parado ? undefined : 'transform',
                }}
              >
                {Array.from({ length: COPIAS }, (_, k) => (
                  <img
                    key={k}
                    src={`${base}/capa-fileira-${i}.webp`}
                    alt=""
                    loading={carregar}
                    decoding="async"
                    style={{ width: `${100 / COPIAS}%`, height: '100%', flex: 'none' }}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
        {/* Vinheta: escurece só o miolo atrás do celular. */}
        <span
          aria-hidden
          style={{
            position: 'absolute',
            inset: 0,
            background: `radial-gradient(ellipse 30% 44% at ${pw(cx)} ${ph(cy)}, rgb(0 0 0 / 0.4), transparent)`,
          }}
        />
        <img
          src={`${base}/capa-mao.webp`}
          alt=""
          width={CAPA_W}
          height={CAPA_H}
          loading={carregar}
          fetchPriority={prioridade ? 'high' : undefined}
          decoding="async"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
        />
      </div>
    </div>
  )
}
