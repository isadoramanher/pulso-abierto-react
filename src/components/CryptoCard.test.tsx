import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import { CryptoCard } from './CryptoCard'

const crypto = { id: 'bitcoin', name: 'Bitcoin', price: 100000 }

describe('CryptoCard favoritos', () => {
  it('marca una criptomoneda como favorita', async () => {
    const onToggleFavorite = vi.fn()

    render(
      <MemoryRouter>
        <ul>
          <CryptoCard
            crypto={crypto}
            isFavorite={false}
            onToggleFavorite={onToggleFavorite}
          />
        </ul>
      </MemoryRouter>,
    )

    await userEvent.click(
      screen.getByRole('button', { name: 'Añadir a favoritos' }),
    )

    expect(onToggleFavorite).toHaveBeenCalledWith('bitcoin')
  })

  it('muestra el estado de favorita', () => {
    render(
      <MemoryRouter>
        <ul>
          <CryptoCard
            crypto={crypto}
            isFavorite={true}
            onToggleFavorite={vi.fn()}
          />
        </ul>
      </MemoryRouter>,
    )

    expect(
      screen.getByRole('button', { name: 'Quitar de favoritos' }),
    ).toBeInTheDocument()
  })
})