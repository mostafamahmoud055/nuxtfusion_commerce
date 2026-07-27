import { defineStore } from 'pinia'
import { customers as customersData } from '~/data/customers'
import { discountRules as discountRulesData, priceLists as priceListsData } from '~/data/pricing'
import { orders as ordersSeed } from '~/data/orders'
import { rfqs as rfqsSeed } from '~/data/rfq'
import { products } from '~/data/products'

export const useAdminStore = defineStore('admin', () => {
  const customers = ref(customersData.map((c) => ({ ...c })))
  const priceLists = ref(priceListsData.map((p) => ({ ...p })))
  const discountRules = ref(discountRulesData.map((d) => ({ ...d })))

  const kpis = computed(() => {
    const retailOrders = ordersSeed.filter((o) => o.channel === 'retail')
    const wholesaleOrders = ordersSeed.filter((o) => o.channel === 'wholesale')
    const revenue = ordersSeed.reduce((sum, o) => sum + (o.total || 0), 0)
    const pendingRfqs = rfqsSeed.filter((r) => r.status === 'pending').length
    const lowStock = products.filter((p) => p.stock < 100).length

    return {
      totalRevenue: Math.round(revenue * 100) / 100,
      ordersCount: ordersSeed.length,
      retailOrdersCount: retailOrders.length,
      wholesaleOrdersCount: wholesaleOrders.length,
      customersCount: customers.value.length,
      wholesaleCustomersCount: customers.value.filter((c) => c.role === 'wholesale').length,
      productsCount: products.length,
      lowStockCount: lowStock,
      pendingRfqs,
      averageOrderValue: ordersSeed.length
        ? Math.round((revenue / ordersSeed.length) * 100) / 100
        : 0,
    }
  })

  function getCustomerById(id) {
    return customers.value.find((c) => c.id === id) ?? null
  }

  function getCustomersByRole(role) {
    return customers.value.filter((c) => c.role === role)
  }

  function searchCustomers(query = '') {
    const q = String(query).trim().toLowerCase()
    if (!q) return [...customers.value]

    return customers.value.filter((c) => {
      const haystack = [c.name, c.email, c.company, c.city, c.role]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
      return haystack.includes(q)
    })
  }

  function getPriceListById(id) {
    return priceLists.value.find((p) => p.id === id) ?? null
  }

  function togglePriceList(id) {
    const list = getPriceListById(id)
    if (!list) return null
    list.active = !list.active
    return list
  }

  function getDiscountById(id) {
    return discountRules.value.find((d) => d.id === id) ?? null
  }

  function toggleDiscountRule(id) {
    const rule = getDiscountById(id)
    if (!rule) return null
    rule.active = !rule.active
    return rule
  }

  function upsertDiscountRule(rule) {
    const index = discountRules.value.findIndex((d) => d.id === rule.id)
    if (index === -1) {
      discountRules.value = [{ ...rule }, ...discountRules.value]
    } else {
      discountRules.value[index] = { ...discountRules.value[index], ...rule }
    }
    return rule
  }

  return {
    kpis,
    customers,
    priceLists,
    discountRules,
    getCustomerById,
    getCustomersByRole,
    searchCustomers,
    getPriceListById,
    togglePriceList,
    getDiscountById,
    toggleDiscountRule,
    upsertDiscountRule,
  }
})
