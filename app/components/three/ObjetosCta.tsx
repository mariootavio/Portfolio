/* Os objetos do three.js são mutáveis por design: o quadro escreve posição e rotação direto neles. */
/* oxlint-disable react/immutability */
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import { BufferGeometry, Float32BufferAttribute, LineBasicMaterial, type Group } from 'three'
import { registrarLoop } from '~/lib/loop'
import { areaDoTexto, seguirPonteiro, type Ponteiro } from '~/lib/ponteiro'

/**
 * Objetos 3D do fundo do CTA final (rodada 19): `</>`, `{ }`, janela de navegador, wireframe de
 * layout e cursor de seta, só em linhas brancas (20–35%), sem cor, gradiente, sombra nem
 * pós-processamento. Carregado com `React.lazy` pelo `Fechamento` quando a seção chega perto.
 * - Geometria: cada forma é desenhada em 2D (polilinhas), ganha espessura (contorno do traço) e
 *   é "extrudada" fina: contorno na frente, contorno atrás e arestas ligando os cantos. Uma
 *   geometria por forma, compartilhada (o `{ }` e o `</>` aparecem duas vezes no desktop).
 * - Posição em frações da tela, nas bordas e cantos (centro livre para o título e o botão).
 * - Movimento: rotação e deriva lentas; paralaxe do grupo pelo mouse (até 4°) e cada objeto se
 *   afasta um pouco quando o cursor chega perto (ponteiro de `lib/ponteiro.ts`).
 * - `frameloop="demand"`: só desenha no loop único do site, com a seção na tela e o banner
 *   visível (`ligado`). Mobile (< 768px): 3 objetos, sem paralaxe. Movimento reduzido: 1 quadro.
 */

type P = [number, number]
/** `plano`: só na face da frente (detalhes pequenos, como os 3 pontos da janela). */
type Traco = { pts: P[]; fechado?: boolean; ligar?: boolean; plano?: boolean }

/** Contorno de um traço aberto com largura `w` (polígono fechado; juntas em esquadria limitada). */
function contorno(pts: P[], w: number): P[] {
  const esq: P[] = []
  const dir: P[] = []
  for (let i = 0; i < pts.length; i++) {
    const a = pts[Math.max(0, i - 1)]
    const b = pts[i]
    const c = pts[Math.min(pts.length - 1, i + 1)]
    const n1 = normal(a === b ? b : a, a === b ? c : b)
    const n2 = normal(b === c ? a : b, b === c ? b : c)
    let nx = n1[0] + n2[0]
    let ny = n1[1] + n2[1]
    const l = Math.hypot(nx, ny) || 1
    nx /= l
    ny /= l
    const k = Math.min(2, 1 / Math.max(0.3, nx * n1[0] + ny * n1[1]))
    esq.push([b[0] + nx * w * k, b[1] + ny * w * k])
    dir.push([b[0] - nx * w * k, b[1] - ny * w * k])
  }
  return [...esq, ...dir.reverse()]
}
function normal(a: P, b: P): P {
  const dx = b[0] - a[0]
  const dy = b[1] - a[1]
  const l = Math.hypot(dx, dy) || 1
  return [-dy / l, dx / l]
}
function circulo(cx: number, cy: number, r: number, n = 14): P[] {
  return Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2
    return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]
  })
}
function retangulo(x0: number, y0: number, x1: number, y1: number): P[] {
  return [
    [x0, y0],
    [x1, y0],
    [x1, y1],
    [x0, y1],
  ]
}

/** Segmentos (frente, trás e ligações) de traços já fechados, com profundidade `prof`. */
function extrudar(tracos: Traco[], prof: number) {
  const v: number[] = []
  const z = prof / 2
  for (const { pts, fechado = true, ligar = true, plano = false } of tracos) {
    const n = pts.length
    for (let i = 0; i < (fechado ? n : n - 1); i++) {
      const a = pts[i]
      const b = pts[(i + 1) % n]
      v.push(a[0], a[1], z, b[0], b[1], z)
      if (!plano) v.push(a[0], a[1], -z, b[0], b[1], -z)
    }
    if (ligar && !plano) for (const [x, y] of pts) v.push(x, y, z, x, y, -z)
  }
  const g = new BufferGeometry()
  g.setAttribute('position', new Float32BufferAttribute(v, 3))
  return g
}

const W = 0.07 // meia largura dos traços dos caracteres (1 unidade = 100px no tamanho base)
const FORMAS = {
  codigo: () =>
    extrudar(
      [
        [
          [-0.42, 0.34],
          [-0.82, 0],
          [-0.42, -0.34],
        ],
        [
          [0.16, 0.46],
          [-0.16, -0.46],
        ],
        [
          [0.42, 0.34],
          [0.82, 0],
          [0.42, -0.34],
        ],
      ].map((p) => ({ pts: contorno(p as P[], W) })),
      0.16,
    ),
  chaves: () => {
    const chave = (s: number): P[] =>
      (
        [
          [0.2, 0.5],
          [0.06, 0.44],
          [0.04, 0.12],
          [-0.12, 0],
          [0.04, -0.12],
          [0.06, -0.44],
          [0.2, -0.5],
        ] as P[]
      ).map(([x, y]) => [s * x + s * -0.48, y] as P)
    return extrudar(
      [chave(1), chave(-1)].map((p) => ({ pts: contorno(p, W * 0.85) })),
      0.16,
    )
  },
  janela: () =>
    extrudar(
      [
        { pts: retangulo(-0.8, 0.55, 0.8, -0.55) },
        {
          pts: [
            [-0.8, 0.36],
            [0.8, 0.36],
          ] as P[],
          fechado: false,
          ligar: false,
        },
        ...[-0.68, -0.56, -0.44].map((x) => ({ pts: circulo(x, 0.455, 0.035), plano: true })),
      ],
      0.08,
    ),
  layout: () =>
    extrudar(
      [
        { pts: retangulo(-0.6, 0.7, 0.6, -0.7) },
        { pts: retangulo(-0.48, 0.58, 0.48, 0.4), ligar: false },
        { pts: retangulo(-0.48, 0.3, -0.04, -0.12), ligar: false },
        { pts: retangulo(0.04, 0.3, 0.48, -0.12), ligar: false },
        { pts: retangulo(-0.48, -0.22, 0.48, -0.58), ligar: false },
      ],
      0.06,
    ),
  cursor: () =>
    extrudar(
      [
        {
          pts: (
            [
              [0, 0],
              [0, -0.78],
              [0.19, -0.6],
              [0.32, -0.88],
              [0.44, -0.83],
              [0.31, -0.56],
              [0.56, -0.56],
            ] as P[]
          ).map(([x, y]) => [x - 0.24, y + 0.42] as P),
        },
      ],
      0.12,
    ),
}
type Forma = keyof typeof FORMAS

type Obj = {
  forma: Forma
  /** Centro em frações da tela (0–1, a partir do canto superior esquerdo). */
  fx: number
  fy: number
  /** Tamanho base em px (1 unidade = 100px). */
  px: number
  alfa: number
  rot: [number, number, number]
}

/** Bordas e cantos; o miolo (título e botão) fica livre. */
const DESKTOP: Obj[] = [
  { forma: 'codigo', fx: 0.11, fy: 0.2, px: 120, alfa: 0.32, rot: [0.2, -0.5, 0.08] },
  { forma: 'chaves', fx: 0.9, fy: 0.24, px: 115, alfa: 0.28, rot: [-0.15, 0.55, -0.1] },
  { forma: 'janela', fx: 0.86, fy: 0.8, px: 120, alfa: 0.24, rot: [0.25, -0.45, 0.06] },
  { forma: 'layout', fx: 0.12, fy: 0.78, px: 105, alfa: 0.22, rot: [-0.2, 0.5, -0.06] },
  { forma: 'cursor', fx: 0.3, fy: 0.9, px: 85, alfa: 0.35, rot: [0.1, 0.4, -0.25] },
  { forma: 'chaves', fx: 0.64, fy: 0.17, px: 70, alfa: 0.2, rot: [0.3, -0.3, 0.12] },
]
const MOBILE: Obj[] = [
  { forma: 'codigo', fx: 0.2, fy: 0.17, px: 60, alfa: 0.3, rot: [0.2, -0.5, 0.08] },
  { forma: 'cursor', fx: 0.86, fy: 0.19, px: 50, alfa: 0.32, rot: [0.1, 0.4, -0.25] },
  { forma: 'janela', fx: 0.76, fy: 0.9, px: 70, alfa: 0.24, rot: [0.25, -0.45, 0.06] },
]

const PARALAXE = (4 * Math.PI) / 180
const FUGA_RAIO = 220 // px
const FUGA_MAX = 28 // px

type Props = {
  /** Recebe o mouse; o loop só roda com ele na tela. */
  alvo: React.RefObject<HTMLElement | null>
  /** Enquanto devolver `false`, não desenha (ex.: banner ainda escondido). */
  ligado?: () => boolean
  /** Bloco do título e do botão: objeto que cairia em cima do texto não aparece. */
  calma?: React.RefObject<HTMLElement | null>
  mobile: boolean
  reduzido: boolean
}

function Cena({ alvo, ligado, calma, mobile, reduzido }: Props) {
  const { size, viewport, invalidate, gl } = useThree()
  const grupo = useRef<Group>(null)
  const filhos = useRef<(Group | null)[]>([])
  const mouse = useRef<Ponteiro | null>(null)
  const fuga = useRef<{ x: number; y: number }[]>([])
  /** Lugar de cada objeto neste tamanho de tela: centro (px) e escala; `null` = não cabe. */
  const lugares = useRef<({ x: number; y: number; k: number } | null)[]>([])
  const lista = mobile ? MOBILE : DESKTOP

  const geos = useMemo(() => {
    const g = {} as Record<Forma, BufferGeometry>
    for (const k of Object.keys(FORMAS) as Forma[]) g[k] = FORMAS[k]()
    return g
  }, [])
  const mats = useMemo(
    () =>
      lista.map(
        (o) =>
          new LineBasicMaterial({
            color: 0xffffff,
            transparent: true,
            opacity: o.alfa,
            depthWrite: false,
          }),
      ),
    [lista],
  )
  useEffect(
    () => () => {
      Object.values(geos).forEach((g) => g.dispose())
      mats.forEach((m) => m.dispose())
    },
    [geos, mats],
  )

  useEffect(() => {
    const el = alvo.current
    if (!el) return
    const p =
      !reduzido && !mobile ? seguirPonteiro(el, { referencia: gl.domElement, soMouse: true }) : null
    mouse.current = p
    // Movimento reduzido: só o primeiro quadro (o R3F desenha um ao montar e a cada resize).
    const parar = reduzido
      ? () => {}
      : registrarLoop(el, () => {
          if (!ligado || ligado()) invalidate()
        })
    return () => {
      parar()
      p?.parar()
      mouse.current = null
    }
  }, [alvo, ligado, mobile, reduzido, gl, invalidate])

  // A cada tamanho: nenhum objeto encosta no texto (raio com a deriva e a fuga). Com o pin o banner
  // tem a altura da tela e nada encosta; sem pin (movimento reduzido) ele é mais baixo: o objeto
  // tenta ficar menor e ir para a borda de cima ou de baixo, depois para o canto; se ainda não couber, não aparece.
  useEffect(() => {
    const z = calma?.current
    const area = z && areaDoTexto(z, gl.domElement, 0)
    const { width: W, height: H } = size
    const postos: { x: number; y: number; r: number }[] = []
    const encosta = (x: number, y: number, r: number) =>
      (!!area && x + r > area.l && x - r < area.r && y + r > area.t && y - r < area.b) ||
      postos.some((p) => Math.hypot(p.x - x, p.y - y) < p.r + r)
    lugares.current = lista.map((o) => {
      for (const k of [1, 0.75, 0.55]) {
        const r = o.px * 0.85 * k + 8
        const bx = o.fx < 0.5 ? r : W - r
        const by = o.fy < 0.5 ? r : H - r
        for (const [x, y] of [
          [o.fx * W, o.fy * H],
          [o.fx * W, by],
          [bx, by],
        ])
          if (!encosta(x, y, r)) {
            postos.push({ x, y, r })
            return { x, y, k }
          }
      }
      return null
    })
    invalidate()
  }, [size, invalidate, calma, gl, lista])

  useFrame((state) => {
    const t = reduzido ? 0 : state.clock.elapsedTime
    // px → unidades do mundo no plano z = 0.
    const u = viewport.width / size.width
    const m = mouse.current
    m?.passo(0.08)
    const g = grupo.current
    if (g) {
      const f = m ? m.forca : 0
      const nx = m ? (m.x / size.width - 0.5) * 2 : 0
      const ny = m ? (m.y / size.height - 0.5) * 2 : 0
      g.rotation.y += (nx * PARALAXE * f - g.rotation.y) * 0.08
      g.rotation.x += (ny * PARALAXE * f - g.rotation.x) * 0.08
    }
    lista.forEach((o, i) => {
      const el = filhos.current[i]
      if (!el) return
      const lugar = lugares.current[i]
      el.visible = !!lugar
      if (!lugar) return
      const fg = (fuga.current[i] ??= { x: 0, y: 0 })
      // Afasta do cursor (px), suave; volta ao lugar quando ele sai.
      let ax = 0
      let ay = 0
      if (m && m.forca > 0.01) {
        const dx = lugar.x - m.x
        const dy = lugar.y - m.y
        const d = Math.hypot(dx, dy) || 1
        if (d < FUGA_RAIO) {
          const k = (1 - d / FUGA_RAIO) ** 2 * FUGA_MAX * m.forca
          ax = (dx / d) * k
          ay = (dy / d) * k
        }
      }
      fg.x += (ax - fg.x) * 0.08
      fg.y += (ay - fg.y) * 0.08
      const ph = i * 1.7
      const deriva = reduzido ? 0 : 8
      el.position.set(
        (lugar.x - size.width / 2 + fg.x + Math.sin(t * 0.21 + ph) * deriva) * u,
        (size.height / 2 - lugar.y - fg.y + Math.cos(t * 0.17 + ph) * deriva) * u,
        0,
      )
      el.rotation.set(
        o.rot[0] + Math.sin(t * 0.13 + ph) * 0.18,
        o.rot[1] + Math.sin(t * 0.15 + ph) * 0.35,
        o.rot[2] + Math.cos(t * 0.11 + ph) * 0.08,
      )
      el.scale.setScalar(o.px * lugar.k * u)
    })
  })

  return (
    <group ref={grupo}>
      {lista.map((o, i) => (
        <group
          key={i}
          ref={(g) => {
            filhos.current[i] = g
          }}
        >
          <lineSegments geometry={geos[o.forma]} material={mats[i]} />
        </group>
      ))}
    </group>
  )
}

export default function ObjetosCta(props: Props) {
  return (
    <Canvas
      frameloop="demand"
      dpr={[1, 1.5]}
      camera={{ fov: 30, position: [0, 0, 10], near: 0.1, far: 50 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      aria-hidden
    >
      <Cena {...props} />
    </Canvas>
  )
}
