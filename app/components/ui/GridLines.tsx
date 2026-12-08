import clsx from 'clsx'

/**
 * Grade visível (DESIGN §5): 12 linhas verticais de 1px na cor da linha do tema, alinhadas ao início
 * de cada coluna do container (gap 24px; 16px no mobile). Opacidade 1 no escuro e 0.7 no claro.
 * No mobile vira uma grade de 4 colunas (linhas das colunas 1, 4, 7 e 10), mais discreta (50%):
 * 12 linhas em 390px viram ruído. (A variante que desenhava as linhas no Sobre saiu na rodada 10.)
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
              'h-full border-l border-linha max-md:opacity-50',
              i % 3 !== 0 && 'max-md:border-transparent',
            )}
          />
        ))}
      </div>
    </div>
  )
}
