<template>
  <div>
    <div class="mb-6">
      <h1 class="text-h4 font-weight-bold text-high-emphasis dashboard-page-title">
        {{ t('seller.products') }}
      </h1>
    </div>

    <v-card class="dashboard-card" elevation="0">
      <v-table>
        <thead>
          <tr>
            <th>{{ t('seller.products') }}</th>
            <th>SKU</th>
            <th>{{ t('cart.total') }}</th>
            <th>{{ t('seller.inventory') }}</th>
            <th>Sold</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="product in seller.products" :key="product.id">
            <td class="font-weight-medium">{{ product.name?.[locale] || product.name?.en }}</td>
            <td class="text-medium-emphasis">{{ product.sku }}</td>
            <td>{{ format(product.price) }}</td>
            <td>{{ product.stock }}</td>
            <td>{{ product.sold }}</td>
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
const { format } = useMoney()
const seller = useSellerStore()

function statusColor(status) {
  const map = {
    active: 'success',
    low_stock: 'warning',
    out_of_stock: 'error',
  }
  return map[status] || 'default'
}
</script>
