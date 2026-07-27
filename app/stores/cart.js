import { defineStore } from 'pinia'
import { useAuthStore } from '~/stores/auth'
import { useCatalogStore } from '~/stores/catalog'
import { getDiscountByCode } from '~/data/pricing'

const TAX_RATE = 0.14
const DEFAULT_SHIPPING = 50
const FREE_SHIPPING_THRESHOLD = 2000

/**
 * Resolve unit price for retail vs wholesale (with quantity tiers).
 */
export function resolveUnitPrice(product, qty = 1, authStore = null) {
  if (!product) return 0

  const auth = authStore || useAuthStore()
  const quantity = Math.max(1, Number(qty) || 1)
  const isWholesale = auth?.isWholesale || auth?.user?.role === 'wholesale'

  if (!isWholesale) {
    return Number(product.retailPrice) || 0
  }

  let price = Number(product.wholesalePrice ?? product.retailPrice) || 0
  const tiers = Array.isArray(product.tierPricing) ? [...product.tierPricing] : []

  tiers
    .sort((a, b) => Number(a.minQty) - Number(b.minQty))
    .forEach((tier) => {
      if (quantity >= Number(tier.minQty)) {
        price = Number(tier.price)
      }
    })

  return price
}

export const useCartStore = defineStore('cart', () => {
  const items = ref([])
  const couponCode = ref('')
  const appliedDiscount = ref(null)

  const catalog = () => useCatalogStore()
  const auth = () => useAuthStore()

  const lineItems = computed(() => {
    return items.value.map((item) => {
      const product = catalog().getById(item.productId)
      const unitPrice = item.unitPrice ?? resolveUnitPrice(product, item.qty, auth())
      return {
        ...item,
        product,
        unitPrice,
        lineTotal: unitPrice * item.qty,
      }
    })
  })

  const subtotal = computed(() =>
    lineItems.value.reduce((sum, item) => sum + item.lineTotal, 0),
  )

  const discount = computed(() => {
    if (!appliedDiscount.value) return 0

    const rule = appliedDiscount.value
    const base = subtotal.value

    if (rule.type === 'percent') {
      return Math.round(base * (Number(rule.value) / 100) * 100) / 100
    }
    if (rule.type === 'fixed') {
      return Math.min(base, Number(rule.value) || 0)
    }
    if (rule.type === 'shipping') {
      return 0
    }
    return 0
  })

  const taxableAmount = computed(() => Math.max(0, subtotal.value - discount.value))

  const tax = computed(() => Math.round(taxableAmount.value * TAX_RATE * 100) / 100)

  const shipping = computed(() => {
    if (appliedDiscount.value?.type === 'shipping') return 0
    if (subtotal.value >= FREE_SHIPPING_THRESHOLD) return 0
    if (subtotal.value <= 0) return 0
    return DEFAULT_SHIPPING
  })

  const total = computed(() =>
    Math.round((taxableAmount.value + tax.value + shipping.value) * 100) / 100,
  )

  const itemCount = computed(() =>
    items.value.reduce((sum, item) => sum + item.qty, 0),
  )

  function refreshUnitPrices() {
    items.value = items.value.map((item) => {
      const product = catalog().getById(item.productId)
      return {
        ...item,
        unitPrice: resolveUnitPrice(product, item.qty, auth()),
      }
    })
  }

  function addItem(productId, qty = 1) {
    const product = catalog().getById(productId)
    if (!product) return null

    const quantity = Math.max(1, Number(qty) || 1)
    const existing = items.value.find((item) => item.productId === productId)

    if (existing) {
      existing.qty += quantity
      existing.unitPrice = resolveUnitPrice(product, existing.qty, auth())
    } else {
      items.value.push({
        productId,
        qty: quantity,
        unitPrice: resolveUnitPrice(product, quantity, auth()),
      })
    }

    return items.value.find((item) => item.productId === productId)
  }

  function removeItem(productId) {
    items.value = items.value.filter((item) => item.productId !== productId)
  }

  function updateQty(productId, qty) {
    const quantity = Math.max(0, Number(qty) || 0)
    if (quantity <= 0) {
      removeItem(productId)
      return
    }

    const item = items.value.find((i) => i.productId === productId)
    if (!item) return

    const product = catalog().getById(productId)
    item.qty = quantity
    item.unitPrice = resolveUnitPrice(product, quantity, auth())
  }

  function clear() {
    items.value = []
    couponCode.value = ''
    appliedDiscount.value = null
  }

  function applyCoupon(code) {
    const normalized = String(code || '').trim().toUpperCase()
    couponCode.value = normalized

    if (!normalized) {
      appliedDiscount.value = null
      return { ok: false, message: 'Enter a coupon code' }
    }

    // Built-in mock: SAVE10 = 10%
    if (normalized === 'SAVE10') {
      appliedDiscount.value = {
        id: 'disc-save10',
        code: 'SAVE10',
        type: 'percent',
        value: 10,
        name: { en: 'Save 10%', ar: 'وفر 10٪' },
      }
      return { ok: true, message: 'Coupon SAVE10 applied' }
    }

    const rule = getDiscountByCode(normalized)
    if (!rule || !rule.active) {
      appliedDiscount.value = null
      return { ok: false, message: 'Invalid or inactive coupon' }
    }

    const channel = auth().isWholesale ? 'wholesale' : 'retail'
    if (!rule.channels.includes(channel) && !auth().isAdmin) {
      appliedDiscount.value = null
      return { ok: false, message: 'Coupon not valid for your account type' }
    }

    if (rule.minSubtotal && subtotal.value < rule.minSubtotal) {
      appliedDiscount.value = null
      return { ok: false, message: `Minimum subtotal is ${rule.minSubtotal}` }
    }

    appliedDiscount.value = { ...rule }
    return { ok: true, message: `Coupon ${rule.code} applied` }
  }

  function removeCoupon() {
    couponCode.value = ''
    appliedDiscount.value = null
  }

  return {
    items,
    couponCode,
    appliedDiscount,
    lineItems,
    subtotal,
    discount,
    tax,
    shipping,
    total,
    itemCount,
    addItem,
    removeItem,
    updateQty,
    clear,
    applyCoupon,
    removeCoupon,
    refreshUnitPrices,
    resolveUnitPrice,
  }
})
