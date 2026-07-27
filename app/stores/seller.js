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

  function getProductById(id) {
    return products.value.find((p) => p.id === id) ?? null
  }

  function upsertProduct(payload = {}) {
    const id = payload.id || `sp-${Date.now()}`
    const existing = getProductById(id)
    const nameEn = payload.name?.en || payload.nameEn || existing?.name?.en || 'New seller product'
    const nameAr = payload.name?.ar || payload.nameAr || existing?.name?.ar || nameEn
    const stock = Math.max(0, Number(payload.stock ?? existing?.stock ?? 0))
    let status = payload.status || existing?.status || 'active'
    if (stock === 0) status = 'out_of_stock'
    else if (stock < 10) status = 'low_stock'
    else if (status === 'out_of_stock' || status === 'low_stock') status = 'active'

    const next = {
      id,
      name: { en: nameEn, ar: nameAr },
      sku: payload.sku || existing?.sku || `SL-${Date.now().toString().slice(-5)}`,
      price: Number(payload.price ?? existing?.price ?? 0),
      stock,
      status,
      sold: existing?.sold ?? 0,
    }

    const index = products.value.findIndex((p) => p.id === id)
    if (index === -1) products.value = [next, ...products.value]
    else products.value[index] = { ...products.value[index], ...next }
    return next
  }

  function deleteProduct(id) {
    const before = products.value.length
    products.value = products.value.filter((p) => p.id !== id)
    return products.value.length < before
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
    getProductById,
    upsertProduct,
    deleteProduct,
    requestWithdrawal,
    updateOrderStatus,
  }
})
