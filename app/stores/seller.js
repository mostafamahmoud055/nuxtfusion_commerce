import { defineStore } from 'pinia'
import {
  sellerOrders as ordersData,
  sellerProducts as productsData,
  sellerWithdrawals as withdrawalsData,
} from '~/data/seller'

export const useSellerStore = defineStore('seller', () => {
  const products = ref(productsData.map((p) => ({ ...p })))
  const orders = ref(ordersData.map((o) => ({ ...o })))
  const withdrawals = ref(withdrawalsData.map((w) => ({ ...w })))
  const availableBalance = ref(6200)

  const kpis = computed(() => {
    const gmv = orders.value.reduce((sum, o) => sum + (o.total || 0), 0)
    const lowStock = products.value.filter((p) => p.stock > 0 && p.stock < 10).length
    const outOfStock = products.value.filter((p) => p.stock <= 0).length
    return {
      gmv,
      ordersCount: orders.value.length,
      productsCount: products.value.length,
      lowStock,
      outOfStock,
      availableBalance: availableBalance.value,
    }
  })

  function updateStock(id, stock) {
    const product = products.value.find((p) => p.id === id)
    if (!product) return null
    product.stock = Math.max(0, Number(stock) || 0)
    if (product.stock === 0) product.status = 'out_of_stock'
    else if (product.stock < 10) product.status = 'low_stock'
    else product.status = 'active'
    return product
  }

  function requestWithdrawal(amount) {
    const value = Number(amount) || 0
    if (value <= 0 || value > availableBalance.value) {
      return { ok: false, message: 'Invalid amount' }
    }
    availableBalance.value -= value
    const row = {
      id: `wd-${Date.now()}`,
      amount: value,
      method: 'Bank transfer',
      status: 'pending',
      requestedAt: new Date().toISOString(),
    }
    withdrawals.value = [row, ...withdrawals.value]
    return { ok: true, withdrawal: row }
  }

  function updateOrderStatus(id, status) {
    const order = orders.value.find((o) => o.id === id)
    if (!order) return null
    order.status = status
    return order
  }

  return {
    products,
    orders,
    withdrawals,
    availableBalance,
    kpis,
    updateStock,
    requestWithdrawal,
    updateOrderStatus,
  }
})
