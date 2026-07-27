<template>
  <div>
    <div class="mb-6 d-flex align-center ga-3 flex-wrap">
      <v-btn icon variant="text" to="/account/orders">
        <v-icon icon="mdi-arrow-left" />
      </v-btn>
      <div>
        <h1 class="text-h4 font-weight-bold text-high-emphasis dashboard-page-title mb-0">
          {{ order?.number || t('account.orders') }}
        </h1>
        <p v-if="order" class="text-body-2 text-medium-emphasis mb-0 mt-1">
          {{ formatDate(order.createdAt) }}
        </p>
      </div>
      <v-spacer />
      <v-chip
        v-if="order"
        size="small"
        variant="tonal"
        :color="statusColor(order.status)"
        class="text-none"
      >
        {{ order.status }}
      </v-chip>
    </div>

    <template v-if="order">
      <v-row class="dashboard-content-row">
        <v-col cols="12" md="8">
          <v-card class="dashboard-card mb-4" elevation="0">
            <h2 class="text-h6 font-weight-bold dashboard-section-title mb-4">{{ t('common.items') }}</h2>
            <v-table>
              <thead>
                <tr>
                  <th>{{ t('catalog.title') }}</th>
                  <th>{{ t('product.sku') }}</th>
                  <th>{{ t('product.qty') }}</th>
                  <th>{{ t('cart.total') }}</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="item in order.items" :key="`${item.productId}-${item.sku}`">
                  <td class="font-weight-medium">{{ localizedName(item.name) }}</td>
                  <td>{{ item.sku }}</td>
                  <td>{{ item.qty }}</td>
                  <td>{{ formatMoney(item.lineTotal, order.currency || 'EGP', locale) }}</td>
                </tr>
              </tbody>
            </v-table>
          </v-card>

          <v-card class="dashboard-card" elevation="0">
            <h2 class="text-h6 font-weight-bold dashboard-section-title mb-4">{{ t('account.tracking') }}</h2>
            <v-timeline density="compact" side="end">
              <v-timeline-item
                v-for="(step, index) in trackingSteps"
                :key="step.key"
                :dot-color="index <= activeStep ? 'primary' : undefined"
                size="small"
              >
                <div class="font-weight-medium">{{ step.label }}</div>
                <div class="text-caption text-medium-emphasis">{{ step.hint }}</div>
              </v-timeline-item>
            </v-timeline>
          </v-card>
        </v-col>

        <v-col cols="12" md="4">
          <v-card class="dashboard-card mb-4" elevation="0">
            <h2 class="text-h6 font-weight-bold dashboard-section-title mb-4">{{ t('cart.summary') }}</h2>
            <div class="d-flex justify-space-between mb-2">
              <span class="text-medium-emphasis">{{ t('cart.subtotal') }}</span>
              <span>{{ formatMoney(order.subtotal, order.currency || 'EGP', locale) }}</span>
            </div>
            <div class="d-flex justify-space-between mb-2">
              <span class="text-medium-emphasis">{{ t('cart.discount') }}</span>
              <span>{{ formatMoney(order.discount, order.currency || 'EGP', locale) }}</span>
            </div>
            <div class="d-flex justify-space-between mb-2">
              <span class="text-medium-emphasis">{{ t('cart.tax') }}</span>
              <span>{{ formatMoney(order.tax, order.currency || 'EGP', locale) }}</span>
            </div>
            <div class="d-flex justify-space-between mb-2">
              <span class="text-medium-emphasis">{{ t('cart.shipping') }}</span>
              <span>{{ formatMoney(order.shipping, order.currency || 'EGP', locale) }}</span>
            </div>
            <v-divider class="my-3" />
            <div class="d-flex justify-space-between">
              <span class="font-weight-bold">{{ t('cart.total') }}</span>
              <span class="font-weight-bold">{{ formatMoney(order.total, order.currency || 'EGP', locale) }}</span>
            </div>
          </v-card>

          <v-btn block color="primary" class="text-none" @click="onReorder">
            {{ t('account.reorder') }}
          </v-btn>
        </v-col>
      </v-row>
    </template>

    <v-card v-else class="dashboard-card" elevation="0">
      <p class="text-body-2 text-medium-emphasis mb-0">{{ t('common.empty') }}</p>
    </v-card>
  </div>
</template>

<script setup>
import { formatMoney } from '~/utils/formatMoney'

definePageMeta({
  layout: 'portal',
  middleware: ['auth'],
})

const { t, locale } = useAppLocale()
const route = useRoute()
const ordersStore = useOrdersStore()
const { show } = useSnackbar()

const order = computed(() => ordersStore.getById(route.params.id))

const statusOrder = ['pending', 'processing', 'shipped', 'delivered']

const activeStep = computed(() => {
  if (!order.value) return 0
  const idx = statusOrder.indexOf(order.value.status)
  return idx === -1 ? 0 : idx
})

const trackingSteps = computed(() => [
  { key: 'pending', label: 'pending', hint: order.value?.createdAt ? formatDate(order.value.createdAt) : '' },
  { key: 'processing', label: 'processing', hint: '' },
  { key: 'shipped', label: 'shipped', hint: '' },
  { key: 'delivered', label: 'delivered', hint: '' },
])

function localizedName(name) {
  if (!name) return ''
  if (typeof name === 'string') return name
  return name[locale.value] || name.en || ''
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

function statusColor(status) {
  const map = {
    pending: 'warning',
    processing: 'info',
    shipped: 'primary',
    delivered: 'success',
    cancelled: 'error',
  }
  return map[status] || 'default'
}

function onReorder() {
  if (!order.value) return
  const result = ordersStore.reorder(order.value.id)
  show(result.message || t('account.reorder'), result.ok ? 'success' : 'error')
  if (result.ok) navigateTo('/cart')
}
</script>
