export const CURRENCY_STORAGE_KEY = 'nextfusion-currency'

export const CURRENCY_COOKIE_OPTIONS = {
  default: () => 'EGP',
  maxAge: 60 * 60 * 24 * 365,
  sameSite: 'lax',
  path: '/',
}

/** Product catalog amounts are stored in EGP. */
export const CURRENCIES = [
  { code: 'EGP', label: 'EGP', symbol: 'E£', rateFromEgp: 1 },
  { code: 'USD', label: 'USD', symbol: '$', rateFromEgp: 0.021 },
  { code: 'EUR', label: 'EUR', symbol: '€', rateFromEgp: 0.019 },
  { code: 'SAR', label: 'SAR', symbol: '﷼', rateFromEgp: 0.078 },
]

export function resolveCurrencyCode(code) {
  const found = CURRENCIES.find((c) => c.code === code)
  return found?.code || 'EGP'
}

export function getCurrencyMeta(code) {
  return CURRENCIES.find((c) => c.code === code) || CURRENCIES[0]
}

export function convertFromEgp(amountEgp, currencyCode = 'EGP') {
  const meta = getCurrencyMeta(currencyCode)
  const value = Number(amountEgp) || 0
  return Math.round(value * meta.rateFromEgp * 100) / 100
}
