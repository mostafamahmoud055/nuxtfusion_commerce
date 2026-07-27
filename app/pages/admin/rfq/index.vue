<template>
  <div>
    <div class="mb-6 d-flex align-center justify-space-between flex-wrap ga-3">
      <div>
        <h1 class="text-h4 font-weight-bold text-high-emphasis dashboard-page-title mb-1">
          {{ t('admin.rfqManagement') }}
        </h1>
        <p class="text-body-2 text-medium-emphasis mb-0">
          {{ t('b2b.rfq') }} · {{ rfqs.length }} · {{ t('admin.pendingApprovals') }}: {{ rfqStore.pendingCount }}
        </p>
      </div>
      <v-btn-toggle v-model="statusFilter" mandatory density="compact" variant="outlined" divided>
        <v-btn value="all" class="text-none" size="small">All</v-btn>
        <v-btn v-for="s in rfqStore.statuses" :key="s" :value="s" class="text-none" size="small">{{ s }}</v-btn>
      </v-btn-toggle>
    </div>

    <v-card class="dashboard-card" elevation="0">
      <v-table>
        <thead>
          <tr>
            <th>{{ t('b2b.rfq') }}</th>
            <th>{{ t('admin.customers') }}</th>
            <th>{{ t('common.items') }}</th>
            <th>{{ t('b2b.rfqStatus') }}</th>
            <th>Notes</th>
            <th />
          </tr>
        </thead>
        <tbody>
          <tr v-for="rfq in filtered" :key="rfq.id">
            <td>
              <div class="font-weight-medium">{{ rfq.number }}</div>
              <div class="text-caption text-medium-emphasis">{{ formatDate(rfq.createdAt) }}</div>
            </td>
            <td>
              <div>{{ rfq.customerName }}</div>
              <div class="text-caption text-medium-emphasis">{{ rfq.company || rfq.email }}</div>
            </td>
            <td>{{ rfq.items?.length || 0 }}</td>
            <td>
              <v-chip size="small" variant="tonal" :color="statusColor(rfq.status)" class="text-none">
                {{ rfq.status }}
              </v-chip>
            </td>
            <td class="text-medium-emphasis text-truncate" style="max-width: 180px">{{ rfq.notes || '—' }}</td>
            <td class="text-end text-nowrap">
              <v-btn size="small" variant="tonal" class="text-none me-1" @click="openQuote(rfq)">
                {{ t('admin.quoteRfq') }}
              </v-btn>
              <v-btn
                size="small"
                variant="text"
                color="error"
                class="text-none"
                :disabled="!['pending', 'rejected', 'cancelled'].includes(rfq.status)"
                @click="onDelete(rfq.id)"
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
        <p class="text-body-2 text-medium-emphasis mb-4">
          {{ selected.customerName }} · {{ selected.company || selected.email }}
        </p>

        <v-select
          v-model="form.status"
          :items="rfqStore.statuses"
          :label="t('b2b.rfqStatus')"
          variant="outlined"
          hide-details="auto"
          class="mb-3"
        />
        <v-textarea v-model="form.notes" label="Notes" variant="outlined" rows="2" hide-details="auto" class="mb-4" />

        <v-table density="compact" class="mb-4">
          <thead>
            <tr>
              <th>{{ t('admin.products') }}</th>
              <th>Qty</th>
              <th>Target</th>
              <th>{{ t('admin.quotedPrice') }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(line, idx) in form.items" :key="line.productId + idx">
              <td>
                <div class="font-weight-medium">{{ line.name?.[locale] || line.name?.en }}</div>
                <div class="text-caption text-medium-emphasis">{{ line.sku }}</div>
              </td>
              <td>{{ line.qty }}</td>
              <td>{{ line.targetPrice != null ? format(line.targetPrice) : '—' }}</td>
              <td style="max-width: 130px">
                <v-text-field
                  v-model.number="line.quotedPrice"
                  type="number"
                  density="compact"
                  variant="outlined"
                  hide-details
                />
              </td>
            </tr>
          </tbody>
        </v-table>

        <div class="d-flex justify-end ga-2 flex-wrap">
          <v-btn variant="tonal" class="text-none" @click="dialog = false">{{ t('common.cancel') }}</v-btn>
          <v-btn variant="tonal" color="error" class="text-none" @click="onReject">{{ t('admin.rejectRfq') }}</v-btn>
          <v-btn color="primary" class="text-none" @click="onSaveQuote">{{ t('admin.sendQuote') }}</v-btn>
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
const rfqStore = useRfqStore()
const { show } = useSnackbar()

const statusFilter = ref('all')
const dialog = ref(false)
const selected = ref(null)
const form = reactive({
  status: 'pending',
  notes: '',
  items: [],
})

const rfqs = computed(() => rfqStore.items || [])

const filtered = computed(() => {
  if (statusFilter.value === 'all') return rfqs.value
  return rfqs.value.filter((r) => r.status === statusFilter.value)
})

function statusColor(status) {
  const map = {
    pending: 'warning',
    quoted: 'info',
    accepted: 'success',
    rejected: 'error',
    cancelled: 'default',
  }
  return map[status] || 'default'
}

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

function openQuote(rfq) {
  selected.value = rfq
  form.status = rfq.status
  form.notes = rfq.notes || ''
  form.items = (rfq.items || []).map((i) => ({
    ...i,
    quotedPrice: i.quotedPrice != null ? i.quotedPrice : (i.targetPrice ?? 0),
  }))
  dialog.value = true
}

function onSaveQuote() {
  if (!selected.value) return
  rfqStore.setQuotedPrices(
    selected.value.id,
    form.items.map((i) => ({ productId: i.productId, quotedPrice: i.quotedPrice })),
  )
  rfqStore.updateStatus(selected.value.id, form.status === 'pending' ? 'quoted' : form.status, {
    notes: form.notes,
  })
  dialog.value = false
  show(t('common.save'))
}

function onReject() {
  if (!selected.value) return
  rfqStore.updateStatus(selected.value.id, 'rejected', { notes: form.notes })
  dialog.value = false
  show(t('admin.rejectRfq'))
}

function onDelete(id) {
  const ok = rfqStore.deleteRfq(id)
  show(ok ? t('common.delete') : t('common.empty'), ok ? 'success' : 'warning')
}
</script>
