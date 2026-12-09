import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App'
import { fetchCryptoPrices } from './services/cryptoService'

vi.mock('./services/cryptoService', () => ({
  fetchCryptoPrices: vi.fn(),
}))

const mockFetch = vi.mocked(fetchCryptoPrices)

beforeEach(() => {
  vi.clearAllMocks()
  localStorage.clear()
})

describe('Pulso Abierto', () => {
  it('muestra los precios tras la carga', async () => {
    mockFetch.mockResolvedValue({
      bitcoin: { usd: 100000 },
      ethereum: { usd: 3000 },
      solana: { usd: 150 },
    })

    render(<App />)

    expect(await screen.findByText('Bitcoin')).toBeInTheDocument()
    expect(screen.getByText(/100\.000/)).toBeInTheDocument()
  })

  it('muestra error y permite reintentar', async () => {
    mockFetch
      .mockRejectedValueOnce(new Error('fallo'))
      .mockResolvedValue({
        bitcoin: { usd: 100000 },
        ethereum: { usd: 3000 },
        solana: { usd: 150 },
      })

    render(<App />)

    expect(
      await screen.findByText('No se pudieron cargar los precios. Inténtalo de nuevo.'),
    ).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: 'Reintentar' }))

    expect(await screen.findByText('Bitcoin')).toBeInTheDocument()
  })
})