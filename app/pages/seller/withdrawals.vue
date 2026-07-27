<template>
  <div>
    <div class="mb-6 d-flex align-center justify-space-between flex-wrap ga-3">
      <div>
        <h1 class="text-h4 font-weight-bold text-high-emphasis dashboard-page-title mb-1">
          {{ t('seller.withdrawals') }}
        </h1>
        <p class="text-body-2 text-medium-emphasis mb-0">
          {{ t('seller.balance') }}: {{ format(seller.availableBalance) }}
        </p>
      </div>
      <v-btn color="primary" class="text-none" prepend-icon="mdi-plus" @click="dialog = true">
        {{ t('seller.requestPayout') }}
      </v-btn>
    </div>

    <v-card class="dashboard-card" elevation="0">
      <v-table>
        <thead>
          <tr>
            <th>ID</th>
            <th>{{ t('cart.total') }}</th>
            <th>Method</th>
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in seller.withdrawals" :key="row.id">
            <td class="font-weight-medium">{{ row.id }}</td>
            <td>{{ format(row.amount) }}</td>
            <td>{{ row.method }}</td>
            <td class="text-caption">{{ formatDate(row.requestedAt) }}</td>
            <td>
              <v-chip
                size="small"
                variant="tonal"
                :color="row.status === 'paid' ? 'success' : 'warning'"
                class="text-none"
              >
                {{ row.status }}
              </v-chip>
            </td>
          </tr>
        </tbody>
      </v-table>
    </v-card>

    <v-dialog v-model="dialog" max-width="420">
      <v-card class="pa-4">
        <h3 class="text-h6 font-weight-bold mb-4">{{ t('seller.requestPayout') }}</h3>
        <v-text-field
          v-model.number="amount"
          type="number"
          :label="t('cart.total')"
          variant="outlined"
          hide-details="auto"
          class="mb-4"
        />
        <div class="d-flex justify-end ga-2">
          <v-btn variant="tonal" class="text-none" @click="dialog = false">{{ t('common.cancel') }}</v-btn>
          <v-btn color="primary" class="text-none" @click="onRequest">{{ t('buttons.submit') }}</v-btn>
        </div>
      </v-card>
    </v-dialog>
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
const { show } = useSnackbar()

const dialog = ref(false)
const amount = ref(1000)

function formatDate(value) {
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

function onRequest() {
  const result = seller.requestWithdrawal(amount.value)
  show(result.ok ? t('common.save') : result.message, result.ok ? 'success' : 'warning')
  if (result.ok) dialog.value = false
}
</script>
