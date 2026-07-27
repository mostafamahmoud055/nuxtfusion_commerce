<template>
  <div>
    <div class="mb-6 d-flex align-center justify-space-between flex-wrap ga-3">
      <div>
        <h1 class="text-h4 font-weight-bold text-high-emphasis dashboard-page-title mb-1">
          {{ t('admin.promotions') }}
        </h1>
        <p class="text-body-2 text-medium-emphasis mb-0">
          {{ t('discount.engine') }} · {{ t('admin.coupons') }} · Buy X Get Y · Bundle · Seasonal
        </p>
      </div>
      <v-btn color="primary" class="text-none" prepend-icon="mdi-plus" @click="openCreate">
        {{ t('buttons.add') }}
      </v-btn>
    </div>

    <v-row class="mb-4">
      <v-col v-for="card in summaryCards" :key="card.label" cols="6" sm="3">
        <v-card class="dashboard-card" elevation="0">
          <p class="text-caption text-medium-emphasis mb-1">{{ card.label }}</p>
          <p class="text-h5 font-weight-bold dashboard-stat-value mb-0">{{ card.value }}</p>
        </v-card>
      </v-col>
    </v-row>

    <v-tabs v-model="tab" color="primary" class="mb-4">
      <v-tab value="all" class="text-none">All</v-tab>
      <v-tab value="coupon" class="text-none">{{ t('admin.coupons') }}</v-tab>
      <v-tab value="bxgy" class="text-none">Buy X Get Y</v-tab>
      <v-tab value="bundle" class="text-none">Bundle</v-tab>
      <v-tab value="seasonal" class="text-none">{{ t('discount.seasonal') }}</v-tab>
      <v-tab value="brand" class="text-none">{{ t('discount.brand') }}</v-tab>
      <v-tab value="invoice" class="text-none">{{ t('discount.invoice') }}</v-tab>
    </v-tabs>

    <v-card class="dashboard-card" elevation="0">
      <v-table>
        <thead>
          <tr>
            <th>{{ t('admin.coupons') }}</th>
            <th>{{ t('admin.discountRules') }}</th>
            <th>Type</th>
            <th>Scope</th>
            <th>Value</th>
            <th>Channels</th>
            <th>Window</th>
            <th>Status</th>
            <th />
          </tr>
        </thead>
        <tbody>
          <tr v-for="rule in filtered" :key="rule.id">
            <td class="font-weight-medium">{{ rule.code }}</td>
            <td>{{ rule.name?.[locale] || rule.name?.en }}</td>
            <td>
              <v-chip size="small" variant="tonal" class="text-none">{{ rule.type }}</v-chip>
            </td>
            <td class="text-medium-emphasis">{{ rule.category || 'coupon' }}</td>
            <td>{{ formatValue(rule) }}</td>
            <td class="text-medium-emphasis">{{ rule.channels?.join(', ') }}</td>
            <td class="text-caption text-medium-emphasis">
              {{ formatDate(rule.startsAt) }}
              <span v-if="rule.endsAt"> → {{ formatDate(rule.endsAt) }}</span>
            </td>
            <td>
              <v-chip
                size="small"
                variant="tonal"
                :color="rule.active ? 'success' : 'default'"
                class="text-none"
              >
                {{ rule.active ? 'active' : 'inactive' }}
              </v-chip>
            </td>
            <td class="text-end text-nowrap">
              <v-btn size="small" variant="tonal" class="text-none me-1" @click="onToggle(rule.id)">
                {{ rule.active ? 'Disable' : 'Enable' }}
              </v-btn>
              <v-btn size="small" variant="text" class="text-none" @click="openEdit(rule)">
                {{ t('common.edit') }}
              </v-btn>
              <v-btn size="small" variant="text" color="error" class="text-none" @click="onDelete(rule.id)">
                {{ t('common.delete') }}
              </v-btn>
            </td>
          </tr>
        </tbody>
      </v-table>
      <p v-if="!filtered.length" class="text-body-2 text-medium-emphasis mb-0 pa-4">{{ t('common.empty') }}</p>
    </v-card>

    <v-dialog v-model="dialog" max-width="560">
      <v-card class="pa-4">
        <h3 class="text-h6 font-weight-bold mb-4">
          {{ editingId ? t('common.edit') : t('buttons.add') }} · {{ t('admin.discountRules') }}
        </h3>
        <v-text-field v-model="form.code" label="Code" variant="outlined" hide-details="auto" class="mb-3" />
        <v-text-field v-model="form.name" :label="t('admin.discountRules')" variant="outlined" hide-details="auto" class="mb-3" />
        <v-select
          v-model="form.category"
          :items="categoryOptions"
          :label="t('discount.engine')"
          variant="outlined"
          hide-details="auto"
          class="mb-3"
        />
        <v-select
          v-model="form.type"
          :items="['percent', 'fixed', 'shipping', 'bxgy', 'bundle']"
          label="Type"
          variant="outlined"
          hide-details="auto"
          class="mb-3"
        />
        <v-text-field
          v-model.number="form.value"
          label="Value"
          type="number"
          variant="outlined"
          hide-details="auto"
          class="mb-3"
        />
        <v-switch v-model="form.active" color="primary" hide-details density="compact" label="Active" class="mb-4" />
        <div class="d-flex justify-end ga-2">
          <v-btn variant="tonal" class="text-none" @click="dialog = false">{{ t('common.cancel') }}</v-btn>
          <v-btn color="primary" class="text-none" @click="onSave">{{ t('common.save') }}</v-btn>
        </div>
      </v-card>
    </v-dialog>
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

const tab = ref('all')
const dialog = ref(false)
const editingId = ref(null)
const form = reactive({
  code: '',
  name: '',
  category: 'coupon',
  type: 'percent',
  value: 10,
  active: true,
})

const categoryOptions = ['coupon', 'bxgy', 'bundle', 'seasonal', 'brand', 'invoice', 'product']

const filtered = computed(() => admin.discountsByCategory(tab.value))

const summaryCards = computed(() => [
  { label: t('admin.discountRules'), value: String(admin.discountRules.length) },
  { label: 'Buy X Get Y', value: String(admin.discountsByCategory('bxgy').length) },
  { label: 'Bundle', value: String(admin.discountsByCategory('bundle').length) },
  { label: t('discount.seasonal'), value: String(admin.discountsByCategory('seasonal').length) },
])

function formatValue(rule) {
  if (rule.type === 'percent' || rule.type === 'bundle') return `${rule.value}%`
  if (rule.type === 'shipping') return 'Free shipping'
  if (rule.type === 'bxgy') return `Buy ${rule.buyQty} Get ${rule.getQty}`
  return formatMoney(rule.value, 'EGP', locale.value)
}

function formatDate(value) {
  if (!value) return '—'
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

function onToggle(id) {
  admin.toggleDiscountRule(id)
  show(t('common.save'))
}

function openCreate() {
  editingId.value = null
  form.code = ''
  form.name = ''
  form.category = tab.value === 'all' ? 'coupon' : tab.value
  form.type = 'percent'
  form.value = 10
  form.active = true
  dialog.value = true
}

function openEdit(rule) {
  editingId.value = rule.id
  form.code = rule.code || ''
  form.name = rule.name?.[locale.value] || rule.name?.en || ''
  form.category = rule.category || 'coupon'
  form.type = rule.type || 'percent'
  form.value = rule.value ?? 0
  form.active = !!rule.active
  dialog.value = true
}

function onSave() {
  if (!form.code.trim()) {
    show(t('common.empty'), 'warning')
    return
  }
  const existing = editingId.value ? admin.getDiscountById(editingId.value) : null
  admin.upsertDiscountRule({
    id: editingId.value || `disc-${Date.now()}`,
    code: form.code.trim().toUpperCase(),
    name: { en: form.name || form.code, ar: form.name || form.code },
    type: form.type,
    value: Number(form.value) || 0,
    channels: existing?.channels || ['retail'],
    minSubtotal: existing?.minSubtotal ?? 0,
    maxUses: existing?.maxUses ?? null,
    active: form.active,
    startsAt: existing?.startsAt || new Date().toISOString(),
    endsAt: existing?.endsAt ?? null,
    category: form.category,
    buyQty: existing?.buyQty,
    getQty: existing?.getQty,
  })
  dialog.value = false
  show(t('common.save'))
}

function onDelete(id) {
  admin.deleteDiscountRule(id)
  show(t('common.delete'))
}
</script>
