<template>
  <v-dialog
    :model-value="modelValue"
    max-width="720"
    scrollable
    @update:model-value="emit('update:modelValue', $event)"
  >
    <v-card v-if="product" class="dashboard-card pa-0" elevation="0">
      <div class="d-flex align-center justify-space-between pa-4 pb-0">
        <h2 class="text-h6 font-weight-bold mb-0">{{ t('catalog.quickView') }}</h2>
        <v-btn
          icon
          variant="text"
          :aria-label="t('common.close')"
          @click="emit('update:modelValue', false)"
        >
          <v-icon icon="mdi-close" />
        </v-btn>
      </div>

      <v-card-text class="pa-4">
        <v-row>
          <v-col cols="12" sm="5">
            <v-img
              :src="product.image"
              :alt="localizedName"
              aspect-ratio="1"
              cover
              class="rounded-lg bg-surface-bright"
            />
          </v-col>
          <v-col cols="12" sm="7">
            <p class="text-caption text-medium-emphasis mb-1">{{ brandName }}</p>
            <NuxtLink
              :to="`/products/${product.slug}`"
              class="text-h6 font-weight-bold text-decoration-none text-high-emphasis d-inline-block mb-2"
              @click="emit('update:modelValue', false)"
            >
              {{ localizedName }}
            </NuxtLink>
            <p class="text-body-2 text-medium-emphasis mb-3">
              {{ product.description?.[locale] || product.description?.en }}
            </p>
            <div class="d-flex align-center ga-2 mb-4 flex-wrap">
              <span class="text-h6 font-weight-bold">{{ formatPrice(displayPrice) }}</span>
              <span
                v-if="product.compareAtPrice && product.compareAtPrice > displayPrice"
                class="text-body-2 price-old"
              >
                {{ formatPrice(product.compareAtPrice) }}
              </span>
            </div>
            <div class="d-flex ga-2 flex-wrap">
              <v-btn
                color="primary"
                class="text-none"
                rounded="pill"
                @click="addToCart"
              >
                {{ t('buttons.addToCart') }}
              </v-btn>
              <v-btn
                variant="outlined"
                class="text-none"
                rounded="pill"
                :to="`/products/${product.slug}`"
                @click="emit('update:modelValue', false)"
              >
                {{ t('product.details') }}
              </v-btn>
            </div>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>
  </v-dialog>
</template>

<script setup>
import { formatMoney } from '~/utils/formatMoney'

const props = defineProps({
  modelValue: { type: Boolean, default: false },
  product: { type: Object, default: null },
})

const emit = defineEmits(['update:modelValue'])

const { t, locale } = useAppLocale()
const auth = useAuthStore()
const cart = useCartStore()
const catalog = useCatalogStore()
const { show } = useSnackbar()

const localizedName = computed(
  () => props.product?.name?.[locale.value] || props.product?.name?.en,
)

const brandName = computed(() => {
  if (!props.product) return ''
  const brand = catalog.brands.find((b) => b.id === props.product.brandId)
  return brand?.name?.[locale.value] || brand?.name?.en || ''
})

const displayPrice = computed(() => {
  if (!props.product) return 0
  return auth.isWholesale ? props.product.wholesalePrice : props.product.retailPrice
})

function formatPrice(amount) {
  return formatMoney(amount, 'USD', locale.value)
}

function addToCart() {
  if (!props.product) return
  cart.addItem(props.product.id, 1)
  show(t('buttons.addToCart'), 'success')
  emit('update:modelValue', false)
}
</script>
