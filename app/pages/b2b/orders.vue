<template>
  <div>
    <div class="mb-6 d-flex align-center justify-space-between flex-wrap ga-3">
      <div>
        <h1 class="text-h4 font-weight-bold text-high-emphasis dashboard-page-title mb-1">
          {{ t('b2b.wholesaleOrders') }}
        </h1>
        <p class="text-body-2 text-medium-emphasis mb-0">
          {{ t('b2b.bulkOrders') }} · {{ t('b2b.quickReorder') }}
        </p>
      </div>
      <div class="d-flex ga-2 flex-wrap">
        <v-btn variant="tonal" class="text-none" prepend-icon="mdi-file-upload-outline" @click="onUploadHint">
          {{ t('b2b.uploadExcel') }}
        </v-btn>
        <v-btn color="primary" class="text-none" to="/products" prepend-icon="mdi-cart-plus">
          {{ t('b2b.bulkOrders') }}
        </v-btn>
      </div>
    </div>

    <v-card class="dashboard-card" elevation="0">
      <v-table v-if="orders.length">
        <thead>
          <tr>
            <th>{{ t('admin.orders') }}</th>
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
              <v-btn size="small" variant="tonal" class="text-none" @click="onReorder(order.id)">
                {{ t('b2b.quickReorder') }}
              </v-btn>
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
  middleware: ['b2b'],
})

const { t, locale } = useAppLocale()
const ordersStore = useOrdersStore()
const { show } = useSnackbar()

const orders = computed(() =>
  (ordersStore.byCustomer || []).filter((o) => o.channel === 'wholesale'),
)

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

function onReorder(id) {
  const result = ordersStore.reorder(id)
  show(result.ok ? t('b2b.quickReorder') : result.message)
  if (result.ok) navigateTo('/cart')
}

function onUploadHint() {
  show(t('b2b.uploadExcel'))
}
</script>
