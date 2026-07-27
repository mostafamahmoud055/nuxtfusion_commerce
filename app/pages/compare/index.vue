<template>
  <div class="app-page">
    <v-container class="py-8">
      <div class="d-flex align-center justify-space-between flex-wrap ga-3 mb-6">
        <h1 class="text-h4 font-weight-bold mb-0">{{ t('nav.compare') }}</h1>
        <v-btn
          v-if="compare.products.length"
          variant="text"
          class="text-none"
          rounded="pill"
          @click="compare.clear()"
        >
          {{ t('common.delete') }}
        </v-btn>
      </div>

      <v-alert v-if="!compare.products.length" type="info" variant="tonal">
        {{ t('common.empty') }}
        <template #append>
          <v-btn class="text-none" to="/products" rounded="pill">
            {{ t('cart.emptyCta') }}
          </v-btn>
        </template>
      </v-alert>

      <v-card v-else class="dashboard-card pa-0 overflow-x-auto" elevation="0" border>
        <v-table>
          <thead>
            <tr>
              <th class="text-medium-emphasis">{{ t('product.details') }}</th>
              <th
                v-for="product in compare.products"
                :key="product.id"
                class="text-center"
                style="min-width: 180px"
              >
                <div class="d-flex flex-column align-center ga-2 py-2">
                  <NuxtLink :to="`/products/${product.slug}`" class="text-decoration-none">
                    <img
                      :src="product.image"
                      :alt="productName(product)"
                      width="96"
                      height="96"
                      loading="lazy"
                      referrerpolicy="no-referrer"
                      class="rounded-lg mx-auto"
                      style="object-fit: cover; display: block; background: rgb(var(--v-theme-surface-bright))"
                    >
                  </NuxtLink>
                  <NuxtLink
                    :to="`/products/${product.slug}`"
                    class="text-body-2 font-weight-bold text-decoration-none text-high-emphasis"
                  >
                    {{ productName(product) }}
                  </NuxtLink>
                  <v-btn
                    size="x-small"
                    variant="text"
                    class="text-none"
                    @click="compare.remove(product.id)"
                  >
                    {{ t('cart.remove') }}
                  </v-btn>
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>{{ t('product.brand') }}</td>
              <td
                v-for="product in compare.products"
                :key="`${product.id}-brand`"
                class="text-center"
              >
                {{ brandName(product) }}
              </td>
            </tr>
            <tr>
              <td>{{ t('product.sku') }}</td>
              <td
                v-for="product in compare.products"
                :key="`${product.id}-sku`"
                class="text-center"
              >
                {{ product.sku }}
              </td>
            </tr>
            <tr>
              <td>{{ t('product.retailPrice') }}</td>
              <td
                v-for="product in compare.products"
                :key="`${product.id}-retail`"
                class="text-center font-weight-bold"
              >
                {{ formatPrice(product.retailPrice) }}
              </td>
            </tr>
            <tr>
              <td>{{ t('product.wholesalePrice') }}</td>
              <td
                v-for="product in compare.products"
                :key="`${product.id}-wholesale`"
                class="text-center"
              >
                {{ formatPrice(product.wholesalePrice) }}
              </td>
            </tr>
            <tr>
              <td>{{ t('product.stock') }}</td>
              <td
                v-for="product in compare.products"
                :key="`${product.id}-stock`"
                class="text-center"
              >
                {{ product.stock > 0 ? t('product.inStock') : t('product.outOfStock') }}
                ({{ product.stock }})
              </td>
            </tr>
            <tr>
              <td>{{ t('product.category') }}</td>
              <td
                v-for="product in compare.products"
                :key="`${product.id}-cat`"
                class="text-center"
              >
                {{ categoryName(product) }}
              </td>
            </tr>
            <tr>
              <td />
              <td
                v-for="product in compare.products"
                :key="`${product.id}-cta`"
                class="text-center"
              >
                <v-btn
                  color="primary"
                  class="text-none"
                  size="small"
                  rounded="pill"
                  @click="addToCart(product)"
                >
                  {{ t('buttons.addToCart') }}
                </v-btn>
              </td>
            </tr>
          </tbody>
        </v-table>
      </v-card>
    </v-container>
  </div>
</template>

<script setup>
import { formatMoney } from '~/utils/formatMoney'

definePageMeta({ layout: 'storefront' })

const { t, locale } = useAppLocale()
const catalog = useCatalogStore()
const compare = useCompareStore()
const cart = useCartStore()
const { show } = useSnackbar()

function productName(product) {
  return product.name?.[locale.value] || product.name?.en
}

function brandName(product) {
  const brand = catalog.brands.find((b) => b.id === product.brandId)
  return brand?.name?.[locale.value] || brand?.name?.en || '—'
}

function categoryName(product) {
  const category = catalog.categories.find((c) => c.id === product.categoryId)
  return category?.name?.[locale.value] || category?.name?.en || '—'
}

function formatPrice(amount) {
  return formatMoney(amount, 'USD', locale.value)
}

function addToCart(product) {
  cart.addItem(product.id, 1)
  show(t('buttons.addToCart'), 'success')
}
</script>
