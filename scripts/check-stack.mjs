/**
 * Confere as contagens da Stack aplicada (prompt 08): para cada tecnologia de `stack.ts`, conta de
 * forma independente os projetos cuja stack cita o nome ou um alias e compara com
 * `projetosQueUsam`. `npm run check:stack` (sai com erro se algo não bater).
 */
import { createServer } from 'vite'

const server = await createServer({
  configFile: false,
  logLevel: 'silent',
  server: { middlewareMode: true },
  appType: 'custom',
})
try {
  const { tecnologias, projetosQueUsam } = await server.ssrLoadModule('/app/content/stack.ts')
  const { projetos } = await server.ssrLoadModule('/app/content/projetos.ts')
  const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim()
  let erros = 0
  const linhas = []
  for (const t of tecnologias) {
    const nomes = new Set([t.nome, ...(t.aliases ?? [])].map(norm))
    const esperado = projetos.filter((p) => p.stack.some((s) => nomes.has(norm(s)))).length
    const obtido = projetosQueUsam(t).length
    const ok = esperado === obtido
    if (!ok) erros++
    linhas.push(
      `${ok ? 'ok ' : 'ERR'} ${t.area.padEnd(16)} ${t.nome.padEnd(14)} ${obtido}${ok ? '' : ` (esperado ${esperado})`}`,
    )
  }
  console.log(linhas.join('\n'))
  console.log(
    erros ? `\n${erros} contagem(ns) erradas` : `\n${tecnologias.length} tecnologias conferidas`,
  )
  process.exitCode = erros ? 1 : 0
} finally {
  await server.close()
}
