import { skipLink } from '~/content/copy'

/** "Pular para o conteúdo" (COPY §1.3): visível só com foco, leva ao `<main id="conteudo">`. */
export function SkipLink() {
  return (
    <a
      href="#conteudo"
      data-sem-cortina
      onClick={(e) => {
        const main = document.getElementById('conteudo')
        if (!main) return
        e.preventDefault()
        if (!main.hasAttribute('tabindex')) main.setAttribute('tabindex', '-1')
        main.focus()
      }}
      className="fixed top-3 left-3 z-[120] -translate-y-[200%] rounded-sm bg-azul px-4 py-3 label text-branco transition-transform focus:translate-y-0"
    >
      {skipLink}
    </a>
  )
}
