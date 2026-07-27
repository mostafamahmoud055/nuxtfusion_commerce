<template>
  <div class="app-page">
    <v-container class="py-8">
      <div class="d-flex align-center justify-space-between flex-wrap ga-3 mb-6">
        <h1 class="text-h4 font-weight-bold mb-0">{{ t('catalog.title') }}</h1>
        <p class="text-body-2 text-medium-emphasis mb-0">
          {{ t('catalog.showing') }} {{ pagedProducts.length }}
          {{ t('common.of') }} {{ catalog.filteredProducts.length }}
          {{ t('common.results') }}
        </p>
      </div>

      <v-sheet class="dashboard-card pa-4 mb-6" color="surface" border>
        <v-row dense align="center">
          <v-col cols="12" md="4">
            <v-text-field
              :model-value="catalog.search"
              :placeholder="t('catalog.searchPlaceholder')"
              prepend-inner-icon="mdi-magnify"
              density="comfortable"
              hide-details
              clearable
              @update:model-value="onSearch"
            />
          </v-col>
          <v-col cols="12" sm="6" md="3">
            <v-select
              v-model="selectedCategorySlug"
              :items="categoryOptions"
              item-title="title"
              item-value="value"
              :label="t('product.category')"
              density="comfortable"
              hide-details
              clearable
            />
          </v-col>
          <v-col cols="12" sm="6" md="3">
            <v-select
              :model-value="catalog.sort"
              :items="sortOptions"
              item-title="title"
              item-value="value"
              :label="t('catalog.sort')"
              density="comfortable"
              hide-details
              @update:model-value="catalog.setSort"
            />
          </v-col>
          <v-col cols="12" md="2" class="d-flex justify-md-end">
            <v-btn-toggle
              :model-value="catalog.viewMode"
              mandatory
              density="comfortable"
              rounded="pill"
              color="primary"
              @update:model-value="catalog.setViewMode"
            >
              <v-btn value="grid" icon :aria-label="t('catalog.gridView')">
                <v-icon icon="mdi-view-grid-outline" />
              </v-btn>
              <v-btn value="list" icon :aria-label="t('catalog.listView')">
                <v-icon icon="mdi-view-list-outline" />
              </v-btn>
            </v-btn-toggle>
          </v-col>
        </v-row>
      </v-sheet>

      <v-alert
        v-if="!catalog.filteredProducts.length"
        type="info"
        variant="tonal"
        class="mb-6"
      >
        {{ t('catalog.noProducts') }}
      </v-alert>

      <v-row v-else-if="catalog.viewMode === 'grid'">
        <v-col
          v-for="product in pagedProducts"
          :key="product.id"
          cols="12"
          sm="6"
          md="4"
          lg="3"
        >
          <ProductCard :product="product" />
        </v-col>
      </v-row>

      <div v-else class="d-flex flex-column ga-3">
        <v-card
          v-for="product in pagedProducts"
          :key="product.id"
          class="dashboard-card pa-0"
          elevation="0"
          border
        >
          <div class="d-flex flex-column flex-sm-row">
            <NuxtLink
              :to="`/products/${product.slug}`"
              class="text-decoration-none flex-shrink-0"
            >
              <img
                :src="product.image"
                :alt="productName(product)"
                width="160"
                height="160"
                loading="lazy"
                referrerpolicy="no-referrer"
                style="object-fit: cover; display: block; background: rgb(var(--v-theme-surface-bright))"
              >
            </NuxtLink>
            <div class="pa-4 d-flex flex-column flex-grow-1 ga-2">
              <NuxtLink
                :to="`/products/${product.slug}`"
                class="text-h6 font-weight-bold text-decoration-none text-high-emphasis"
              >
                {{ productName(product) }}
              </NuxtLink>
              <p class="text-body-2 text-medium-emphasis mb-0">
                {{ product.description?.[locale] || product.description?.en }}
              </p>
              <div class="d-flex align-center justify-space-between flex-wrap ga-2 mt-auto">
                <span class="text-h6 font-weight-bold">
                  {{ formatPrice(displayPrice(product)) }}
                </span>
                <div class="d-flex ga-2">
                  <v-btn
                    color="primary"
                    class="text-none"
                    size="small"
                    rounded="pill"
                    @click="addToCart(product)"
                  >
                    {{ t('buttons.addToCart') }}
                  </v-btn>
                  <v-btn
                    variant="tonal"
                    class="text-none"
                    size="small"
                    rounded="pill"
                    @click="quickViewProduct = product"
                  >
                    {{ t('catalog.quickView') }}
                  </v-btn>
                </div>
              </div>
            </div>
          </div>
        </v-card>
      </div>

      <div
        v-if="pageCount > 1"
        class="d-flex justify-center mt-8"
      >
        <v-pagination
          v-model="page"
          :length="pageCount"
          rounded="pill"
          active-color="primary"
        />
      </div>
    </v-container>

    <ProductQuickView
      v-model="quickViewOpen"
      :product="quickViewProduct"
    />
  </div>
</template>

<script setup>
import { formatMoney } from '~/utils/formatMoney'

definePageMeta({ layout: 'storefront' })

const { t, locale } = useAppLocale()
const catalog = useCatalogStore()
const auth = useAuthStore()
const cart = useCartStore()
const route = useRoute()
const router = useRouter()
const { show } = useSnackbar()

const page = ref(1)
const perPage = 12
const quickViewProduct = ref(null)

const quickViewOpen = computed({
  get: () => !!quickViewProduct.value,
  set: (v) => {
    if (!v) quickViewProduct.value = null
  },
})

const sortOptions = computed(() => [
  { title: t('catalog.sortFeatured'), value: 'featured' },
  { title: t('catalog.sortNewest'), value: 'newest' },
  { title: t('catalog.sortPriceAsc'), value: 'price-asc' },
  { title: t('catalog.sortPriceDesc'), value: 'price-desc' },
  { title: t('catalog.sortPopular'), value: 'rating' },
  { title: t('catalog.sortNameAsc'), value: 'name-asc' },
  { title: t('catalog.sortNameDesc'), value: 'name-desc' },
])

const categoryOptions = computed(() => [
  { title: t('catalog.allCategories'), value: null },
  ...catalog.categories.map((c) => ({
    title: c.name?.[locale.value] || c.name?.en,
    value: c.slug,
  })),
])

const selectedCategorySlug = computed({
  get() {
    const id = catalog.filters.categoryId
    if (!id) return null
    return catalog.categories.find((c) => c.id === id)?.slug ?? null
  },
  set(slug) {
    const category = catalog.categories.find((c) => c.slug === slug)
    catalog.setFilters({ categoryId: category?.id ?? null })
    page.value = 1
    syncQuery()
  },
})

const pageCount = computed(() =>
  Math.max(1, Math.ceil(catalog.filteredProducts.length / perPage)),
)

const pagedProducts = computed(() => {
  const start = (page.value - 1) * perPage
  return catalog.filteredProducts.slice(start, start + perPage)
})

function productName(product) {
  return product.name?.[locale.value] || product.name?.en
}

function displayPrice(product) {
  return auth.isWholesale ? product.wholesalePrice : product.retailPrice
}

function formatPrice(amount) {
  return formatMoney(amount, 'USD', locale.value)
}

function onSearch(value) {
  catalog.setSearch(value || '')
  page.value = 1
}

function addToCart(product) {
  cart.addItem(product.id, 1)
  show(t('buttons.addToCart'), 'success')
}

function applyRouteFilters() {
  const categorySlug = route.query.category
  const flash = route.query.flash

  const category = categorySlug
    ? catalog.categories.find((c) => c.slug === categorySlug)
    : null

  catalog.setFilters({
    categoryId: category?.id ?? null,
    isFlash: flash === '1' || flash === 'true' ? true : null,
  })
  page.value = 1
}

function syncQuery() {
  const query = { ...route.query }
  const slug = selectedCategorySlug.value

  if (slug) query.category = slug
  else delete query.category

  if (catalog.filters.isFlash) query.flash = '1'
  else delete query.flash

  router.replace({ query })
}

watch(
  () => [route.query.category, route.query.flash],
  () => applyRouteFilters(),
  { immediate: true },
)

watch(
  () => catalog.filteredProducts.length,
  () => {
    if (page.value > pageCount.value) page.value = 1
  },
)
</script>
