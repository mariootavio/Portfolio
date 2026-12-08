import { useRef, useState } from 'react'
import { preloader } from '~/content/copy'
import { getLenis, gsap, useGSAP } from '~/lib/gsap'
import { BOOT_ATTR, marcarBootRodou, markPreloaderSeen, startIntro } from '~/lib/intro'

/**
 * Abertura (COPY §2.0; ajuste de 08/12: saíram as linhas de log em forma de comando e o
 * embaralhamento). Fundo de pontos, MARIO OTAVIO subindo por máscara e contador 000 → 100.
 * Saída: o painel sobe com `clip-path` e chama `startIntro()` no início, para o hero começar junto.
 * Total ≈ 1,5s.
 *
 * Quem decide se aparece é o script inline do `<head>` (`bootScript` em `lib/intro.ts`), que marca
 * `<html data-boot>` antes da primeira pintura. Sem a marca, o painel fica `display: none` (CSS)
 * e o hero começa direto.
 */
export function Preloader() {
  const raiz = useRef<HTMLDivElement>(null)
  const contador = useRef<HTMLSpanElement>(null)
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

      const q = gsap.utils.selector(raiz)
      const n = { v: 0 }
      let encerrado = false
      const encerrar = () => {
        if (encerrado) return
        encerrado = true
        html.removeAttribute(BOOT_ATTR)
        markPreloaderSeen()
        getLenis()?.start()
        setFim(true)
      }

      const tl = gsap.timeline({ onComplete: encerrar })

      // 1. Contador 000 → 100.
      tl.to(
        n,
        {
          v: 100,
          duration: 0.95,
          ease: 'power2.out',
          onUpdate: () => {
            if (contador.current)
              contador.current.textContent = String(Math.round(n.v)).padStart(3, '0')
          },
        },
        0,
      )

      // 2. O nome sobe por máscara.
      tl.fromTo(
        q('[data-nome]'),
        { yPercent: 110, visibility: 'visible' },
        { yPercent: 0, duration: 0.7, ease: 'expo.out' },
        0.1,
      )

      // 4. Saída: o painel sobe; o hero começa junto.
      tl.call(startIntro, undefined, 0.95)
      tl.fromTo(
        raiz.current,
        { clipPath: 'inset(0% 0% 0% 0%)' },
        { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.6, ease: 'power3.inOut' },
        0.95,
      )

      // Nunca segura a página por mais de 3s (aba em segundo plano, fontes atrasadas…).
      const trava = window.setTimeout(() => tl.progress(1), 3000)
      return () => {
        window.clearTimeout(trava)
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
      className="fundo-pontos fixed inset-0 z-[125] hidden overflow-clip bg-preto text-texto"
    >
      <output className="sr-only" aria-live="polite">
        {preloader.aria}
      </output>
      <div aria-hidden className="absolute inset-0">
        <div className="relative container-site flex h-full flex-col justify-end pb-[18vh] md:pb-[16vh]">
          <p
            className="overflow-clip display-xl whitespace-nowrap"
            style={{
              fontSize: 'min(clamp(3.5rem, 11vw, 12rem), calc((100vw - 2 * var(--gutter)) / 5.4))',
            }}
          >
            <span data-nome className="block">
              {preloader.nome}
            </span>
          </p>
        </div>
        <p className="absolute right-0 bottom-0 left-0">
          <span className="container-site flex justify-end pb-6 md:pb-8">
            <span ref={contador} className="numero text-texto-2">
              {preloader.contador.de}
            </span>
          </span>
        </p>
      </div>
    </div>
  )
}
