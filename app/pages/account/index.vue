<template>
  <div>
    <div class="mb-6">
      <h1 class="text-h4 font-weight-bold text-high-emphasis dashboard-page-title">
        {{ t('account.dashboard') }}
      </h1>
      <p class="text-body-1 text-medium-emphasis mt-1 mb-0">
        {{ t('account.welcome') }}{{ auth.user?.name ? `, ${auth.user.name}` : '' }}
      </p>
    </div>

    <v-row class="dashboard-content-row mb-4">
      <v-col cols="12" sm="3">
        <v-card class="dashboard-card" elevation="0">
          <p class="text-caption text-medium-emphasis mb-1">{{ t('account.orders') }}</p>
          <p class="text-h4 font-weight-bold dashboard-stat-value mb-0">{{ recentOrders.length }}</p>
        </v-card>
      </v-col>
      <v-col cols="12" sm="3">
        <v-card class="dashboard-card" elevation="0">
          <p class="text-caption text-medium-emphasis mb-1">{{ t('nav.wishlist') }}</p>
          <p class="text-h4 font-weight-bold dashboard-stat-value mb-0">{{ wishlist.count }}</p>
        </v-card>
      </v-col>
      <v-col cols="12" sm="3">
        <v-card class="dashboard-card" elevation="0" to="/account/loyalty">
          <p class="text-caption text-medium-emphasis mb-1">{{ t('loyalty.balance') }}</p>
          <p class="text-h4 font-weight-bold dashboard-stat-value mb-0">{{ loyalty.balance }}</p>
        </v-card>
      </v-col>
      <v-col cols="12" sm="3">
        <v-card class="dashboard-card" elevation="0">
          <p class="text-caption text-medium-emphasis mb-1">{{ t('account.overview') }}</p>
          <p class="text-h4 font-weight-bold dashboard-stat-value mb-0">{{ formatMoney(totalSpent, 'EGP', locale) }}</p>
        </v-card>
      </v-col>
    </v-row>

    <v-card class="dashboard-card" elevation="0">
      <div class="d-flex align-center justify-space-between mb-4 flex-wrap ga-2">
        <h2 class="text-h6 font-weight-bold dashboard-section-title mb-0">{{ t('account.recentOrders') }}</h2>
        <v-btn variant="tonal" class="text-none" to="/account/orders" size="small">
          {{ t('common.viewAll') }}
        </v-btn>
      </div>

      <v-table v-if="recentOrders.length">
        <thead>
          <tr>
            <th>{{ t('account.orders') }}</th>
            <th>{{ t('cart.total') }}</th>
            <th>{{ t('b2b.rfqStatus') }}</th>
            <th />
          </tr>
        </thead>
        <tbody>
          <tr v-for="order in recentOrders.slice(0, 5)" :key="order.id">
            <td class="font-weight-medium">{{ order.number }}</td>
            <td>{{ formatMoney(order.total, order.currency || 'EGP', locale) }}</td>
            <td>
              <v-chip size="small" variant="tonal" :color="statusColor(order.status)" class="text-none">
                {{ order.status }}
              </v-chip>
            </td>
            <td class="text-end">
              <v-btn variant="text" size="small" class="text-none" :to="`/account/orders/${order.id}`">
                {{ t('common.viewAll') }}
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
  middleware: ['auth'],
})

const { t, locale } = useAppLocale()
const auth = useAuthStore()
const ordersStore = useOrdersStore()
const wishlist = useWishlistStore()
const loyalty = useLoyaltyStore()

const recentOrders = computed(() => ordersStore.byCustomer)

const totalSpent = computed(() =>
  recentOrders.value.reduce((sum, o) => sum + (o.total || 0), 0),
)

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
</script>
