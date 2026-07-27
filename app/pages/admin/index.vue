<template>
  <div>
    <div class="mb-6">
      <h1 class="text-h4 font-weight-bold text-high-emphasis dashboard-page-title">
        {{ t('admin.dashboard') }}
      </h1>
      <p class="text-body-1 text-medium-emphasis mt-1 mb-0">{{ t('admin.salesKpis') }}</p>
    </div>

    <v-row class="dashboard-content-row mb-4">
      <v-col v-for="card in kpiCards" :key="card.label" cols="12" sm="6" md="3">
        <v-card class="dashboard-card" elevation="0">
          <p class="text-caption text-medium-emphasis mb-1">{{ card.label }}</p>
          <p class="text-h5 font-weight-bold dashboard-stat-value mb-0">{{ card.value }}</p>
        </v-card>
      </v-col>
    </v-row>

    <v-row>
      <v-col cols="12" md="6">
        <v-card class="dashboard-card" elevation="0">
          <h2 class="text-h6 font-weight-bold dashboard-section-title mb-4">{{ t('admin.orderManagement') }}</h2>
          <div class="d-flex flex-column ga-3">
            <div class="d-flex justify-space-between">
              <span class="text-body-2 text-medium-emphasis">{{ t('pricing.retail') }}</span>
              <span class="font-weight-bold">{{ kpis.retailOrdersCount }}</span>
            </div>
            <div class="d-flex justify-space-between">
              <span class="text-body-2 text-medium-emphasis">{{ t('pricing.wholesale') }}</span>
              <span class="font-weight-bold">{{ kpis.wholesaleOrdersCount }}</span>
            </div>
            <div class="d-flex justify-space-between">
              <span class="text-body-2 text-medium-emphasis">{{ t('admin.lowStock') }}</span>
              <span class="font-weight-bold">{{ kpis.lowStockCount }}</span>
            </div>
            <div class="d-flex justify-space-between">
              <span class="text-body-2 text-medium-emphasis">{{ t('b2b.rfq') }}</span>
              <span class="font-weight-bold">{{ kpis.pendingRfqs }}</span>
            </div>
          </div>
          <div class="d-flex ga-2 mt-4 flex-wrap">
            <v-btn class="text-none" variant="tonal" to="/admin/orders" size="small">
              {{ t('admin.orders') }}
            </v-btn>
            <v-btn class="text-none" variant="tonal" to="/admin/inventory" size="small">
              {{ t('admin.inventory') }}
            </v-btn>
            <v-btn class="text-none" variant="tonal" to="/admin/rfq" size="small">
              {{ t('b2b.rfq') }}
            </v-btn>
          </div>
        </v-card>
      </v-col>
      <v-col cols="12" md="6">
        <v-card class="dashboard-card" elevation="0">
          <h2 class="text-h6 font-weight-bold dashboard-section-title mb-4">{{ t('admin.customers') }}</h2>
          <div class="d-flex flex-column ga-3">
            <div class="d-flex justify-space-between">
              <span class="text-body-2 text-medium-emphasis">{{ t('admin.retailCustomers') }}</span>
              <span class="font-weight-bold">{{ kpis.customersCount - kpis.wholesaleCustomersCount }}</span>
            </div>
            <div class="d-flex justify-space-between">
              <span class="text-body-2 text-medium-emphasis">{{ t('admin.wholesaleCustomers') }}</span>
              <span class="font-weight-bold">{{ kpis.wholesaleCustomersCount }}</span>
            </div>
            <div class="d-flex justify-space-between">
              <span class="text-body-2 text-medium-emphasis">{{ t('admin.products') }}</span>
              <span class="font-weight-bold">{{ kpis.productsCount }}</span>
            </div>
          </div>
          <div class="d-flex ga-2 mt-4 flex-wrap">
            <v-btn class="text-none" variant="tonal" to="/admin/customers" size="small">
              {{ t('admin.customers') }}
            </v-btn>
            <v-btn class="text-none" variant="tonal" to="/admin/reports" size="small">
              {{ t('admin.reports') }}
            </v-btn>
            <v-btn class="text-none" variant="tonal" to="/admin/pricing" size="small">
              {{ t('admin.pricing') }}
            </v-btn>
          </div>
        </v-card>
      </v-col>
    </v-row>
  </div>
</template>

<script setup>
import { formatMoney } from '~/utils/formatMoney'

definePageMeta({
  layout: 'admin',
  middleware: ['admin'],
})

const { t, locale } = useAppLocale()
const admin = useAdminStore()
const kpis = computed(() => admin.kpis)

const kpiCards = computed(() => [
  {
    label: t('admin.revenue'),
    value: formatMoney(kpis.value.totalRevenue, 'EGP', locale.value),
  },
  {
    label: t('admin.orders'),
    value: String(kpis.value.ordersCount),
  },
  {
    label: t('admin.customers'),
    value: String(kpis.value.customersCount),
  },
  {
    label: t('admin.conversion'),
    value: formatMoney(kpis.value.averageOrderValue, 'EGP', locale.value),
  },
])
</script>
