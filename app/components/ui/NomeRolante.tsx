import clsx from 'clsx'

type Props = { texto: string; id?: string; className?: string; style?: React.CSSProperties }

/**
 * NomeRolante (DESIGN §6.16): cada letra é um cilindro com a face cheia na frente e a face em
 * contorno `azul-claro` atrás; quem gira é o Hero, com GSAP, no `[data-rot]` de cada letra.
 *
 * Duas camadas no mesmo lugar: o nome **plano** (texto corrido, sem kerning para bater com as
 * letras soltas) é o que pinta primeiro e conta como LCP; as letras 3D ficam por cima, escondidas
 * até o Hero começar a rolar (`data-rolando` no h1). Sem JS ou com movimento reduzido, só o plano.
 * O nome real vai no `aria-label`; as duas camadas são `aria-hidden`.
 */
export function NomeRolante({ texto, id, className, style }: Props) {
  let i = 0
  const palavras = texto.split(' ')
  return (
    <h1 id={id} aria-label={texto} style={style} className={clsx('nome-rolante', className)}>
      <span data-nome-linha className="relative inline-block">
        <span aria-hidden className="nome-plano">
          {palavras.map((p, k) => (
            <span key={k} className={k ? 'nome-esp' : undefined}>
              {p}
            </span>
          ))}
        </span>
        <span aria-hidden className="nome-3d">
          {[...texto].map((c, k) =>
            c === ' ' ? (
              <span key={k} className="rl rl-esp" />
            ) : (
              <span key={k} className="rl" data-letra={i++}>
                <span className="rl-cil">
                  <span className="rl-rot" data-rot>
                    <span className="rl-f">{c}</span>
                    <span className="rl-t">{c}</span>
                  </span>
                </span>
              </span>
            ),
          )}
        </span>
      </span>
    </h1>
  )
}
