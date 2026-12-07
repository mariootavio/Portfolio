import { useRef, useState } from 'react'
import { GridLines } from '~/components/ui/GridLines'
import { preloader } from '~/content/copy'
import { projetos } from '~/content/projetos'
import { getLenis, gsap, SCRAMBLE, useGSAP } from '~/lib/gsap'
import { BOOT_ATTR, marcarBootRodou, markPreloaderSeen, startIntro } from '~/lib/intro'

/** `> carregando interface ......` → prefixo e pontos de preenchimento. */
function separar(texto: string) {
  const m = /^(.*?)(\s*\.+)$/.exec(texto)
  return m ? { prefixo: m[1], pontos: m[2] } : { prefixo: texto, pontos: '' }
}

/**
 * Boot (DESIGN §7, COPY §2.0): 4 linhas de log a cada 0.18s com os pontos se completando e o `ok`
 * em `azul-claro`, contador 000 → 100 e a última linha virando MARIO OTAVIO por ScrambleText.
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
  const linhas = preloader.linhas(projetos.length)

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

      gsap.set(q('[data-linha]'), { autoAlpha: 0 })
      gsap.set(q('[data-ok]'), { autoAlpha: 0 })
      gsap.set(q('[data-cursor-boot]'), { autoAlpha: 0 })

      const tl = gsap.timeline({ onComplete: encerrar })

      // 1. Linhas de log a cada 0.18s; os pontos correm até o fim e o `ok` entra.
      q('[data-linha]').forEach((linha, i) => {
        const t = i * 0.18
        const pontos = linha.querySelector<HTMLElement>('[data-pontos]')
        const total = pontos?.dataset.pontos ?? ''
        const p = { v: 0 }
        tl.set(linha, { autoAlpha: 1 }, t)
        if (pontos && total) {
          tl.fromTo(
            p,
            { v: 0 },
            {
              v: total.length,
              duration: 0.12,
              ease: 'none',
              onUpdate: () => {
                pontos.textContent = total.slice(0, Math.round(p.v))
              },
            },
            t,
          )
        }
        const ok = linha.querySelector('[data-ok]')
        if (ok) tl.set(ok, { autoAlpha: 1 }, t + 0.13)
      })

      // 2. Contador 000 → 100.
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

      // 3. A última linha embaralha até virar o nome; o cursor azul aparece no fim.
      tl.to(
        q('[data-nome]'),
        {
          duration: 0.45,
          scrambleText: {
            text: preloader.nome,
            chars: SCRAMBLE.nome,
            revealDelay: 0.1,
            speed: 0.8,
          },
        },
        0.6,
      )
      tl.set(q('[data-cursor-boot]'), { autoAlpha: 1 }, 1.0)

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
      className="fixed inset-0 z-[125] hidden overflow-clip bg-preto text-texto"
    >
      <output className="sr-only" aria-live="polite">
        {preloader.aria}
      </output>
      <div aria-hidden className="absolute inset-0">
        <GridLines />
        <div className="relative container-site flex h-full flex-col justify-end pb-[18vh] md:pb-[16vh]">
          <ul className="code text-texto-2">
            {linhas.map(({ texto, ok }) => {
              const { prefixo, pontos } = separar(texto)
              return (
                <li key={texto} data-linha className="whitespace-pre">
                  {prefixo}
                  {pontos && <span data-pontos={pontos} />}
                  {ok && (
                    <span data-ok className="text-azul-claro">
                      {' ok'}
                    </span>
                  )}
                </li>
              )
            })}
          </ul>
          <p
            className="mt-6 display-xl whitespace-nowrap"
            style={{
              fontSize: 'min(clamp(3.5rem, 11vw, 12rem), calc((100vw - 2 * var(--gutter)) / 5.4))',
            }}
          >
            <span data-nome />
            <span data-cursor-boot className="cursor-pisca text-azul">
              _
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
