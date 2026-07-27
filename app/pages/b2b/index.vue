<template>
  <div>
    <div class="mb-6">
      <h1 class="text-h4 font-weight-bold text-high-emphasis dashboard-page-title">
        {{ t('b2b.title') }}
      </h1>
      <p class="text-body-1 text-medium-emphasis mt-1 mb-0">
        {{ auth.user?.company || auth.user?.name || '' }}
      </p>
    </div>

    <v-row class="dashboard-content-row mb-4">
      <v-col cols="12" sm="6" md="3">
        <v-card class="dashboard-card" elevation="0">
          <p class="text-caption text-medium-emphasis mb-1">{{ t('b2b.creditLimit') }}</p>
          <p class="text-h5 font-weight-bold dashboard-stat-value mb-0">
            {{ formatMoney(auth.user?.creditLimit || 0, 'EGP', locale) }}
          </p>
        </v-card>
      </v-col>
      <v-col cols="12" sm="6" md="3">
        <v-card class="dashboard-card" elevation="0">
          <p class="text-caption text-medium-emphasis mb-1">{{ t('b2b.availableCredit') }}</p>
          <p class="text-h5 font-weight-bold dashboard-stat-value mb-0">
            {{ formatMoney(auth.user?.availableCredit || 0, 'EGP', locale) }}
          </p>
        </v-card>
      </v-col>
      <v-col cols="12" sm="6" md="3">
        <v-card class="dashboard-card" elevation="0">
          <p class="text-caption text-medium-emphasis mb-1">{{ t('b2b.wholesaleOrders') }}</p>
          <p class="text-h5 font-weight-bold dashboard-stat-value mb-0">{{ wholesaleOrders.length }}</p>
        </v-card>
      </v-col>
      <v-col cols="12" sm="6" md="3">
        <v-card class="dashboard-card" elevation="0">
          <p class="text-caption text-medium-emphasis mb-1">{{ t('b2b.rfq') }}</p>
          <p class="text-h5 font-weight-bold dashboard-stat-value mb-0">{{ rfqs.length }}</p>
        </v-card>
      </v-col>
    </v-row>

    <v-row>
      <v-col v-for="link in quickLinks" :key="link.to" cols="12" sm="6" md="4">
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
import { formatMoney } from '~/utils/formatMoney'

definePageMeta({
  layout: 'portal',
  middleware: ['b2b'],
})

const { t, locale } = useAppLocale()
const auth = useAuthStore()
const ordersStore = useOrdersStore()
const rfqStore = useRfqStore()

const wholesaleOrders = computed(() =>
  (ordersStore.byCustomer || []).filter((o) => o.channel === 'wholesale'),
)
const rfqs = computed(() => rfqStore.byCustomer || [])

const quickLinks = [
  { to: '/b2b/orders', titleKey: 'b2b.wholesaleOrders', icon: 'mdi-cart-outline', hint: 'Bulk & reorder' },
  { to: '/b2b/rfq', titleKey: 'b2b.rfq', icon: 'mdi-file-document-edit-outline', hint: 'Quotes' },
  { to: '/b2b/credit', titleKey: 'b2b.credit', icon: 'mdi-credit-card-outline', hint: 'Limits & balance' },
  { to: '/b2b/statements', titleKey: 'b2b.statements', icon: 'mdi-file-chart-outline', hint: 'Invoices' },
  { to: '/b2b/pricing', titleKey: 'b2b.contractPricing', icon: 'mdi-tag-multiple-outline', hint: 'Contracts' },
  { to: '/b2b/company', titleKey: 'b2b.companyProfile', icon: 'mdi-office-building-outline', hint: 'Company' },
]
</script>
