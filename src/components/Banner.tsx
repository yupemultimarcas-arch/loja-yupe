import { marca } from '@/data/marca'

/** Banner principal da loja, ocupando toda a largura do cartão. */
export function Banner() {
  if (!marca.bannerUrl) return null

  return (
    <img
      src={marca.bannerUrl}
      alt="YUPE STORE: sejam bem-vindos à loja de roupa masculina mais hype de Cajapió. Enviamos para todo o Brasil."
      className="surgir block h-auto w-full"
      decoding="async"
    />
  )
}
