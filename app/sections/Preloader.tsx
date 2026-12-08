import { useRef, useState } from 'react'
import { preloader } from '~/content/copy'
import { Flip, getLenis, gsap, MQ, useGSAP } from '~/lib/gsap'
import { BOOT_ATTR, marcarBootRodou, markPreloaderSeen, startIntro } from '~/lib/intro'

/** Os mesmos paths do `Monogram` (header): M, O e o cursor `_`. */
const M = 'M0 48V0h12l10 22L32 0h12v48H34V20l-8 16h-8l-8-16v28z'
const O = 'M58 0h24a8 8 0 0 1 8 8v32a8 8 0 0 1-8 8H58a8 8 0 0 1-8-8V8a8 8 0 0 1 8-8zm2 10v28h20V10z'

/** Espera uma imagem terminar (carregou ou falhou), sem nunca rejeitar. */
const imagemPronta = (img: HTMLImageElement) =>
  img.complete
    ? Promise.resolve()
    : new Promise<void>((r) => {
        img.addEventListener('load', () => r(), { once: true })
        img.addEventListener('error', () => r(), { once: true })
      })

/**
 * Preloader MO_ (rodada 4, 08/12). Só na primeira visita da sessão (`bootScript` no `<head>` marca
 * `<html data-boot>` antes da primeira pintura; o HTML vem no index pré-renderizado). Sequência:
 * 1. fundo preto com as bolinhas abrindo do centro para fora (clip-path, CSS);
 * 2. contorno de M e O se desenha (DrawSVG, 0.7s, 0.12s entre eles) e o preenchimento entra;
 * 3. o `_` azul pisca 2 vezes e se estica até virar a barra de progresso abaixo do logo, que enche
 *    com o progresso real (fontes + imagens da 1ª dobra; Promise.all, suavizado, nunca volta);
 * 4. em 100%, a barra corre até as bordas; a tela abre de baixo para cima (clip-path 0.8s
 *    expo.inOut) e o logo encolhe e voa até o logo do header (Flip.fit), que só aparece quando ele
 *    pousa. O hero começa (`startIntro`) junto com a saída.
 * Trava: nunca passa de 3,5s. `aria-busy` no `<main>` enquanto carrega; o painel é `aria-hidden`.
 * Movimento reduzido: logo parado, sem barra, e um fade de 0.3s quando as fontes chegam.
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
      const letras = q('[data-letra-logo]')
      const cursor = raiz.current!.querySelector<SVGRectElement>('[data-cursor-logo]')!
      const trilho = q('[data-trilho]')[0] as HTMLElement
      const barra = q('[data-barra]')[0] as HTMLElement
      const reduzido = window.matchMedia(MQ.reduce).matches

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

      // Progresso real: fontes + imagens que estão na 1ª dobra.
      const dobra = [...document.querySelectorAll<HTMLImageElement>('#inicio img')].filter(
        (img) => img.getBoundingClientRect().top < window.innerHeight,
      )
      const tarefas: Promise<unknown>[] = [
        document.fonts?.ready ?? Promise.resolve(),
        ...dobra.map(imagemPronta),
      ]
      let feitas = 0
      const progresso = { v: 0 }
      let alvo = 0
      tarefas.forEach(
        (t) =>
          void t.then(() => {
            feitas++
            alvo = Math.max(alvo, feitas / tarefas.length)
          }),
      )
      const carregou = Promise.all(tarefas)

      gsap.set(logo, { visibility: 'visible' })

      if (reduzido) {
        gsap.set(letras, { fillOpacity: 1 })
        let saiu = false
        const sair = () => {
          if (saiu) return
          saiu = true
          gsap.to(raiz.current, {
            autoAlpha: 0,
            duration: 0.3,
            onStart: startIntro,
            onComplete: encerrar,
          })
        }
        void carregou.then(sair)
        const trava = window.setTimeout(sair, 2500)
        return () => window.clearTimeout(trava)
      }

      const tl = gsap.timeline()
      tl.fromTo(
        letras,
        { drawSVG: '0%' },
        { drawSVG: '100%', duration: 0.7, stagger: 0.12, ease: 'power2.inOut' },
        0.1,
      )
        .to(letras, { fillOpacity: 1, duration: 0.3, ease: 'power1.out' }, '>-0.05')
        // O `_` pisca 2 vezes (some e volta, duas vezes).
        .to(cursor, { opacity: 0, duration: 0.01, repeat: 3, yoyo: true, repeatDelay: 0.13 }, 0.25)

      // O `_` vira a barra: FLIP manual do retângulo do cursor para o do trilho.
      tl.add(() => {
        const c = cursor.getBoundingClientRect()
        const b = trilho.getBoundingClientRect()
        gsap.set(cursor, { opacity: 0 })
        gsap.fromTo(
          trilho,
          {
            x: c.left - b.left,
            y: c.top - b.top,
            scaleX: c.width / b.width,
            scaleY: c.height / b.height,
            autoAlpha: 1,
          },
          { x: 0, y: 0, scaleX: 1, scaleY: 1, duration: 0.45, ease: 'expo.inOut' },
        )
      }, 0.95)

      // Barra enche com o progresso real (suavizado, nunca volta).
      const setBarra = gsap.quickSetter(barra, 'scaleX') as (v: number) => void
      const encher = () => {
        progresso.v += (alvo - progresso.v) * 0.18
        if (alvo - progresso.v < 0.004) progresso.v = alvo
        setBarra(progresso.v)
      }
      tl.add(() => gsap.ticker.add(encher), 1.15)

      const saida = () => {
        gsap.ticker.remove(encher)
        setBarra(1)
        const alvoLogo = document.querySelector<SVGElement>('header [data-logo] svg')
        const s = gsap.timeline({ onComplete: encerrar })
        // A barra corre até as bordas da tela.
        s.to(trilho, {
          scaleX: window.innerWidth / trilho.offsetWidth,
          x: -trilho.getBoundingClientRect().left,
          duration: 0.35,
          ease: 'power2.in',
        })
          .call(startIntro)
          .to(painel, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.8, ease: 'expo.inOut' })
          .to(trilho, { autoAlpha: 0, duration: 0.2 }, '<')
        if (alvoLogo)
          s.add(
            Flip.fit(logo, alvoLogo, { duration: 0.8, ease: 'expo.inOut' }) as gsap.core.Tween,
            '<',
          )
        else s.to(logo, { autoAlpha: 0, duration: 0.3 }, '<')
      }

      // Sai quando a animação chegou na barra E o carregamento terminou (barra em 100%).
      let pronto = false
      tl.add(() => {
        pronto = true
      }, 1.3)
      const esperar = () => {
        if (pronto && progresso.v >= 0.999) {
          gsap.ticker.remove(esperar)
          saida()
        }
      }
      void carregou.then(() => {
        alvo = 1
        gsap.ticker.add(esperar)
      })

      // Nunca segura a página além de 3,5s (aba em segundo plano, imagem travada…).
      const trava = window.setTimeout(() => {
        if (encerrado) return
        alvo = 1
        progresso.v = 1
        pronto = true
        tl.progress(1)
        gsap.ticker.add(esperar)
      }, 3500)

      return () => {
        window.clearTimeout(trava)
        gsap.ticker.remove(encher)
        gsap.ticker.remove(esperar)
        tl.kill()
        // Desmontado no meio (StrictMode em dev monta duas vezes): devolve a marca para a próxima
        // montagem recomeçar. Se não houver próxima, a trava de 4s do script do head limpa.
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
        className="absolute inset-0 bg-preto"
        style={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      >
        <div className="pre-pontos fundo-pontos absolute inset-0" />
        {/* Trilho da barra (o `_` se estica até aqui) */}
        <div
          data-trilho
          className="invisible absolute top-[calc(50%+56px)] left-[calc(50%-min(160px,30vw))] h-0.5 w-[min(320px,60vw)] origin-left overflow-clip bg-azul/25 md:top-[calc(50%+72px)]"
        >
          <div data-barra className="absolute inset-0 origin-left scale-x-0 bg-azul" />
        </div>
      </div>
      <span className="sr-only">{preloader.aria}</span>
      {/* Logo fora do painel: voa até o header sem ser cortado pela saída. */}
      <div
        data-pre-logo
        className="fixed top-[calc(50%-28px)] left-[calc(50%-67.67px)] md:top-[calc(50%-36px)] md:left-[calc(50%-87px)]"
      >
        <svg
          viewBox="0 0 116 48"
          className="block h-14 w-auto overflow-visible md:h-[72px]"
          focusable="false"
        >
          {[M, O].map((d) => (
            <path
              key={d}
              data-letra-logo
              d={d}
              fillRule="evenodd"
              fill="#fff"
              fillOpacity={0}
              stroke="#fff"
              strokeWidth={1.2}
              strokeLinejoin="round"
            />
          ))}
          <rect data-cursor-logo x="96" y="40" width="20" height="8" className="fill-azul" />
        </svg>
      </div>
    </div>
  )
}
