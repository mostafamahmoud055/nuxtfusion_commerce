<template>
  <div>
    <div class="mb-6">
      <h1 class="text-h4 font-weight-bold text-high-emphasis dashboard-page-title">
        {{ t('loyalty.title') }}
      </h1>
      <p class="text-body-1 text-medium-emphasis mt-1 mb-0">{{ t('loyalty.subtitle') }}</p>
    </div>

    <v-row class="dashboard-content-row mb-4">
      <v-col cols="12" sm="4">
        <v-card class="dashboard-card" elevation="0">
          <p class="text-caption text-medium-emphasis mb-1">{{ t('loyalty.balance') }}</p>
          <p class="text-h4 font-weight-bold dashboard-stat-value mb-0">{{ loyalty.balance }}</p>
        </v-card>
      </v-col>
      <v-col cols="12" sm="4">
        <v-card class="dashboard-card" elevation="0">
          <p class="text-caption text-medium-emphasis mb-1">{{ t('loyalty.redeemable') }}</p>
          <p class="text-h4 font-weight-bold dashboard-stat-value mb-0">{{ format(loyalty.redeemableValue) }}</p>
        </v-card>
      </v-col>
      <v-col cols="12" sm="4">
        <v-card class="dashboard-card" elevation="0">
          <p class="text-caption text-medium-emphasis mb-1">{{ t('loyalty.earnRate') }}</p>
          <p class="text-body-1 font-weight-bold mb-0">{{ t('loyalty.earnRateValue') }}</p>
          <p class="text-caption text-medium-emphasis mb-0">{{ t('loyalty.redeemRateValue') }}</p>
        </v-card>
      </v-col>
    </v-row>

    <v-card class="dashboard-card" elevation="0">
      <h2 class="text-h6 font-weight-bold dashboard-section-title mb-4">{{ t('loyalty.history') }}</h2>
      <v-table v-if="loyalty.history.length">
        <thead>
          <tr>
            <th>{{ t('loyalty.type') }}</th>
            <th>{{ t('loyalty.points') }}</th>
            <th>{{ t('loyalty.note') }}</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in loyalty.history" :key="row.id">
            <td>
              <v-chip
                size="small"
                variant="tonal"
                :color="row.type === 'earn' ? 'success' : 'warning'"
                class="text-none"
              >
                {{ row.type }}
              </v-chip>
            </td>
            <td class="font-weight-medium">{{ row.points > 0 ? `+${row.points}` : row.points }}</td>
            <td>{{ row.note?.[locale] || row.note?.en }}</td>
            <td class="text-caption">{{ formatDate(row.createdAt) }}</td>
          </tr>
        </tbody>
      </v-table>
      <p v-else class="text-body-2 text-medium-emphasis mb-0">{{ t('common.empty') }}</p>
    </v-card>
  </div>
</template>

<script setup>
definePageMeta({
  layout: 'portal',
  middleware: ['auth'],
})

const { t, locale } = useAppLocale()
const { format } = useMoney()
const loyalty = useLoyaltyStore()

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
</script>
