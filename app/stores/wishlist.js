import { defineStore } from 'pinia'
import { useCatalogStore } from '~/stores/catalog'

export const useWishlistStore = defineStore('wishlist', () => {
  const ids = ref([])

  const products = computed(() => {
    const catalog = useCatalogStore()
    return ids.value
      .map((id) => catalog.getById(id))
      .filter(Boolean)
  })

  const count = computed(() => ids.value.length)

  function has(productId) {
    return ids.value.includes(productId)
  }

  function toggle(productId) {
    if (!productId) return false

    if (has(productId)) {
      ids.value = ids.value.filter((id) => id !== productId)
      return false
    }

    ids.value = [...ids.value, productId]
    return true
  }

  function add(productId) {
    if (!productId || has(productId)) return
    ids.value = [...ids.value, productId]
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
    has,
    toggle,
    add,
    remove,
    clear,
  }
})
