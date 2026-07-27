<template>
  <div>
    <div class="mb-6 d-flex align-center justify-space-between flex-wrap ga-3">
      <div>
        <h1 class="text-h4 font-weight-bold text-high-emphasis dashboard-page-title mb-1">
          {{ t('admin.customers') }}
        </h1>
        <p class="text-body-2 text-medium-emphasis mb-0">
          {{ t('admin.retailCustomers') }} / {{ t('admin.wholesaleCustomers') }}
        </p>
      </div>
      <div class="d-flex ga-2 flex-wrap">
        <v-btn-toggle v-model="roleFilter" mandatory density="compact" variant="outlined" divided>
          <v-btn value="all" class="text-none" size="small">All</v-btn>
          <v-btn value="retail" class="text-none" size="small">{{ t('pricing.retail') }}</v-btn>
          <v-btn value="wholesale" class="text-none" size="small">{{ t('pricing.wholesale') }}</v-btn>
        </v-btn-toggle>
        <v-text-field
          v-model="query"
          :placeholder="t('common.search')"
          prepend-inner-icon="mdi-magnify"
          variant="outlined"
          hide-details
          density="compact"
          style="max-width: 220px"
          clearable
        />
      </div>
    </div>

    <v-card class="dashboard-card" elevation="0">
      <v-table>
        <thead>
          <tr>
            <th>{{ t('admin.customers') }}</th>
            <th>{{ t('auth.email') }}</th>
            <th>Role</th>
            <th>{{ t('b2b.companyProfile') }}</th>
            <th>{{ t('b2b.creditLimit') }}</th>
            <th>{{ t('admin.orders') }}</th>
            <th>{{ t('cart.total') }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="customer in filtered" :key="customer.id">
            <td>
              <div class="font-weight-medium">{{ customer.name }}</div>
              <div class="text-caption text-medium-emphasis">{{ customer.city }}</div>
            </td>
            <td class="text-medium-emphasis">{{ customer.email }}</td>
            <td>
              <v-chip size="small" variant="tonal" class="text-none">{{ customer.role }}</v-chip>
            </td>
            <td>{{ customer.company || '—' }}</td>
            <td>
              <span v-if="customer.role === 'wholesale'">
                {{ formatMoney(customer.creditLimit, 'EGP', locale) }}
              </span>
              <span v-else>—</span>
            </td>
            <td>{{ customer.ordersCount }}</td>
            <td>{{ formatMoney(customer.totalSpent, 'EGP', locale) }}</td>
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
const admin = useAdminStore()
const query = ref('')
const roleFilter = ref('all')

const filtered = computed(() => {
  let list = admin.searchCustomers(query.value)
  if (roleFilter.value !== 'all') {
    list = list.filter((c) => c.role === roleFilter.value)
  }
  return list
})
</script>
