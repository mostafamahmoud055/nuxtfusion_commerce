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
          <v-alert
            v-for="issue in blockingIssues"
            :key="issue.code"
            type="warning"
            variant="tonal"
            class="mb-4"
          >
            {{ constraintMessage(issue) }}
          </v-alert>

          <v-alert
            v-for="issue in hintIssues"
            :key="`${issue.code}-${issue.productId}`"
            type="info"
            variant="tonal"
            class="mb-4"
          >
            {{ constraintMessage(issue) }}
          </v-alert>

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
                      {{ format(line.unitPrice) }}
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
                    {{ format(line.lineTotal) }}
                  </span>
                </div>
              </div>
            </div>
          </v-card>

          <v-card class="dashboard-card pa-4" elevation="0" border>
            <p class="text-body-2 text-medium-emphasis mb-2">{{ t('cart.tryCoupons') }}</p>
            <div class="d-flex flex-wrap ga-2">
              <v-chip
                v-for="code in sampleCoupons"
                :key="code"
                size="small"
                variant="tonal"
                class="text-none"
                @click="quickCoupon(code)"
              >
                {{ code }}
              </v-chip>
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

            <v-switch
              v-if="auth.isAuthenticated && loyalty.redeemableValue > 0"
              :model-value="loyalty.redeemEnabled"
              color="primary"
              hide-details
              class="mb-4"
              :label="`${t('loyalty.redeem')} (${format(loyalty.redeemableValue)})`"
              @update:model-value="loyalty.setRedeemEnabled"
            />

            <div class="d-flex justify-space-between mb-2">
              <span class="text-medium-emphasis">{{ t('cart.subtotal') }}</span>
              <span>{{ format(cart.subtotal) }}</span>
            </div>
            <div class="d-flex justify-space-between mb-2">
              <span class="text-medium-emphasis">{{ t('cart.discount') }}</span>
              <span>-{{ format(cart.discount) }}</span>
            </div>
            <div v-if="cart.loyaltyDiscount" class="d-flex justify-space-between mb-2">
              <span class="text-medium-emphasis">{{ t('loyalty.pointsDiscount') }}</span>
              <span>-{{ format(cart.loyaltyDiscount) }}</span>
            </div>
            <div class="d-flex justify-space-between mb-2">
              <span class="text-medium-emphasis">{{ t('cart.tax') }}</span>
              <span>{{ format(cart.tax) }}</span>
            </div>
            <div class="d-flex justify-space-between mb-4">
              <span class="text-medium-emphasis">{{ t('cart.shipping') }}</span>
              <span>{{ format(cart.shipping) }}</span>
            </div>
            <v-divider class="mb-4" />
            <div class="d-flex justify-space-between mb-6">
              <span class="text-h6 font-weight-bold">{{ t('cart.total') }}</span>
              <span class="text-h6 font-weight-bold">{{ format(cart.total) }}</span>
            </div>

            <v-btn
              block
              color="primary"
              class="text-none"
              size="large"
              rounded="pill"
              :disabled="!cart.canCheckout"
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
definePageMeta({ layout: 'storefront' })

const { t, locale } = useAppLocale()
const { format } = useMoney()
const cart = useCartStore()
const auth = useAuthStore()
const loyalty = useLoyaltyStore()
const { show } = useSnackbar()

const couponInput = ref(cart.couponCode || '')
const sampleCoupons = ['SAVE10', 'BUY2GET1', 'OFFICESET', 'NEXTECH10', 'RAMADAN20', 'FREESHIP']

const blockingIssues = computed(() =>
  cart.orderConstraints.issues.filter((i) => i.code === 'moq' || i.code === 'min_order'),
)
const hintIssues = computed(() =>
  cart.orderConstraints.issues.filter((i) => i.code === 'line_moq'),
)

function productName(product) {
  return product?.name?.[locale.value] || product?.name?.en || ''
}

function constraintMessage(issue) {
  if (issue.code === 'moq') {
    return t('cart.moqError', { required: issue.required, current: issue.current })
  }
  if (issue.code === 'min_order') {
    return t('cart.minOrderError', {
      required: format(issue.required),
      current: format(issue.current),
    })
  }
  if (issue.code === 'line_moq') {
    const name = issue.productName?.[locale.value] || issue.productName?.en || ''
    return t('cart.lineMoqHint', { product: name, required: issue.required })
  }
  return ''
}

function applyCoupon() {
  const result = cart.applyCoupon(couponInput.value)
  show(result.message, result.ok ? 'success' : 'error')
}

function quickCoupon(code) {
  couponInput.value = code
  applyCoupon()
}
</script>
