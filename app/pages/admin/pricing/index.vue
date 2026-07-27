<template>
  <div>
    <div class="mb-6">
      <h1 class="text-h4 font-weight-bold text-high-emphasis dashboard-page-title">
        {{ t('admin.pricing') }}
      </h1>
      <p class="text-body-1 text-medium-emphasis mt-1 mb-0">{{ t('admin.priceLists') }} · {{ t('admin.pricingRules') }}</p>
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
            <td class="text-end">
              <v-btn
                size="small"
                variant="tonal"
                class="text-none"
                @click="onToggle(list.id)"
              >
                {{ list.active ? 'Disable' : 'Enable' }}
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

function onToggle(id) {
  admin.togglePriceList(id)
  show(t('common.save'))
}
</script>
