<template>
  <div>
    <div class="mb-6">
      <h1 class="text-h4 font-weight-bold text-high-emphasis dashboard-page-title">
        {{ t('admin.wholesaleManagement') }}
      </h1>
      <p class="text-body-1 text-medium-emphasis mt-1 mb-0">
        {{ t('admin.wholesaleCustomers') }} · {{ t('b2b.moq') }} · {{ t('b2b.credit') }} · Approvals · Contracts
      </p>
    </div>

    <v-row class="dashboard-content-row mb-4">
      <v-col cols="12" sm="6" md="3">
        <v-card class="dashboard-card" elevation="0">
          <p class="text-caption text-medium-emphasis mb-1">{{ t('admin.wholesaleCustomers') }}</p>
          <p class="text-h5 font-weight-bold dashboard-stat-value mb-0">{{ wholesaleCustomers.length }}</p>
        </v-card>
      </v-col>
      <v-col cols="12" sm="6" md="3">
        <v-card class="dashboard-card" elevation="0">
          <p class="text-caption text-medium-emphasis mb-1">{{ t('admin.pendingApprovals') }}</p>
          <p class="text-h5 font-weight-bold dashboard-stat-value mb-0">{{ pendingAccounts.length }}</p>
        </v-card>
      </v-col>
      <v-col cols="12" sm="6" md="3">
        <v-card class="dashboard-card" elevation="0">
          <p class="text-caption text-medium-emphasis mb-1">{{ t('admin.orderApprovals') }}</p>
          <p class="text-h5 font-weight-bold dashboard-stat-value mb-0">{{ pendingOrderApprovals.length }}</p>
        </v-card>
      </v-col>
      <v-col cols="12" sm="6" md="3">
        <v-card class="dashboard-card" elevation="0">
          <p class="text-caption text-medium-emphasis mb-1">{{ t('admin.contracts') }}</p>
          <p class="text-h5 font-weight-bold dashboard-stat-value mb-0">{{ contracts.length }}</p>
        </v-card>
      </v-col>
    </v-row>

    <v-tabs v-model="tab" color="primary" class="mb-4">
      <v-tab value="pending" class="text-none">{{ t('admin.pendingApprovals') }}</v-tab>
      <v-tab value="accounts" class="text-none">{{ t('admin.wholesaleCustomers') }}</v-tab>
      <v-tab value="orders" class="text-none">{{ t('admin.orderApprovals') }}</v-tab>
      <v-tab value="contracts" class="text-none">{{ t('admin.contracts') }}</v-tab>
    </v-tabs>

    <v-card class="dashboard-card" elevation="0">
      <template v-if="tab === 'pending'">
        <v-table v-if="pendingAccounts.length">
          <thead>
            <tr>
              <th>{{ t('b2b.companyProfile') }}</th>
              <th>{{ t('auth.email') }}</th>
              <th>City</th>
              <th>Requested</th>
              <th />
            </tr>
          </thead>
          <tbody>
            <tr v-for="customer in pendingAccounts" :key="customer.id">
              <td>
                <div class="font-weight-medium">{{ customer.company }}</div>
                <div class="text-caption text-medium-emphasis">{{ customer.name }}</div>
              </td>
              <td>{{ customer.email }}</td>
              <td>{{ customer.city }}</td>
              <td class="text-caption">{{ formatDate(customer.createdAt) }}</td>
              <td class="text-end">
                <div class="d-flex justify-end ga-2">
                  <v-btn size="small" color="primary" class="text-none" @click="onApprove(customer.id)">
                    Approve
                  </v-btn>
                  <v-btn size="small" variant="tonal" class="text-none" @click="onReject(customer.id)">
                    Reject
                  </v-btn>
                </div>
              </td>
            </tr>
          </tbody>
        </v-table>
        <p v-else class="text-body-2 text-medium-emphasis mb-0 pa-4">{{ t('common.empty') }}</p>
      </template>

      <template v-else-if="tab === 'accounts'">
        <v-table>
          <thead>
            <tr>
              <th>{{ t('b2b.companyProfile') }}</th>
              <th>{{ t('b2b.creditLimit') }}</th>
              <th>{{ t('b2b.moq') }}</th>
              <th>{{ t('b2b.minOrderAmount') }}</th>
              <th>Terms</th>
              <th>Price list</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="customer in approvedAccounts" :key="customer.id">
              <td>
                <div class="font-weight-medium">{{ customer.company }}</div>
                <div class="text-caption text-medium-emphasis">{{ customer.accountManager || '—' }}</div>
              </td>
              <td>
                <v-text-field
                  :model-value="customer.creditLimit"
                  type="number"
                  density="compact"
                  variant="outlined"
                  hide-details
                  style="max-width: 130px"
                  @update:model-value="(v) => onCredit(customer.id, v)"
                />
              </td>
              <td>{{ customer.moq || 10 }}</td>
              <td>{{ formatMoney(customer.minOrderAmount || 0, 'EGP', locale) }}</td>
              <td>{{ customer.paymentTerms || 'Net 30' }}</td>
              <td class="text-caption">{{ customer.priceListId || '—' }}</td>
              <td>
                <v-chip
                  size="small"
                  variant="tonal"
                  :color="customer.status === 'active' ? 'success' : 'warning'"
                  class="text-none"
                >
                  {{ customer.status }}
                </v-chip>
              </td>
            </tr>
          </tbody>
        </v-table>
      </template>

      <template v-else-if="tab === 'orders'">
        <v-table>
          <thead>
            <tr>
              <th>{{ t('admin.orders') }}</th>
              <th>{{ t('b2b.companyProfile') }}</th>
              <th>{{ t('cart.total') }}</th>
              <th>Requested by</th>
              <th>Status</th>
              <th />
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in approvals" :key="row.id">
              <td class="font-weight-medium">{{ row.orderNumber }}</td>
              <td>{{ row.company }}</td>
              <td>{{ formatMoney(row.amount, 'EGP', locale) }}</td>
              <td>{{ row.requestedBy }}</td>
              <td>
                <v-chip size="small" variant="tonal" :color="approvalColor(row.status)" class="text-none">
                  {{ row.status }}
                </v-chip>
              </td>
              <td class="text-end">
                <div v-if="row.status === 'pending'" class="d-flex justify-end ga-2">
                  <v-btn size="small" color="primary" class="text-none" @click="onOrderApproval(row.id, 'approved')">
                    Approve
                  </v-btn>
                  <v-btn size="small" variant="tonal" class="text-none" @click="onOrderApproval(row.id, 'rejected')">
                    Reject
                  </v-btn>
                </div>
              </td>
            </tr>
          </tbody>
        </v-table>
      </template>

      <template v-else>
        <v-table>
          <thead>
            <tr>
              <th>{{ t('admin.contracts') }}</th>
              <th>{{ t('b2b.companyProfile') }}</th>
              <th>Terms</th>
              <th>{{ t('b2b.moq') }}</th>
              <th>Discount</th>
              <th>Validity</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="contract in contracts" :key="contract.id">
              <td class="font-weight-medium">{{ contract.id }}</td>
              <td>{{ contract.company }}</td>
              <td>{{ contract.paymentTerms }}</td>
              <td>{{ contract.moq }}</td>
              <td>{{ contract.discountPercent }}%</td>
              <td class="text-caption">{{ contract.startsAt }} → {{ contract.endsAt }}</td>
              <td>
                <v-chip
                  size="small"
                  variant="tonal"
                  :color="contract.status === 'active' ? 'success' : 'warning'"
                  class="text-none"
                >
                  {{ contract.status }}
                </v-chip>
              </td>
            </tr>
          </tbody>
        </v-table>
      </template>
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
const { show } = useSnackbar()
const tab = ref('pending')

const wholesaleCustomers = computed(() => admin.getCustomersByRole('wholesale'))
const pendingAccounts = computed(() =>
  wholesaleCustomers.value.filter((c) => c.approvalStatus === 'pending'),
)
const approvedAccounts = computed(() =>
  wholesaleCustomers.value.filter((c) => c.approvalStatus === 'approved'),
)
const approvals = computed(() => admin.wholesaleApprovals)
const pendingOrderApprovals = computed(() =>
  approvals.value.filter((a) => a.status === 'pending'),
)
const contracts = computed(() => admin.wholesaleContracts)

function formatDate(value) {
  if (!value) return ''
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

function approvalColor(status) {
  const map = { pending: 'warning', approved: 'success', rejected: 'error' }
  return map[status] || 'default'
}

function onApprove(id) {
  admin.approveWholesaleCustomer(id, { creditLimit: 50000, availableCredit: 50000 })
  show(t('common.save'))
}

function onReject(id) {
  admin.rejectWholesaleCustomer(id)
  show(t('common.save'))
}

function onCredit(id, value) {
  const creditLimit = Number(value) || 0
  admin.updateWholesaleCustomer(id, {
    creditLimit,
    availableCredit: Math.min(creditLimit, admin.getCustomerById(id)?.availableCredit ?? creditLimit),
  })
}

function onOrderApproval(id, status) {
  admin.setApprovalStatus(id, status)
  show(t('common.save'))
}
</script>
