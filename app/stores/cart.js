import { defineStore } from 'pinia'
import { useAuthStore } from '~/stores/auth'
import { useCatalogStore } from '~/stores/catalog'
import { useAdminStore } from '~/stores/admin'
import { useLoyaltyStore } from '~/stores/loyalty'
import { getDiscountByCode } from '~/data/pricing'
import { calculateRuleDiscount, evaluateCoupon } from '~/utils/discountEngine'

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
  const admin = () => useAdminStore()
  const loyalty = () => useLoyaltyStore()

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

  const discountBreakdown = computed(() => {
    if (!appliedDiscount.value) {
      return { amount: 0, freeShipping: false }
    }
    return calculateRuleDiscount(appliedDiscount.value, lineItems.value, subtotal.value)
  })

  const couponDiscount = computed(() => discountBreakdown.value.amount || 0)

  const loyaltyDiscount = computed(() => {
    const value = loyalty().activeRedeemValue || 0
    return Math.min(value, Math.max(0, subtotal.value - couponDiscount.value))
  })

  const discount = computed(() =>
    Math.round((couponDiscount.value + loyaltyDiscount.value) * 100) / 100,
  )

  const taxableAmount = computed(() => Math.max(0, subtotal.value - discount.value))

  const tax = computed(() => Math.round(taxableAmount.value * TAX_RATE * 100) / 100)

  const shipping = computed(() => {
    if (discountBreakdown.value.freeShipping) return 0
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

  const wholesaleProfile = computed(() => {
    const user = auth().user
    if (!user || user.role !== 'wholesale') return null
    const customer = admin().getCustomerById?.(user.id)
    return {
      moq: Number(customer?.moq ?? user.moq ?? 10),
      minOrderAmount: Number(customer?.minOrderAmount ?? user.minOrderAmount ?? 5000),
      paymentTerms: customer?.paymentTerms || user.paymentTerms || 'Net 30',
    }
  })

  const orderConstraints = computed(() => {
    const issues = []
    const profile = wholesaleProfile.value

    if (profile && items.value.length) {
      if (itemCount.value < profile.moq) {
        issues.push({
          code: 'moq',
          messageKey: 'cart.moqError',
          required: profile.moq,
          current: itemCount.value,
        })
      }
      if (subtotal.value < profile.minOrderAmount) {
        issues.push({
          code: 'min_order',
          messageKey: 'cart.minOrderError',
          required: profile.minOrderAmount,
          current: subtotal.value,
        })
      }
    }

    // Per-line wholesale tier MOQ hint: first tier minQty when qty below it
    if (auth().isWholesale) {
      lineItems.value.forEach((line) => {
        const firstTier = Array.isArray(line.product?.tierPricing)
          ? [...line.product.tierPricing].sort((a, b) => a.minQty - b.minQty)
          : []
        const minTier = firstTier[0]?.minQty
        if (minTier && line.qty < minTier) {
          issues.push({
            code: 'line_moq',
            productId: line.productId,
            messageKey: 'cart.lineMoqHint',
            required: minTier,
            current: line.qty,
            productName: line.product?.name,
          })
        }
      })
    }

    return {
      ok: !issues.some((i) => i.code === 'moq' || i.code === 'min_order'),
      issues,
      profile,
    }
  })

  const canCheckout = computed(() => items.value.length > 0 && orderConstraints.value.ok)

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

    // Re-validate coupon after qty changes
    if (couponCode.value) {
      applyCoupon(couponCode.value, { silent: true })
    }
  }

  function clear() {
    items.value = []
    couponCode.value = ''
    appliedDiscount.value = null
    loyalty().setRedeemEnabled(false)
  }

  function applyCoupon(code, { silent = false } = {}) {
    const normalized = String(code || '').trim().toUpperCase()
    couponCode.value = normalized

    if (!normalized) {
      appliedDiscount.value = null
      return { ok: false, message: 'Enter a coupon code' }
    }

    const rule = getDiscountByCode(normalized)
    const channel = auth().isWholesale ? 'wholesale' : 'retail'

    if (!rule) {
      // Keep legacy SAVE10 fallback if data somehow missing
      if (normalized === 'SAVE10') {
        appliedDiscount.value = {
          id: 'disc-save10',
          code: 'SAVE10',
          type: 'percent',
          value: 10,
          channels: ['retail'],
          active: true,
          name: { en: 'Save 10%', ar: 'وفر 10٪' },
          category: 'coupon',
        }
        return { ok: true, message: silent ? '' : 'Coupon SAVE10 applied' }
      }
      appliedDiscount.value = null
      return { ok: false, message: 'Invalid or inactive coupon' }
    }

    const evaluation = evaluateCoupon(rule, lineItems.value, subtotal.value, channel)
    if (!evaluation.ok && !auth().isAdmin) {
      appliedDiscount.value = null
      return evaluation
    }

    appliedDiscount.value = { ...rule }
    return {
      ok: true,
      message: silent ? '' : evaluation.message || `Coupon ${rule.code} applied`,
    }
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
    couponDiscount,
    loyaltyDiscount,
    tax,
    shipping,
    total,
    itemCount,
    orderConstraints,
    canCheckout,
    wholesaleProfile,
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
