<template>
  <div class="app-page">
    <v-container class="py-8">
      <h1 class="text-h4 font-weight-bold mb-6">{{ t('cart.title') }}</h1>

      <v-alert v-if="!cart.lineItems.length" type="info" variant="tonal" class="mb-6">
        {{ t('cart.empty') }}
        <template #append>
          <v-btn class="text-none" color="primary" to="/products" rounded="pill">
            {{ t('cart.emptyCta') }}
          </v-btn>
        </template>
      </v-alert>

      <v-row v-else>
        <v-col cols="12" md="8">
          <v-card
            v-for="line in cart.lineItems"
            :key="line.productId"
            class="dashboard-card pa-4 mb-4"
            elevation="0"
            border
          >
            <div class="d-flex flex-column flex-sm-row ga-4">
              <NuxtLink
                v-if="line.product"
                :to="`/products/${line.product.slug}`"
                class="text-decoration-none flex-shrink-0"
              >
                <img
                  :src="line.product.image"
                  :alt="productName(line.product)"
                  width="96"
                  height="96"
                  loading="lazy"
                  referrerpolicy="no-referrer"
                  class="rounded-lg"
                  style="object-fit: cover; display: block; background: rgb(var(--v-theme-surface-bright))"
                >
              </NuxtLink>

              <div class="flex-grow-1">
                <div class="d-flex justify-space-between align-start ga-2 mb-2">
                  <div>
                    <NuxtLink
                      v-if="line.product"
                      :to="`/products/${line.product.slug}`"
                      class="text-body-1 font-weight-bold text-decoration-none text-high-emphasis"
                    >
                      {{ productName(line.product) }}
                    </NuxtLink>
                    <p class="text-caption text-medium-emphasis mb-0">
                      {{ formatPrice(line.unitPrice) }}
                    </p>
                  </div>
                  <v-btn
                    icon
                    variant="text"
                    size="small"
                    :aria-label="t('cart.remove')"
                    @click="cart.removeItem(line.productId)"
                  >
                    <v-icon icon="mdi-delete-outline" />
                  </v-btn>
                </div>

                <div class="d-flex align-center justify-space-between flex-wrap ga-3">
                  <v-text-field
                    :model-value="line.qty"
                    type="number"
                    :label="t('product.qty')"
                    min="1"
                    density="compact"
                    hide-details
                    style="max-width: 110px"
                    @update:model-value="(v) => cart.updateQty(line.productId, v)"
                  />
                  <span class="font-weight-bold">
                    {{ formatPrice(line.lineTotal) }}
                  </span>
                </div>
              </div>
            </div>
          </v-card>
        </v-col>

        <v-col cols="12" md="4">
          <v-card class="dashboard-card" elevation="0" border>
            <h2 class="text-h6 font-weight-bold mb-4">{{ t('cart.summary') }}</h2>

            <div class="d-flex ga-2 mb-4">
              <v-text-field
                v-model="couponInput"
                :label="t('cart.coupon')"
                :placeholder="t('cart.couponPlaceholder')"
                density="comfortable"
                hide-details
                class="flex-grow-1"
              />
              <v-btn
                color="primary"
                class="text-none"
                rounded="pill"
                @click="applyCoupon"
              >
                {{ t('buttons.apply') }}
              </v-btn>
            </div>

            <div class="d-flex justify-space-between mb-2">
              <span class="text-medium-emphasis">{{ t('cart.subtotal') }}</span>
              <span>{{ formatPrice(cart.subtotal) }}</span>
            </div>
            <div class="d-flex justify-space-between mb-2">
              <span class="text-medium-emphasis">{{ t('cart.discount') }}</span>
              <span>-{{ formatPrice(cart.discount) }}</span>
            </div>
            <div class="d-flex justify-space-between mb-2">
              <span class="text-medium-emphasis">{{ t('cart.tax') }}</span>
              <span>{{ formatPrice(cart.tax) }}</span>
            </div>
            <div class="d-flex justify-space-between mb-4">
              <span class="text-medium-emphasis">{{ t('cart.shipping') }}</span>
              <span>{{ formatPrice(cart.shipping) }}</span>
            </div>
            <v-divider class="mb-4" />
            <div class="d-flex justify-space-between mb-6">
              <span class="text-h6 font-weight-bold">{{ t('cart.total') }}</span>
              <span class="text-h6 font-weight-bold">{{ formatPrice(cart.total) }}</span>
            </div>

            <v-btn
              block
              color="primary"
              class="text-none"
              size="large"
              rounded="pill"
              to="/checkout"
            >
              {{ t('cart.checkout') }}
            </v-btn>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script setup>
import { formatMoney } from '~/utils/formatMoney'

definePageMeta({ layout: 'storefront' })

const { t, locale } = useAppLocale()
const cart = useCartStore()
const { show } = useSnackbar()

const couponInput = ref(cart.couponCode || '')

function productName(product) {
  return product?.name?.[locale.value] || product?.name?.en || ''
}

function formatPrice(amount) {
  return formatMoney(amount, 'USD', locale.value)
}

function applyCoupon() {
  const result = cart.applyCoupon(couponInput.value)
  show(result.message, result.ok ? 'success' : 'error')
}
</script>
