export type Prices = {
  bitcoin?: { usd: number }
  ethereum?: { usd: number }
  solana?: { usd: number }
}

export async function fetchCryptoPrices(): Promise<Prices> {
  const response = await fetch(
    'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd',
  )

  if (!response.ok) {
    throw new Error(`La consulta falló: ${response.status}`)
  }

  return (await response.json()) as Prices
}