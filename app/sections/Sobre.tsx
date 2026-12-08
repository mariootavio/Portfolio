import { useRef } from 'react'
import { FotoSobre } from '~/components/ui/FotoSobre'
import { SectionLabel } from '~/components/ui/SectionLabel'
import { ThemeSection } from '~/components/ui/ThemeSection'
import { sobre } from '~/content/copy'
import { projetos } from '~/content/projetos'
import { initAppear } from '~/lib/appear'
import { gsap, SplitText } from '~/lib/gsap'
import { useGSAPOcioso } from '~/lib/useGSAPOcioso'

const NUMEROS = sobre.numeros(projetos.length)

/**
 * Sobre `#sobre` (prompt 05; DESIGN §7 Letra por letra, Contagem, Scramble; COPY §2.3).
 * Sem JS ou com movimento reduzido, tudo aparece pronto: os estados iniciais vêm do GSAP.
 * Rodada 10: fundo preto liso (saíram as 12 linhas); desktop em 2 colunas: bio, ficha e números nas
 * col 1–7 e a foto (FotoSobre) nas col 8–12. Mobile: bio, foto (até 420px), ficha e números.
 * Rodada 11: "Certificações e cursos" entre a ficha e os números.
 */
export function Sobre({ virada }: { virada?: boolean }) {
  const raiz = useRef<HTMLElement>(null)

  useGSAPOcioso(
    () => {
      const q = gsap.utils.selector(raiz)
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        initAppear(raiz.current!)

        // Bio letra por letra, presa ao scroll. Anima o alfa da cor (não `opacity`): o resultado é
        // o mesmo num texto de uma cor só, sem criar um nó de efeito por letra.
        // Rodada 10: um único tween de progresso (0 → 1, scrub) no lugar de ~430 tweens de cor.
        // Mesma curva de antes (0.02 entre letras, 0.5 por letra, linear, de 15% a 100%); a cor só
        // é escrita nas letras cujo alfa mudou (no máximo ~25 por quadro, a "janela" que acende).
        const bio = q('[data-bio]')[0]
        const split = SplitText.create(bio, { type: 'words,chars', aria: 'none' })
        const letras = split.chars as HTMLElement[]
        const rgb =
          getComputedStyle(bio)
            .color.match(/[\d.]+/g)
            ?.slice(0, 3)
            .join(', ') ?? '255, 255, 255'
        const T = 0.02 * (letras.length - 1) + 0.5
        const atual = new Int16Array(letras.length).fill(-1)
        const pintar = (p: number) => {
          const x = p * T
          for (let i = 0; i < letras.length; i++) {
            const local = Math.min(1, Math.max(0, (x - 0.02 * i) / 0.5))
            const a = Math.round((0.15 + 0.85 * local) * 100)
            if (a === atual[i]) continue
            atual[i] = a
            letras[i].style.color = `rgba(${rgb}, ${a / 100})`
          }
        }
        pintar(0)
        const prog = { p: 0 }
        gsap.to(prog, {
          p: 1,
          ease: 'none',
          onUpdate: () => pintar(prog.p),
          scrollTrigger: { trigger: bio, start: 'top 75%', end: 'bottom 60%', scrub: true },
        })

        // Números contam de 0 ao entrar, uma vez. Anos (2026) não contam: ficam estáticos.
        q('[data-numero]').forEach((el) => {
          const fim = Number(el.dataset.numero)
          if (fim > 1000) return
          const n = { v: 0 }
          el.textContent = String(n.v)
          gsap.to(n, {
            v: fim,
            duration: 1,
            ease: 'power2.out',
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
            onUpdate: () => {
              el.textContent = String(Math.round(n.v))
            },
          })
        })

        return () => split.revert()
      })
      return () => mm.revert()
    },
    { scope: raiz },
  )

  return (
    <ThemeSection
      ref={raiz}
      tema="escuro"
      fundo="liso"
      virada={virada}
      id="sobre"
      aria-labelledby="sobre-titulo"
    >
      <SectionLabel rotulo={sobre.rotulo} />

      <div className="mt-12 grid grid-cols-12 gap-4 md:mt-16 md:gap-6">
        <h2 id="sobre-titulo" data-lines className="col-span-12 h2-secao md:col-span-9">
          {sobre.h2}
        </h2>
      </div>

      <div className="mt-12 grid grid-cols-12 gap-x-4 gap-y-10 md:mt-16 md:gap-x-6 lg:gap-y-12">
        <div className="col-span-12 lg:col-span-7 lg:row-start-1">
          <p
            data-bio
            aria-hidden
            className="font-sans text-[clamp(1.375rem,2.1vw,2rem)] leading-[1.35] font-normal text-pretty"
          >
            {sobre.bio}
          </p>
          {/* O texto animado letra por letra fica escondido do leitor de tela; ele lê esta cópia. */}
          <p className="sr-only">{sobre.bio}</p>
        </div>

        {/* Foto: col 8–12 ao lado do texto; no mobile, entre a bio e a ficha (até 420px). */}
        <FotoSobre className="col-span-12 w-full max-w-[420px] lg:col-span-5 lg:col-start-8 lg:row-span-4 lg:row-start-1 lg:max-w-none lg:self-start" />

        <div
          data-appear
          className="col-span-12 rounded-card border border-linha-escura bg-grafite p-5 md:p-6 lg:col-span-7 lg:row-start-2"
        >
          <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-5 gap-y-3 text-[15px] leading-snug">
            {sobre.ficha.map(([chave, valor]) => (
              <div key={chave} className="contents">
                <dt className="text-nevoa">{chave}</dt>
                <dd className="break-words text-branco">{valor}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Certificações e cursos (rodada 11; vieram da Trajetória): abaixo da ficha, um por linha,
            Archivo 14px em névoa com um ponto azul. Mobile: largura total, abaixo da ficha. */}
        <div data-appear className="col-span-12 lg:col-span-7 lg:row-start-3">
          <h3 className="text-[15px] font-semibold text-branco">{sobre.certificacoesTitulo}</h3>
          <ul className="mt-4 flex flex-col gap-2.5">
            {sobre.certificacoes.map((c) => (
              <li key={c} className="flex items-baseline gap-3 font-sans text-sm text-nevoa">
                <span
                  aria-hidden
                  className="size-1.5 shrink-0 translate-y-[-2px] rounded-full bg-azul"
                />
                {c}
              </li>
            ))}
          </ul>
        </div>

        <ul className="col-span-12 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 lg:col-span-7 lg:row-start-4">
          {NUMEROS.map((n) => (
            <li key={n.rotulo} className="flex flex-col gap-4 border-l border-linha pl-4 md:pl-5">
              <span data-numero={n.valor} className="numero tabular-nums">
                {n.valor}
              </span>
              <span className="label text-texto-2">{n.rotulo}</span>
            </li>
          ))}
        </ul>
      </div>
    </ThemeSection>
  )
}
