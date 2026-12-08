import { getLenis, gsap } from './gsap'

/**
 * Loop único do site (rodada 4, 08/12): faixas cruzadas, xadrez e colunas de luz do footer, os
 * símbolos de pontos (`DotSymbol`, rodada 10) e o campo de pontos do hero (`DitherField`, rodada 10)
 * rodam num só callback do `gsap.ticker`. Cada tarefa só fica ativa com o seu elemento na tela
 * (IntersectionObserver); sem nenhuma ativa, o callback sai do ticker. Com a aba oculta o ticker
 * inteiro dorme (`gsap.ts`). A velocidade do scroll (Lenis) é lida e suavizada uma vez por quadro.
 */
export type Tarefa = (tempo: number, dt: number, vel: number, sentido: number) => void

const ativas = new Set<Tarefa>()
let ligado = false
let vel = 0
let sentido = 1

function passo(tempo: number, dt: number) {
  const v = getLenis()?.velocity ?? 0
  if (Math.abs(v) > 0.5) sentido = Math.sign(v)
  vel += (Math.abs(v) - vel) * 0.08
  ativas.forEach((f) => f(tempo, dt, vel, sentido))
}

function sincronizar() {
  if (ativas.size && !ligado) gsap.ticker.add(passo)
  else if (!ativas.size && ligado) gsap.ticker.remove(passo)
  ligado = ativas.size > 0
}

/** Liga/desliga `f` à mão (quem já sabe quando dormir, como o `DotSymbol`). */
export function ligarLoop(f: Tarefa) {
  ativas.add(f)
  sincronizar()
}
export function desligarLoop(f: Tarefa) {
  ativas.delete(f)
  sincronizar()
}

/** Registra `f` enquanto `el` estiver na tela. Devolve a limpeza. */
export function registrarLoop(el: Element, f: Tarefa): () => void {
  const io = new IntersectionObserver(([e]) => {
    if (e.isIntersecting) ativas.add(f)
    else ativas.delete(f)
    sincronizar()
  })
  io.observe(el)
  return () => {
    io.disconnect()
    ativas.delete(f)
    sincronizar()
  }
}
