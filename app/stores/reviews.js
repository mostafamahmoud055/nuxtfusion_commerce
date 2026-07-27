import { defineStore } from 'pinia'
import { reviews as reviewsData } from '~/data/reviews'

export const useReviewsStore = defineStore('reviews', () => {
  const items = ref(reviewsData.map((r) => ({ ...r })))

  function byProduct(productId) {
    return items.value
      .filter((r) => r.productId === productId)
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

  return {
    items,
    byProduct,
    averageFor,
    add,
    markHelpful,
  }
})
