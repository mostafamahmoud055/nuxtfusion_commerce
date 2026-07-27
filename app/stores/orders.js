import { defineStore } from 'pinia'
import { orders as ordersData } from '~/data/orders'
import { useAuthStore } from '~/stores/auth'
import { useCartStore } from '~/stores/cart'
import { useCatalogStore } from '~/stores/catalog'
import { useLoyaltyStore } from '~/stores/loyalty'

export const useOrdersStore = defineStore('orders', () => {
  const orders = ref(ordersData.map((o) => ({ ...o, items: o.items.map((i) => ({ ...i })) })))

  const byCustomer = computed(() => {
    const auth = useAuthStore()
    if (!auth.user) return []
    return orders.value.filter((o) => o.customerId === auth.user.id || o.customerEmail === auth.user.email)
  })

  function getById(id) {
    return orders.value.find((o) => o.id === id) ?? null
  }

  function getByNumber(number) {
    return orders.value.find((o) => o.number === number) ?? null
  }

  function placeOrder({ paymentMethod = 'card', shippingAddress = null } = {}) {
    const cart = useCartStore()
    const auth = useAuthStore()
    const catalog = useCatalogStore()
    const loyalty = useLoyaltyStore()

    if (!cart.items.length) {
      return { ok: false, message: 'Cart is empty' }
    }

    if (!cart.canCheckout) {
      const issue = cart.orderConstraints.issues.find((i) => i.code === 'moq' || i.code === 'min_order')
      return {
        ok: false,
        message: issue?.code === 'moq'
          ? `Minimum order quantity is ${issue.required}`
          : `Minimum order amount is ${issue?.required}`,
      }
    }

    const channel = auth.isWholesale ? 'wholesale' : 'retail'
    const prefix = channel === 'wholesale' ? 'NF-W' : 'NF-R'
    const seq = 1000 + orders.value.length + 1
    const now = new Date().toISOString()

    const items = cart.lineItems.map((line) => {
      const product = line.product || catalog.getById(line.productId)
      return {
        productId: line.productId,
        name: product?.name ?? { en: line.productId, ar: line.productId },
        sku: product?.sku ?? '',
        qty: line.qty,
        unitPrice: line.unitPrice,
        lineTotal: line.lineTotal,
      }
    })

    const loyaltyRedeemed = loyalty.consumeRedeemedPoints()

    const order = {
      id: `ord-${Date.now()}`,
      number: `${prefix}-${seq}`,
      customerId: auth.user?.id ?? 'guest',
      customerName: auth.user?.name ?? 'Guest',
      customerEmail: auth.user?.email ?? '',
      company: auth.user?.company ?? null,
      channel,
      status: channel === 'wholesale' ? 'pending' : 'pending',
      paymentStatus: paymentMethod === 'cod' || paymentMethod === 'net30' ? 'pending' : 'paid',
      paymentMethod,
      currency: 'EGP',
      items,
      subtotal: cart.subtotal,
      discount: cart.discount,
      loyaltyRedeemed,
      tax: cart.tax,
      shipping: cart.shipping,
      total: cart.total,
      couponCode: cart.couponCode || null,
      shippingAddress: shippingAddress || {
        line1: 'Default Address',
        city: 'Cairo',
        country: 'EG',
      },
      createdAt: now,
      updatedAt: now,
    }

    orders.value = [order, ...orders.value]
    cart.clear()

    const earned = loyalty.earnFromOrder(order)

    return { ok: true, order, earnedPoints: earned }
  }

  function reorder(orderId) {
    const order = getById(orderId)
    if (!order) return { ok: false, message: 'Order not found' }

    const cart = useCartStore()
    order.items.forEach((item) => {
      cart.addItem(item.productId, item.qty)
    })

    return { ok: true, message: 'Items added to cart' }
  }

  function updateStatus(orderId, status) {
    const order = getById(orderId)
    if (!order) return null

    order.status = status
    order.updatedAt = new Date().toISOString()
    return order
  }

  function updateOrder(orderId, patch = {}) {
    const order = getById(orderId)
    if (!order) return null

    const allowed = [
      'status',
      'paymentStatus',
      'paymentMethod',
      'customerName',
      'customerEmail',
      'shipping',
      'discount',
      'notes',
    ]
    allowed.forEach((key) => {
      if (patch[key] !== undefined) order[key] = patch[key]
    })

    if (patch.shippingAddress) {
      order.shippingAddress = {
        ...(order.shippingAddress || {}),
        ...patch.shippingAddress,
      }
    }

    if (Array.isArray(patch.items)) {
      order.items = patch.items.map((i) => ({
        ...i,
        qty: Math.max(1, Number(i.qty) || 1),
        unitPrice: Number(i.unitPrice) || 0,
        lineTotal: Math.max(1, Number(i.qty) || 1) * (Number(i.unitPrice) || 0),
      }))
      order.subtotal = order.items.reduce((sum, i) => sum + i.lineTotal, 0)
    }

    const subtotal = Number(order.subtotal) || 0
    const discount = Number(order.discount) || 0
    const shipping = Number(order.shipping) || 0
    const tax = Math.round((Math.max(0, subtotal - discount) * 0.14) * 100) / 100
    order.tax = tax
    order.total = Math.round((Math.max(0, subtotal - discount) + shipping + tax) * 100) / 100
    order.updatedAt = new Date().toISOString()
    return order
  }

  function deleteOrder(orderId) {
    const order = getById(orderId)
    if (!order) return false
    if (!['cancelled', 'pending'].includes(order.status)) return false
    const before = orders.value.length
    orders.value = orders.value.filter((o) => o.id !== orderId)
    return orders.value.length < before
  }

  return {
    orders,
    byCustomer,
    getById,
    getByNumber,
    placeOrder,
    reorder,
    updateStatus,
    updateOrder,
    deleteOrder,
  }
})
