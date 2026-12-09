import { useEffect, useState } from 'react'
import {
  BrowserRouter,
  Link,
  Route,
  Routes,
  useParams,
} from 'react-router-dom'
import { formatPrice } from './utils/formatPrice'
import { CryptoList } from './components/CryptoList'
import { OperationStatus } from './components/OperationStatus'
import { SearchControls, type SearchCriteria } from './components/SearchControls'
import { fetchCryptoPrices, type Prices } from './services/cryptoService'
import { useFavoritesStore } from './store/favoritesStore'
import type { Crypto } from './types'
import './App.css'

type HomePageProps = {
  cryptos: Crypto[]
  loading: boolean
  error: string
  favorites: Set<string>
  onRetry: () => void
  onToggleFavorite: (id: string) => void
  onSearch: (criteria: SearchCriteria) => void
}

function HomePage({
  cryptos,
  loading,
  error,
  favorites,
  onRetry,
  onToggleFavorite,
  onSearch,
}: HomePageProps) {
const [criteria, setCriteria] = useState<SearchCriteria | null>(null)

const activeCriteria = criteria

const visibleCryptos = !activeCriteria
  ? cryptos
  : [...cryptos]
      .filter((crypto) =>
        crypto.name.toLowerCase().includes(activeCriteria.query.toLowerCase()),
      )
      .sort((a, b) =>
        activeCriteria.sortBy === 'name'
          ? a.name.localeCompare(b.name)
          : (a.price ?? Infinity) - (b.price ?? Infinity),
      )
  function applySearch(newCriteria: SearchCriteria) {
    setCriteria(newCriteria)
    onSearch(newCriteria)
  }

  return (
    <>
      <h2>Precios actuales</h2>
      <SearchControls onApply={applySearch} />
      {loading && (
        <OperationStatus kind="loading" message="Cargando precios..." />
      )}
      {error && <OperationStatus kind="error" message={error} />}
      {error && (
        <button type="button" onClick={onRetry} disabled={loading}>
          Reintentar
        </button>
      )}
      {!loading && !error && (
        <section aria-live="polite">
          <p>Resultados: {visibleCryptos.length}</p>
          {visibleCryptos.length > 0 ? (
            <CryptoList
              cryptos={visibleCryptos}
              favorites={favorites}
              onToggleFavorite={onToggleFavorite}
            />
          ) : (
            <p>No hay criptomonedas que coincidan con la búsqueda.</p>
          )}
        </section>
      )}
    </>
  )
}

type CryptoDetailPageProps = {
  cryptos: Crypto[]
  loading: boolean
  error: string
  onRetry: () => void
}

function CryptoDetailPage({
  cryptos,
  loading,
  error,
  onRetry,
}: CryptoDetailPageProps) {
  const { id } = useParams()
  const crypto = cryptos.find((item) => item.id === id)

  const favoritos = useFavoritesStore((state) => state.favoritos)
  const toggleFavorito = useFavoritesStore((state) => state.toggleFavorito)

  if (!crypto) {
    return (
      <>
        <h2>Criptomoneda no encontrada</h2>
        <p>La dirección no corresponde a una criptomoneda disponible.</p>
        <Link to="/">Volver a los resultados</Link>
      </>
    )
  }

  if (loading) {
    return <OperationStatus kind="loading" message="Cargando detalle..." />
  }

  if (error) {
    return (
      <>
        <OperationStatus kind="error" message={error} />
        <button type="button" onClick={onRetry}>
          Reintentar
        </button>
      </>
    )
  }

  const priceText =
    crypto.price !== undefined
      ? new Intl.NumberFormat('es-ES', {
          style: 'currency',
          currency: 'USD',
        }).format(crypto.price)
      : 'No disponible'

  const esFavorita = favoritos.includes(crypto.id)

  return (
    <>
      <h2>{crypto.name}</h2>
      <p>Precio actual: {priceText}</p>
      <button type="button" onClick={() => toggleFavorito(crypto.id)}>
        {esFavorita ? 'Quitar de favoritos' : 'Agregar a favoritos'}
      </button>
      <p>Favoritos: {favoritos.length}</p>
      <Link to="/">Volver a los resultados</Link>
    </>
  )
}

function NotFoundPage() {
  return (
    <>
      <h2>Página no encontrada</h2>
      <p>La dirección que has escrito no existe.</p>
      <Link to="/">Ir a la página principal</Link>
    </>
  )
}

function AppContent() {
  const [prices, setPrices] = useState<Prices | null>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [attempt, setAttempt] = useState(0)

  const favoritosLista = useFavoritesStore((state) => state.favoritos)
  const toggleFavorito = useFavoritesStore((state) => state.toggleFavorito)
  const favorites = new Set(favoritosLista)

  useEffect(() => {
    let active = true

    async function loadPrices() {
      setLoading(true)
      setError('')

      try {
        const data: Prices = await fetchCryptoPrices()
        if (active) {
          setPrices(data)
        }
      } catch {
        if (active) {
          setError('No se pudieron cargar los precios. Inténtalo de nuevo.')
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    void loadPrices()

    return () => {
      active = false
    }
  }, [attempt])

  const cryptos: Crypto[] = [
    { id: 'bitcoin', name: 'Bitcoin', price: prices?.bitcoin?.usd },
    { id: 'ethereum', name: 'Ethereum', price: prices?.ethereum?.usd },
    { id: 'solana', name: 'Solana', price: prices?.solana?.usd },
  ]

  return (
    <div className="app">
      <header>
        <h1>
          <Link to="/">Pulso Abierto</Link>
        </h1>
        <p>Consulta el precio actual de algunas criptomonedas</p>
        <p>Favoritos: {favoritosLista.length}</p>
      </header>
      <main>
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                cryptos={cryptos}
                loading={loading}
                error={error}
                favorites={favorites}
                onRetry={() => setAttempt((previous) => previous + 1)}
                onToggleFavorite={toggleFavorito}
                onSearch={() => {}}
              />
            }
          />
          <Route
            path="/criptomonedas/:id"
            element={
              <CryptoDetailPage
                cryptos={cryptos}
                loading={loading}
                error={error}
                onRetry={() => setAttempt((previous) => previous + 1)}
              />
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <footer>
        <p>Precios consultados en CoinGecko.</p>
      </footer>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}

export default App