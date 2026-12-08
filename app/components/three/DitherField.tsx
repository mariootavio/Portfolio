/* Os uniforms do three.js são objetos mutáveis por design: o shader lê `.value` a cada quadro. */
/* oxlint-disable react/immutability */
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import { Color, type ShaderMaterial } from 'three'
import { gsap, ScrollTrigger } from '~/lib/gsap'

/**
 * DitherField (DESIGN §6.14): o único 3D do site. Um plano em tela cheia com shader que desenha
 * uma grade de pontos (dithering ordenado Bayer 4×4) a partir de um ruído lento; pontos `azul` e
 * `azul-claro`; o mouse "acende" um raio de 180px (pontos maiores e `branco`).
 * `frameloop="demand"`: só redesenha (via `invalidate`) no ticker do GSAP enquanto visível.
 * Carregado com `React.lazy` pelo Hero (e pelo CTA final no prompt 10).
 */

const vertex = /* glsl */ `
void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }
`

const fragment = /* glsl */ `
precision highp float;
uniform vec2 uRes;      // px do canvas (já com dpr)
uniform float uDpr;
uniform float uTime;
uniform vec2 uMouse;    // px CSS a partir do canto superior esquerdo (-999 = fora)
uniform vec3 uAzul;
uniform vec3 uAzulClaro;
uniform vec3 uBranco;
uniform float uEscala;  // tamanho dos pontos (1 = hero)

float hash(vec2 p) { return fract(sin(p.x * 127.1 + p.y * 311.7) * 43758.5453); }
float ruido(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash(i), b = hash(i + vec2(1.0, 0.0)), c = hash(i + vec2(0.0, 1.0)), d = hash(i + vec2(1.0, 1.0));
  return a + (b - a) * u.x + (c - a) * u.y + (a - b - c + d) * u.x * u.y;
}
float bayer(vec2 c) {
  int x = int(mod(c.x, 4.0)), y = int(mod(c.y, 4.0));
  int i = y * 4 + x;
  float m[16];
  m[0]=0.;m[1]=8.;m[2]=2.;m[3]=10.;m[4]=12.;m[5]=4.;m[6]=14.;m[7]=6.;
  m[8]=3.;m[9]=11.;m[10]=1.;m[11]=9.;m[12]=15.;m[13]=7.;m[14]=13.;m[15]=5.;
  float v = 0.0;
  for (int k = 0; k < 16; k++) if (k == i) v = m[k];
  return (v + 0.5) / 16.0;
}

void main() {
  float cel = (uRes.x / uDpr < 768.0 ? 8.0 : 7.0);
  vec2 css = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uDpr; // origem no topo
  vec2 cell = floor(css / cel);
  vec2 centro = cell * cel + cel * 0.5;
  float H = uRes.y / uDpr;
  float t = uTime * 0.06;
  float n = ruido(cell * 0.035 + vec2(t, -t * 0.6)) * 0.65 + ruido(cell * 0.09 + vec2(-t * 0.4, 0.0)) * 0.35;
  n = n * 0.95 - 0.22 + (1.0 - centro.y / H) * 0.12;
  float d = distance(centro, uMouse);
  float g = d < 180.0 ? pow(1.0 - d / 180.0, 2.0) : 0.0;
  if (n + g * 0.7 <= bayer(cell)) discard;
  float s = (g > 0.25 ? 2.4 : 1.6) * uEscala;
  vec2 q = abs(css - centro);
  if (q.x > s * 0.5 || q.y > s * 0.5) discard;
  vec3 cor = g > 0.25 ? uBranco : (n > 0.62 ? uAzulClaro : uAzul);
  gl_FragColor = vec4(cor, 1.0);
}
`

type Props = {
  /** Elemento que recebe o mouse e define quando o campo está visível. */
  alvo: React.RefObject<HTMLElement | null>
  /** Mouse acende os pontos (só desktop com ponteiro fino). */
  interativo?: boolean
  /** Para o tempo do campo; o mouse continua acendendo. */
  parado?: boolean
  /** Tamanho dos pontos (1 no hero; o CTA final usa pontos maiores). */
  escala?: number
  /** Chamado quando o WebGL está pronto (o PNG de fallback some). */
  aoCriar?: () => void
}

function Campo({ alvo, interativo, parado, escala = 1 }: Omit<Props, 'aoCriar'>) {
  const mat = useRef<ShaderMaterial>(null)
  const { size, viewport, invalidate } = useThree()
  const mouse = useRef({ x: -999, y: -999, tx: -999, ty: -999 })
  const paradoRef = useRef(parado)
  useEffect(() => {
    paradoRef.current = parado
  }, [parado])

  const uniforms = useMemo(
    () => ({
      uRes: { value: [1, 1] },
      uDpr: { value: 1 },
      uTime: { value: 0 },
      uMouse: { value: [-999, -999] },
      uAzul: { value: new Color('#2b59ff') },
      uAzulClaro: { value: new Color('#8fb0ff') },
      uBranco: { value: new Color('#ffffff') },
      uEscala: { value: 1 },
    }),
    [],
  )

  useEffect(() => {
    invalidate()
  }, [size, viewport.dpr, invalidate])

  // Ticker do GSAP → invalidate, só enquanto o alvo está na tela.
  useEffect(() => {
    const el = alvo.current
    if (!el) return
    let visivel = true
    const tick = () => {
      if (visivel) invalidate()
    }
    gsap.ticker.add(tick)
    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top bottom',
      end: 'bottom top',
      onToggle: (self) => (visivel = self.isActive),
    })
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      mouse.current.tx = e.clientX - r.left
      mouse.current.ty = e.clientY - r.top
    }
    const onLeave = () => {
      mouse.current.tx = mouse.current.ty = -999
    }
    if (interativo) {
      el.addEventListener('pointermove', onMove)
      el.addEventListener('pointerleave', onLeave)
    }
    return () => {
      gsap.ticker.remove(tick)
      st.kill()
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
    }
  }, [alvo, interativo, invalidate])

  // O R3F copia o objeto `uniforms` ao criar o material: os valores são escritos no material
  // (`mat.current.uniforms`), não no objeto passado como prop.
  useFrame((state, dt) => {
    const u = mat.current?.uniforms
    if (!u) return
    const m = mouse.current
    if (m.tx < -900) {
      m.x = m.y = -999
    } else {
      if (m.x < -900) {
        m.x = m.tx
        m.y = m.ty
      }
      m.x += (m.tx - m.x) * 0.12
      m.y += (m.ty - m.y) * 0.12
    }
    const dpr = state.viewport.dpr
    u.uRes.value = [state.size.width * dpr, state.size.height * dpr]
    u.uDpr.value = dpr
    u.uEscala.value = escala
    if (!paradoRef.current) u.uTime.value += Math.min(dt, 0.05)
    u.uMouse.value = [m.x, m.y]
  })

  return (
    <mesh frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={mat}
        vertexShader={vertex}
        fragmentShader={fragment}
        uniforms={uniforms}
        transparent
        depthTest={false}
      />
    </mesh>
  )
}

export default function DitherField({ aoCriar, ...props }: Props) {
  return (
    <Canvas
      frameloop="demand"
      dpr={[1, 1.5]}
      gl={{ antialias: false, alpha: true, powerPreference: 'low-power' }}
      orthographic
      style={{ position: 'absolute', inset: 0 }}
      aria-hidden
      onCreated={() => aoCriar?.()}
    >
      <Campo {...props} />
    </Canvas>
  )
}
