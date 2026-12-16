import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber'
import { Suspense, useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

/**
 * Celular3D (rodada 40): o celular das capas dos apps, procedural, em three.js. Só existe na rota
 * de desenvolvimento `/capa-preview/:slug`; o `scripts/gerar-capas.mjs` fotografa o quadro e a
 * /projetos mostra só a imagem. Canvas transparente: o fundo da capa continua em HTML/CSS atrás.
 * - Corpo: 1 × 2,08 × 0,11, cantos de raio 0,14, extrudado com chanfro arredondado (o
 *   RoundedBoxGeometry limita o raio à metade da espessura, 0,055, e o canto ficaria quadrado).
 *   Metal (metalness .9, roughness .3) na cor escura da marca, com reflexo de um estúdio
 *   procedural (RoomEnvironment).
 * - Frente em vidro preto; a tela fica 0,03 para dentro dele, um pouco à frente, com a captura
 *   real como textura (sRGB, sem tone mapping) e cantos arredondados na própria geometria.
 *   Ilha dinâmica e 3 botões em relevo na lateral que aparece (volume +, volume −, ligar).
 * - Giro: Y −28°, X 8° (topo para trás), Z 3° (horário); câmera de 25°; ~60% da altura do quadro,
 *   um pouco à direita do centro.
 * - Luz: ambiente suave, principal pela esquerda, contorno na cor clara da marca pela direita (o
 *   filete na quina) e sombra de contato suave no chão, no tom escuro da cor.
 */

const L = 1
const A = 2.08
const E = 0.11
const RAIO = 0.14
const CHANFRO = 0.022
/** Vidro: a face plana da frente; tela: 0,03 para dentro do vidro. */
const VIDRO = CHANFRO
const BORDA_TELA = VIDRO + 0.03
const FOV = 25
/** Altura do celular em fração do quadro. */
const OCUPA = 0.6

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

/** Sombra de contato: mancha radial macia no chão, no tom escuro da cor do app. */
function Sombra({ cor }: { cor: string }) {
  const escura = useMemo(() => new THREE.Color(cor).multiplyScalar(0.3), [cor])
  const textura = useMemo(() => {
    const c = document.createElement('canvas')
    c.width = c.height = 256
    const g = c.getContext('2d')!
    // O alphaMap lê o canal verde: branco no centro, preto na borda.
    const r = g.createRadialGradient(128, 128, 0, 128, 128, 128)
    r.addColorStop(0, '#d9d9d9')
    r.addColorStop(0.35, '#737373')
    r.addColorStop(1, '#000')
    g.fillStyle = r
    g.fillRect(0, 0, 256, 256)
    return new THREE.CanvasTexture(c)
  }, [])
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.22, -A / 2 - 0.02, 0.08]}>
      <planeGeometry args={[1.5, 0.55]} />
      <meshBasicMaterial
        color={escura}
        alphaMap={textura}
        transparent
        depthWrite={false}
        toneMapped={false}
      />
    </mesh>
  )
}

function Tela({ src, ateY, aoCarregar }: { src: string; ateY: number; aoCarregar: () => void }) {
  const carregada = useLoader(THREE.TextureLoader, src)
  const gl = useThree((s) => s.gl)
  const textura = useMemo(() => {
    const t = carregada.clone()
    t.colorSpace = THREE.SRGBColorSpace
    t.anisotropy = gl.capabilities.getMaxAnisotropy()
    t.needsUpdate = true
    return t
  }, [carregada, gl])
  const geo = useMemo(() => {
    const w = L - BORDA_TELA * 2
    const h = A - BORDA_TELA * 2
    const g = new THREE.ShapeGeometry(retanguloArredondado(w, h, RAIO - BORDA_TELA), 24)
    // "Cover" a partir do topo, até `ateY` da altura da imagem, centrado na horizontal.
    const img = textura.image as HTMLImageElement
    const iw = img.width
    const ih = img.height * ateY
    const escala = Math.max(w / iw, h / ih)
    const fw = w / escala / img.width
    const fh = h / escala / img.height
    const fx = (1 - fw) / 2
    const pos = g.attributes.position
    const uv = g.attributes.uv
    for (let i = 0; i < pos.count; i++) {
      const s = (pos.getX(i) + w / 2) / w
      const t = (pos.getY(i) + h / 2) / h
      uv.setXY(i, fx + s * fw, 1 - (1 - t) * fh)
    }
    uv.needsUpdate = true
    return g
  }, [textura, ateY])
  // Avisa depois de alguns quadros já com a textura na tela.
  const quadros = useRef(0)
  useFrame(() => {
    quadros.current++
    if (quadros.current === 4) aoCarregar()
  })
  return (
    <mesh geometry={geo} position={[0, 0, E / 2 + 0.002]}>
      <meshBasicMaterial map={textura} toneMapped={false} />
    </mesh>
  )
}

function Aparelho({
  moldura,
  tela,
  ateY,
  aoCarregar,
}: {
  moldura: string
  tela: string
  ateY: number
  aoCarregar: () => void
}) {
  const corpo = useMemo(() => {
    const g = new THREE.ExtrudeGeometry(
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
    g.translate(0, 0, -(E - CHANFRO * 2) / 2)
    g.computeVertexNormals()
    return g
  }, [])
  const vidro = useMemo(
    () =>
      new THREE.ShapeGeometry(retanguloArredondado(L - VIDRO * 2, A - VIDRO * 2, RAIO - VIDRO), 32),
    [],
  )
  const ilha = useMemo(
    () => new THREE.ShapeGeometry(retanguloArredondado(0.27, 0.075, 0.0375), 16),
    [],
  )
  const metal = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: moldura,
        metalness: 0.9,
        roughness: 0.3,
        clearcoat: 0.4,
        clearcoatRoughness: 0.2,
      }),
    [moldura],
  )
  // Os 3 botões na lateral direita, a que aparece no giro: ligar, volume +, volume −.
  const botoes = useMemo(
    () =>
      (
        [
          [0.55, 0.2],
          [0.27, 0.13],
          [0.09, 0.13],
        ] as const
      ).map(([y, h]) => ({ y, geo: new RoundedBoxGeometry(0.03, h, 0.045, 3, 0.012) })),
    [],
  )
  return (
    <group>
      <mesh geometry={corpo} material={metal} />
      <mesh geometry={vidro} position={[0, 0, E / 2 + 0.0008]}>
        <meshPhysicalMaterial color="#050506" roughness={0.08} metalness={0} clearcoat={1} />
      </mesh>
      <Suspense fallback={null}>
        <Tela src={tela} ateY={ateY} aoCarregar={aoCarregar} />
      </Suspense>
      <mesh geometry={ilha} position={[0, A / 2 - BORDA_TELA - 0.065, E / 2 + 0.003]}>
        <meshBasicMaterial color="#050506" toneMapped={false} />
      </mesh>
      {botoes.map((b, i) => (
        <mesh key={i} geometry={b.geo} material={metal} position={[L / 2 - 0.004, b.y, 0]} />
      ))}
    </group>
  )
}

function Cena({
  moldura,
  brilho,
  sombra,
  tela,
  ateY,
  aoCarregar,
}: {
  moldura: string
  brilho: string
  sombra: string
  tela: string
  ateY: number
  aoCarregar: () => void
}) {
  const g = (v: number) => THREE.MathUtils.degToRad(v)
  return (
    <>
      <Estudio />
      <ambientLight intensity={0.35} />
      <directionalLight position={[-5, 3, 5]} intensity={2.2} />
      <directionalLight position={[6, 1.5, -2.5]} intensity={9} color={brilho} />
      <group position={[0.22, 0.02, 0]} rotation={[g(-8), g(-28), g(-3)]}>
        <Aparelho moldura={moldura} tela={tela} ateY={ateY} aoCarregar={aoCarregar} />
      </group>
      <Sombra cor={sombra} />
    </>
  )
}

export function Celular3D(props: {
  moldura: string
  brilho: string
  sombra: string
  tela: string
  ateY?: number
  aoCarregar: () => void
}) {
  // Distância em que o celular ocupa `OCUPA` da altura do quadro.
  const z = A / OCUPA / 2 / Math.tan(THREE.MathUtils.degToRad(FOV / 2))
  return (
    <Canvas
      dpr={2}
      resize={{ offsetSize: true }}
      gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true }}
      scene={{ environmentIntensity: 0.55 }}
      camera={{ fov: FOV, position: [0, 0.35, z], near: 0.1, far: 50 }}
      onCreated={({ camera }) => camera.lookAt(0, 0, 0)}
      style={{ position: 'absolute', inset: 0 }}
    >
      <Cena {...props} ateY={props.ateY ?? 1} />
    </Canvas>
  )
}
