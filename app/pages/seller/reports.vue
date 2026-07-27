<template>
  <div>
    <div class="mb-6">
      <h1 class="text-h4 font-weight-bold text-high-emphasis dashboard-page-title">
        {{ t('seller.reports') }}
      </h1>
    </div>

    <v-row class="mb-4">
      <v-col cols="12" sm="4">
        <v-card class="dashboard-card" elevation="0">
          <p class="text-caption text-medium-emphasis mb-1">{{ t('seller.gmv') }}</p>
          <p class="text-h5 font-weight-bold dashboard-stat-value mb-0">{{ format(seller.kpis.gmv) }}</p>
        </v-card>
      </v-col>
      <v-col cols="12" sm="4">
        <v-card class="dashboard-card" elevation="0">
          <p class="text-caption text-medium-emphasis mb-1">{{ t('seller.orders') }}</p>
          <p class="text-h5 font-weight-bold dashboard-stat-value mb-0">{{ seller.kpis.ordersCount }}</p>
        </v-card>
      </v-col>
      <v-col cols="12" sm="4">
        <v-card class="dashboard-card" elevation="0">
          <p class="text-caption text-medium-emphasis mb-1">{{ t('seller.balance') }}</p>
          <p class="text-h5 font-weight-bold dashboard-stat-value mb-0">{{ format(seller.kpis.availableBalance) }}</p>
        </v-card>
      </v-col>
    </v-row>

    <v-card class="dashboard-card" elevation="0">
      <h2 class="text-h6 font-weight-bold dashboard-section-title mb-4">{{ t('seller.topProducts') }}</h2>
      <v-table>
        <thead>
          <tr>
            <th>{{ t('seller.products') }}</th>
            <th>Sold</th>
            <th>{{ t('seller.inventory') }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="product in topProducts" :key="product.id">
            <td class="font-weight-medium">{{ product.name?.[locale] || product.name?.en }}</td>
            <td>{{ product.sold }}</td>
            <td>{{ product.stock }}</td>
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

const topProducts = computed(() =>
  [...seller.products].sort((a, b) => (b.sold || 0) - (a.sold || 0)),
)
</script>
