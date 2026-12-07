import clsx from 'clsx'

/**
 * Grade visível (DESIGN §5): 12 linhas verticais de 1px na cor da linha do tema, alinhadas ao início
 * de cada coluna do container (gap 24px; 16px no mobile). Opacidade 1 no escuro e 0.7 no claro.
 * No mobile só as linhas das colunas 1, 4, 7 e 10 aparecem (12 linhas em 320px viram ruído).
 */
export function GridLines({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={clsx(
        'pointer-events-none absolute inset-0 opacity-(--t-grade-opacidade)',
        className,
      )}
    >
      <div className="container-site grid h-full grid-cols-12 gap-4 md:gap-6">
        {Array.from({ length: 12 }, (_, i) => (
          <span
            key={i}
            className={clsx(
              'h-full border-l border-linha',
              i % 3 !== 0 && 'max-md:border-transparent',
            )}
          />
        ))}
      </div>
    </div>
  )
}
