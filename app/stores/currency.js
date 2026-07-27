import { defineStore } from 'pinia'
import {
  CURRENCIES,
  CURRENCY_COOKIE_OPTIONS,
  CURRENCY_STORAGE_KEY,
  convertFromEgp,
  getCurrencyMeta,
  resolveCurrencyCode,
} from '~/utils/currencyHelpers'
import { formatMoney } from '~/utils/formatMoney'

export const useCurrencyStore = defineStore('currency', () => {
  const currencyCookie = useCookie(CURRENCY_STORAGE_KEY, CURRENCY_COOKIE_OPTIONS)
  const code = ref(resolveCurrencyCode(currencyCookie.value))

  const meta = computed(() => getCurrencyMeta(code.value))
  const options = CURRENCIES

  function setCurrency(next) {
    const resolved = resolveCurrencyCode(next)
    code.value = resolved
    currencyCookie.value = resolved
  }

  function cycleCurrency() {
    const index = CURRENCIES.findIndex((c) => c.code === code.value)
    const next = CURRENCIES[(index + 1) % CURRENCIES.length]
    setCurrency(next.code)
  }

  function convert(amountEgp) {
    return convertFromEgp(amountEgp, code.value)
  }

  function format(amountEgp, locale = 'en') {
    return formatMoney(convert(amountEgp), code.value, locale)
  }

  return {
    code,
    meta,
    options,
    setCurrency,
    cycleCurrency,
    convert,
    format,
  }
})
