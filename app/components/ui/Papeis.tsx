import { Fragment } from 'react'
import { hero } from '~/content/copy'

/**
 * Papeis (DESIGN §6.16): os dois papéis lado a lado com `+` entre eles (empilhados no mobile),
 * legenda mono, ícone em caixa mono e sublinhado azul que se desenha, um de cada vez.
 */
export function Papeis() {
  const { itens, ariaLabel } = hero.papeis
  return (
    // Grupo com nome (COPY §2.1) para o leitor ler os dois papéis juntos.
    <div
      // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role
      role="group"
      aria-label={ariaLabel}
      className="flex flex-col items-start gap-4 md:flex-row md:flex-wrap md:items-end md:gap-x-[clamp(12px,2vw,28px)] md:gap-y-4"
    >
      {itens.map((p, i) => (
        <Fragment key={p.titulo}>
          {i > 0 && (
            <span
              aria-hidden
              data-hero-item
              className="hidden pb-3 font-mono text-[clamp(18px,2vw,28px)] leading-none text-texto-2 md:block"
            >
              +
            </span>
          )}
          <p data-hero-item className="relative flex flex-col gap-1.5 pb-2.5">
            <span className="font-mono text-[11px] font-medium tracking-[0.04em] text-texto-2">
              {p.legenda}
            </span>
            <span
              className={`flex items-center gap-2.5 font-sans text-[clamp(22px,2.5vw,38px)] leading-none font-bold whitespace-nowrap max-md:text-2xl ${i === 1 ? 'text-azul-claro' : 'text-branco'}`}
            >
              <span
                aria-hidden
                className="rounded-[6px] border border-azul px-[0.45em] py-[0.35em] font-mono text-[0.5em] leading-none font-medium text-azul-claro"
              >
                {p.icone}
              </span>
              {p.titulo}
              {i === 1 && (
                <span
                  aria-hidden
                  className="ml-0.5 inline-block h-[0.8em] w-[0.36em] cursor-pisca bg-azul"
                />
              )}
            </span>
            <span
              aria-hidden
              className="papel-sublinha absolute inset-x-0 bottom-0 h-0.5 bg-linear-to-r from-azul to-azul-claro"
              style={{ animationDelay: `${i * 3}s` }}
            />
          </p>
        </Fragment>
      ))}
    </div>
  )
}
