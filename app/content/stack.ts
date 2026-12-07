/**
 * Stack aplicada (COPY.md §2.6). As tecnologias vêm do que o COPY já cita (serviços §2.4,
 * experiência §2.7 e a stack de cada projeto §4.2). Contagens sempre calculadas de `projetos.ts`.
 */
import { projetos, type Projeto, type Tipo } from './projetos'

export type Area = 'Front-end' | 'Back-end & APIs' | 'Banco & Infra' | 'Design' | 'IA & Automação'
export type Experiencia = 'Prime2B' | 'MW Online'

export type Tecnologia = {
  nome: string
  area: Area
  /** Nomes usados em `projeto.stack` que contam como esta tecnologia (padrão: o próprio nome). */
  aliases?: string[]
  /** Onde foi usada no trabalho (COPY §2.7). */
  experiencias?: Experiencia[]
}

export const AREAS: Area[] = [
  'Front-end',
  'Back-end & APIs',
  'Banco & Infra',
  'Design',
  'IA & Automação',
]

export const tecnologias: Tecnologia[] = [
  // Front-end
  { nome: 'React', area: 'Front-end', aliases: ['React 19'], experiencias: ['Prime2B'] },
  { nome: 'TypeScript', area: 'Front-end', experiencias: ['Prime2B'] },
  { nome: 'JavaScript', area: 'Front-end', experiencias: ['Prime2B'] },
  { nome: 'HTML', area: 'Front-end', experiencias: ['Prime2B', 'MW Online'] },
  { nome: 'CSS', area: 'Front-end', experiencias: ['Prime2B', 'MW Online'] },
  { nome: 'Tailwind CSS', area: 'Front-end' },
  { nome: 'GSAP', area: 'Front-end', experiencias: ['Prime2B'] },
  { nome: 'three.js', area: 'Front-end', aliases: ['React Three Fiber'] },
  { nome: 'React Native', area: 'Front-end', aliases: ['Expo'] },
  { nome: 'Vite', area: 'Front-end' },
  { nome: 'jQuery', area: 'Front-end' },

  // Back-end & APIs
  { nome: 'Node.js', area: 'Back-end & APIs', aliases: ['Netlify Functions'] },
  { nome: 'NestJS', area: 'Back-end & APIs' },
  { nome: 'Laravel', area: 'Back-end & APIs' },
  { nome: 'PHP', area: 'Back-end & APIs', experiencias: ['MW Online'] },
  { nome: 'Python', area: 'Back-end & APIs' },
  { nome: 'FastAPI', area: 'Back-end & APIs' },

  // Banco & Infra
  { nome: 'PostgreSQL', area: 'Banco & Infra', aliases: ['Supabase (PostgreSQL)'] },
  { nome: 'Supabase', area: 'Banco & Infra', aliases: ['Supabase (PostgreSQL)'] },
  { nome: 'MySQL', area: 'Banco & Infra' },
  { nome: 'WordPress', area: 'Banco & Infra', experiencias: ['MW Online'] },
  { nome: 'Netlify', area: 'Banco & Infra', aliases: ['Netlify Functions'] },
  { nome: 'DNS/SSL', area: 'Banco & Infra', experiencias: ['MW Online'] },

  // Design
  { nome: 'Figma', area: 'Design', experiencias: ['Prime2B'] },
  { nome: 'Design system', area: 'Design', experiencias: ['Prime2B'] },
  { nome: 'Framer', area: 'Design' },

  // IA & Automação
  { nome: 'OpenAI', area: 'IA & Automação', experiencias: ['Prime2B'] },
  { nome: 'Claude', area: 'IA & Automação', experiencias: ['Prime2B'] },
  { nome: 'Gemini', area: 'IA & Automação' },
  { nome: 'n8n', area: 'IA & Automação', experiencias: ['Prime2B'] },
  { nome: 'scikit-learn', area: 'IA & Automação' },
]

const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim()

/** Projetos cuja stack inclui a tecnologia (pelo nome ou por um alias). */
export function projetosQueUsam(tec: string | Tecnologia): Projeto[] {
  const t = typeof tec === 'string' ? tecnologias.find((x) => norm(x.nome) === norm(tec)) : tec
  const nomes = new Set((t ? [t.nome, ...(t.aliases ?? [])] : [tec as string]).map((n) => norm(n)))
  return projetos.filter((p) => p.stack.some((s) => nomes.has(norm(s))))
}

export const tecnologiasDaArea = (area: Area) => tecnologias.filter((t) => t.area === area)

export type Categoria = 'Todos' | Tipo

/** Rótulos dos filtros (COPY §2.5 e §3). */
export const ROTULO_CATEGORIA: Record<Categoria, string> = {
  Todos: 'Todos',
  'Landing page': 'Landing pages',
  Institucional: 'Institucionais',
  App: 'Apps',
}

/** Contagem por categoria para os filtros: `{ Todos: 13, 'Landing page': 8, ... }`. */
export function contarPorCategoria(): Record<Categoria, number> {
  const out: Record<Categoria, number> = {
    Todos: projetos.length,
    'Landing page': 0,
    Institucional: 0,
    App: 0,
  }
  for (const p of projetos) out[p.tipo]++
  return out
}
