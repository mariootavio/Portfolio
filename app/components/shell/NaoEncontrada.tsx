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

  return (
    <main id="conteudo">
      <ThemeSection tema="escuro" className="min-h-dvh" containerClassName="pt-40">
        <p className="label text-texto-2">{hidratado ? pathname : '/404'}</p>
        <h1 className="mt-10 display-hero">{naoEncontrada.h1}</h1>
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
