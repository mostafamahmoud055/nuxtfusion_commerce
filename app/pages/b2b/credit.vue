<template>
  <div>
    <div class="mb-6">
      <h1 class="text-h4 font-weight-bold text-high-emphasis dashboard-page-title">
        {{ t('b2b.credit') }}
      </h1>
      <p class="text-body-1 text-medium-emphasis mt-1 mb-0">
        {{ t('b2b.creditLimit') }} · {{ t('b2b.outstanding') }}
      </p>
    </div>

    <v-row class="dashboard-content-row mb-4">
      <v-col cols="12" sm="4">
        <v-card class="dashboard-card" elevation="0">
          <p class="text-caption text-medium-emphasis mb-1">{{ t('b2b.creditLimit') }}</p>
          <p class="text-h5 font-weight-bold dashboard-stat-value mb-0">
            {{ formatMoney(creditLimit, 'EGP', locale) }}
          </p>
        </v-card>
      </v-col>
      <v-col cols="12" sm="4">
        <v-card class="dashboard-card" elevation="0">
          <p class="text-caption text-medium-emphasis mb-1">{{ t('b2b.availableCredit') }}</p>
          <p class="text-h5 font-weight-bold dashboard-stat-value mb-0">
            {{ formatMoney(availableCredit, 'EGP', locale) }}
          </p>
        </v-card>
      </v-col>
      <v-col cols="12" sm="4">
        <v-card class="dashboard-card" elevation="0">
          <p class="text-caption text-medium-emphasis mb-1">{{ t('b2b.outstanding') }}</p>
          <p class="text-h5 font-weight-bold dashboard-stat-value mb-0">
            {{ formatMoney(outstanding, 'EGP', locale) }}
          </p>
        </v-card>
      </v-col>
    </v-row>

    <v-card class="dashboard-card" elevation="0">
      <h2 class="text-h6 font-weight-bold dashboard-section-title mb-4">{{ t('b2b.paymentDue') }}</h2>
      <v-table>
        <thead>
          <tr>
            <th>{{ t('b2b.invoices') }}</th>
            <th>Terms</th>
            <th>Due date</th>
            <th>{{ t('cart.total') }}</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in dues" :key="row.id">
            <td class="font-weight-medium">{{ row.id }}</td>
            <td>{{ row.terms }}</td>
            <td>{{ row.dueDate }}</td>
            <td>{{ formatMoney(row.amount, 'EGP', locale) }}</td>
            <td>
              <v-chip size="small" variant="tonal" :color="row.status === 'paid' ? 'success' : 'warning'" class="text-none">
                {{ row.status }}
              </v-chip>
            </td>
          </tr>
        </tbody>
      </v-table>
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
const auth = useAuthStore()

const creditLimit = computed(() => auth.user?.creditLimit || 0)
const availableCredit = computed(() => auth.user?.availableCredit || 0)
const outstanding = computed(() => Math.max(0, creditLimit.value - availableCredit.value))

const dues = [
  { id: 'INV-2401', terms: 'Net 30', dueDate: '2026-08-15', amount: 18500, status: 'open' },
  { id: 'INV-2388', terms: 'Net 60', dueDate: '2026-07-30', amount: 9200, status: 'open' },
  { id: 'INV-2310', terms: 'Net 30', dueDate: '2026-06-01', amount: 12400, status: 'paid' },
]
</script>
