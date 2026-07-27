<template>
  <div>
    <div class="mb-6">
      <h1 class="text-h4 font-weight-bold text-high-emphasis dashboard-page-title">
        {{ t('admin.reports') }}
      </h1>
      <p class="text-body-1 text-medium-emphasis mt-1 mb-0">
        {{ t('admin.salesReports') }} · {{ t('admin.productReports') }} · {{ t('admin.customerReports') }}
      </p>
    </div>

    <v-row class="dashboard-content-row mb-4">
      <v-col v-for="card in kpiCards" :key="card.label" cols="12" sm="6" md="3">
        <v-card class="dashboard-card" elevation="0">
          <p class="text-caption text-medium-emphasis mb-1">{{ card.label }}</p>
          <p class="text-h5 font-weight-bold dashboard-stat-value mb-0">{{ card.value }}</p>
        </v-card>
      </v-col>
    </v-row>

    <v-tabs v-model="tab" color="primary" class="mb-4">
      <v-tab value="sales" class="text-none">{{ t('admin.salesReports') }}</v-tab>
      <v-tab value="products" class="text-none">{{ t('admin.productReports') }}</v-tab>
      <v-tab value="inventory" class="text-none">{{ t('admin.inventoryReports') }}</v-tab>
      <v-tab value="customers" class="text-none">{{ t('admin.customerReports') }}</v-tab>
    </v-tabs>

    <v-card class="dashboard-card" elevation="0">
      <template v-if="tab === 'sales'">
        <v-table>
          <thead>
            <tr>
              <th>{{ t('admin.orders') }}</th>
              <th>Channel</th>
              <th>{{ t('admin.customers') }}</th>
              <th>{{ t('cart.total') }}</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="order in orders" :key="order.id">
              <td class="font-weight-medium">{{ order.number }}</td>
              <td>{{ order.channel }}</td>
              <td>{{ order.customerName }}</td>
              <td>{{ format(order.total) }}</td>
              <td>
                <v-chip size="small" variant="tonal" class="text-none">{{ order.status }}</v-chip>
              </td>
            </tr>
          </tbody>
        </v-table>
      </template>

      <template v-else-if="tab === 'products'">
        <v-table>
          <thead>
            <tr>
              <th>{{ t('admin.topProducts') }}</th>
              <th>SKU</th>
              <th>{{ t('pricing.retail') }}</th>
              <th>{{ t('admin.inventory') }}</th>
              <th>Rating</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="product in topProducts" :key="product.id">
              <td class="font-weight-medium">{{ product.name?.[locale] || product.name?.en }}</td>
              <td>{{ product.sku }}</td>
              <td>{{ format(product.retailPrice) }}</td>
              <td>{{ product.stock }}</td>
              <td>{{ product.rating }} ({{ product.reviewCount }})</td>
            </tr>
          </tbody>
        </v-table>
      </template>

      <template v-else-if="tab === 'inventory'">
        <v-table>
          <thead>
            <tr>
              <th>{{ t('admin.products') }}</th>
              <th>Available</th>
              <th>Reorder point</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in inventory.stocks" :key="row.productId">
              <td class="font-weight-medium">{{ row.name?.[locale] || row.name?.en }}</td>
              <td>{{ row.onHand - row.reserved }}</td>
              <td>{{ row.reorderPoint }}</td>
              <td>
                <v-chip
                  size="small"
                  variant="tonal"
                  :color="row.onHand - row.reserved < row.reorderPoint ? 'warning' : 'success'"
                  class="text-none"
                >
                  {{ row.onHand - row.reserved < row.reorderPoint ? 'low' : 'ok' }}
                </v-chip>
              </td>
            </tr>
          </tbody>
        </v-table>
      </template>

      <template v-else>
        <v-table>
          <thead>
            <tr>
              <th>{{ t('admin.topCustomers') }}</th>
              <th>Role</th>
              <th>{{ t('admin.orders') }}</th>
              <th>{{ t('cart.total') }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="customer in topCustomers" :key="customer.id">
              <td>
                <div class="font-weight-medium">{{ customer.name }}</div>
                <div class="text-caption text-medium-emphasis">{{ customer.company || customer.email }}</div>
              </td>
              <td>{{ customer.role }}</td>
              <td>{{ customer.ordersCount }}</td>
              <td>{{ format(customer.totalSpent) }}</td>
            </tr>
          </tbody>
        </v-table>
      </template>
    </v-card>
  </div>
</template>

<script setup>
definePageMeta({
  layout: 'admin',
  middleware: ['admin'],
})

const { t, locale } = useAppLocale()
const { format } = useMoney()
const admin = useAdminStore()
const ordersStore = useOrdersStore()
const catalog = useCatalogStore()
const inventory = useInventoryStore()

const tab = ref('sales')

const orders = computed(() => ordersStore.orders || [])
const kpis = computed(() => admin.kpis)

const kpiCards = computed(() => [
  { label: t('admin.revenue'), value: format(kpis.value.totalRevenue) },
  { label: t('admin.orders'), value: String(kpis.value.ordersCount) },
  { label: t('admin.customers'), value: String(kpis.value.customersCount) },
  { label: t('admin.averageOrderValue'), value: format(kpis.value.averageOrderValue) },
])

const topProducts = computed(() =>
  [...(catalog.products || [])]
    .sort((a, b) => (b.reviewCount || 0) - (a.reviewCount || 0))
    .slice(0, 8),
)

const topCustomers = computed(() =>
  [...(admin.customers || [])]
    .filter((c) => c.role !== 'admin')
    .sort((a, b) => (b.totalSpent || 0) - (a.totalSpent || 0))
    .slice(0, 8),
)
</script>
