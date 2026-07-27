<template>
  <div>
    <div class="mb-6">
      <h1 class="text-h4 font-weight-bold text-high-emphasis dashboard-page-title">
        {{ t('b2b.contractPricing') }}
      </h1>
      <p class="text-body-1 text-medium-emphasis mt-1 mb-0">
        {{ t('b2b.priceLists') }} · {{ t('b2b.contractPrices') }} · {{ t('b2b.discounts') }}
      </p>
    </div>

    <v-row class="mb-4">
      <v-col cols="12" sm="4">
        <v-card class="dashboard-card" elevation="0">
          <p class="text-caption text-medium-emphasis mb-1">{{ t('b2b.moq') }}</p>
          <p class="text-h5 font-weight-bold dashboard-stat-value mb-0">10 units</p>
        </v-card>
      </v-col>
      <v-col cols="12" sm="4">
        <v-card class="dashboard-card" elevation="0">
          <p class="text-caption text-medium-emphasis mb-1">{{ t('b2b.minOrderAmount') }}</p>
          <p class="text-h5 font-weight-bold dashboard-stat-value mb-0">
            {{ formatMoney(5000, 'EGP', locale) }}
          </p>
        </v-card>
      </v-col>
      <v-col cols="12" sm="4">
        <v-card class="dashboard-card" elevation="0">
          <p class="text-caption text-medium-emphasis mb-1">Payment terms</p>
          <p class="text-h5 font-weight-bold dashboard-stat-value mb-0">Net 30</p>
        </v-card>
      </v-col>
    </v-row>

    <v-card class="dashboard-card mb-4" elevation="0">
      <h2 class="text-h6 font-weight-bold dashboard-section-title mb-4">{{ t('b2b.priceLists') }}</h2>
      <v-table>
        <thead>
          <tr>
            <th>{{ t('b2b.priceLists') }}</th>
            <th>Channel</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="list in wholesaleLists" :key="list.id">
            <td>
              <div class="font-weight-medium">{{ list.name?.[locale] || list.name?.en }}</div>
              <div class="text-caption text-medium-emphasis">
                {{ list.description?.[locale] || list.description?.en }}
              </div>
            </td>
            <td>{{ list.channel }}</td>
            <td>
              <v-chip
                size="small"
                variant="tonal"
                :color="list.active ? 'success' : 'default'"
                class="text-none"
              >
                {{ list.active ? 'assigned' : 'inactive' }}
              </v-chip>
            </td>
          </tr>
        </tbody>
      </v-table>
    </v-card>

    <v-card class="dashboard-card" elevation="0">
      <h2 class="text-h6 font-weight-bold dashboard-section-title mb-4">{{ t('b2b.discounts') }}</h2>
      <v-table>
        <thead>
          <tr>
            <th>Code</th>
            <th>{{ t('b2b.discounts') }}</th>
            <th>Value</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="rule in wholesaleDiscounts" :key="rule.id">
            <td class="font-weight-medium">{{ rule.code }}</td>
            <td>{{ rule.name?.[locale] || rule.name?.en }}</td>
            <td>{{ rule.type === 'percent' ? `${rule.value}%` : formatMoney(rule.value, 'EGP', locale) }}</td>
          </tr>
        </tbody>
      </v-table>
    </v-card>
  </div>
</template>

<script setup>
import { formatMoney } from '~/utils/formatMoney'

definePageMeta({
  layout: 'portal',
  middleware: ['b2b'],
})

const { t, locale } = useAppLocale()
const admin = useAdminStore()

const wholesaleLists = computed(() =>
  admin.priceLists.filter((p) => p.channel === 'wholesale'),
)

const wholesaleDiscounts = computed(() =>
  admin.discountRules.filter((d) => d.channels?.includes('wholesale') && d.active),
)
</script>
