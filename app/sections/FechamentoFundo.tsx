import clsx from 'clsx'
import { useEffect, useState, type CSSProperties } from 'react'
import { simboloDataURL } from '~/components/ui/formasPontos'

/**
 * Camadas decorativas do CTA final (rodada 5, 08/12), atrás das frases. Tudo `aria-hidden`.
 * a) fundo preto liso (rodada 8: a grade de bolinhas saiu; dentro do banner azul ela continua);
 * b) brilho azul radial (azul 18%, ~60vw) pulsando devagar (CSS, 1 ↔ 1.08, 5s); o contêiner cresce
 *    junto com o retângulo azul (timeline do Fechamento);
 * c) os 4 símbolos de pontos de "O que eu faço" como imagens estáticas (`simboloDataURL`, gerados
 *    uma vez no ocioso), azul e azul-claro a 35%, um em cada canto, com paralaxe leve;
 * d) 8 miniaturas e 8 pílulas em 3 profundidades (`data-prof`), espalhadas até as bordas, com a
 *    área central livre. A paralaxe (y) fica no contêiner de profundidade e a flutuação no filho
 *    (`data-flutua`), as duas escritas pelo loop único do Fechamento; cada item (`data-asset`)
 *    foge do cursor para fora da tela quando o azul começa a crescer (timeline).
 * Mobile: 4 miniaturas e 4 pílulas nas bordas de cima e de baixo, e 2 símbolos.
 */

type Item = {
  tipo: 'capa' | 'pilula'
  /** slug (capa) ou nome da tecnologia (pílula) */
  id: string
  /** Posição no desktop (left/top em relação à tela; `calc(... - Npx)` sangra na borda). */
  x: string
  y: string
  /** Posição no mobile (só para os itens que aparecem lá). */
  mx?: string
  my?: string
  w?: number
  rot: number
  prof: 0 | 1 | 2
}

const LOGO: Record<string, string> = {
  React: 'react',
  TypeScript: 'typescript',
  Figma: 'figma',
  'Node.js': 'nodejs',
  NestJS: 'nestjs',
  GSAP: 'gsap',
  'Tailwind CSS': 'tailwind-css',
  Vite: 'vite',
}

/** Opacidade por profundidade: longe (0) mais apagado e menor; perto (2) maior e mais rápido. */
const OPACIDADE = [0.45, 0.65, 0.8]

/**
 * Rodada 6: 8 miniaturas e 8 pílulas pela tela inteira (podem sangrar 20–40px), cobrindo os 4
 * quadrantes e as laterais, com a área central livre (44% × 34%) e pelo menos 24px entre elas
 * (conferido em 1280–1920). No mobile, 4 + 4 nas faixas de cima e de baixo (`mx/my`).
 */
const ITENS: Item[] = [
  {
    tipo: 'capa',
    id: 'amparo-landing',
    x: 'calc(0% - 30px)',
    y: '5%',
    mx: '-6%',
    my: '5%',
    w: 230,
    rot: -6,
    prof: 2,
  },
  { tipo: 'capa', id: 'vision2b', x: '24%', y: '3%', w: 150, rot: 4, prof: 0 },
  {
    tipo: 'capa',
    id: 'boi-delivery',
    x: 'calc(100% - 210px)',
    y: '4%',
    mx: '58%',
    my: '8%',
    w: 240,
    rot: 6,
    prof: 2,
  },
  { tipo: 'capa', id: 'polimetal', x: '58%', y: '14%', w: 140, rot: -5, prof: 1 },
  { tipo: 'capa', id: 'originare', x: 'calc(0% - 24px)', y: '36%', w: 180, rot: 5, prof: 1 },
  {
    tipo: 'capa',
    id: 'cardio-dherma',
    x: 'calc(100% - 150px)',
    y: '38%',
    w: 180,
    rot: -4,
    prof: 1,
  },
  {
    tipo: 'capa',
    id: 'maestralle',
    x: '5%',
    y: '72%',
    mx: '-4%',
    my: '74%',
    w: 220,
    rot: 4,
    prof: 2,
  },
  {
    tipo: 'capa',
    id: 'allentare',
    x: '64%',
    y: '76%',
    mx: '56%',
    my: '77%',
    w: 160,
    rot: -6,
    prof: 0,
  },
  { tipo: 'pilula', id: 'React', x: '17%', y: '28%', mx: '24%', my: '19%', rot: -3, prof: 1 },
  { tipo: 'pilula', id: 'TypeScript', x: '42%', y: '10%', rot: 4, prof: 0 },
  { tipo: 'pilula', id: 'Figma', x: '78%', y: '27%', mx: '60%', my: '24%', rot: 3, prof: 1 },
  { tipo: 'pilula', id: 'Node.js', x: '1%', y: '58%', mx: '52%', my: '94%', rot: -4, prof: 0 },
  { tipo: 'pilula', id: 'NestJS', x: 'calc(100% - 110px)', y: '64%', rot: 5, prof: 2 },
  { tipo: 'pilula', id: 'GSAP', x: '30%', y: '86%', mx: '8%', my: '88%', rot: -6, prof: 1 },
  { tipo: 'pilula', id: 'Tailwind CSS', x: '47%', y: '74%', rot: 3, prof: 0 },
  { tipo: 'pilula', id: 'Vite', x: '82%', y: '88%', rot: -3, prof: 2 },
]

/**
 * Rodada 9: o `</>` de cima à esquerda só aparece no mobile. No desktop ele ficava atrás da
 * miniatura do Amparo e só a ponta da barra escapava acima dela, como um ponto solto.
 */
const SIMBOLOS: {
  forma: number
  cor: string
  lado: number
  pos: string
  mobile?: boolean
  soMobile?: boolean
}[] = [
  {
    forma: 0,
    cor: '#2b59ff',
    lado: 240,
    pos: 'top-[-3%] left-[-2%]',
    mobile: true,
    soMobile: true,
  },
  { forma: 1, cor: '#8fb0ff', lado: 200, pos: 'top-[-2%] right-[-1%]' },
  { forma: 2, cor: '#8fb0ff', lado: 170, pos: 'bottom-[-3%] left-[1%]' },
  { forma: 3, cor: '#2b59ff', lado: 260, pos: 'bottom-[-4%] right-[-2%]', mobile: true },
]

/**
 * Rodada 10 (teste a aprovar): sem o brilho azul radial (e a pulsação) atrás das frases; o fundo
 * fica preto liso. Para voltar, troque para `true`.
 */
const BRILHO_CTA = false

export function Pilula({ nome, className }: { nome: string; className?: string }) {
  return (
    <span
      className={clsx(
        'inline-flex h-10 items-center gap-2 rounded-full border px-4 text-sm font-medium whitespace-nowrap',
        className,
      )}
    >
      <img
        src={`/images/stack/${LOGO[nome]}.svg`}
        alt=""
        width={18}
        height={18}
        loading="lazy"
        decoding="async"
        className="size-[18px]"
      />
      {nome}
    </span>
  )
}

export function FechamentoFundo() {
  const [simbolos, setSimbolos] = useState<string[]>([])

  // Os 4 símbolos viram imagens uma vez, no ocioso (nada no caminho da primeira pintura).
  useEffect(() => {
    const ocioso = window.requestIdleCallback ?? ((f: () => void) => window.setTimeout(f, 300))
    const cancelar = window.cancelIdleCallback ?? window.clearTimeout
    const id = ocioso(() => setSimbolos(SIMBOLOS.map((s) => simboloDataURL(s.forma, s.cor, 256))))
    return () => cancelar(id)
  }, [])

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-clip">
      {BRILHO_CTA && (
        <div
          data-brilho
          className="absolute top-1/2 left-1/2 size-[60vw] -translate-x-1/2 -translate-y-1/2 max-md:size-[110vw]"
        >
          <div className="brilho-pulsa size-full rounded-full bg-[radial-gradient(circle,rgb(43_89_255/0.18),transparent_65%)]" />
        </div>
      )}

      {simbolos.map((src, i) => {
        const s = SIMBOLOS[i]
        return (
          <img
            key={i}
            data-simbolo={i}
            src={src}
            alt=""
            width={s.lado}
            height={s.lado}
            decoding="async"
            className={clsx(
              'absolute opacity-35',
              s.pos,
              !s.mobile && 'max-md:hidden',
              s.soMobile && 'md:hidden',
            )}
            style={{
              width: `clamp(${Math.round(s.lado * 0.55)}px, ${s.lado / 14.4}vw, ${s.lado}px)`,
            }}
          />
        )
      })}

      {([0, 1, 2] as const).map((prof) => (
        <div key={prof} data-prof={prof} className="absolute inset-0">
          <div data-flutua className="absolute inset-0">
            {ITENS.filter((it) => it.prof === prof).map((it) => (
              <div
                key={it.id}
                data-asset
                className={clsx('asset-pos absolute', !it.mx && 'max-md:hidden')}
                style={
                  {
                    '--xd': it.x,
                    '--yd': it.y,
                    '--xm': it.mx ?? it.x,
                    '--ym': it.my ?? it.y,
                    opacity: OPACIDADE[it.prof],
                    transform: `rotate(${it.rot}deg)`,
                  } as CSSProperties
                }
              >
                {it.tipo === 'capa' ? (
                  <picture>
                    <source
                      type="image/avif"
                      srcSet={`/images/projetos/${it.id}/hero-220.avif 220w, /images/projetos/${it.id}/hero-440.avif 440w`}
                      sizes={`${it.w}px`}
                    />
                    <img
                      src={`/images/projetos/${it.id}/hero-220.webp`}
                      srcSet={`/images/projetos/${it.id}/hero-220.webp 220w, /images/projetos/${it.id}/hero-440.webp 440w`}
                      sizes={`${it.w}px`}
                      alt=""
                      width={220}
                      height={138}
                      loading="lazy"
                      decoding="async"
                      className="block aspect-16/10 rounded-[12px] object-cover object-top max-md:!w-[120px]"
                      style={{ width: it.w }}
                    />
                  </picture>
                ) : (
                  <Pilula nome={it.id} className="border-linha-escura bg-grafite text-texto" />
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
