<template>
  <div>
    <div class="mb-6 d-flex align-center justify-space-between flex-wrap ga-3">
      <div>
        <h1 class="text-h4 font-weight-bold text-high-emphasis dashboard-page-title mb-1">
          {{ t('admin.productManagement') }}
        </h1>
        <p class="text-body-2 text-medium-emphasis mb-0">{{ t('admin.products') }} · {{ products.length }}</p>
      </div>
      <v-text-field
        v-model="query"
        :placeholder="t('common.search')"
        prepend-inner-icon="mdi-magnify"
        variant="outlined"
        hide-details
        density="compact"
        style="max-width: 280px"
        clearable
      />
    </div>

    <v-card class="dashboard-card" elevation="0">
      <v-table>
        <thead>
          <tr>
            <th>{{ t('admin.products') }}</th>
            <th>SKU</th>
            <th>{{ t('pricing.retail') }}</th>
            <th>{{ t('pricing.wholesale') }}</th>
            <th>{{ t('admin.inventory') }}</th>
            <th>{{ t('admin.categories') }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="product in filtered" :key="product.id">
            <td class="font-weight-medium">{{ product.name?.[locale] || product.name?.en }}</td>
            <td class="text-medium-emphasis">{{ product.sku }}</td>
            <td>{{ formatMoney(product.retailPrice, 'EGP', locale) }}</td>
            <td>{{ formatMoney(product.wholesalePrice, 'EGP', locale) }}</td>
            <td>
              <v-chip
                size="small"
                variant="tonal"
                :color="product.stock < 100 ? 'warning' : 'success'"
                class="text-none"
              >
                {{ product.stock }}
              </v-chip>
            </td>
            <td class="text-medium-emphasis">{{ product.categoryId }}</td>
          </tr>
        </tbody>
      </v-table>
      <p v-if="!filtered.length" class="text-body-2 text-medium-emphasis mb-0 pa-4">{{ t('common.empty') }}</p>
    </v-card>
  </div>
</template>

<script setup>
import { formatMoney } from '~/utils/formatMoney'

definePageMeta({
  layout: 'admin',
  middleware: ['admin'],
})

const { t, locale } = useAppLocale()
const catalog = useCatalogStore()
const query = ref('')

const products = computed(() => catalog.products || [])

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return products.value
  return products.value.filter((p) => {
    const hay = [p.name?.en, p.name?.ar, p.sku, p.categoryId].filter(Boolean).join(' ').toLowerCase()
    return hay.includes(q)
  })
})
</script>
