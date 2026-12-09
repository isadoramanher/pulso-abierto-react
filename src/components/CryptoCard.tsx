import { Link } from 'react-router-dom'
import type { Crypto } from '../types'
import { formatPrice } from '../utils/formatPrice'

type CryptoCardProps = {
  crypto: Crypto
  isFavorite: boolean
  onToggleFavorite: (id: string) => void
}

export function CryptoCard({
  crypto,
  isFavorite,
  onToggleFavorite,
}: CryptoCardProps) {
  const priceText = formatPrice(crypto.price)

  return (
    <li>
      <strong>{crypto.name}</strong>: {priceText}{' '}
      <Link to={`/criptomonedas/${crypto.id}`}>Ver detalle</Link>{' '}
      <button
        type="button"
        aria-pressed={isFavorite}
        onClick={() => onToggleFavorite(crypto.id)}
      >
        {isFavorite ? 'Quitar de favoritos' : 'Añadir a favoritos'}
      </button>
    </li>
  )
}