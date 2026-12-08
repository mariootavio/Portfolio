import { useEffect, useRef } from 'react'
import { CAMPO_PNG } from '~/lib/tres'

/**
 * O PNG do campo desenhado num <canvas> em padrão repetido: imagem de fundo (`background-image`)
 * conta como candidata a LCP e roubava o lugar do H1 no mobile; canvas não conta.
 */
export function CampoEstatico({ oculto }: { oculto: boolean }) {
  const cv = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const c = cv.current
    if (!c) return
    const img = new Image()
    let padrao: CanvasPattern | null = null
    const desenhar = () => {
      const ctx = c.getContext('2d')
      if (!ctx || !padrao) return
      c.width = c.clientWidth
      c.height = c.clientHeight
      ctx.fillStyle = padrao
      ctx.fillRect(0, 0, c.width, c.height)
    }
    img.onload = () => {
      padrao = c.getContext('2d')?.createPattern(img, 'repeat') ?? null
      desenhar()
    }
    img.src = CAMPO_PNG
    const ro = new ResizeObserver(desenhar)
    ro.observe(c)
    return () => ro.disconnect()
  }, [])
  return (
    <canvas
      ref={cv}
      className="absolute inset-0 size-full transition-opacity duration-700"
      style={{ opacity: oculto ? 0 : 1 }}
    />
  )
}
