export function formatPrice(price: number | undefined): string {
  return price !== undefined
    ? new Intl.NumberFormat('es-ES', {
        style: 'currency',
        currency: 'USD',
      }).format(price)
    : 'No disponible'
}