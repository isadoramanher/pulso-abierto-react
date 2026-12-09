import type { Crypto } from '../types'
import { CryptoCard } from './CryptoCard'

type CryptoListProps = {
  cryptos: Crypto[]
  favorites: Set<string>
  onToggleFavorite: (id: string) => void
}

export function CryptoList({
  cryptos,
  favorites,
  onToggleFavorite,
}: CryptoListProps) {
  return (
    <ul>
      {cryptos.map((crypto) => (
        <CryptoCard
          key={crypto.id}
          crypto={crypto}
          isFavorite={favorites.has(crypto.id)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </ul>
  )
}