import { useRef, useState } from 'react'
import { preloader } from '~/content/copy'
import { Flip, getLenis, gsap, MQ, useGSAP } from '~/lib/gsap'
import { BOOT_ATTR, marcarBootRodou, markPreloaderSeen, startIntro } from '~/lib/intro'

/** Os mesmos paths do `Monogram` (header): M, O e o cursor `_`. */
const M = 'M0 48V0h12l10 22L32 0h12v48H34V20l-8 16h-8l-8-16v28z'
const O = 'M58 0h24a8 8 0 0 1 8 8v32a8 8 0 0 1-8 8H58a8 8 0 0 1-8-8V8a8 8 0 0 1 8-8zm2 10v28h20V10z'

/** Tempo mínimo e máximo na tela, contados do início da navegação (`performance.now()`). */
const MINIMO = 2800
const MAXIMO = 6000
/** Passo da grade de pontos do monograma (unidades do viewBox 116 × 48). */
const PASSO = 4
/** Momento (s) da timeline em que o logo fica pronto (preenchido, com o `_`). */
const LOGO_PRONTO = 2.3

/** Espera uma imagem terminar (carregou ou falhou), sem nunca rejeitar. */
const imagemPronta = (img: HTMLImageElement) =>
  // Sem fonte (card da roda que só recebe o src no ocioso) não há o que esperar.
  img.complete || (!img.getAttribute('src') && !img.getAttribute('srcset'))
    ? Promise.resolve()
    : new Promise<void>((r) => {
        img.addEventListener('load', () => r(), { once: true })
        img.addEventListener('error', () => r(), { once: true })
      })

/**
 * Pré-carrega a imagem que o <picture> do card vai escolher: <link rel=preload> com o srcset, o
 * sizes e o type da 1ª <source> (AVIF). Um navegador sem AVIF ignora o preload (sem evento): por
 * isso também resolve em 3s. Resolve no load ou no erro.
 */
function preCarregar(img: HTMLImageElement): Promise<void> {
  const fonte = img.parentElement?.querySelector('source')
  const link = document.createElement('link')
  link.rel = 'preload'
  link.as = 'image'
  const srcset = fonte?.getAttribute('srcset') ?? img.getAttribute('srcset')
  if (srcset) link.setAttribute('imagesrcset', srcset)
  link.setAttribute('imagesizes', fonte?.getAttribute('sizes') ?? img.getAttribute('sizes') ?? '')
  if (fonte?.type) link.type = fonte.type
  link.href = img.getAttribute('src') ?? ''
  return new Promise<void>((r) => {
    link.onload = link.onerror = () => r()
    window.setTimeout(r, 3000)
    document.head.appendChild(link)
  })
}

/** Pontos da grade (passo 4) que caem dentro do M e do O: o monograma "se junta" com eles. */
function pontosDoMonograma(): { x: number; y: number }[] {
  const ctx = document.createElement('canvas').getContext('2d')
  if (!ctx) return []
  const formas = [new Path2D(M), new Path2D(O)]
  const pts: { x: number; y: number }[] = []
  for (let y = PASSO / 2; y < 48; y += PASSO)
    for (let x = PASSO / 2; x < 90; x += PASSO)
      if (formas.some((f) => ctx.isPointInPath(f, x, y, 'evenodd'))) pts.push({ x, y })
  return pts
}

/**
 * Preloader (rodada 18, 14/12; antes: rodada 4/7). Só na primeira visita da sessão: o `bootScript`
 * do `<head>` marca `<html data-boot>` antes da primeira pintura, e o painel vem no HTML
 * pré-renderizado (antes do JS: fundo preto, a barra e o "0%"). Sequência:
 * 1. pontos espalhados se juntam na grade do monograma (a mesma linguagem de pontos do site);
 * 2. uma onda passa pelos pontos da esquerda para a direita, o M e o O se preenchem e o `_` azul
 *    entra piscando (CSS). Só o logo: sem o nome escrito (pedido do Mario, 14/12);
 * 3. a barra e o contador 0–100% seguem o carregamento real: fontes, imagens da 1ª dobra, as
 *    capturas dos 3 primeiros cards de Projetos (o JS da home já chegou: as seções vêm no chunk da
 *    rota; um chunk separado foi testado e piorou o Lighthouse mobile). O número anda com
 *    easing (nunca volta nem pula) e só chega a 100 depois do tempo mínimo;
 * 4. sai quando tudo carregou e passou o mínimo (2,8s), ou em 6s de qualquer jeito: o painel sobe
 *    (transform) revelando o hero e o logo voa até o header (Flip.fit). A entrada do hero
 *    (`startIntro`) começa no fim dessa subida, sem corte.
 * Lenis parado e `overflow: clip` no `<html>` enquanto está na tela; `aria-busy` no `<main>`; o
 * painel é `aria-hidden`. Movimento reduzido: logo parado e um fade de 0.3s quando a página
 * fica pronta (sem tempo mínimo; o máximo continua 6s).
 */
export function Preloader() {
  const raiz = useRef<HTMLDivElement>(null)
  const [fim, setFim] = useState(false)

  useGSAP(
    () => {
      const html = document.documentElement
      if (html.getAttribute(BOOT_ATTR) !== '1') {
        startIntro()
        setFim(true)
        return
      }
      html.setAttribute(BOOT_ATTR, 'run') // assume o controle (o script do head não remove mais)
      marcarBootRodou()
      const main = document.getElementById('conteudo')
      main?.setAttribute('aria-busy', 'true')
      getLenis()?.stop()

      const q = gsap.utils.selector(raiz)
      const painel = q('[data-painel]')[0] as HTMLElement
      const logo = q('[data-pre-logo]')[0] as HTMLElement
      const lugar = q('[data-lugar-logo]')[0] as HTMLElement
      const svg = logo.querySelector('svg')!
      const letras = q('[data-letra-logo]')
      const cursor = q('[data-pre-cursor]')[0] as Element
      const barra = q('[data-barra]')[0] as HTMLElement
      const pctEl = q('[data-pct]')[0] as HTMLElement
      const reduzido = window.matchMedia(MQ.reduce).matches

      // O logo fica fora do painel (voa até o header sem subir junto): vai para o lugar reservado.
      const r = lugar.getBoundingClientRect()
      gsap.set(logo, { top: r.top, left: r.left, visibility: 'visible' })

      let encerrado = false
      const encerrar = () => {
        if (encerrado) return
        encerrado = true
        html.removeAttribute(BOOT_ATTR)
        main?.removeAttribute('aria-busy')
        markPreloaderSeen()
        getLenis()?.start()
        setFim(true)
      }

      // ── Progresso real ────────────────────────────────────────────────────────────────────
      // Imagens da 1ª dobra (hero) e as capturas dos 3 primeiros cards de Projetos. As capturas são
      // lazy no HTML e a seção ainda vai hidratar (não dá para mexer no <img>): entram por preload,
      // com o mesmo srcset/sizes do <picture>, e o <img> depois sai do cache.
      const dobra = [...document.querySelectorAll<HTMLImageElement>('#inicio img')].filter(
        (img) => img.getBoundingClientRect().top < window.innerHeight,
      )
      const capturas = [
        ...document.querySelectorAll<HTMLImageElement>('#projetos [data-card] img.card-captura'),
      ]
        .slice(0, 3)
        .map(preCarregar)
      const tarefas: Promise<unknown>[] = [
        document.fonts?.ready ?? Promise.resolve(),
        ...dobra.map(imagemPronta),
        ...capturas,
      ]
      let feitas = 0
      tarefas.forEach((t) => void t.then(() => feitas++))
      const real = () => feitas / tarefas.length

      let exibido = 0
      let ultimoPct = -1
      const setBarra = gsap.quickSetter(barra, 'scaleX') as (v: number) => void
      const escrever = (v: number) => {
        setBarra(v)
        const pct = Math.round(v * 100)
        if (pct !== ultimoPct) {
          ultimoPct = pct
          pctEl.textContent = `${pct}%`
        }
      }

      if (reduzido) {
        gsap.set(letras, { fillOpacity: 1 })
        gsap.set(cursor, { autoAlpha: 1 })
        let saiu = false
        const sair = () => {
          if (saiu) return
          saiu = true
          escrever(1)
          gsap.to([raiz.current, logo], {
            autoAlpha: 0,
            duration: 0.3,
            onStart: startIntro,
            onComplete: encerrar,
          })
        }
        const atualizar = () => {
          exibido = Math.max(exibido, real())
          escrever(exibido)
        }
        tarefas.forEach((t) => void t.then(atualizar))
        void Promise.all(tarefas).then(sair)
        const trava = window.setTimeout(sair, Math.max(0, MAXIMO - performance.now()))
        return () => {
          window.clearTimeout(trava)
          if (!encerrado) html.setAttribute(BOOT_ATTR, '1')
        }
      }

      // ── Monograma em pontos ────────────────────────────────────────────────────────────────
      // Os pontos são desenhados num canvas só (um tween de tempo redesenha tudo): animar ~165
      // <circle> um a um custava estilo/layout a cada quadro na CPU lenta (Lighthouse mobile).
      const cv = logo.querySelector('canvas')!
      const ctx = cv.getContext('2d')
      const caixa = svg.getBoundingClientRect()
      const u = caixa.height / 48 // px por unidade do viewBox
      const MX = 170 * u // folga do canvas em volta do logo (os pontos começam espalhados)
      const MY = 100 * u
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const cw = caixa.width + MX * 2
      const ch = caixa.height + MY * 2
      Object.assign(cv.style, {
        left: `${-MX}px`,
        top: `${-MY}px`,
        width: `${cw}px`,
        height: `${ch}px`,
      })
      cv.width = Math.round(cw * dpr)
      cv.height = Math.round(ch * dpr)
      const aleatorio = gsap.utils.random
      const pontos = pontosDoMonograma().map(({ x, y }) => ({
        x: MX + x * u,
        y: MY + y * u,
        dx: aleatorio(-160, 160) * u,
        dy: aleatorio(-90, 90) * u,
        atraso: aleatorio(0, 0.45), // chegada em ordem aleatória
        onda: (x / 90) * 0.5, // a onda passa da esquerda para a direita
      }))
      const expoOut = gsap.parseEase('expo.out')
      const limitar = (v: number) => Math.min(1, Math.max(0, v))
      const raio = 1.25 * u
      const tempo = { t: 0 }
      const desenhar = () => {
        if (!ctx) return
        const t = tempo.t
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
        ctx.clearRect(0, 0, cw, ch)
        const some = 1 - limitar((t - 2.05) / 0.3)
        if (some <= 0) return
        ctx.fillStyle = '#fff'
        for (const p of pontos) {
          // 0.1s → chega em 1.1s (expo.out); 1.25s → onda (cresce até 1.9× e volta, 0.56s).
          const c = limitar((t - 0.1 - p.atraso) / 1.1)
          if (c <= 0) continue
          const k = 1 - expoOut(c)
          const w = limitar((t - 1.25 - p.onda) / 0.56)
          const escala = 1 + 0.9 * Math.sin(Math.PI * w)
          ctx.globalAlpha = Math.min(1, c * 4) * some
          ctx.beginPath()
          ctx.arc(p.x + p.dx * k, p.y + p.dy * k, raio * escala, 0, Math.PI * 2)
          ctx.fill()
        }
      }

      const tl = gsap.timeline()
      tl.to(tempo, { t: 2.4, duration: 2.4, ease: 'none', onUpdate: desenhar }, 0)
        .to(letras, { fillOpacity: 1, duration: 0.4, ease: 'power1.out' }, 1.95)
        .to(cursor, { autoAlpha: 1, duration: 0.01 }, 2.15)

      // ── Contador ────────────────────────────────────────────────────────────────────────────
      // Alvo = o progresso real, mas nunca à frente do relógio (só chega a 100 no tempo mínimo) nem
      // da montagem do logo (100% junto com o logo pronto); no máximo (6s) vai a 100 de qualquer
      // jeito. O número exibido persegue o alvo com easing e nunca volta.
      let saindo = false
      const contar = (_t: number, dt: number) => {
        const agora = performance.now()
        const relogio = Math.min(1, agora / MINIMO, tl.time() / LOGO_PRONTO)
        const alvo = agora >= MAXIMO ? 1 : Math.min(real(), relogio)
        // Persegue o alvo (constante de 220ms), mas nunca mais devagar que 60%/s: sem a cauda
        // "97, 98, 99" no fim.
        const passo = Math.max((alvo - exibido) * (1 - Math.exp(-dt / 220)), (dt / 1000) * 0.6)
        exibido = Math.min(alvo, exibido + Math.max(0, passo))
        if (alvo - exibido < 0.002) exibido = Math.max(exibido, alvo)
        escrever(exibido)
        // Sai com 100%, a página pronta e o logo montado.
        if (!saindo && exibido >= 1 && tl.time() >= LOGO_PRONTO) {
          saindo = true
          gsap.ticker.remove(contar)
          saida()
        }
      }
      gsap.ticker.add(contar)
      // No máximo, a abertura também termina na hora.
      const trava = window.setTimeout(() => tl.progress(1), Math.max(0, MAXIMO - performance.now()))

      const saida = () => {
        const alvoLogo = document.querySelector<SVGElement>('header [data-logo] svg')
        const s = gsap.timeline({ onComplete: encerrar })
        // O painel sobe (transform) revelando o hero; o logo voa até o header junto. A entrada do
        // hero começa quando o painel está saindo de cena (75% da subida), sem corte.
        s.to(painel, { yPercent: -100, duration: 1, ease: 'expo.inOut' }, 0.1)
        if (alvoLogo)
          s.add(
            Flip.fit(logo, alvoLogo, { duration: 1, ease: 'expo.inOut' }) as gsap.core.Tween,
            0.1,
          )
        else s.to(logo, { autoAlpha: 0, duration: 0.3 }, 0.1)
        s.call(startIntro, [], 0.85)
      }

      return () => {
        window.clearTimeout(trava)
        gsap.ticker.remove(contar)
        tl.kill()
        ctx?.clearRect(0, 0, cv.width, cv.height)
        // Desmontado no meio (StrictMode em dev monta duas vezes): devolve a marca para a próxima
        // montagem recomeçar. Se não houver próxima, a trava do script do head limpa.
        if (!encerrado) html.setAttribute(BOOT_ATTR, '1')
      }
    },
    { scope: raiz },
  )

  if (fim) return null

  return (
    <div
      ref={raiz}
      data-preloader
      data-theme="escuro"
      aria-hidden
      className="fixed inset-0 z-[125] hidden"
    >
      <div
        data-painel
        className="absolute inset-0 flex flex-col items-center justify-center bg-preto will-change-transform"
      >
        {/* Lugar do logo (o logo de verdade fica fora do painel, ver abaixo). */}
        <div data-lugar-logo className="h-14 w-[135.33px] md:h-[72px] md:w-[174px]" />
        {/* Barra 0–100% (trilho #1f232b, preenchimento azul) e o contador: no HTML desde o início. */}
        <div
          data-progresso
          className="mt-8 flex w-40 flex-col items-center gap-2.5 md:mt-10 md:w-[200px]"
        >
          <div className="relative h-0.5 w-full overflow-clip bg-[#1f232b]">
            <div data-barra className="absolute inset-0 origin-left scale-x-0 bg-azul" />
          </div>
          <span data-pct className="text-[13px] leading-none font-medium text-nevoa tabular-nums">
            0%
          </span>
        </div>
      </div>
      <span className="sr-only">{preloader.aria}</span>
      {/* Logo fora do painel: voa até o header sem subir junto com ele. */}
      <div data-pre-logo className="fixed top-0 left-0">
        <canvas className="pointer-events-none absolute" />
        <svg
          viewBox="0 0 116 48"
          className="block h-14 w-auto overflow-visible md:h-[72px]"
          focusable="false"
        >
          {[M, O].map((d) => (
            <path key={d} data-letra-logo d={d} fillRule="evenodd" fill="#fff" fillOpacity={0} />
          ))}
          <rect
            data-pre-cursor
            x="96"
            y="40"
            width="20"
            height="8"
            className="invisible cursor-pisca fill-azul"
          />
        </svg>
      </div>
    </div>
  )
}
