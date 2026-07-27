<template>
  <div>
    <div class="mb-6 d-flex align-center justify-space-between flex-wrap ga-3">
      <div>
        <h1 class="text-h4 font-weight-bold text-high-emphasis dashboard-page-title mb-1">
          {{ t('admin.orderManagement') }}
        </h1>
        <p class="text-body-2 text-medium-emphasis mb-0">{{ t('admin.orders') }} · {{ orders.length }}</p>
      </div>
      <v-btn-toggle v-model="channel" mandatory density="compact" variant="outlined" divided>
        <v-btn value="all" class="text-none" size="small">All</v-btn>
        <v-btn value="retail" class="text-none" size="small">{{ t('pricing.retail') }}</v-btn>
        <v-btn value="wholesale" class="text-none" size="small">{{ t('pricing.wholesale') }}</v-btn>
      </v-btn-toggle>
    </div>

    <v-card class="dashboard-card" elevation="0">
      <v-table>
        <thead>
          <tr>
            <th>{{ t('admin.orders') }}</th>
            <th>{{ t('admin.customers') }}</th>
            <th>Channel</th>
            <th>{{ t('cart.total') }}</th>
            <th>{{ t('b2b.rfqStatus') }}</th>
            <th />
          </tr>
        </thead>
        <tbody>
          <tr v-for="order in filtered" :key="order.id">
            <td>
              <div class="font-weight-medium">{{ order.number }}</div>
              <div class="text-caption text-medium-emphasis">{{ formatDate(order.createdAt) }}</div>
            </td>
            <td>
              <div>{{ order.customerName }}</div>
              <div class="text-caption text-medium-emphasis">{{ order.customerEmail }}</div>
            </td>
            <td>
              <v-chip size="small" variant="tonal" class="text-none">{{ order.channel }}</v-chip>
            </td>
            <td>{{ formatMoney(order.total, order.currency || 'EGP', locale) }}</td>
            <td>
              <v-select
                :model-value="order.status"
                :items="statusOptions"
                density="compact"
                variant="outlined"
                hide-details
                style="max-width: 150px"
                @update:model-value="(v) => onStatus(order.id, v)"
              />
            </td>
            <td class="text-end">
              <v-chip size="small" variant="text" class="text-none">{{ order.paymentStatus }}</v-chip>
            </td>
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
const ordersStore = useOrdersStore()
const { show } = useSnackbar()
const channel = ref('all')

const statusOptions = ['pending', 'processing', 'shipped', 'delivered', 'cancelled']
const orders = computed(() => ordersStore.orders || [])

const filtered = computed(() => {
  if (channel.value === 'all') return orders.value
  return orders.value.filter((o) => o.channel === channel.value)
})

function formatDate(value) {
  if (!value) return ''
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
  ordersStore.updateStatus(id, status)
  show(t('common.save'))
}
</script>
