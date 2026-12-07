import { NaoEncontrada } from '~/components/shell/NaoEncontrada'
import { seoTextos } from '~/content/copy'
import { seo } from '~/lib/seo'

export const meta = () => seo({ title: seoTextos.naoEncontrada, noindex: true })

export default function NotFound() {
  return <NaoEncontrada />
}
