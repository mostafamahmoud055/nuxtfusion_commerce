<template>
  <div>
    <div class="mb-6">
      <h1 class="text-h4 font-weight-bold text-high-emphasis dashboard-page-title">
        {{ t('account.orderHistory') }}
      </h1>
    </div>

    <v-card class="dashboard-card" elevation="0">
      <v-table v-if="orders.length">
        <thead>
          <tr>
            <th>{{ t('account.orders') }}</th>
            <th>{{ t('cart.items') || t('common.items') }}</th>
            <th>{{ t('cart.total') }}</th>
            <th>{{ t('b2b.rfqStatus') }}</th>
            <th />
          </tr>
        </thead>
        <tbody>
          <tr v-for="order in orders" :key="order.id">
            <td>
              <div class="font-weight-medium">{{ order.number }}</div>
              <div class="text-caption text-medium-emphasis">{{ formatDate(order.createdAt) }}</div>
            </td>
            <td>{{ order.items?.length || 0 }}</td>
            <td>{{ formatMoney(order.total, order.currency || 'EGP', locale) }}</td>
            <td>
              <v-chip size="small" variant="tonal" :color="statusColor(order.status)" class="text-none">
                {{ order.status }}
              </v-chip>
            </td>
            <td class="text-end">
              <div class="d-flex justify-end ga-1 flex-wrap">
                <v-btn
                  variant="text"
                  size="small"
                  class="text-none"
                  :to="`/account/orders/${order.id}`"
                >
                  {{ t('account.tracking') }}
                </v-btn>
                <v-btn
                  variant="tonal"
                  size="small"
                  class="text-none"
                  @click="onReorder(order.id)"
                >
                  {{ t('account.reorder') }}
                </v-btn>
              </div>
            </td>
          </tr>
        </tbody>
      </v-table>
      <p v-else class="text-body-2 text-medium-emphasis mb-0">{{ t('common.empty') }}</p>
    </v-card>
  </div>
</template>

<script setup>
import { formatMoney } from '~/utils/formatMoney'

definePageMeta({
  layout: 'portal',
  middleware: ['auth'],
})

const { t, locale } = useAppLocale()
const ordersStore = useOrdersStore()
const { show } = useSnackbar()

const orders = computed(() => ordersStore.byCustomer)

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

function statusColor(status) {
  const map = {
    pending: 'warning',
    processing: 'info',
    shipped: 'primary',
    delivered: 'success',
    cancelled: 'error',
  }
  return map[status] || 'default'
}

function onReorder(orderId) {
  const result = ordersStore.reorder(orderId)
  show(result.message || t('account.reorder'), result.ok ? 'success' : 'error')
  if (result.ok) navigateTo('/cart')
}
</script>
