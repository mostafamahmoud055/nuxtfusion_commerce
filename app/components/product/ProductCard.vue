<template>
  <v-card class="product-card dashboard-card pa-0 h-100 d-flex flex-column" elevation="0" border>
    <NuxtLink :to="`/products/${product.slug}`" class="text-decoration-none d-block">
      <div class="product-card__media">
        <img
          :src="product.image"
          :alt="localizedName"
          class="product-card__img"
          loading="lazy"
          referrerpolicy="no-referrer"
        >
        <div class="d-flex ga-1 pa-3 product-card__badges">
          <v-chip v-if="product.isFlash" size="small" color="error" class="text-none">
            {{ t('nav.flashSales') }}
          </v-chip>
          <v-chip v-if="product.isNew" size="small" color="info" class="text-none">
            {{ t('nav.newArrivals') }}
          </v-chip>
        </div>
      </div>
    </NuxtLink>

    <div class="pa-4 d-flex flex-column flex-grow-1">
      <p class="text-caption text-medium-emphasis mb-1">{{ brandName }}</p>
      <NuxtLink
        :to="`/products/${product.slug}`"
        class="text-body-1 font-weight-bold text-high-emphasis text-decoration-none mb-2"
      >
        {{ localizedName }}
      </NuxtLink>

      <div class="d-flex align-center ga-2 mb-3 flex-wrap">
        <span class="text-h6 font-weight-bold">{{ formatPrice(displayPrice) }}</span>
        <span
          v-if="product.compareAtPrice && product.compareAtPrice > displayPrice"
          class="text-body-2 price-old"
        >
          {{ formatPrice(product.compareAtPrice) }}
        </span>
        <v-chip
          v-if="auth.isWholesale"
          size="x-small"
          variant="tonal"
          color="warning"
          class="text-none"
        >
          {{ t('product.wholesalePrice') }}
        </v-chip>
      </div>

      <v-spacer />

      <div class="d-flex ga-1 flex-wrap">
        <v-btn
          color="primary"
          class="text-none flex-grow-1"
          size="small"
          @click="addToCart"
        >
          {{ t('buttons.addToCart') }}
        </v-btn>
        <v-btn
          icon
          variant="tonal"
          size="small"
          :color="wishlist.has(product.id) ? 'error' : undefined"
          @click="wishlist.toggle(product.id)"
        >
          <v-icon :icon="wishlist.has(product.id) ? 'mdi-heart' : 'mdi-heart-outline'" size="18" />
        </v-btn>
        <v-btn
          icon
          variant="tonal"
          size="small"
          @click="compare.toggle(product.id)"
        >
          <v-icon icon="mdi-compare-horizontal" size="18" />
        </v-btn>
      </div>
    </div>
  </v-card>
</template>

<script setup>
import { formatMoney } from '~/utils/formatMoney'

const props = defineProps({
  product: { type: Object, required: true },
})

const { t, locale } = useAppLocale()
const auth = useAuthStore()
const cart = useCartStore()
const wishlist = useWishlistStore()
const compare = useCompareStore()
const { show } = useSnackbar()

const localizedName = computed(() => props.product.name?.[locale.value] || props.product.name?.en)
const brandName = computed(() => {
  const catalog = useCatalogStore()
  const brand = catalog.brands.find((b) => b.id === props.product.brandId)
  return brand?.name?.[locale.value] || brand?.name?.en || ''
})

const displayPrice = computed(() => {
  if (auth.isWholesale) return props.product.wholesalePrice
  return props.product.retailPrice
})

function formatPrice(amount) {
  return formatMoney(amount, 'USD', locale.value)
}

function addToCart() {
  cart.addItem(props.product.id, 1)
  show(t('buttons.addToCart'), 'success')
}
</script>

<style scoped>
.product-card__media {
  position: relative;
  aspect-ratio: 1;
  background: rgb(var(--v-theme-surface-bright));
  overflow: hidden;
}

.product-card__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.product-card__badges {
  position: absolute;
  inset-block-start: 0;
  inset-inline-start: 0;
}
</style>
