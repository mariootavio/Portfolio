import { useEffect, useRef } from 'react'
import type { VideoApp } from '~/content/capturas'
import { prefersReducedMotion } from '~/lib/gsap'
import { PhoneFrame } from './PhoneFrame'

/**
 * Vídeo do protótipo (rodada 34; COPY §4.1 "Vídeo do protótipo"): gravação real do app dentro da
 * mesma moldura de celular. Mudo, em loop e só tocando com ele na tela (IntersectionObserver);
 * `preload="none"` + poster, então nada baixa antes de chegar perto. Controles nativos para pausar.
 * Movimento reduzido: não toca sozinho (fica no poster, com os controles).
 */
export function VideoPrototipo({ video, rotulo }: { video: VideoApp; rotulo: string }) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const v = ref.current
    if (!v || prefersReducedMotion()) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {})
        else v.pause()
      },
      { threshold: 0.5 },
    )
    io.observe(v)
    return () => io.disconnect()
  }, [])

  return (
    <PhoneFrame className="mx-auto w-[min(280px,70vw)]">
      <video
        ref={ref}
        aria-label={rotulo}
        poster={video.poster}
        width={video.largura}
        height={video.altura}
        muted
        loop
        playsInline
        controls
        preload="none"
        disablePictureInPicture
        controlsList="nodownload noplaybackrate noremoteplayback"
        className="size-full object-cover object-top"
      >
        <source src={video.webm} type="video/webm" />
        <source src={video.mp4} type="video/mp4" />
      </video>
    </PhoneFrame>
  )
}
