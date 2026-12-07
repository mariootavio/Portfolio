/* Padrão combobox + listbox da WAI-ARIA (APG): <ul>/<li> com role de listbox/option e o foco fica
   no campo (aria-activedescendant). O teclado é tratado no campo, o clique é só atalho do mouse. */
/* oxlint-disable jsx-a11y/prefer-tag-over-role, jsx-a11y/no-noninteractive-element-to-interactive-role, jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions */
import clsx from 'clsx'
import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react'
import {
  contato,
  experiencia,
  header,
  hero,
  palette,
  paginaProjetos,
  projetosHome,
  servicos,
  sobre,
  stack,
} from '~/content/copy'
import { projetos } from '~/content/projetos'
import { projetosQueUsam, tecnologias } from '~/content/stack'
import { CV, EMAIL, GITHUB, LINKEDIN, MSG, wa } from '~/lib/config'
import { getLenis, gsap, prefersReducedMotion } from '~/lib/gsap'
import { irPara, mostrarToast, PALETTE_EVENT } from '~/lib/navegacao'

type Grupo = keyof typeof palette.grupos
type Item = {
  id: string
  grupo: Grupo
  rotulo: string
  /** Texto à direita (tipo do projeto, contagem, rota). */
  meta?: string
  /** Texto extra só para a busca. */
  busca?: string
  /** `true` = a palette continua aberta depois de executar. */
  manter?: boolean
  executar: () => void
}

const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim()

/** `[01] SOBRE` → `SOBRE`: o nome da seção vem do próprio rótulo (COPY §2). */
const nomeSecao = (rotulo: string) => rotulo.replace(/^\[[^\]]*\]\s*/, '')

const SECOES = [
  [hero.rotulo, '/#inicio'],
  [sobre.rotulo, '/#sobre'],
  [servicos.rotulo, '/#servicos'],
  [projetosHome.rotulo, '/#projetos'],
  [stack.rotulo, '/#stack'],
  [experiencia.rotulo, '/#experiencia'],
  [contato.rotulo, '/#contato'],
  [paginaProjetos.rotulo, '/projetos'],
] as const

const abrirFora = (url: string) => window.open(url, '_blank', 'noopener')

/**
 * Command palette (DESIGN §6.8, COPY §1.4). `<dialog>` modal com combobox + listbox,
 * `aria-activedescendant`. Abre com Ctrl K, ⌘ K, `/` (fora de campos) ou pelo evento `mo:palette`.
 * Escolher uma tecnologia vira o termo da busca e a lista mostra os projetos que a usam.
 */
export function CommandPalette() {
  const dialogo = useRef<HTMLDialogElement>(null)
  const campo = useRef<HTMLInputElement>(null)
  const lista = useRef<HTMLUListElement>(null)
  const voltarFoco = useRef<HTMLElement | null>(null)
  const [aberta, setAberta] = useState(false)
  const [termo, setTermo] = useState('')
  const [ativo, setAtivo] = useState(0)
  const base = useId()
  const listaId = `${base}-lista`
  const optId = useCallback((i: number) => `${base}-op-${i}`, [base])

  const fechar = useCallback(() => {
    const d = dialogo.current
    if (!d?.open) return
    d.close()
  }, [])

  const itens = useMemo<Item[]>(() => {
    const out: Item[] = []
    for (const p of projetos)
      out.push({
        id: `p-${p.slug}`,
        grupo: 'projetos',
        rotulo: p.nome,
        meta: p.tipo,
        busca: [p.tipo, p.categoria, ...p.stack].join(' '),
        executar: () => irPara(`/projetos/${p.slug}`),
      })
    for (const t of tecnologias) {
      const n = projetosQueUsam(t).length
      if (!n) continue
      out.push({
        id: `t-${t.nome}`,
        grupo: 'tecnologias',
        rotulo: t.nome,
        meta: String(n).padStart(2, '0'),
        busca: (t.aliases ?? []).join(' '),
        manter: true,
        executar: () => {
          setTermo(t.nome)
          setAtivo(0)
        },
      })
    }
    for (const [rotulo, href] of SECOES)
      out.push({
        id: `s-${href}`,
        grupo: 'secoes',
        rotulo: nomeSecao(rotulo),
        meta: href,
        executar: () => irPara(href),
      })
    const a = palette.acoes
    out.push(
      {
        id: 'a-wa',
        grupo: 'acoes',
        rotulo: a.whatsapp,
        meta: '↗',
        executar: () => abrirFora(wa(MSG.palette)),
      },
      {
        id: 'a-cv',
        grupo: 'acoes',
        rotulo: a.cv,
        meta: 'pdf',
        executar: () => {
          const link = document.createElement('a')
          link.href = CV
          link.download = ''
          link.click()
        },
      },
      {
        id: 'a-email',
        grupo: 'acoes',
        rotulo: a.email,
        meta: EMAIL,
        executar: () => {
          void navigator.clipboard?.writeText(EMAIL).then(
            () => mostrarToast(palette.copiado),
            () => {},
          )
        },
      },
      {
        id: 'a-gh',
        grupo: 'acoes',
        rotulo: a.github,
        meta: '↗',
        executar: () => abrirFora(GITHUB),
      },
      {
        id: 'a-li',
        grupo: 'acoes',
        rotulo: a.linkedin,
        meta: '↗',
        executar: () => abrirFora(LINKEDIN),
      },
    )
    return out
  }, [])

  const filtrados = useMemo(() => {
    const partes = norm(termo).split(/\s+/).filter(Boolean)
    if (!partes.length) return itens
    return itens.filter((it) => {
      const alvo = norm(`${it.rotulo} ${it.busca ?? ''} ${it.meta ?? ''}`)
      return partes.every((p) => alvo.includes(p))
    })
  }, [itens, termo])

  // Ordem de exibição = ordem dos grupos; o índice ativo percorre essa lista achatada.
  const grupos = useMemo(() => {
    const ordem = Object.keys(palette.grupos) as Grupo[]
    return ordem
      .map((g) => ({ g, itens: filtrados.filter((i) => i.grupo === g) }))
      .filter((x) => x.itens.length)
  }, [filtrados])
  const plano = useMemo(() => grupos.flatMap((x) => x.itens), [grupos])

  const executar = (item: Item | undefined) => {
    if (!item) return
    if (!item.manter) fechar()
    item.executar()
  }

  const abrir = useCallback(() => {
    const d = dialogo.current
    if (!d || d.open) return
    voltarFoco.current = document.activeElement as HTMLElement | null
    setTermo('')
    setAtivo(0)
    d.showModal()
    setAberta(true)
    getLenis()?.stop()
    if (!prefersReducedMotion())
      gsap.fromTo(
        d,
        { opacity: 0, y: -8, scale: 0.98 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.3,
          ease: 'expo.out',
          clearProps: 'transform,opacity',
        },
      )
  }, [])

  // Atalhos globais.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase()
      if (k === 'k' && (e.metaKey || e.ctrlKey) && !e.altKey) {
        e.preventDefault()
        if (dialogo.current?.open) fechar()
        else abrir()
        return
      }
      if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey || dialogo.current?.open) return
      const alvo = e.target as HTMLElement | null
      if (alvo?.closest('input, textarea, select, [contenteditable=""], [contenteditable="true"]'))
        return
      e.preventDefault()
      abrir()
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener(PALETTE_EVENT, abrir)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener(PALETTE_EVENT, abrir)
    }
  }, [abrir, fechar])

  // Mantém o item ativo visível.
  useEffect(() => {
    if (!aberta) return
    document.getElementById(optId(ativo))?.scrollIntoView({ block: 'nearest' })
  }, [ativo, aberta, optId])

  const onKeyDown = (e: React.KeyboardEvent) => {
    const n = plano.length
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault()
        if (n) setAtivo((i) => (i + 1) % n)
        break
      case 'ArrowUp':
        e.preventDefault()
        if (n) setAtivo((i) => (i - 1 + n) % n)
        break
      case 'Home':
        if (e.ctrlKey) {
          e.preventDefault()
          setAtivo(0)
        }
        break
      case 'End':
        if (e.ctrlKey) {
          e.preventDefault()
          setAtivo(Math.max(n - 1, 0))
        }
        break
      case 'Enter':
        e.preventDefault()
        executar(plano[ativo])
        break
      case 'Tab':
        // Só o campo é focável: o foco fica preso na palette.
        e.preventDefault()
        break
    }
  }

  let indice = -1
  return (
    <dialog
      ref={dialogo}
      data-theme="escuro"
      aria-label={header.busca.ariaLabel.replace(/^Abrir /, '')}
      onClose={() => {
        setAberta(false)
        getLenis()?.start()
        voltarFoco.current?.focus?.({ preventScroll: true })
      }}
      onClick={(e) => {
        // Clique fora do painel (no backdrop) fecha.
        if (e.target === e.currentTarget) fechar()
      }}
      className="fixed inset-x-0 top-[12vh] m-0 mx-auto w-[min(640px,calc(100vw-2*var(--gutter)))] max-w-none overflow-hidden rounded-card border border-linha bg-grafite/92 p-0 text-texto shadow-[0_24px_48px_-24px_rgb(0_0_0/0.6)] backdrop-blur-[16px] backdrop:bg-preto/60"
    >
      <div className="flex items-center gap-3 border-b border-linha px-5">
        <span aria-hidden className="cursor-pisca code text-azul">
          &gt;
        </span>
        <input
          ref={campo}
          type="text"
          role="combobox"
          aria-expanded={aberta}
          aria-controls={listaId}
          aria-autocomplete="list"
          aria-activedescendant={plano.length ? optId(ativo) : undefined}
          aria-label={palette.placeholder}
          placeholder={palette.placeholder}
          autoComplete="off"
          spellCheck={false}
          value={termo}
          onChange={(e) => {
            setTermo(e.target.value)
            setAtivo(0)
          }}
          onKeyDown={onKeyDown}
          className="h-14 w-full min-w-0 bg-transparent code text-texto placeholder:text-texto-2 focus:outline-none focus-visible:outline-none"
        />
      </div>

      <ul
        ref={lista}
        id={listaId}
        role="listbox"
        aria-label={palette.placeholder}
        data-lenis-prevent
        className="max-h-[min(420px,55dvh)] overflow-y-auto overscroll-contain py-2"
      >
        {plano.length === 0 && (
          <li role="presentation" className="px-5 py-6 code text-texto-2">
            {palette.semResultado(termo.trim())}
          </li>
        )}
        {grupos.map(({ g, itens: doGrupo }) => (
          <li key={g} role="presentation">
            <p id={`${base}-g-${g}`} className="px-5 pt-3 pb-1.5 label text-rotulo" aria-hidden>
              {palette.grupos[g]}
            </p>
            <ul role="group" aria-labelledby={`${base}-g-${g}`}>
              {doGrupo.map((it) => {
                indice++
                const i = indice
                const sel = i === ativo
                return (
                  <li
                    key={it.id}
                    id={optId(i)}
                    role="option"
                    aria-selected={sel}
                    onMouseMove={() => !sel && setAtivo(i)}
                    // O foco continua no campo (combobox).
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => executar(it)}
                    className={clsx(
                      'relative mx-2 flex min-h-11 cursor-pointer items-center justify-between gap-4 rounded-sm px-3 code transition-colors duration-150',
                      sel ? 'bg-linha text-texto' : 'text-texto-2',
                    )}
                  >
                    <span
                      aria-hidden
                      className={clsx(
                        'absolute inset-y-2 left-0 w-0.5 rounded-full bg-azul transition-opacity',
                        sel ? 'opacity-100' : 'opacity-0',
                      )}
                    />
                    <span className="truncate">{it.rotulo}</span>
                    {it.meta && (
                      <span className="shrink-0 truncate tag text-texto-2">{it.meta}</span>
                    )}
                  </li>
                )
              })}
            </ul>
          </li>
        ))}
      </ul>

      <p aria-hidden className="border-t border-linha px-5 py-3 label text-texto-2 normal-case">
        {palette.rodape}
      </p>
    </dialog>
  )
}
