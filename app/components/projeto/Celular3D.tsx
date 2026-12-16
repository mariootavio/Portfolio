import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef, type CSSProperties, type ReactNode } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

/**
 * Celular3D (rodadas 40 e 41): os celulares das capas dos apps, procedurais, em three.js / React
 * Three Fiber. Só existem na rota de desenvolvimento `/capa-preview/:slug`; o
 * `scripts/gerar-capas.mjs` fotografa o quadro e as páginas mostram só a imagem. Canvas
 * transparentes: o fundo da capa continua em HTML/CSS atrás.
 * - Um kit só (geometria e materiais criados uma vez e reaproveitados por todos os celulares);
 *   cada celular muda só a textura da tela.
 * - Corpo: 1 × 2,08 × 0,11, cantos de raio 0,14, extrudado com chanfro arredondado (o
 *   RoundedBoxGeometry limita o raio à metade da espessura e o canto ficaria quadrado). Metal
 *   (metalness .9, roughness .3) na cor escura da marca, refletindo um estúdio procedural.
 * - Frente em vidro preto; a tela fica 0,03 para dentro dele, um pouco à frente, com a captura
 *   real (sRGB, sem tone mapping); ilha; 3 botões em relevo na lateral direita.
 * - Luz: ambiente suave, principal pela esquerda, contorno na cor clara da marca pela direita.
 * - Formatos (`capaApp` no `projetos.ts`):
 *   - "faixa": grade de 4 colunas × 3 linhas, colunas pares 12% mais altas, inclinada (X 24°,
 *     Z −16°, e Y −10° para a lateral aparecer) e sangrando pelas bordas; cada celular com uma
 *     sombra macia atrás;
 *   - "destaque": um celular com 68% da altura do quadro (Y −22°, X 6°, Z 2°) e sombra de contato
 *     no chão, na frente de 2 fileiras de 7 celulares retos (45% do tamanho) no terço de cima e
 *     no de baixo, de borda a borda; as fileiras ficam num canvas próprio, a 55% e com 2px de blur.
 */

const L = 1
const A = 2.08
const E = 0.11
const RAIO = 0.14
const CHANFRO = 0.022
const VIDRO = CHANFRO
const BORDA_TELA = VIDRO + 0.03
const TW = L - BORDA_TELA * 2
const TH = A - BORDA_TELA * 2
const FOV = 25
const grau = THREE.MathUtils.degToRad
/** Distância da câmera em que uma altura `h` (em unidades) ocupa o quadro inteiro. */
const distancia = (h: number) => h / 2 / Math.tan(grau(FOV / 2))

/** Tela com a janela vertical que aparece (frações da altura da imagem). */
export type JanelaTela = { url: string; de: number; ate: number }

function retanguloArredondado(w: number, h: number, r: number) {
  const s = new THREE.Shape()
  const x = -w / 2
  const y = -h / 2
  s.moveTo(x + r, y)
  s.lineTo(x + w - r, y)
  s.quadraticCurveTo(x + w, y, x + w, y + r)
  s.lineTo(x + w, y + h - r)
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
  s.lineTo(x + r, y + h)
  s.quadraticCurveTo(x, y + h, x, y + h - r)
  s.lineTo(x, y + r)
  s.quadraticCurveTo(x, y, x + r, y)
  return s
}

/** Mancha radial (branco no centro → preto), o alphaMap das sombras (lê o canal verde). */
function manchaRadial() {
  const c = document.createElement('canvas')
  c.width = c.height = 256
  const g = c.getContext('2d')!
  const r = g.createRadialGradient(128, 128, 0, 128, 128, 128)
  r.addColorStop(0, '#d9d9d9')
  r.addColorStop(0.35, '#737373')
  r.addColorStop(1, '#000')
  g.fillStyle = r
  g.fillRect(0, 0, 256, 256)
  return new THREE.CanvasTexture(c)
}

type Kit = {
  corpo: THREE.BufferGeometry
  vidro: THREE.BufferGeometry
  tela: THREE.BufferGeometry
  ilha: THREE.BufferGeometry
  botoes: { y: number; geo: THREE.BufferGeometry }[]
  matVidro: THREE.Material
  matIlha: THREE.Material
  mancha: THREE.Texture
}
let kit: Kit | null = null
/** Geometria e materiais comuns a todos os celulares, criados uma vez. */
function pegarKit(): Kit {
  if (kit) return kit
  const corpo = new THREE.ExtrudeGeometry(
    retanguloArredondado(L - CHANFRO * 2, A - CHANFRO * 2, RAIO - CHANFRO),
    {
      depth: E - CHANFRO * 2,
      bevelEnabled: true,
      bevelThickness: CHANFRO,
      bevelSize: CHANFRO,
      bevelSegments: 8,
      curveSegments: 32,
    },
  )
  corpo.translate(0, 0, -(E - CHANFRO * 2) / 2)
  corpo.computeVertexNormals()
  // Tela com UV de 0 a 1 no retângulo; a janela da captura vai no repeat/offset da textura.
  const tela = new THREE.ShapeGeometry(retanguloArredondado(TW, TH, RAIO - BORDA_TELA), 24)
  const pos = tela.attributes.position
  const uv = tela.attributes.uv
  for (let i = 0; i < pos.count; i++)
    uv.setXY(i, (pos.getX(i) + TW / 2) / TW, (pos.getY(i) + TH / 2) / TH)
  kit = {
    corpo,
    vidro: new THREE.ShapeGeometry(
      retanguloArredondado(L - VIDRO * 2, A - VIDRO * 2, RAIO - VIDRO),
      32,
    ),
    tela,
    ilha: new THREE.ShapeGeometry(retanguloArredondado(0.27, 0.075, 0.0375), 16),
    // Ligar, volume +, volume −.
    botoes: (
      [
        [0.55, 0.2],
        [0.27, 0.13],
        [0.09, 0.13],
      ] as const
    ).map(([y, h]) => ({ y, geo: new RoundedBoxGeometry(0.03, h, 0.045, 3, 0.012) })),
    matVidro: new THREE.MeshPhysicalMaterial({
      color: '#050506',
      roughness: 0.08,
      metalness: 0,
      clearcoat: 1,
    }),
    matIlha: new THREE.MeshBasicMaterial({ color: '#050506', toneMapped: false }),
    mancha: manchaRadial(),
  }
  return kit
}

const metais = new Map<string, THREE.MeshPhysicalMaterial>()
function metal(cor: string) {
  let m = metais.get(cor)
  if (!m) {
    m = new THREE.MeshPhysicalMaterial({
      color: cor,
      metalness: 0.9,
      roughness: 0.3,
      clearcoat: 0.4,
      clearcoatRoughness: 0.2,
    })
    metais.set(cor, m)
  }
  return m
}

/** Carrega as capturas e devolve um material de tela por captura, já com a janela aplicada. */
function useTelas(telas: JanelaTela[]) {
  const imgs = useLoader(
    THREE.TextureLoader,
    telas.map((t) => t.url),
  )
  const gl = useThree((s) => s.gl)
  const chave = JSON.stringify(telas)
  return useMemo(() => {
    const janelas = JSON.parse(chave) as JanelaTela[]
    return imgs.map((base, i) => {
      const t = base.clone()
      t.colorSpace = THREE.SRGBColorSpace
      t.anisotropy = gl.capabilities.getMaxAnisotropy()
      const { width: iw, height: ih } = t.image as HTMLImageElement
      const { de, ate } = janelas[i]
      // "Cover" dentro da janela: alta demais, corta embaixo; larga demais, corta as laterais.
      let fw = 1
      let fh = ate - de
      let fx = 0
      if ((fh * ih) / iw > TH / TW) fh = ((TH / TW) * iw) / ih
      else {
        fw = (fh * ih * TW) / TH / iw
        fx = (1 - fw) / 2
      }
      t.repeat.set(fw, fh)
      t.offset.set(fx, 1 - de - fh)
      t.needsUpdate = true
      return new THREE.MeshBasicMaterial({ map: t, toneMapped: false })
    })
  }, [imgs, gl, chave])
}

function Aparelho({ tela, moldura }: { tela: THREE.Material; moldura: string }) {
  const k = pegarKit()
  const m = metal(moldura)
  return (
    <group>
      <mesh geometry={k.corpo} material={m} />
      <mesh geometry={k.vidro} material={k.matVidro} position={[0, 0, E / 2 + 0.0008]} />
      <mesh geometry={k.tela} material={tela} position={[0, 0, E / 2 + 0.002]} />
      <mesh
        geometry={k.ilha}
        material={k.matIlha}
        position={[0, A / 2 - BORDA_TELA - 0.065, E / 2 + 0.003]}
      />
      {k.botoes.map((b, i) => (
        <mesh key={i} geometry={b.geo} material={m} position={[L / 2 - 0.004, b.y, 0]} />
      ))}
    </group>
  )
}

/** Estúdio procedural para os reflexos do metal (nada baixado). */
function Estudio() {
  const gl = useThree((s) => s.gl)
  const env = useMemo(() => {
    const pmrem = new THREE.PMREMGenerator(gl)
    const sala = new RoomEnvironment()
    const t = pmrem.fromScene(sala, 0.04).texture
    sala.clear()
    pmrem.dispose()
    return t
  }, [gl])
  useEffect(() => () => env.dispose(), [env])
  // Preso à cena (o pai); a intensidade vem do `scene` do Canvas.
  return <primitive object={env} attach="environment" />
}

function Luzes({ brilho }: { brilho: string }) {
  return (
    <>
      <Estudio />
      <ambientLight intensity={0.35} />
      <directionalLight position={[-5, 3, 5]} intensity={2.2} />
      <directionalLight position={[6, 1.5, -2.5]} intensity={9} color={brilho} />
    </>
  )
}

/** Sombra macia: a mancha radial no tom escuro da cor do app. */
function Sombra({
  cor,
  position,
  rotation,
  tamanho,
}: {
  cor: string
  position: [number, number, number]
  rotation?: [number, number, number]
  tamanho: [number, number]
}) {
  const escura = useMemo(() => new THREE.Color(cor).multiplyScalar(0.3), [cor])
  return (
    <mesh position={position} rotation={rotation}>
      <planeGeometry args={tamanho} />
      <meshBasicMaterial
        color={escura}
        alphaMap={pegarKit().mancha}
        transparent
        depthWrite={false}
        toneMapped={false}
      />
    </mesh>
  )
}

/** Avisa depois de alguns quadros desenhados (as texturas já carregaram: o Suspense passou). */
function Pronto({ aoPronto }: { aoPronto: () => void }) {
  const quadros = useRef(0)
  useFrame(() => {
    quadros.current++
    if (quadros.current === 4) aoPronto()
  })
  return null
}

function Palco({
  alturaQuadro,
  cameraY = 0,
  estilo,
  children,
}: {
  alturaQuadro: number
  cameraY?: number
  estilo?: CSSProperties
  children: ReactNode
}) {
  return (
    <Canvas
      dpr={2}
      resize={{ offsetSize: true }}
      gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true }}
      scene={{ environmentIntensity: 0.55 }}
      camera={{ fov: FOV, position: [0, cameraY, distancia(alturaQuadro)], near: 0.1, far: 60 }}
      onCreated={({ camera }) => camera.lookAt(0, 0, 0)}
      style={{ position: 'absolute', inset: 0, ...estilo }}
    >
      {children}
    </Canvas>
  )
}

type Comum = { moldura: string; brilho: string; sombra: string; aoPronto: () => void }

/* ---------- "faixa" ---------- */

const FAIXA_COLS = 4
const FAIXA_LINHAS = 3
const FAIXA_GAP = 0.34
/** Altura do quadro em unidades (o celular tem 2,08): a grade sangra pelas bordas. */
const FAIXA_QUADRO = 4.1

function GradeFaixa({ telas, moldura, brilho, sombra, aoPronto }: Comum & { telas: JanelaTela[] }) {
  const mats = useTelas(telas)
  const px = L + FAIXA_GAP
  const py = A + FAIXA_GAP
  return (
    <>
      <Luzes brilho={brilho} />
      <group rotation={[grau(-24), grau(-10), grau(-16)]} position={[0.1, 0, 0]}>
        {mats.map((m, i) => {
          const c = i % FAIXA_COLS
          const l = Math.floor(i / FAIXA_COLS)
          const x = (c - (FAIXA_COLS - 1) / 2) * px
          // Colunas pares (2ª e 4ª) 12% da altura do celular mais para cima.
          const y = ((FAIXA_LINHAS - 1) / 2 - l) * py + (c % 2 === 1 ? A * 0.12 : 0)
          return (
            <group key={i} position={[x, y, 0]}>
              <Aparelho tela={m} moldura={moldura} />
              <Sombra
                cor={sombra}
                position={[0.12, -0.16, -E / 2 - 0.05]}
                tamanho={[L * 1.7, A * 1.35]}
              />
            </group>
          )
        })}
      </group>
      <Pronto aoPronto={aoPronto} />
    </>
  )
}

export function CelularesFaixa(props: Comum & { telas: JanelaTela[] }) {
  return (
    <Palco alturaQuadro={FAIXA_QUADRO}>
      <GradeFaixa {...props} />
    </Palco>
  )
}

/* ---------- "destaque" ---------- */

const DESTAQUE_OCUPA = 0.68
const DESTAQUE_QUADRO = A / DESTAQUE_OCUPA
const FUNDO_ESCALA = 0.45
const FUNDO_POR_FILA = 7
const FUNDO_GAP = 0.25
/** Fileira de cima um pouco à esquerda, a de baixo à direita. */
const FUNDO_DESVIO = 0.15

function Central({ tela, moldura, brilho, sombra, aoPronto }: Comum & { tela: JanelaTela }) {
  const [m] = useTelas([tela])
  return (
    <>
      <Luzes brilho={brilho} />
      <group position={[0, 0.02, 0]} rotation={[grau(-6), grau(-22), grau(-2)]}>
        <Aparelho tela={m} moldura={moldura} />
      </group>
      <Sombra
        cor={sombra}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0.05, -A / 2 - 0.03, 0.08]}
        tamanho={[1.5, 0.55]}
      />
      <Pronto aoPronto={aoPronto} />
    </>
  )
}

function Fileiras({ telas, moldura, brilho, aoPronto }: Comum & { telas: JanelaTela[] }) {
  const mats = useTelas(telas)
  const passo = (L + FUNDO_GAP) * FUNDO_ESCALA
  return (
    <>
      <Luzes brilho={brilho} />
      {mats.map((m, i) => {
        const fila = Math.floor(i / FUNDO_POR_FILA)
        const k = (i % FUNDO_POR_FILA) - (FUNDO_POR_FILA - 1) / 2
        const x = k * passo + (fila === 0 ? -FUNDO_DESVIO : FUNDO_DESVIO)
        // Centros das fileiras no meio do terço de cima e do de baixo.
        const y = (fila === 0 ? 1 : -1) * (DESTAQUE_QUADRO / 3)
        return (
          <group key={i} position={[x, y, 0]} scale={FUNDO_ESCALA}>
            <Aparelho tela={m} moldura={moldura} />
          </group>
        )
      })}
      <Pronto aoPronto={aoPronto} />
    </>
  )
}

export function CelularesDestaque({
  principal,
  telas,
  ...comum
}: Comum & { principal: JanelaTela; telas: JanelaTela[] }) {
  return (
    <>
      <Palco alturaQuadro={DESTAQUE_QUADRO} estilo={{ opacity: 0.55, filter: 'blur(2px)' }}>
        <Fileiras {...comum} telas={telas.slice(0, FUNDO_POR_FILA * 2)} />
      </Palco>
      <Palco alturaQuadro={DESTAQUE_QUADRO} cameraY={0.3}>
        <Central {...comum} tela={principal} />
      </Palco>
    </>
  )
}
