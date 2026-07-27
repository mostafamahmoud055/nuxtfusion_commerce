<template>
  <div>
    <div class="mb-6 d-flex align-center justify-space-between flex-wrap ga-3">
      <div>
        <h1 class="text-h4 font-weight-bold text-high-emphasis dashboard-page-title mb-1">
          {{ t('admin.pricing') }}
        </h1>
        <p class="text-body-2 text-medium-emphasis mb-0">{{ t('admin.priceLists') }} · {{ t('admin.pricingRules') }}</p>
      </div>
      <v-btn color="primary" class="text-none" prepend-icon="mdi-plus" @click="openCreate">
        {{ t('buttons.add') }}
      </v-btn>
    </div>

    <v-row class="mb-4">
      <v-col v-for="type in priceTypes" :key="type.key" cols="6" sm="4" md="3">
        <v-card class="dashboard-card text-center" elevation="0">
          <v-icon :icon="type.icon" size="22" class="mb-2" />
          <p class="text-caption font-weight-medium mb-0">{{ t(`pricing.${type.key}`) }}</p>
        </v-card>
      </v-col>
    </v-row>

    <v-card class="dashboard-card mb-4" elevation="0">
      <div class="d-flex align-center justify-space-between mb-4 flex-wrap ga-2">
        <h2 class="text-h6 font-weight-bold dashboard-section-title mb-0">{{ t('admin.priceLists') }}</h2>
        <v-chip size="small" variant="tonal" class="text-none">{{ priceLists.length }}</v-chip>
      </div>

      <v-table>
        <thead>
          <tr>
            <th>{{ t('admin.priceLists') }}</th>
            <th>Channel</th>
            <th>{{ t('common.currency') }}</th>
            <th>Default</th>
            <th>Status</th>
            <th />
          </tr>
        </thead>
        <tbody>
          <tr v-for="list in priceLists" :key="list.id">
            <td>
              <div class="font-weight-medium">{{ list.name?.[locale] || list.name?.en }}</div>
              <div class="text-caption text-medium-emphasis">
                {{ list.description?.[locale] || list.description?.en }}
              </div>
            </td>
            <td>
              <v-chip size="small" variant="tonal" class="text-none">{{ list.channel }}</v-chip>
            </td>
            <td>{{ list.currency }}</td>
            <td>{{ list.isDefault ? t('common.yes') : t('common.no') }}</td>
            <td>
              <v-chip
                size="small"
                variant="tonal"
                :color="list.active ? 'success' : 'default'"
                class="text-none"
              >
                {{ list.active ? 'active' : 'inactive' }}
              </v-chip>
            </td>
            <td class="text-end text-nowrap">
              <v-btn size="small" variant="tonal" class="text-none me-1" @click="onToggle(list.id)">
                {{ list.active ? 'Disable' : 'Enable' }}
              </v-btn>
              <v-btn size="small" variant="text" class="text-none" @click="openEdit(list)">
                {{ t('common.edit') }}
              </v-btn>
              <v-btn
                size="small"
                variant="text"
                color="error"
                class="text-none"
                :disabled="list.isDefault"
                @click="onDelete(list.id)"
              >
                {{ t('common.delete') }}
              </v-btn>
            </td>
          </tr>
        </tbody>
      </v-table>
    </v-card>

    <v-card class="dashboard-card" elevation="0">
      <h2 class="text-h6 font-weight-bold dashboard-section-title mb-4">{{ t('admin.pricingRules') }}</h2>
      <v-row>
        <v-col v-for="rule in pricingRules" :key="rule" cols="12" sm="6" md="4">
          <div class="d-flex align-center ga-2 pa-3 rounded-lg" style="background: rgba(var(--v-theme-on-surface), 0.03)">
            <v-icon icon="mdi-check-circle-outline" size="18" />
            <span class="text-body-2">{{ t(`pricing.${rule}`) }}</span>
          </div>
        </v-col>
      </v-row>
    </v-card>

    <v-dialog v-model="dialog" max-width="560">
      <v-card class="pa-4">
        <h3 class="text-h6 font-weight-bold mb-4">
          {{ editingId ? t('common.edit') : t('buttons.add') }} · {{ t('admin.priceLists') }}
        </h3>
        <v-text-field v-model="form.nameEn" label="Name (EN)" variant="outlined" hide-details="auto" class="mb-3" />
        <v-text-field v-model="form.nameAr" label="Name (AR)" variant="outlined" hide-details="auto" class="mb-3" />
        <v-select
          v-model="form.channel"
          :items="['retail', 'wholesale']"
          label="Channel"
          variant="outlined"
          hide-details="auto"
          class="mb-3"
        />
        <v-select
          v-model="form.currency"
          :items="['EGP', 'USD', 'EUR']"
          :label="t('common.currency')"
          variant="outlined"
          hide-details="auto"
          class="mb-3"
        />
        <v-textarea v-model="form.descriptionEn" label="Description (EN)" variant="outlined" rows="2" hide-details="auto" class="mb-3" />
        <div class="d-flex ga-4 flex-wrap mb-4">
          <v-switch v-model="form.active" color="primary" hide-details density="compact" label="Active" />
          <v-switch v-model="form.isDefault" color="primary" hide-details density="compact" label="Default" />
        </div>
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
const admin = useAdminStore()
const { show } = useSnackbar()

const dialog = ref(false)
const editingId = ref(null)
const form = reactive({
  nameEn: '',
  nameAr: '',
  channel: 'retail',
  currency: 'EGP',
  descriptionEn: '',
  active: true,
  isDefault: false,
})

const priceLists = computed(() => admin.priceLists)

const priceTypes = [
  { key: 'retail', icon: 'mdi-storefront-outline' },
  { key: 'wholesale', icon: 'mdi-domain' },
  { key: 'distributor', icon: 'mdi-truck-outline' },
  { key: 'dealer', icon: 'mdi-handshake-outline' },
  { key: 'vip', icon: 'mdi-star-outline' },
  { key: 'corporate', icon: 'mdi-office-building-outline' },
  { key: 'contract', icon: 'mdi-file-sign' },
  { key: 'promotional', icon: 'mdi-tag-outline' },
]

const pricingRules = [
  'customerGroup',
  'tier',
  'quantity',
  'timeBased',
  'regional',
  'currency',
]

function resetForm() {
  form.nameEn = ''
  form.nameAr = ''
  form.channel = 'retail'
  form.currency = 'EGP'
  form.descriptionEn = ''
  form.active = true
  form.isDefault = false
}

function openCreate() {
  editingId.value = null
  resetForm()
  dialog.value = true
}

function openEdit(list) {
  editingId.value = list.id
  form.nameEn = list.name?.en || ''
  form.nameAr = list.name?.ar || ''
  form.channel = list.channel || 'retail'
  form.currency = list.currency || 'EGP'
  form.descriptionEn = list.description?.en || ''
  form.active = !!list.active
  form.isDefault = !!list.isDefault
  dialog.value = true
}

function onSave() {
  if (!form.nameEn.trim()) {
    show(t('common.empty'), 'warning')
    return
  }
  admin.upsertPriceList({
    id: editingId.value || undefined,
    nameEn: form.nameEn,
    nameAr: form.nameAr || form.nameEn,
    channel: form.channel,
    currency: form.currency,
    descriptionEn: form.descriptionEn,
    active: form.active,
    isDefault: form.isDefault,
  })
  dialog.value = false
  show(t('common.save'))
}

function onToggle(id) {
  admin.togglePriceList(id)
  show(t('common.save'))
}

function onDelete(id) {
  const ok = admin.deletePriceList(id)
  show(ok ? t('common.delete') : t('common.empty'), ok ? 'success' : 'warning')
}
</script>
