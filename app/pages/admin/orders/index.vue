<template>
  <div>
    <div class="mb-6 d-flex align-center justify-space-between flex-wrap ga-3">
      <div>
        <h1 class="text-h4 font-weight-bold text-high-emphasis dashboard-page-title mb-1">
          {{ t('admin.orderManagement') }}
        </h1>
        <p class="text-body-2 text-medium-emphasis mb-0">{{ t('admin.orders') }} · {{ orders.length }}</p>
      </div>
      <v-btn-toggle v-model="channel" mandatory density="compact" variant="outlined" divided>
        <v-btn value="all" class="text-none" size="small">All</v-btn>
        <v-btn value="retail" class="text-none" size="small">{{ t('pricing.retail') }}</v-btn>
        <v-btn value="wholesale" class="text-none" size="small">{{ t('pricing.wholesale') }}</v-btn>
      </v-btn-toggle>
    </div>

    <v-card class="dashboard-card" elevation="0">
      <v-table>
        <thead>
          <tr>
            <th>{{ t('admin.orders') }}</th>
            <th>{{ t('admin.customers') }}</th>
            <th>Channel</th>
            <th>{{ t('cart.total') }}</th>
            <th>Status</th>
            <th>Payment</th>
            <th />
          </tr>
        </thead>
        <tbody>
          <tr v-for="order in filtered" :key="order.id">
            <td>
              <div class="font-weight-medium">{{ order.number }}</div>
              <div class="text-caption text-medium-emphasis">{{ formatDate(order.createdAt) }}</div>
            </td>
            <td>
              <div>{{ order.customerName }}</div>
              <div class="text-caption text-medium-emphasis">{{ order.customerEmail }}</div>
            </td>
            <td>
              <v-chip size="small" variant="tonal" class="text-none">{{ order.channel }}</v-chip>
            </td>
            <td>{{ format(order.total) }}</td>
            <td>
              <v-select
                :model-value="order.status"
                :items="statusOptions"
                density="compact"
                variant="outlined"
                hide-details
                style="max-width: 150px"
                @update:model-value="(v) => onStatus(order.id, v)"
              />
            </td>
            <td>
              <v-chip size="small" variant="tonal" class="text-none">{{ order.paymentStatus }}</v-chip>
            </td>
            <td class="text-end text-nowrap">
              <v-btn size="small" variant="text" class="text-none" @click="openEdit(order)">
                {{ t('common.edit') }}
              </v-btn>
              <v-btn
                size="small"
                variant="text"
                color="error"
                class="text-none"
                :disabled="!['cancelled', 'pending'].includes(order.status)"
                @click="onDelete(order.id)"
              >
                {{ t('common.delete') }}
              </v-btn>
            </td>
          </tr>
        </tbody>
      </v-table>
      <p v-if="!filtered.length" class="text-body-2 text-medium-emphasis mb-0 pa-4">{{ t('common.empty') }}</p>
    </v-card>

    <v-dialog v-model="dialog" max-width="720">
      <v-card v-if="selected" class="pa-4">
        <h3 class="text-h6 font-weight-bold mb-1">{{ selected.number }}</h3>
        <p class="text-body-2 text-medium-emphasis mb-4">{{ t('common.edit') }} · {{ t('admin.orders') }}</p>

        <v-row dense>
          <v-col cols="12" md="6">
            <v-text-field v-model="form.customerName" :label="t('admin.customers')" variant="outlined" hide-details="auto" class="mb-3" />
          </v-col>
          <v-col cols="12" md="6">
            <v-text-field v-model="form.customerEmail" :label="t('auth.email')" variant="outlined" hide-details="auto" class="mb-3" />
          </v-col>
          <v-col cols="12" md="4">
            <v-select v-model="form.status" :items="statusOptions" label="Status" variant="outlined" hide-details="auto" class="mb-3" />
          </v-col>
          <v-col cols="12" md="4">
            <v-select
              v-model="form.paymentStatus"
              :items="['pending', 'paid', 'refunded', 'failed']"
              label="Payment"
              variant="outlined"
              hide-details="auto"
              class="mb-3"
            />
          </v-col>
          <v-col cols="12" md="4">
            <v-text-field v-model.number="form.shipping" type="number" :label="t('cart.shipping')" variant="outlined" hide-details="auto" class="mb-3" />
          </v-col>
          <v-col cols="12" md="6">
            <v-text-field v-model="form.line1" label="Address" variant="outlined" hide-details="auto" class="mb-3" />
          </v-col>
          <v-col cols="12" md="6">
            <v-text-field v-model="form.city" label="City" variant="outlined" hide-details="auto" class="mb-3" />
          </v-col>
          <v-col cols="12">
            <v-textarea v-model="form.notes" label="Notes" variant="outlined" rows="2" hide-details="auto" class="mb-3" />
          </v-col>
        </v-row>

        <h4 class="text-subtitle-1 font-weight-bold mb-2">{{ t('cart.items') || t('common.items') }}</h4>
        <v-table density="compact" class="mb-4">
          <thead>
            <tr>
              <th>{{ t('admin.products') }}</th>
              <th>Qty</th>
              <th>Unit</th>
              <th>{{ t('cart.total') }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(line, idx) in form.items" :key="line.productId + idx">
              <td>{{ line.name?.[locale] || line.name?.en || line.sku }}</td>
              <td style="max-width: 90px">
                <v-text-field v-model.number="line.qty" type="number" density="compact" variant="outlined" hide-details />
              </td>
              <td style="max-width: 110px">
                <v-text-field v-model.number="line.unitPrice" type="number" density="compact" variant="outlined" hide-details />
              </td>
              <td>{{ format(line.qty * line.unitPrice) }}</td>
            </tr>
          </tbody>
        </v-table>

        <div class="d-flex justify-end ga-2">
          <v-btn variant="tonal" class="text-none" @click="dialog = false">{{ t('common.cancel') }}</v-btn>
          <v-btn color="primary" class="text-none" @click="onSave">{{ t('common.save') }}</v-btn>
        </div>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup>
definePageMeta({
  layout: 'admin',
  middleware: ['admin'],
})

const { t, locale } = useAppLocale()
const { format } = useMoney()
const ordersStore = useOrdersStore()
const { show } = useSnackbar()
const channel = ref('all')
const dialog = ref(false)
const selected = ref(null)
const form = reactive({
  customerName: '',
  customerEmail: '',
  status: 'pending',
  paymentStatus: 'pending',
  shipping: 0,
  line1: '',
  city: '',
  notes: '',
  items: [],
})

const statusOptions = ['pending', 'processing', 'shipped', 'delivered', 'cancelled']
const orders = computed(() => ordersStore.orders || [])

const filtered = computed(() => {
  if (channel.value === 'all') return orders.value
  return orders.value.filter((o) => o.channel === channel.value)
})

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

function onStatus(id, status) {
  ordersStore.updateStatus(id, status)
  show(t('common.save'))
}

function openEdit(order) {
  selected.value = order
  form.customerName = order.customerName || ''
  form.customerEmail = order.customerEmail || ''
  form.status = order.status || 'pending'
  form.paymentStatus = order.paymentStatus || 'pending'
  form.shipping = order.shipping || 0
  form.line1 = order.shippingAddress?.line1 || ''
  form.city = order.shippingAddress?.city || ''
  form.notes = order.notes || ''
  form.items = (order.items || []).map((i) => ({ ...i }))
  dialog.value = true
}

function onSave() {
  if (!selected.value) return
  ordersStore.updateOrder(selected.value.id, {
    customerName: form.customerName,
    customerEmail: form.customerEmail,
    status: form.status,
    paymentStatus: form.paymentStatus,
    shipping: form.shipping,
    notes: form.notes,
    shippingAddress: { line1: form.line1, city: form.city, country: 'EG' },
    items: form.items,
  })
  dialog.value = false
  show(t('common.save'))
}

function onDelete(id) {
  const ok = ordersStore.deleteOrder(id)
  show(ok ? t('common.delete') : t('common.empty'), ok ? 'success' : 'warning')
}
</script>
