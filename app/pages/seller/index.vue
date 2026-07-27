<template>
  <div>
    <div class="mb-6">
      <h1 class="text-h4 font-weight-bold text-high-emphasis dashboard-page-title">
        {{ t('seller.dashboard') }}
      </h1>
      <p class="text-body-1 text-medium-emphasis mt-1 mb-0">
        {{ auth.user?.company || auth.user?.name || t('seller.title') }}
      </p>
    </div>

    <v-row class="dashboard-content-row mb-4">
      <v-col v-for="card in cards" :key="card.label" cols="12" sm="6" md="3">
        <v-card class="dashboard-card" elevation="0">
          <p class="text-caption text-medium-emphasis mb-1">{{ card.label }}</p>
          <p class="text-h5 font-weight-bold dashboard-stat-value mb-0">{{ card.value }}</p>
        </v-card>
      </v-col>
    </v-row>

    <v-row>
      <v-col v-for="link in links" :key="link.to" cols="12" sm="6" md="4">
        <v-card class="dashboard-card" elevation="0" :to="link.to">
          <div class="d-flex align-center ga-3">
            <v-avatar color="surface-bright" size="44" rounded="lg">
              <v-icon :icon="link.icon" />
            </v-avatar>
            <div>
              <p class="font-weight-bold mb-0">{{ t(link.titleKey) }}</p>
              <p class="text-caption text-medium-emphasis mb-0">{{ link.hint }}</p>
            </div>
          </div>
        </v-card>
      </v-col>
    </v-row>
  </div>
</template>

<script setup>
definePageMeta({
  layout: 'seller',
  middleware: ['seller'],
})

const { t } = useAppLocale()
const { format } = useMoney()
const auth = useAuthStore()
const seller = useSellerStore()

const cards = computed(() => [
  { label: t('seller.gmv'), value: format(seller.kpis.gmv) },
  { label: t('seller.orders'), value: String(seller.kpis.ordersCount) },
  { label: t('seller.products'), value: String(seller.kpis.productsCount) },
  { label: t('seller.balance'), value: format(seller.kpis.availableBalance) },
])

const links = [
  { to: '/seller/products', titleKey: 'seller.products', icon: 'mdi-cube-outline', hint: 'Catalog' },
  { to: '/seller/orders', titleKey: 'seller.orders', icon: 'mdi-package-variant-closed', hint: 'Fulfillment' },
  { to: '/seller/inventory', titleKey: 'seller.inventory', icon: 'mdi-warehouse', hint: 'Stock' },
  { to: '/seller/reports', titleKey: 'seller.reports', icon: 'mdi-chart-line', hint: 'Performance' },
  { to: '/seller/withdrawals', titleKey: 'seller.withdrawals', icon: 'mdi-cash-fast', hint: 'Payouts' },
]
</script>
