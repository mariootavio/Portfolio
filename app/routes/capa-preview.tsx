import { useParams, useSearchParams } from 'react-router'
import {
  CamadaFileira,
  CamadaFundo,
  CamadaMao,
  CapaComposta,
} from '~/components/projeto/CapaComposta'
import { CAPA_H, CAPA_W } from '~/components/projeto/capaTamanho'
import { CAIXA_MAO, CANTOS_QUADRO } from '~/components/projeto/maoCapa'
import { paginaProjetos } from '~/content/copy'
import { capaMao, getProjeto, projetos, ROTULO_TIPO, type Projeto } from '~/content/projetos'
import { seo } from '~/lib/seo'

/**
 * Rota interna `/capa-preview/:slug` (rodadas 30 a 32): só existe no servidor de desenvolvimento aberto
 * pelo `scripts/gerar-capas.mjs` (`CAPA_PREVIEW=1`, ver `routes.ts`); fora do sitemap, noindex,
 * não pré-renderizada. Mostra a CapaComposta em 1280×960 no canto da tela, por cima de tudo.
 * `?og=1`: o quadro 1200×630 do og:image (nome e tipo à esquerda, a capa à direita). `projetos`
 * no lugar do slug: o og da /projetos (título e 3 capas). `mao`: conferência dos 4 cantos da tela
 * verde que o `npm run mao` achou (rodada 42): a foto original com os cantos e o quadrilátero.
 * `?camada=fundo|fileira&i=<n>|mao` (rodada 43, só apps): as camadas da capa viva, fileira e mão
 * com fundo transparente (o script fotografa com `omitBackground`).
 */
export const meta = () => seo({ title: 'Capa (prévia)', noindex: true })

/** Cards de posição par (2º, 4º…) têm o bento espelhado. */
const espelhar = (p: Projeto) => projetos.findIndex((x) => x.slug === p.slug) % 2 === 1

const CAMADA = 'fixed top-0 left-0 z-[2147483647] overflow-hidden bg-preto text-branco'

export default function CapaPreview() {
  const { slug } = useParams()
  const [params] = useSearchParams()
  const og = params.get('og') === '1'

  if (slug === 'mao') {
    const pontos = CANTOS_QUADRO.map((p) => p.join(',')).join(' ')
    return (
      <div className={CAMADA} style={{ width: CAPA_W, height: CAPA_H, background: '#777' }}>
        <img
          src={capaMao.original}
          alt=""
          style={{ position: 'absolute', ...CAIXA_MAO, maxWidth: 'none' }}
        />
        <svg width={CAPA_W} height={CAPA_H} className="absolute inset-0">
          <polygon points={pontos} fill="none" stroke="#f0f" strokeWidth={1} />
          {CANTOS_QUADRO.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={5} fill="none" stroke="#f0f" strokeWidth={2} />
          ))}
        </svg>
        <p className="font-mono absolute top-4 left-4 bg-preto/80 px-2 text-sm">
          {JSON.stringify(capaMao.cantos)}
        </p>
      </div>
    )
  }

  if (slug === 'projetos') {
    const tres = projetos.slice(0, 3)
    return (
      <div data-capa-pronta className={CAMADA} style={{ width: 1200, height: 630 }}>
        <div className="absolute top-16 left-16 z-10">
          <p className="rotulo-pilula">
            <span aria-hidden className="rotulo-ponto" />
            {paginaProjetos.rotulo}
          </p>
          <p className="mt-5 font-display text-[150px] leading-[0.85] font-extrabold uppercase [font-stretch:62%]">
            {paginaProjetos.h1}
          </p>
          <p className="mt-6 max-w-[16em] text-[26px] leading-snug text-nevoa">
            {paginaProjetos.intro}
          </p>
        </div>
        {tres.map((p, i) => (
          <div
            key={p.slug}
            className="absolute overflow-hidden rounded-[16px] border border-branco/10"
            style={{
              width: CAPA_W * 0.36,
              height: CAPA_H * 0.36,
              left: 700 + i * 40,
              top: 70 + i * 150,
              rotate: `${(i - 1) * 3}deg`,
              zIndex: i,
            }}
          >
            <div style={{ transform: 'scale(0.36)', transformOrigin: 'top left' }}>
              <CapaComposta projeto={p} espelhar={espelhar(p)} />
            </div>
          </div>
        ))}
      </div>
    )
  }

  const p = getProjeto(slug)
  if (!p) return <p>Projeto não encontrado</p>

  const camada = params.get('camada')
  if (camada && p.cena) {
    const i = Number(params.get('i') ?? 0)
    return (
      <div
        data-capa-pronta
        className="fixed top-0 left-0 z-[2147483647]"
        style={{ background: camada === 'fundo' ? undefined : 'transparent' }}
      >
        {camada === 'fundo' && <CamadaFundo cena={p.cena} />}
        {camada === 'fileira' && <CamadaFileira cena={p.cena} i={i} />}
        {camada === 'mao' && <CamadaMao projeto={p} />}
      </div>
    )
  }

  if (og) {
    return (
      <div data-capa-pronta className={CAMADA} style={{ width: 1200, height: 630 }}>
        <div className="absolute top-16 bottom-16 left-16 flex w-[500px] flex-col justify-between">
          <p className="font-display text-[34px] font-extrabold tracking-wide">MO_</p>
          <div>
            <p className="text-[24px] text-azul-claro">
              {ROTULO_TIPO[p.tipo]} · {p.categoria}
            </p>
            <p className="mt-3 font-display text-[88px] leading-[0.9] font-extrabold uppercase [font-stretch:62%]">
              {p.nome}
            </p>
          </div>
        </div>
        <div
          className="absolute overflow-hidden rounded-[20px]"
          style={{ right: 56, top: 99, width: CAPA_W * 0.45, height: CAPA_H * 0.45 }}
        >
          <div style={{ transform: 'scale(0.45)', transformOrigin: 'top left' }}>
            <CapaComposta projeto={p} espelhar={espelhar(p)} />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div data-capa-pronta className={CAMADA} style={{ width: CAPA_W, height: CAPA_H }}>
      <CapaComposta projeto={p} espelhar={espelhar(p)} />
    </div>
  )
}
