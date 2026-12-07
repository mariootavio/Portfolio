import { Link } from 'react-router'
import { Monogram } from '~/components/ui/Monogram'
import { rodape } from '~/content/copy'

/** Rodapé provisório (o real, com marquee e colunas, é o prompt 10). Já com o texto do COPY §2.9. */
export function Footer() {
  return (
    <footer data-theme="escuro" className="relative border-t border-linha bg-fundo text-texto">
      <div className="container-site flex flex-col gap-6 py-12 md:flex-row md:items-center md:justify-between">
        <Monogram link />
        <nav aria-label={rodape.colunas.navegacao}>
          <ul className="-mx-2 flex flex-wrap gap-x-1 gap-y-1">
            {rodape.navegacao.map((l) => (
              <li key={l.href}>
                <Link
                  to={l.href}
                  className="inline-flex min-h-11 items-center px-2 label text-texto-2 hover:text-texto"
                >
                  {l.rotulo}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="container-site flex flex-col gap-2 border-t border-linha py-6 label text-texto-2 normal-case md:flex-row md:justify-between">
        <p>{rodape.linha}</p>
        <p aria-hidden className="max-lg:hidden">
          {rodape.atalho}
        </p>
      </div>
    </footer>
  )
}
