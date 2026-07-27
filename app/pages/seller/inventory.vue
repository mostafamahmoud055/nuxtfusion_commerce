<template>
  <div>
    <div class="mb-6">
      <h1 class="text-h4 font-weight-bold text-high-emphasis dashboard-page-title">
        {{ t('seller.inventory') }}
      </h1>
      <p class="text-body-2 text-medium-emphasis mb-0">
        {{ t('seller.lowStock') }}: {{ seller.kpis.lowStock }} · {{ t('product.outOfStock') }}: {{ seller.kpis.outOfStock }}
      </p>
    </div>

    <v-card class="dashboard-card" elevation="0">
      <v-table>
        <thead>
          <tr>
            <th>{{ t('seller.products') }}</th>
            <th>SKU</th>
            <th>{{ t('seller.inventory') }}</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="product in seller.products" :key="product.id">
            <td class="font-weight-medium">{{ product.name?.[locale] || product.name?.en }}</td>
            <td>{{ product.sku }}</td>
            <td>
              <v-text-field
                :model-value="product.stock"
                type="number"
                density="compact"
                variant="outlined"
                hide-details
                style="max-width: 120px"
                @update:model-value="(v) => onStock(product.id, v)"
              />
            </td>
            <td>
              <v-chip size="small" variant="tonal" :color="statusColor(product.status)" class="text-none">
                {{ product.status }}
              </v-chip>
            </td>
          </tr>
        </tbody>
      </v-table>
    </v-card>
  </div>
</template>

<script setup>
definePageMeta({
  layout: 'seller',
  middleware: ['seller'],
})

const { t, locale } = useAppLocale()
const seller = useSellerStore()
const { show } = useSnackbar()

function statusColor(status) {
  const map = {
    active: 'success',
    low_stock: 'warning',
    out_of_stock: 'error',
  }
  return map[status] || 'default'
}

function onStock(id, value) {
  seller.updateStock(id, value)
  show(t('common.save'))
}
</script>
