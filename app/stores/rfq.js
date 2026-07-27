import { defineStore } from 'pinia'
import { RFQ_STATUSES, rfqs as rfqsData } from '~/data/rfq'
import { useAuthStore } from '~/stores/auth'
import { useCatalogStore } from '~/stores/catalog'

export const useRfqStore = defineStore('rfq', () => {
  const items = ref(rfqsData.map((r) => ({
    ...r,
    items: r.items.map((i) => ({ ...i })),
  })))

  const byCustomer = computed(() => {
    const auth = useAuthStore()
    if (!auth.user) return []
    return items.value.filter((r) => r.customerId === auth.user.id || r.email === auth.user.email)
  })

  const pendingCount = computed(() =>
    items.value.filter((r) => r.status === 'pending').length,
  )

  function getById(id) {
    return items.value.find((r) => r.id === id) ?? null
  }

  function create({ productLines = [], notes = '' } = {}) {
    const auth = useAuthStore()
    const catalog = useCatalogStore()

    if (!productLines.length) {
      return { ok: false, message: 'Add at least one product line' }
    }

    const now = new Date().toISOString()
    const seq = 5000 + items.value.length + 1

    const lines = productLines.map((line) => {
      const product = catalog.getById(line.productId)
      return {
        productId: line.productId,
        name: product?.name ?? { en: line.productId, ar: line.productId },
        sku: product?.sku ?? '',
        qty: Math.max(1, Number(line.qty) || 1),
        targetPrice: line.targetPrice != null ? Number(line.targetPrice) : null,
        quotedPrice: null,
      }
    })

    const rfq = {
      id: `rfq-${Date.now()}`,
      number: `RFQ-${seq}`,
      customerId: auth.user?.id ?? 'guest',
      customerName: auth.user?.name ?? 'Guest',
      company: auth.user?.company ?? null,
      email: auth.user?.email ?? '',
      status: 'pending',
      notes: notes || '',
      items: lines,
      createdAt: now,
      updatedAt: now,
    }

    items.value = [rfq, ...items.value]
    return { ok: true, rfq }
  }

  function updateStatus(id, status, extras = {}) {
    if (!RFQ_STATUSES.includes(status)) {
      return { ok: false, message: 'Invalid status' }
    }

    const rfq = getById(id)
    if (!rfq) return { ok: false, message: 'RFQ not found' }

    rfq.status = status
    rfq.updatedAt = new Date().toISOString()

    if (extras.notes != null) rfq.notes = extras.notes
    if (Array.isArray(extras.items)) {
      rfq.items = extras.items.map((i) => ({ ...i }))
    }

    return { ok: true, rfq }
  }

  function setQuotedPrices(id, quotes = []) {
    const rfq = getById(id)
    if (!rfq) return { ok: false, message: 'RFQ not found' }

    quotes.forEach(({ productId, quotedPrice }) => {
      const line = rfq.items.find((i) => i.productId === productId)
      if (line) line.quotedPrice = Number(quotedPrice)
    })

    rfq.status = 'quoted'
    rfq.updatedAt = new Date().toISOString()
    return { ok: true, rfq }
  }

  function deleteRfq(id) {
    const rfq = getById(id)
    if (!rfq) return false
    if (!['pending', 'rejected', 'cancelled'].includes(rfq.status)) return false
    const before = items.value.length
    items.value = items.value.filter((r) => r.id !== id)
    return items.value.length < before
  }

  return {
    items,
    byCustomer,
    pendingCount,
    statuses: RFQ_STATUSES,
    getById,
    create,
    updateStatus,
    setQuotedPrices,
    deleteRfq,
  }
})
