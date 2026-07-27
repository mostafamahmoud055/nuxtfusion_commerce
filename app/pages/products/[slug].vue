<template>
  <div class="app-page">
    <v-container class="py-8">
      <v-alert v-if="!product" type="warning" variant="tonal">
        {{ t('catalog.noProducts') }}
        <template #append>
          <v-btn class="text-none" variant="text" to="/products" rounded="pill">
            {{ t('common.back') }}
          </v-btn>
        </template>
      </v-alert>

      <template v-else>
        <v-row>
          <v-col cols="12" md="6">
            <v-card class="dashboard-card pa-0 overflow-hidden" elevation="0" border>
              <v-img
                :src="product.image"
                :alt="localizedName"
                aspect-ratio="1"
                cover
                class="bg-surface-bright"
              />
            </v-card>
          </v-col>

          <v-col cols="12" md="6">
            <p class="text-caption text-medium-emphasis mb-1">{{ brandName }}</p>
            <h1 class="text-h4 font-weight-bold mb-2">{{ localizedName }}</h1>

            <div class="d-flex align-center flex-wrap ga-2 mb-4">
              <v-rating
                :model-value="product.rating || reviewsAverage"
                readonly
                density="compact"
                size="small"
                color="warning"
                half-increments
              />
              <span class="text-body-2 text-medium-emphasis">
                {{ product.rating || reviewsAverage }}
                ({{ product.reviewCount || reviewsCount }} {{ t('product.reviews') }})
              </span>
            </div>

            <div class="d-flex flex-wrap ga-2 mb-4">
              <v-chip size="small" variant="tonal" class="text-none">
                {{ t('product.sku') }}: {{ product.sku }}
              </v-chip>
              <v-chip
                size="small"
                :color="product.stock > 0 ? 'success' : 'error'"
                variant="tonal"
                class="text-none"
              >
                {{ product.stock > 0 ? t('product.inStock') : t('product.outOfStock') }}
                <template v-if="product.stock > 0">
                  · {{ product.stock }}
                </template>
              </v-chip>
            </div>

            <div class="d-flex align-center flex-wrap ga-3 mb-2">
              <span class="text-h4 font-weight-bold">{{ formatPrice(unitPrice) }}</span>
              <span
                v-if="product.compareAtPrice && product.compareAtPrice > unitPrice"
                class="text-body-1 price-old"
              >
                {{ formatPrice(product.compareAtPrice) }}
              </span>
              <v-chip
                v-if="savings > 0"
                color="success"
                size="small"
                variant="tonal"
                class="text-none"
              >
                {{ t('product.savings') }} {{ formatPrice(savings) }}
              </v-chip>
            </div>

            <div class="d-flex flex-wrap ga-2 mb-6">
              <v-chip size="small" variant="outlined" class="text-none">
                {{ t('product.retailPrice') }}: {{ formatPrice(product.retailPrice) }}
              </v-chip>
              <v-chip
                v-if="auth.isWholesale"
                size="small"
                color="warning"
                variant="tonal"
                class="text-none"
              >
                {{ t('product.wholesalePrice') }}: {{ formatPrice(product.wholesalePrice) }}
              </v-chip>
            </div>

            <v-card
              v-if="auth.isWholesale && product.tierPricing?.length"
              class="dashboard-card pa-4 mb-6"
              elevation="0"
              border
            >
              <p class="font-weight-bold mb-3">{{ t('product.bulkPricing') }}</p>
              <v-table density="compact">
                <thead>
                  <tr>
                    <th>{{ t('product.minQty') }}</th>
                    <th>{{ t('product.customerPrice') }}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="tier in product.tierPricing" :key="tier.minQty">
                    <td>{{ tier.minQty }}+</td>
                    <td>{{ formatPrice(tier.price) }}</td>
                  </tr>
                </tbody>
              </v-table>
            </v-card>

            <div class="d-flex align-center ga-3 mb-4 flex-wrap">
              <v-text-field
                v-model.number="qty"
                type="number"
                :label="t('product.qty')"
                min="1"
                :max="product.stock || 999"
                density="comfortable"
                hide-details
                style="max-width: 120px"
              />
              <v-btn
                color="primary"
                class="text-none"
                rounded="pill"
                :disabled="product.stock <= 0"
                @click="addToCart"
              >
                {{ t('product.addToCart') }}
              </v-btn>
              <v-btn
                variant="outlined"
                class="text-none"
                rounded="pill"
                :disabled="product.stock <= 0"
                @click="buyNow"
              >
                {{ t('product.buyNow') }}
              </v-btn>
            </div>

            <div class="d-flex ga-2 flex-wrap">
              <v-btn
                variant="tonal"
                class="text-none"
                rounded="pill"
                :color="wishlist.has(product.id) ? 'error' : undefined"
                @click="wishlist.toggle(product.id)"
              >
                <v-icon
                  :icon="wishlist.has(product.id) ? 'mdi-heart' : 'mdi-heart-outline'"
                  start
                  size="18"
                />
                {{ t('product.addWishlist') }}
              </v-btn>
              <v-btn
                variant="tonal"
                class="text-none"
                rounded="pill"
                @click="onCompare"
              >
                <v-icon icon="mdi-compare-horizontal" start size="18" />
                {{ t('product.compare') }}
              </v-btn>
            </div>
          </v-col>
        </v-row>

        <v-card class="dashboard-card mt-8" elevation="0" border>
          <h2 class="text-h6 font-weight-bold mb-3">{{ t('product.description') }}</h2>
          <p class="text-body-1 text-medium-emphasis mb-0">
            {{ product.description?.[locale] || product.description?.en }}
          </p>
        </v-card>

        <ProductReviews :product-id="product.id" />

        <section v-if="relatedProducts.length" class="mt-10">
          <h2 class="text-h5 font-weight-bold mb-4">{{ t('product.related') }}</h2>
          <v-row>
            <v-col
              v-for="item in relatedProducts"
              :key="item.id"
              cols="12"
              sm="6"
              md="4"
              lg="3"
            >
              <ProductCard :product="item" />
            </v-col>
          </v-row>
        </section>
      </template>
    </v-container>
  </div>
</template>

<script setup>
import { resolveUnitPrice } from '~/stores/cart'

definePageMeta({ layout: 'storefront' })

const { t, locale } = useAppLocale()
const { format } = useMoney()
const route = useRoute()
const router = useRouter()
const catalog = useCatalogStore()
const auth = useAuthStore()
const cart = useCartStore()
const wishlist = useWishlistStore()
const compare = useCompareStore()
const reviewsStore = useReviewsStore()
const { show } = useSnackbar()

const qty = ref(1)

const product = computed(() => catalog.getBySlug(route.params.slug))

const reviewsAverage = computed(() =>
  product.value ? reviewsStore.averageFor(product.value.id) : 0,
)
const reviewsCount = computed(() =>
  product.value ? reviewsStore.byProduct(product.value.id).length : 0,
)

const localizedName = computed(
  () => product.value?.name?.[locale.value] || product.value?.name?.en,
)

const brandName = computed(() => {
  if (!product.value) return ''
  const brand = catalog.brands.find((b) => b.id === product.value.brandId)
  return brand?.name?.[locale.value] || brand?.name?.en || ''
})

const unitPrice = computed(() =>
  resolveUnitPrice(product.value, qty.value, auth),
)

const savings = computed(() => {
  if (!product.value?.compareAtPrice) return 0
  return Math.max(0, product.value.compareAtPrice - unitPrice.value)
})

const relatedProducts = computed(() => {
  if (!product.value) return []
  return catalog.products
    .filter(
      (p) => p.categoryId === product.value.categoryId && p.id !== product.value.id,
    )
    .slice(0, 4)
})

function formatPrice(amount) {
  return format(amount)
}

function addToCart() {
  if (!product.value) return
  cart.addItem(product.value.id, qty.value)
  show(t('buttons.addToCart'), 'success')
}

function buyNow() {
  addToCart()
  router.push('/checkout')
}

function onCompare() {
  if (!product.value) return
  const result = compare.toggle(product.value.id)
  if (!result.ok && result.message) {
    show(result.message, 'warning')
  }
}

watch(
  () => route.params.slug,
  () => {
    qty.value = 1
  },
)
</script>
