<template>
  <div>
    <div class="mb-6">
      <h1 class="text-h4 font-weight-bold text-high-emphasis dashboard-page-title">
        {{ t('b2b.statements') }}
      </h1>
      <p class="text-body-1 text-medium-emphasis mt-1 mb-0">
        {{ t('b2b.invoices') }} · {{ t('b2b.payments') }} · {{ t('b2b.creditNotes') }}
      </p>
    </div>

    <v-tabs v-model="tab" class="mb-4" color="primary">
      <v-tab value="invoices" class="text-none">{{ t('b2b.invoices') }}</v-tab>
      <v-tab value="payments" class="text-none">{{ t('b2b.payments') }}</v-tab>
      <v-tab value="notes" class="text-none">{{ t('b2b.creditNotes') }}</v-tab>
    </v-tabs>

    <v-card class="dashboard-card" elevation="0">
      <v-tabs-window v-model="tab">
        <v-tabs-window-item value="invoices">
          <v-table>
            <thead>
              <tr>
                <th>{{ t('b2b.invoices') }}</th>
                <th>Date</th>
                <th>{{ t('cart.total') }}</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in invoices" :key="row.id">
                <td class="font-weight-medium">{{ row.id }}</td>
                <td>{{ row.date }}</td>
                <td>{{ formatMoney(row.amount, 'EGP', locale) }}</td>
                <td>
                  <v-chip size="small" variant="tonal" class="text-none">{{ row.status }}</v-chip>
                </td>
              </tr>
            </tbody>
          </v-table>
        </v-tabs-window-item>

        <v-tabs-window-item value="payments">
          <v-table>
            <thead>
              <tr>
                <th>{{ t('b2b.payments') }}</th>
                <th>Date</th>
                <th>Method</th>
                <th>{{ t('cart.total') }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in payments" :key="row.id">
                <td class="font-weight-medium">{{ row.id }}</td>
                <td>{{ row.date }}</td>
                <td>{{ row.method }}</td>
                <td>{{ formatMoney(row.amount, 'EGP', locale) }}</td>
              </tr>
            </tbody>
          </v-table>
        </v-tabs-window-item>

        <v-tabs-window-item value="notes">
          <v-table>
            <thead>
              <tr>
                <th>{{ t('b2b.creditNotes') }}</th>
                <th>Date</th>
                <th>Reason</th>
                <th>{{ t('cart.total') }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in creditNotes" :key="row.id">
                <td class="font-weight-medium">{{ row.id }}</td>
                <td>{{ row.date }}</td>
                <td>{{ row.reason }}</td>
                <td>{{ formatMoney(row.amount, 'EGP', locale) }}</td>
              </tr>
            </tbody>
          </v-table>
        </v-tabs-window-item>
      </v-tabs-window>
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
const tab = ref('invoices')

const invoices = [
  { id: 'INV-2401', date: '2026-07-16', amount: 18500, status: 'open' },
  { id: 'INV-2388', date: '2026-06-01', amount: 9200, status: 'open' },
  { id: 'INV-2310', date: '2026-05-02', amount: 12400, status: 'paid' },
]

const payments = [
  { id: 'PAY-901', date: '2026-05-10', method: 'Bank transfer', amount: 12400 },
  { id: 'PAY-874', date: '2026-04-12', method: 'Net 30', amount: 8600 },
]

const creditNotes = [
  { id: 'CN-120', date: '2026-06-20', reason: 'Damaged goods return', amount: 450 },
]
</script>
