import clsx from 'clsx'

/** Ícone do WhatsApp (balão + telefone), traço em `currentColor`, para os CTAs "Vamos conversar". */
export function IconeWhatsApp({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={clsx('size-[18px] shrink-0', className)}
    >
      <path d="M3.5 20.5l1.2-4.2A8.5 8.5 0 1 1 8 19.4z" />
      <path d="M9.2 8.4c.2-.5.4-.5.7-.5h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .5-.1.6l-.5.6c.6 1.2 1.6 2.2 2.8 2.8l.6-.5c.2-.2.4-.2.6-.1l1.6.7c.3.1.4.3.4.5v.5c0 .3 0 .5-.5.7-.6.3-1.6.5-3-.1a8 8 0 0 1-4.2-4.2c-.6-1.4-.4-2.4-.1-3z" />
    </svg>
  )
}
