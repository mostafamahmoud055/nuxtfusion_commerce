<template>
  <div>
    <div class="mb-6">
      <h1 class="text-h4 font-weight-bold text-high-emphasis dashboard-page-title">
        {{ t('admin.shipping') }}
      </h1>
      <p class="text-body-1 text-medium-emphasis mt-1 mb-0">
        {{ t('admin.shippingMethods') }} · {{ t('admin.shippingZones') }} · {{ t('admin.shippingRates') }}
      </p>
    </div>

    <v-card class="dashboard-card mb-4" elevation="0">
      <h2 class="text-h6 font-weight-bold dashboard-section-title mb-4">{{ t('admin.shippingMethods') }}</h2>
      <v-table>
        <thead>
          <tr>
            <th>{{ t('admin.shippingMethods') }}</th>
            <th>{{ t('admin.shippingCompanies') }}</th>
            <th>ETA</th>
            <th>{{ t('admin.shippingRates') }}</th>
            <th>Status</th>
            <th />
          </tr>
        </thead>
        <tbody>
          <tr v-for="method in ops.shippingMethods" :key="method.id">
            <td class="font-weight-medium">{{ method.name?.[locale] || method.name?.en }}</td>
            <td>{{ method.carrier }}</td>
            <td>{{ method.etaDays }} {{ locale === 'ar' ? 'يوم' : 'days' }}</td>
            <td>
              <v-text-field
                :model-value="method.rate"
                type="number"
                density="compact"
                variant="outlined"
                hide-details
                style="max-width: 110px"
                @update:model-value="(v) => onRate(method.id, v)"
              />
            </td>
            <td>
              <v-chip size="small" variant="tonal" :color="method.active ? 'success' : 'default'" class="text-none">
                {{ method.active ? 'active' : 'inactive' }}
              </v-chip>
            </td>
            <td class="text-end">
              <v-btn size="small" variant="tonal" class="text-none" @click="onToggle(method.id)">
                {{ method.active ? 'Disable' : 'Enable' }}
              </v-btn>
            </td>
          </tr>
        </tbody>
      </v-table>
    </v-card>

    <v-card class="dashboard-card" elevation="0">
      <h2 class="text-h6 font-weight-bold dashboard-section-title mb-4">{{ t('admin.shippingZones') }}</h2>
      <v-table>
        <thead>
          <tr>
            <th>Zone</th>
            <th>Cities</th>
            <th>Rate modifier</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="zone in ops.shippingZones" :key="zone.id">
            <td class="font-weight-medium">{{ zone.name }}</td>
            <td>{{ zone.cities.join(', ') }}</td>
            <td>×{{ zone.rateModifier }}</td>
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
const ops = useOpsStore()
const { show } = useSnackbar()

function onToggle(id) {
  ops.toggleShippingMethod(id)
  show(t('common.save'))
}

function onRate(id, rate) {
  ops.updateShippingRate(id, rate)
}
</script>
