export function useMoney() {
  const { locale } = useAppLocale()
  const currency = useCurrencyStore()

  function format(amountEgp) {
    return currency.format(amountEgp, locale.value)
  }

  return {
    currency,
    code: computed(() => currency.code),
    format,
  }
}
