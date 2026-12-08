import clsx from 'clsx'
import { useEffect, useRef } from 'react'
import { sobre } from '~/content/copy'
import { Monogram } from './Monogram'

/**
 * Foto do Sobre (rodada 10): retrato 4:5, raio 20, borda 1px branca a 10%. Entra uma vez com fade
 * + y 24px (classe `.foto-entra` + `data-visto`, CSS puro; sem paralaxe).
 *
 * A foto ainda não chegou (pendente no PROGRESSO). Quando o Mario mandar `assets/sobre/mario.webp`:
 * gerar `public/images/sobre/mario-480.webp` e `mario-960.webp` (4:5) e trocar `TEM_FOTO` para
 * `true`. Até lá, placeholder grafite #16191f com o monograma MO_ no centro.
 */
const TEM_FOTO = false

export function FotoSobre({ className }: { className?: string }) {
  const raiz = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = raiz.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        el.setAttribute('data-visto', '')
        io.disconnect()
      },
      { rootMargin: '0px 0px -10% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div
      ref={raiz}
      className={clsx(
        'foto-entra relative aspect-4/5 overflow-hidden rounded-[20px] border border-branco/10 bg-[#16191f]',
        className,
      )}
    >
      {TEM_FOTO ? (
        <img
          src={`${sobre.foto.base}-960.webp`}
          srcSet={`${sobre.foto.base}-480.webp 480w, ${sobre.foto.base}-960.webp 960w`}
          sizes="(min-width: 1024px) 40vw, (min-width: 420px) 420px, 100vw"
          width={960}
          height={1200}
          alt={sobre.foto.alt}
          loading="lazy"
          decoding="async"
          className="size-full object-cover"
        />
      ) : (
        <div className="grid size-full place-items-center text-branco">
          <Monogram className="h-auto! w-[34%]!" />
        </div>
      )}
    </div>
  )
}
