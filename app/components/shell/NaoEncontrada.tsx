import { useSyncExternalStore } from 'react'
import { useLocation } from 'react-router'
import { Button } from '~/components/ui/Button'
import { ThemeSection } from '~/components/ui/ThemeSection'
import { naoEncontrada } from '~/content/copy'

const semInscricao = () => () => {}

/** 404 em estilo terminal (COPY §5): o comando mostra a rota digitada e `404` em `display-hero`. */
export function NaoEncontrada() {
  const { pathname } = useLocation()
  // O HTML estático é gerado em /404: na hidratação usa '/404' (igual ao HTML, sem mismatch) e
  // logo depois mostra o caminho digitado.
  const hidratado = useSyncExternalStore(
    semInscricao,
    () => true,
    () => false,
  )
  const [cmd, erro] = naoEncontrada.terminal(hidratado ? pathname : '/404')

  return (
    <main id="conteudo">
      <ThemeSection tema="escuro" className="min-h-dvh" containerClassName="pt-40">
        <pre className="code text-texto-2" aria-hidden>
          <span className="text-rotulo">{cmd}</span>
          {'\n'}
          {erro}
        </pre>
        <h1 className="mt-10 display-hero">
          {naoEncontrada.h1}
          <span aria-hidden className="cursor-pisca text-azul">
            _
          </span>
        </h1>
        <p className="mt-6 lead">{naoEncontrada.texto}</p>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Button href="/">{naoEncontrada.botoes.inicio}</Button>
          <Button href="/projetos" variant="secondary">
            {naoEncontrada.botoes.projetos}
          </Button>
          <p className="label text-texto-2">{naoEncontrada.dica}</p>
        </div>
      </ThemeSection>
    </main>
  )
}
