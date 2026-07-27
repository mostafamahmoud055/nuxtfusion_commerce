import { defineStore } from 'pinia'
import { customers as customersData } from '~/data/customers'
import { discountRules as discountRulesData, priceLists as priceListsData } from '~/data/pricing'
import { orders as ordersSeed } from '~/data/orders'
import { rfqs as rfqsSeed } from '~/data/rfq'
import { products } from '~/data/products'
import {
  wholesaleApprovals as approvalsData,
  wholesaleContracts as contractsData,
} from '~/data/wholesale'

export const useAdminStore = defineStore('admin', () => {
  const customers = ref(customersData.map((c) => ({ ...c })))
  const priceLists = ref(priceListsData.map((p) => ({ ...p })))
  const discountRules = ref(discountRulesData.map((d) => ({ ...d })))
  const wholesaleContracts = ref(contractsData.map((c) => ({ ...c })))
  const wholesaleApprovals = ref(approvalsData.map((a) => ({ ...a })))

  const kpis = computed(() => {
    const retailOrders = ordersSeed.filter((o) => o.channel === 'retail')
    const wholesaleOrders = ordersSeed.filter((o) => o.channel === 'wholesale')
    const revenue = ordersSeed.reduce((sum, o) => sum + (o.total || 0), 0)
    const pendingRfqs = rfqsSeed.filter((r) => r.status === 'pending').length
    const lowStock = products.filter((p) => p.stock < 100).length
    const pendingWholesale = customers.value.filter(
      (c) => c.role === 'wholesale' && c.approvalStatus === 'pending',
    ).length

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
      pendingWholesale,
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

  function approveWholesaleCustomer(id, extras = {}) {
    const customer = getCustomerById(id)
    if (!customer || customer.role !== 'wholesale') return null
    customer.approvalStatus = 'approved'
    customer.status = 'active'
    customer.creditLimit = extras.creditLimit ?? customer.creditLimit ?? 50000
    customer.availableCredit = extras.availableCredit ?? customer.creditLimit
    customer.paymentTerms = extras.paymentTerms ?? customer.paymentTerms ?? 'Net 30'
    customer.moq = extras.moq ?? customer.moq ?? 10
    customer.minOrderAmount = extras.minOrderAmount ?? customer.minOrderAmount ?? 5000
    customer.priceListId = extras.priceListId ?? customer.priceListId ?? 'pl-wholesale-standard'
    customer.accountManager = extras.accountManager ?? 'Admin User'
    return customer
  }

  function rejectWholesaleCustomer(id) {
    const customer = getCustomerById(id)
    if (!customer || customer.role !== 'wholesale') return null
    customer.approvalStatus = 'rejected'
    customer.status = 'rejected'
    return customer
  }

  function updateWholesaleCustomer(id, patch = {}) {
    const customer = getCustomerById(id)
    if (!customer || customer.role !== 'wholesale') return null
    Object.assign(customer, patch)
    return customer
  }

  function setApprovalStatus(id, status) {
    const row = wholesaleApprovals.value.find((a) => a.id === id)
    if (!row) return null
    row.status = status
    return row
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

  function discountsByCategory(category) {
    if (!category || category === 'all') return discountRules.value
    return discountRules.value.filter((d) => (d.category || 'coupon') === category)
  }

  return {
    kpis,
    customers,
    priceLists,
    discountRules,
    wholesaleContracts,
    wholesaleApprovals,
    getCustomerById,
    getCustomersByRole,
    searchCustomers,
    approveWholesaleCustomer,
    rejectWholesaleCustomer,
    updateWholesaleCustomer,
    setApprovalStatus,
    getPriceListById,
    togglePriceList,
    getDiscountById,
    toggleDiscountRule,
    upsertDiscountRule,
    discountsByCategory,
  }
})
