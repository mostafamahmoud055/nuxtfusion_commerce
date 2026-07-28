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

  function slugify(value) {
    return String(value || '')
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || `item-${Date.now()}`
  }

  function upsertProduct(payload = {}) {
    const id = payload.id || `prod-${Date.now()}`
    const existing = getById(id)
    const nameEn = payload.name?.en || payload.nameEn || existing?.name?.en || 'New product'
    const nameAr = payload.name?.ar || payload.nameAr || existing?.name?.ar || nameEn
    const next = {
      id,
      slug: payload.slug || existing?.slug || slugify(nameEn),
      name: { en: nameEn, ar: nameAr },
      description: {
        en: payload.description?.en || payload.descriptionEn || existing?.description?.en || '',
        ar: payload.description?.ar || payload.descriptionAr || existing?.description?.ar || '',
      },
      sku: payload.sku || existing?.sku || `SKU-${Date.now().toString().slice(-6)}`,
      brandId: payload.brandId || existing?.brandId || brands.value[0]?.id || null,
      categoryId: payload.categoryId || existing?.categoryId || categories.value[0]?.id || null,
      image: payload.image || existing?.image || `https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=600&h=600&q=80&sig=${id}`,
      retailPrice: Number(payload.retailPrice ?? existing?.retailPrice ?? 0),
      wholesalePrice: Number(payload.wholesalePrice ?? existing?.wholesalePrice ?? 0),
      compareAtPrice: Number(payload.compareAtPrice ?? existing?.compareAtPrice ?? 0) || null,
      stock: Math.max(0, Number(payload.stock ?? existing?.stock ?? 0)),
      rating: existing?.rating ?? 0,
      reviewCount: existing?.reviewCount ?? 0,
      featured: Boolean(payload.featured ?? existing?.featured ?? false),
      isNew: Boolean(payload.isNew ?? existing?.isNew ?? true),
      isFlash: Boolean(payload.isFlash ?? existing?.isFlash ?? false),
      tierPricing: payload.tierPricing || existing?.tierPricing || [],
      tags: payload.tags || existing?.tags || [],
    }

    const index = products.value.findIndex((p) => p.id === id)
    if (index === -1) {
      products.value = [next, ...products.value]
    } else {
      products.value[index] = { ...products.value[index], ...next }
    }
    return next
  }

  function deleteProduct(id) {
    const before = products.value.length
    products.value = products.value.filter((p) => p.id !== id)
    return products.value.length < before
  }

  function getCategoryById(id) {
    return categories.value.find((c) => c.id === id) ?? null
  }

  function upsertCategory(payload = {}) {
    const id = payload.id || `cat-${Date.now()}`
    const existing = getCategoryById(id)
    const nameEn = payload.name?.en || payload.nameEn || existing?.name?.en || 'New category'
    const nameAr = payload.name?.ar || payload.nameAr || existing?.name?.ar || nameEn
    const next = {
      id,
      slug: payload.slug || existing?.slug || slugify(nameEn),
      name: { en: nameEn, ar: nameAr },
      description: {
        en: payload.description?.en || payload.descriptionEn || existing?.description?.en || '',
        ar: payload.description?.ar || payload.descriptionAr || existing?.description?.ar || '',
      },
    }
    const index = categories.value.findIndex((c) => c.id === id)
    if (index === -1) categories.value = [next, ...categories.value]
    else categories.value[index] = next
    return next
  }

  function deleteCategory(id) {
    const inUse = products.value.some((p) => p.categoryId === id)
    if (inUse) return { ok: false, reason: 'in_use' }
    const before = categories.value.length
    categories.value = categories.value.filter((c) => c.id !== id)
    return { ok: categories.value.length < before }
  }

  function getBrandById(id) {
    return brands.value.find((b) => b.id === id) ?? null
  }

  function upsertBrand(payload = {}) {
    const id = payload.id || `brand-${Date.now()}`
    const existing = getBrandById(id)
    const nameEn = payload.name?.en || payload.nameEn || existing?.name?.en || 'New brand'
    const nameAr = payload.name?.ar || payload.nameAr || existing?.name?.ar || nameEn
    const next = {
      id,
      slug: payload.slug || existing?.slug || slugify(nameEn),
      name: { en: nameEn, ar: nameAr },
    }
    const index = brands.value.findIndex((b) => b.id === id)
    if (index === -1) brands.value = [next, ...brands.value]
    else brands.value[index] = next
    return next
  }

  function deleteBrand(id) {
    const inUse = products.value.some((p) => p.brandId === id)
    if (inUse) return { ok: false, reason: 'in_use' }
    const before = brands.value.length
    brands.value = brands.value.filter((b) => b.id !== id)
    return { ok: brands.value.length < before }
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
    upsertProduct,
    deleteProduct,
    getCategoryById,
    upsertCategory,
    deleteCategory,
    getBrandById,
    upsertBrand,
    deleteBrand,
  }
})
