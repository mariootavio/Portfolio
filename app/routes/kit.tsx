import { useState } from 'react'
import { Bracketed } from '~/components/ui/Bracketed'
import { Button } from '~/components/ui/Button'
import { Chip } from '~/components/ui/Chip'
import { Monogram } from '~/components/ui/Monogram'
import { SectionLabel } from '~/components/ui/SectionLabel'
import { ThemeSection, type Tema } from '~/components/ui/ThemeSection'
import { contato, hero, servicos, sobre } from '~/content/copy'
import { projetos } from '~/content/projetos'
import {
  AREAS,
  contarPorCategoria,
  projetosQueUsam,
  ROTULO_CATEGORIA,
  tecnologiasDaArea,
} from '~/content/stack'
import { MSG, wa } from '~/lib/config'
import { razaoContraste, textoSobre } from '~/lib/contraste'
import { seo } from '~/lib/seo'

/** Página interna de componentes (prompt 00). `noindex`, fora do sitemap. */
export const meta = () => seo({ title: 'Kit · Mario Otavio', noindex: true })

const CORES = [
  ['preto', '#0A0B0D', 'fundo escuro'],
  ['grafite', '#121419', 'cards no escuro'],
  ['linha-escura', '#1F232B', 'grade e bordas no escuro'],
  ['branco', '#FFFFFF', 'texto no escuro'],
  ['gelo', '#F4F5F7', 'fundo claro'],
  ['linha-clara', '#E2E5EA', 'grade e bordas no claro'],
  ['nevoa', '#8A909A', 'texto 2 no escuro'],
  ['chumbo', '#5B616B', 'texto 2 no claro'],
  ['azul', '#2B59FF', 'ação, foco, cursor'],
  ['azul-claro', '#8FB0FF', 'rótulos no escuro'],
  ['azul-profundo', '#0B1B4D', 'brilho do hero/CTA'],
] as const

const ESCALA = [
  ['display-hero', hero.h1],
  ['display-xl', contato.h2],
  ['display-l', servicos.h2],
  ['numero', '13'],
  ['h3', servicos.itens[0].titulo],
  ['lead', servicos.itens[1].texto],
  ['body', sobre.bio],
  ['small', projetos[0].resumo],
  ['label', sobre.rotulo],
  ['tag', 'React 19'],
  ['code', hero.terminal(projetos.length)],
] as const

function Titulo({ children }: { children: string }) {
  return (
    <h2 className="mt-24 mb-8 border-b border-linha pb-3 label text-rotulo first:mt-0">
      {children}
    </h2>
  )
}

function Demo({ tema }: { tema: Tema }) {
  const [sel, setSel] = useState('React')
  const front = tecnologiasDaArea('Front-end').slice(0, 5)
  return (
    <ThemeSection tema={tema} sobe={tema === 'claro'}>
      <SectionLabel
        rotulo={`[0${tema === 'escuro' ? 1 : 2}] TEMA ${tema.toUpperCase()}`}
        indice="0x00 · kit"
      />
      <div className="mt-16 grid grid-cols-12 gap-4 md:gap-6">
        <div className="col-span-12 md:col-span-5">
          <Monogram blink className="h-12" />
          <p className="mt-10 display-l">
            ONDE CADA FERRAMENTA FOI USADA<span className="cursor-pisca text-azul">_</span>
          </p>
          <p className="mt-6 body text-texto-2">{sobre.destaque}</p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Button href={wa(MSG.padrao)} external>
              {hero.botoes.whatsapp}
            </Button>
            <Button href="/projetos" variant="secondary">
              {hero.botoes.projetos}
            </Button>
            <Button href="/projetos" variant="ghost-mono">
              ver_todos
            </Button>
          </div>

          <div className="mt-10 flex flex-wrap gap-2">
            {front.map((t) => (
              <Chip
                key={t.nome}
                count={projetosQueUsam(t).length}
                selected={sel === t.nome}
                onClick={() => setSel(t.nome)}
              >
                {t.nome}
              </Chip>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <Chip>TypeScript</Chip>
            <Chip>GSAP</Chip>
            <span className="inline-flex items-center rounded-md border border-linha px-2 py-1 font-mono text-[11px] text-texto-2">
              EM DESENVOLVIMENTO
            </span>
          </div>
        </div>

        <div className="col-span-12 md:col-span-6 md:col-start-7">
          <Bracketed legenda="FIG.01 — AMPARO / HOME">
            <div
              className="flex aspect-3/2 items-end rounded-media p-6"
              style={{ background: projetos[0].cor }}
            >
              <p
                className={`h3 ${textoSobre(projetos[0].cor!) === 'branco' ? 'text-branco' : 'text-preto'}`}
              >
                {projetos[0].nome}
              </p>
            </div>
          </Bracketed>
        </div>
      </div>
    </ThemeSection>
  )
}

export default function Kit() {
  const cat = contarPorCategoria()
  return (
    <main id="conteudo">
      <ThemeSection tema="escuro" grade={false} containerClassName="pt-24">
        <SectionLabel rotulo="[ KIT ]" indice="noindex · prompt 00" />
        <h1 className="mt-10 display-xl">KIT</h1>

        <Titulo>Cores</Titulo>
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {CORES.map(([nome, hex, uso]) => (
            <li key={nome}>
              <div
                className="aspect-4/3 rounded-card border border-linha"
                style={{ background: hex }}
              />
              <p className="mt-3 tag">{nome}</p>
              <p className="mt-1 label text-texto-2">{hex}</p>
              <p className="mt-1 small text-texto-2">{uso}</p>
            </li>
          ))}
        </ul>

        <Titulo>Cor do projeto · textoSobre()</Titulo>
        <ul className="flex flex-wrap gap-4">
          {['#954B6E', '#2B59FF', '#F4C430', '#1F8A70', '#E2E5EA'].map((c) => {
            const t = textoSobre(c)
            return (
              <li
                key={c}
                className={`rounded-card px-5 py-4 code ${t === 'branco' ? 'text-branco' : 'text-preto'}`}
                style={{ background: c }}
              >
                {c} → {t} ({razaoContraste(c, t === 'branco' ? '#ffffff' : '#0a0b0d').toFixed(1)}:1)
              </li>
            )
          })}
        </ul>

        <Titulo>Escala tipográfica</Titulo>
        <ul className="space-y-10">
          {ESCALA.map(([u, texto]) => (
            <li key={u} className="grid grid-cols-12 gap-4 md:gap-6">
              <p className="col-span-12 label text-texto-2 md:col-span-2">{u}</p>
              <p className={`${u} col-span-12 ${u === 'display-hero' ? '' : 'md:col-span-10'}`}>
                {texto}
              </p>
            </li>
          ))}
        </ul>

        <Titulo>Monograma</Titulo>
        <div className="grid gap-4 md:grid-cols-2">
          <div
            data-theme="escuro"
            className="flex h-40 items-center justify-center rounded-card border border-linha bg-fundo text-texto"
          >
            <Monogram blink className="h-12" />
          </div>
          <div
            data-theme="claro"
            className="flex h-40 items-center justify-center rounded-card border border-linha bg-fundo text-texto"
          >
            <Monogram blink className="h-12" />
          </div>
        </div>

        <Titulo>Contagens calculadas</Titulo>
        <ul className="space-y-1 code text-texto-2">
          {(Object.keys(cat) as (keyof typeof cat)[]).map((k) => (
            <li key={k}>
              {ROTULO_CATEGORIA[k]}: {cat[k]}
            </li>
          ))}
          {AREAS.map((a) => (
            <li key={a}>
              {a}:{' '}
              {tecnologiasDaArea(a)
                .map((t) => `${t.nome} ${projetosQueUsam(t).length}`)
                .join(' · ')}
            </li>
          ))}
        </ul>
      </ThemeSection>

      <Demo tema="escuro" />
      <Demo tema="claro" />
    </main>
  )
}
