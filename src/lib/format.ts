import { currency } from '../config/prices'

const priceFormatter = new Intl.NumberFormat('bg-BG', {
  style: 'currency',
  currency,
  maximumFractionDigits: 0,
})

export function formatPrice(amount: number) {
  return priceFormatter.format(amount)
}
