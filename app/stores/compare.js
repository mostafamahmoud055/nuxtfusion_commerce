import { defineStore } from 'pinia'
import { useCatalogStore } from '~/stores/catalog'

const MAX_COMPARE = 4

export const useCompareStore = defineStore('compare', () => {
  const ids = ref([])

  const products = computed(() => {
    const catalog = useCatalogStore()
    return ids.value
      .map((id) => catalog.getById(id))
      .filter(Boolean)
  })

  const count = computed(() => ids.value.length)
  const isFull = computed(() => ids.value.length >= MAX_COMPARE)

  function has(productId) {
    return ids.value.includes(productId)
  }

  function toggle(productId) {
    if (!productId) return { ok: false, added: false }

    if (has(productId)) {
      ids.value = ids.value.filter((id) => id !== productId)
      return { ok: true, added: false }
    }

    if (ids.value.length >= MAX_COMPARE) {
      return { ok: false, added: false, message: `Compare list is limited to ${MAX_COMPARE} products` }
    }

    ids.value = [...ids.value, productId]
    return { ok: true, added: true }
  }

  function add(productId) {
    return toggle(productId)
  }

  function remove(productId) {
    ids.value = ids.value.filter((id) => id !== productId)
  }

  function clear() {
    ids.value = []
  }

  return {
    ids,
    products,
    count,
    isFull,
    max: MAX_COMPARE,
    has,
    toggle,
    add,
    remove,
    clear,
  }
})
