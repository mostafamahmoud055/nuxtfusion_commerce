import { defineStore } from 'pinia'
import {
  paymentGateways as gatewaysData,
  paymentTransactions as transactionsData,
  shippingMethods as methodsData,
  shippingZones as zonesData,
} from '~/data/ops'

export const useOpsStore = defineStore('ops', () => {
  const gateways = ref(gatewaysData.map((g) => ({ ...g })))
  const transactions = ref(transactionsData.map((t) => ({ ...t })))
  const shippingMethods = ref(methodsData.map((m) => ({ ...m })))
  const shippingZones = ref(zonesData.map((z) => ({ ...z })))

  const paymentSummary = computed(() => {
    const captured = transactions.value.filter((t) => t.status === 'captured')
    const refunded = transactions.value.filter((t) => t.status === 'refunded')
    return {
      gatewaysActive: gateways.value.filter((g) => g.active).length,
      capturedAmount: captured.reduce((sum, t) => sum + t.amount, 0),
      pendingCount: transactions.value.filter((t) => t.status === 'pending').length,
      refundedAmount: refunded.reduce((sum, t) => sum + t.amount, 0),
    }
  })

  function toggleGateway(id) {
    const row = gateways.value.find((g) => g.id === id)
    if (!row) return null
    row.active = !row.active
    return row
  }

  function toggleShippingMethod(id) {
    const row = shippingMethods.value.find((m) => m.id === id)
    if (!row) return null
    row.active = !row.active
    return row
  }

  function updateShippingRate(id, rate) {
    const row = shippingMethods.value.find((m) => m.id === id)
    if (!row) return null
    row.rate = Math.max(0, Number(rate) || 0)
    return row
  }

  return {
    gateways,
    transactions,
    shippingMethods,
    shippingZones,
    paymentSummary,
    toggleGateway,
    toggleShippingMethod,
    updateShippingRate,
  }
})
