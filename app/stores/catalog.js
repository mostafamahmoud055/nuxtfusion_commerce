import { defineStore } from 'pinia'
import {
  brands as brandsData,
  categories as categoriesData,
  getProductBySlug as getProductBySlugFromData,
  products as productsData,
} from '~/data/products'

export const useCatalogStore = defineStore('catalog', () => {
  const products = ref([...productsData])
  const categories = ref([...categoriesData])
  const brands = ref([...brandsData])

  const search = ref('')
  const filters = ref({
    categoryId: null,
    brandId: null,
    minPrice: null,
    maxPrice: null,
    featured: null,
    isNew: null,
    isFlash: null,
    inStock: null,
    tags: [],
  })
  const sort = ref('featured')
  const viewMode = ref('grid')

  const filteredProducts = computed(() => {
    let list = [...products.value]
    const q = search.value.trim().toLowerCase()

    if (q) {
      list = list.filter((p) => {
        const haystack = [
          p.sku,
          p.slug,
          p.name?.en,
          p.name?.ar,
          p.description?.en,
          p.description?.ar,
          ...(p.tags ?? []),
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase()
        return haystack.includes(q)
      })
    }

    const f = filters.value

    if (f.categoryId) {
      list = list.filter((p) => p.categoryId === f.categoryId)
    }
    if (f.brandId) {
      list = list.filter((p) => p.brandId === f.brandId)
    }
    if (f.minPrice != null && f.minPrice !== '') {
      list = list.filter((p) => p.retailPrice >= Number(f.minPrice))
    }
    if (f.maxPrice != null && f.maxPrice !== '') {
      list = list.filter((p) => p.retailPrice <= Number(f.maxPrice))
    }
    if (f.featured === true) {
      list = list.filter((p) => p.featured)
    }
    if (f.isNew === true) {
      list = list.filter((p) => p.isNew)
    }
    if (f.isFlash === true) {
      list = list.filter((p) => p.isFlash)
    }
    if (f.inStock === true) {
      list = list.filter((p) => p.stock > 0)
    }
    if (Array.isArray(f.tags) && f.tags.length) {
      list = list.filter((p) => f.tags.every((tag) => (p.tags ?? []).includes(tag)))
    }

    switch (sort.value) {
      case 'price-asc':
        list.sort((a, b) => a.retailPrice - b.retailPrice)
        break
      case 'price-desc':
        list.sort((a, b) => b.retailPrice - a.retailPrice)
        break
      case 'name-asc':
        list.sort((a, b) => String(a.name?.en || '').localeCompare(String(b.name?.en || '')))
        break
      case 'name-desc':
        list.sort((a, b) => String(b.name?.en || '').localeCompare(String(a.name?.en || '')))
        break
      case 'rating':
        list.sort((a, b) => (b.rating || 0) - (a.rating || 0))
        break
      case 'newest':
        list.sort((a, b) => Number(b.isNew) - Number(a.isNew))
        break
      case 'featured':
      default:
        list.sort((a, b) => Number(b.featured) - Number(a.featured) || (b.rating || 0) - (a.rating || 0))
        break
    }

    return list
  })

  function getBySlug(slug) {
    return products.value.find((p) => p.slug === slug)
      ?? getProductBySlugFromData(slug)
      ?? null
  }

  function getById(id) {
    return products.value.find((p) => p.id === id) ?? null
  }

  function setSearch(value) {
    search.value = value ?? ''
  }

  function setFilters(partial = {}) {
    filters.value = { ...filters.value, ...partial }
  }

  function resetFilters() {
    filters.value = {
      categoryId: null,
      brandId: null,
      minPrice: null,
      maxPrice: null,
      featured: null,
      isNew: null,
      isFlash: null,
      inStock: null,
      tags: [],
    }
  }

  function setSort(value) {
    sort.value = value || 'featured'
  }

  function setViewMode(mode) {
    viewMode.value = mode === 'list' ? 'list' : 'grid'
  }

  return {
    products,
    categories,
    brands,
    search,
    filters,
    sort,
    viewMode,
    filteredProducts,
    getBySlug,
    getById,
    setSearch,
    setFilters,
    resetFilters,
    setSort,
    setViewMode,
  }
})
