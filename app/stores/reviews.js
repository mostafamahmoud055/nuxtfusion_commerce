import { defineStore } from 'pinia'
import { reviews as reviewsData } from '~/data/reviews'

export const useReviewsStore = defineStore('reviews', () => {
  const items = ref(
    reviewsData.map((r) => ({
      ...r,
      status: r.status || 'approved',
    })),
  )

  const pendingCount = computed(() =>
    items.value.filter((r) => r.status === 'pending').length,
  )

  function byProduct(productId) {
    return items.value
      .filter((r) => r.productId === productId && r.status === 'approved')
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  }

  function averageFor(productId) {
    const list = byProduct(productId)
    if (!list.length) return 0
    const sum = list.reduce((acc, r) => acc + (r.rating || 0), 0)
    return Math.round((sum / list.length) * 10) / 10
  }

  function add({ productId, author, rating, title, body }) {
    if (!productId || !rating) {
      return { ok: false, message: 'Missing fields' }
    }

    const review = {
      id: `rev-${Date.now()}`,
      productId,
      author: author || 'Guest',
      rating: Math.min(5, Math.max(1, Number(rating) || 1)),
      title: typeof title === 'string' ? { en: title, ar: title } : title,
      body: typeof body === 'string' ? { en: body, ar: body } : body,
      verified: false,
      helpful: 0,
      status: 'pending',
      createdAt: new Date().toISOString(),
    }

    items.value = [review, ...items.value]
    return { ok: true, review }
  }

  function markHelpful(id) {
    const review = items.value.find((r) => r.id === id)
    if (!review) return null
    review.helpful = (review.helpful || 0) + 1
    return review
  }

  function getById(id) {
    return items.value.find((r) => r.id === id) ?? null
  }

  function setStatus(id, status) {
    const review = getById(id)
    if (!review) return null
    if (!['pending', 'approved', 'rejected'].includes(status)) return null
    review.status = status
    return review
  }

  function upsertReview(payload = {}) {
    const id = payload.id || `rev-${Date.now()}`
    const existing = getById(id)
    const next = {
      id,
      productId: payload.productId || existing?.productId || '',
      author: payload.author || existing?.author || 'Guest',
      rating: Math.min(5, Math.max(1, Number(payload.rating ?? existing?.rating ?? 5))),
      title: typeof payload.title === 'string'
        ? { en: payload.title, ar: payload.title }
        : (payload.title || existing?.title || { en: '', ar: '' }),
      body: typeof payload.body === 'string'
        ? { en: payload.body, ar: payload.body }
        : (payload.body || existing?.body || { en: '', ar: '' }),
      verified: Boolean(payload.verified ?? existing?.verified ?? false),
      helpful: existing?.helpful ?? 0,
      status: payload.status || existing?.status || 'pending',
      createdAt: existing?.createdAt || new Date().toISOString(),
    }
    const index = items.value.findIndex((r) => r.id === id)
    if (index === -1) items.value = [next, ...items.value]
    else items.value[index] = { ...items.value[index], ...next }
    return next
  }

  function deleteReview(id) {
    const before = items.value.length
    items.value = items.value.filter((r) => r.id !== id)
    return items.value.length < before
  }

  return {
    items,
    pendingCount,
    byProduct,
    averageFor,
    add,
    markHelpful,
    getById,
    setStatus,
    upsertReview,
    deleteReview,
  }
})
