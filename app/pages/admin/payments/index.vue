<template>
  <div>
    <div class="mb-6">
      <h1 class="text-h4 font-weight-bold text-high-emphasis dashboard-page-title">
        {{ t('admin.payment') }}
      </h1>
      <p class="text-body-1 text-medium-emphasis mt-1 mb-0">
        {{ t('admin.paymentGateways') }} · {{ t('admin.transactions') }} · {{ t('admin.refunds') }}
      </p>
    </div>

    <v-row class="dashboard-content-row mb-4">
      <v-col cols="12" sm="6" md="3">
        <v-card class="dashboard-card" elevation="0">
          <p class="text-caption text-medium-emphasis mb-1">{{ t('admin.paymentGateways') }}</p>
          <p class="text-h5 font-weight-bold dashboard-stat-value mb-0">{{ ops.paymentSummary.gatewaysActive }}</p>
        </v-card>
      </v-col>
      <v-col cols="12" sm="6" md="3">
        <v-card class="dashboard-card" elevation="0">
          <p class="text-caption text-medium-emphasis mb-1">{{ t('admin.captured') }}</p>
          <p class="text-h5 font-weight-bold dashboard-stat-value mb-0">{{ format(ops.paymentSummary.capturedAmount) }}</p>
        </v-card>
      </v-col>
      <v-col cols="12" sm="6" md="3">
        <v-card class="dashboard-card" elevation="0">
          <p class="text-caption text-medium-emphasis mb-1">Pending</p>
          <p class="text-h5 font-weight-bold dashboard-stat-value mb-0">{{ ops.paymentSummary.pendingCount }}</p>
        </v-card>
      </v-col>
      <v-col cols="12" sm="6" md="3">
        <v-card class="dashboard-card" elevation="0">
          <p class="text-caption text-medium-emphasis mb-1">{{ t('admin.refunds') }}</p>
          <p class="text-h5 font-weight-bold dashboard-stat-value mb-0">{{ format(ops.paymentSummary.refundedAmount) }}</p>
        </v-card>
      </v-col>
    </v-row>

    <v-card class="dashboard-card mb-4" elevation="0">
      <h2 class="text-h6 font-weight-bold dashboard-section-title mb-4">{{ t('admin.paymentGateways') }}</h2>
      <v-table>
        <thead>
          <tr>
            <th>Gateway</th>
            <th>Type</th>
            <th>Fee</th>
            <th>Status</th>
            <th />
          </tr>
        </thead>
        <tbody>
          <tr v-for="gateway in ops.gateways" :key="gateway.id">
            <td class="font-weight-medium">{{ gateway.name }}</td>
            <td>{{ gateway.type }}</td>
            <td>{{ gateway.feePercent }}%</td>
            <td>
              <v-chip size="small" variant="tonal" :color="gateway.active ? 'success' : 'default'" class="text-none">
                {{ gateway.active ? 'active' : 'inactive' }}
              </v-chip>
            </td>
            <td class="text-end">
              <v-btn size="small" variant="tonal" class="text-none" @click="onToggleGateway(gateway.id)">
                {{ gateway.active ? 'Disable' : 'Enable' }}
              </v-btn>
            </td>
          </tr>
        </tbody>
      </v-table>
    </v-card>

    <v-card class="dashboard-card" elevation="0">
      <h2 class="text-h6 font-weight-bold dashboard-section-title mb-4">{{ t('admin.transactions') }} / {{ t('admin.paymentLogs') }}</h2>
      <v-table>
        <thead>
          <tr>
            <th>ID</th>
            <th>{{ t('admin.orders') }}</th>
            <th>Gateway</th>
            <th>{{ t('cart.total') }}</th>
            <th>Status</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="txn in ops.transactions" :key="txn.id">
            <td class="font-weight-medium">{{ txn.id }}</td>
            <td>{{ txn.orderNumber }}</td>
            <td>{{ txn.gateway }}</td>
            <td>{{ format(txn.amount) }}</td>
            <td>
              <v-chip size="small" variant="tonal" :color="txnColor(txn.status)" class="text-none">
                {{ txn.status }}
              </v-chip>
            </td>
            <td class="text-caption">{{ formatDate(txn.createdAt) }}</td>
          </tr>
        </tbody>
      </v-table>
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
const ops = useOpsStore()
const { show } = useSnackbar()

function txnColor(status) {
  const map = { captured: 'success', pending: 'warning', refunded: 'error' }
  return map[status] || 'default'
}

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

function onToggleGateway(id) {
  ops.toggleGateway(id)
  show(t('common.save'))
}
</script>
