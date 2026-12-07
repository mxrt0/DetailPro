import type { PackageId, ServiceId } from '../types'

export const currency = 'EUR'

export const servicePrices: Record<ServiceId, number> = {
  exterior: 60,
  interior: 90,
  polishing: 250,
  ceramic: 450,
  leather: 70,
  full: 380,
}

export const packagePrices: Record<PackageId, number> = {
  basic: 120,
  complete: 290,
  premium: 690,
}
