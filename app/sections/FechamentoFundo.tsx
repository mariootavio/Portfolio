import clsx from 'clsx'
import type { CSSProperties } from 'react'

/**
 * Camadas decorativas do CTA final (rodada 5, 08/12), atrás das frases. Tudo `aria-hidden`.
 * Fundo preto liso, sem destaque azul (rodada 21). Rodada 23: todas as capturas de sites que têm
 * miniatura (11) e todas as tecnologias com logo (14), alternadas, em 3 profundidades
 * (`data-prof`). As posições não são fixas: `espalharAssets` (fechamentoLayout.ts) as distribui
 * pela seção inteira a cada refresh, fora da área das frases; até lá (e o que não couber) fica
 * escondido (`.asset-solto` sem `data-posto`). A paralaxe (y) fica no contêiner de profundidade e
 * a flutuação no filho (`data-flutua`), as duas escritas pelo loop único do Fechamento; cada item
 * (`data-asset`) foge para fora da tela quando o azul começa a crescer (timeline).
 */

/** Logos em `public/images/stack/` (os mesmos da faixa de tecnologias). */
const LOGO: Record<string, string> = {
  React: 'react',
  TypeScript: 'typescript',
  JavaScript: 'javascript',
  HTML: 'html',
  CSS: 'css',
  'Tailwind CSS': 'tailwind-css',
  GSAP: 'gsap',
  'three.js': 'threejs',
  Vite: 'vite',
  'Node.js': 'nodejs',
  NestJS: 'nestjs',
  Python: 'python',
  WordPress: 'wordpress',
  Figma: 'figma',
}

/** Capturas com miniatura (`hero-220/440`); os apps (Amparo app, Lava Jato) não têm. */
const CAPAS = [
  'amparo-landing',
  'boi-delivery',
  'vision2b',
  'maestralle',
  'polimetal',
  'allentare',
  'originare',
  'cardio-dherma',
  'dih-studio',
  'mportes',
  'play-arte',
]
const PILULAS = Object.keys(LOGO)

/** Larguras das capturas (desktop) e giros: variados, sem padrão (mobile: 110px). */
const LARGURAS = [184, 150, 200, 164, 140, 192, 170, 156, 188, 146, 176]
const GIROS = [-6, 4, -3, 6, -5, 3, -2, 5, -4, 2, -7, 4, -3, 6]
const ESCALAS = [1, 0.92, 1.08, 0.96, 1.04, 0.9, 1.1]

type Item = {
  tipo: 'capa' | 'pilula'
  id: string
  w?: number
  rot: number
  esc: number
  prof: 0 | 1 | 2
}

/** Capturas e pílulas alternadas (as pílulas que sobram vão no fim). */
const ITENS: Item[] = Array.from({ length: CAPAS.length + PILULAS.length }, (_, i) => {
  const capa = i % 2 === 0 && i / 2 < CAPAS.length
  const n = capa ? i / 2 : i - Math.min(Math.ceil(i / 2), CAPAS.length)
  return {
    tipo: capa ? 'capa' : 'pilula',
    id: capa ? CAPAS[n] : PILULAS[n],
    w: capa ? LARGURAS[n] : undefined,
    rot: GIROS[i % GIROS.length],
    esc: capa ? 1 : ESCALAS[i % ESCALAS.length],
    prof: (i % 3) as 0 | 1 | 2,
  }
})

/** Opacidade por profundidade: longe (0) mais apagado e menor; perto (2) maior e mais rápido. */
const OPACIDADE = [0.45, 0.65, 0.8]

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
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-clip">
      {([0, 1, 2] as const).map((prof) => (
        <div key={prof} data-prof={prof} className="absolute inset-0">
          <div data-flutua className="absolute inset-0">
            {ITENS.filter((it) => it.prof === prof).map((it) => (
              <div
                key={it.id}
                data-asset
                className="asset-solto absolute top-0 left-0"
                style={
                  {
                    opacity: OPACIDADE[it.prof],
                    transform: `rotate(${it.rot}deg) scale(${it.esc})`,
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
                      className="block aspect-16/10 rounded-[12px] object-cover object-top max-md:!w-[110px]"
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
