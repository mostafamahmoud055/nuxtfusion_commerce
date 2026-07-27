<template>
  <div>
    <div class="mb-6">
      <h1 class="text-h4 font-weight-bold text-high-emphasis dashboard-page-title">
        {{ t('seller.orders') }}
      </h1>
    </div>

    <v-card class="dashboard-card" elevation="0">
      <v-table>
        <thead>
          <tr>
            <th>{{ t('seller.orders') }}</th>
            <th>{{ t('admin.customers') }}</th>
            <th>{{ t('cart.total') }}</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="order in seller.orders" :key="order.id">
            <td>
              <div class="font-weight-medium">{{ order.number }}</div>
              <div class="text-caption text-medium-emphasis">{{ formatDate(order.createdAt) }}</div>
            </td>
            <td>{{ order.customer }}</td>
            <td>{{ format(order.total) }}</td>
            <td>
              <v-select
                :model-value="order.status"
                :items="['processing', 'shipped', 'delivered', 'cancelled']"
                density="compact"
                variant="outlined"
                hide-details
                style="max-width: 150px"
                @update:model-value="(v) => onStatus(order.id, v)"
              />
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
const { show } = useSnackbar()

function formatDate(value) {
  try {
    return new Intl.DateTimeFormat(locale.value === 'ar' ? 'ar-EG' : 'en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(new Date(value))
  } catch {
    return value
  }
}

function onStatus(id, status) {
  seller.updateOrderStatus(id, status)
  show(t('common.save'))
}
</script>
