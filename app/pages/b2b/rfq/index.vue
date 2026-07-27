<template>
  <div>
    <div class="mb-6 d-flex align-center justify-space-between flex-wrap ga-3">
      <div>
        <h1 class="text-h4 font-weight-bold text-high-emphasis dashboard-page-title mb-1">
          {{ t('b2b.rfq') }}
        </h1>
        <p class="text-body-2 text-medium-emphasis mb-0">
          {{ t('b2b.submitRfq') }} · {{ t('b2b.approvedQuotations') }}
        </p>
      </div>
      <v-btn color="primary" class="text-none" prepend-icon="mdi-plus" @click="dialog = true">
        {{ t('b2b.submitRfq') }}
      </v-btn>
    </div>

    <v-card class="dashboard-card" elevation="0">
      <v-table v-if="rfqs.length">
        <thead>
          <tr>
            <th>RFQ</th>
            <th>{{ t('common.items') }}</th>
            <th>{{ t('b2b.rfqStatus') }}</th>
            <th>Notes</th>
            <th />
          </tr>
        </thead>
        <tbody>
          <tr v-for="rfq in rfqs" :key="rfq.id">
            <td>
              <div class="font-weight-medium">{{ rfq.number }}</div>
              <div class="text-caption text-medium-emphasis">{{ formatDate(rfq.createdAt) }}</div>
            </td>
            <td>{{ rfq.items?.length || 0 }}</td>
            <td>
              <v-chip size="small" variant="tonal" :color="statusColor(rfq.status)" class="text-none">
                {{ rfq.status }}
              </v-chip>
            </td>
            <td class="text-medium-emphasis text-truncate" style="max-width: 220px">{{ rfq.notes || '—' }}</td>
            <td class="text-end">
              <v-btn size="small" variant="text" class="text-none" @click="selected = rfq">
                {{ t('common.viewAll') }}
              </v-btn>
            </td>
          </tr>
        </tbody>
      </v-table>
      <p v-else class="text-body-2 text-medium-emphasis mb-0">{{ t('common.empty') }}</p>
    </v-card>

    <v-dialog v-model="dialog" max-width="560">
      <v-card class="pa-4">
        <h3 class="text-h6 font-weight-bold mb-4">{{ t('b2b.submitRfq') }}</h3>
        <v-select
          v-model="form.productId"
          :items="productOptions"
          item-title="title"
          item-value="value"
          :label="t('admin.products')"
          variant="outlined"
          hide-details="auto"
          class="mb-3"
        />
        <v-text-field
          v-model.number="form.qty"
          :label="t('b2b.moq')"
          type="number"
          min="1"
          variant="outlined"
          hide-details="auto"
          class="mb-3"
        />
        <v-text-field
          v-model.number="form.targetPrice"
          label="Target price"
          type="number"
          variant="outlined"
          hide-details="auto"
          class="mb-3"
        />
        <v-textarea
          v-model="form.notes"
          label="Notes"
          variant="outlined"
          hide-details="auto"
          rows="3"
          class="mb-4"
        />
        <div class="d-flex justify-end ga-2">
          <v-btn variant="tonal" class="text-none" @click="dialog = false">{{ t('common.cancel') }}</v-btn>
          <v-btn color="primary" class="text-none" @click="onSubmit">{{ t('buttons.submit') }}</v-btn>
        </div>
      </v-card>
    </v-dialog>

    <v-dialog :model-value="!!selected" max-width="640" @update:model-value="(v) => !v && (selected = null)">
      <v-card v-if="selected" class="pa-4">
        <h3 class="text-h6 font-weight-bold mb-2">{{ selected.number }}</h3>
        <p class="text-body-2 text-medium-emphasis mb-4">{{ selected.notes }}</p>
        <v-table density="compact">
          <thead>
            <tr>
              <th>{{ t('admin.products') }}</th>
              <th>Qty</th>
              <th>Target</th>
              <th>Quoted</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="line in selected.items" :key="line.productId">
              <td>{{ line.name?.[locale] || line.name?.en }}</td>
              <td>{{ line.qty }}</td>
              <td>{{ line.targetPrice != null ? formatMoney(line.targetPrice, 'EGP', locale) : '—' }}</td>
              <td>{{ line.quotedPrice != null ? formatMoney(line.quotedPrice, 'EGP', locale) : '—' }}</td>
            </tr>
          </tbody>
        </v-table>
        <div class="d-flex justify-end mt-4">
          <v-btn variant="tonal" class="text-none" @click="selected = null">{{ t('common.close') }}</v-btn>
        </div>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup>
import { formatMoney } from '~/utils/formatMoney'

definePageMeta({
  layout: 'portal',
  middleware: ['b2b'],
})

const { t, locale } = useAppLocale()
const rfqStore = useRfqStore()
const catalog = useCatalogStore()
const { show } = useSnackbar()

const dialog = ref(false)
const selected = ref(null)
const form = reactive({
  productId: null,
  qty: 50,
  targetPrice: null,
  notes: '',
})

const rfqs = computed(() => rfqStore.byCustomer || [])

const productOptions = computed(() =>
  (catalog.products || []).map((p) => ({
    title: `${p.name?.[locale.value] || p.name?.en} (${p.sku})`,
    value: p.id,
  })),
)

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

function statusColor(status) {
  const map = {
    pending: 'warning',
    quoted: 'info',
    approved: 'success',
    rejected: 'error',
    expired: 'default',
  }
  return map[status] || 'default'
}

function onSubmit() {
  if (!form.productId) {
    show(t('admin.products'))
    return
  }
  const result = rfqStore.create({
    productLines: [
      {
        productId: form.productId,
        qty: form.qty,
        targetPrice: form.targetPrice,
      },
    ],
    notes: form.notes,
  })
  show(result.ok ? t('b2b.submitRfq') : result.message)
  if (result.ok) {
    dialog.value = false
    form.productId = null
    form.notes = ''
  }
}
</script>
