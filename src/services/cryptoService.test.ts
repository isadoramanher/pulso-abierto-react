import { afterEach, describe, expect, it, vi } from 'vitest'
import { fetchCryptoPrices } from './cryptoService'

afterEach(() => {
  vi.restoreAllMocks()
})

describe('fetchCryptoPrices', () => {
  it('devuelve los precios cuando la respuesta es exitosa', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          bitcoin: { usd: 100000 },
          ethereum: { usd: 3000 },
          solana: { usd: 150 },
        }),
      }),
    )

    const resultado = await fetchCryptoPrices()

    expect(resultado.bitcoin?.usd).toBe(100000)
    expect(resultado.ethereum?.usd).toBe(3000)
    expect(resultado.solana?.usd).toBe(150)
  })

  it('lanza un error cuando ok es false', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        status: 500,
        json: async () => ({}),
      }),
    )

    await expect(fetchCryptoPrices()).rejects.toThrow(
      'La consulta falló: 500',
    )
  })
})