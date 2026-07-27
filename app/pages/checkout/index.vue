<template>
  <div class="app-page">
    <v-container class="py-8">
      <h1 class="text-h4 font-weight-bold mb-6">{{ t('checkout.title') }}</h1>

      <v-alert v-if="!cart.lineItems.length" type="warning" variant="tonal">
        {{ t('cart.empty') }}
        <template #append>
          <v-btn class="text-none" to="/products" rounded="pill">
            {{ t('cart.emptyCta') }}
          </v-btn>
        </template>
      </v-alert>

      <template v-else>
        <v-alert
          v-for="issue in blockingIssues"
          :key="issue.code"
          type="warning"
          variant="tonal"
          class="mb-4"
        >
          {{ constraintMessage(issue) }}
        </v-alert>

      <v-row>
        <v-col cols="12" md="8">
          <v-card class="dashboard-card" elevation="0" border>
            <v-stepper
              v-model="step"
              alt-labels
              flat
              class="bg-transparent"
            >
              <v-stepper-header>
                <v-stepper-item :value="1" :title="t('checkout.stepAddress')" />
                <v-divider />
                <v-stepper-item :value="2" :title="t('checkout.stepShipping')" />
                <v-divider />
                <v-stepper-item :value="3" :title="t('checkout.stepPayment')" />
                <v-divider />
                <v-stepper-item :value="4" :title="t('checkout.stepReview')" />
              </v-stepper-header>

              <v-stepper-window>
                <v-stepper-window-item :value="1">
                  <div class="pa-2 pa-md-4">
                    <div
                      v-if="!auth.isAuthenticated"
                      class="d-flex flex-wrap ga-2 mb-4"
                    >
                      <v-chip color="info" variant="tonal" class="text-none">
                        {{ t('checkout.guestCheckout') }}
                      </v-chip>
                      <v-btn
                        variant="text"
                        class="text-none"
                        size="small"
                        to="/signin"
                        rounded="pill"
                      >
                        {{ t('checkout.login') }}
                      </v-btn>
                    </div>

                    <h2 class="text-h6 font-weight-bold mb-4">
                      {{ t('checkout.shippingAddress') }}
                    </h2>
                    <v-row dense>
                      <v-col cols="12" sm="6">
                        <v-text-field
                          v-model="address.fullName"
                          :label="t('checkout.fullName')"
                        />
                      </v-col>
                      <v-col cols="12" sm="6">
                        <v-text-field
                          v-model="address.phone"
                          :label="t('checkout.phone')"
                        />
                      </v-col>
                      <v-col cols="12">
                        <v-text-field
                          v-model="address.email"
                          :label="t('auth.email')"
                          type="email"
                        />
                      </v-col>
                      <v-col cols="12">
                        <v-text-field
                          v-model="address.line1"
                          :label="t('checkout.addressLine')"
                        />
                      </v-col>
                      <v-col cols="12" sm="4">
                        <v-text-field
                          v-model="address.city"
                          :label="t('checkout.city')"
                        />
                      </v-col>
                      <v-col cols="12" sm="4">
                        <v-text-field
                          v-model="address.country"
                          :label="t('checkout.country')"
                        />
                      </v-col>
                      <v-col cols="12" sm="4">
                        <v-text-field
                          v-model="address.postalCode"
                          :label="t('checkout.postalCode')"
                        />
                      </v-col>
                    </v-row>
                    <div class="d-flex justify-end mt-2">
                      <v-btn
                        color="primary"
                        class="text-none"
                        rounded="pill"
                        :disabled="!addressValid"
                        @click="step = 2"
                      >
                        {{ t('buttons.continue') }}
                      </v-btn>
                    </div>
                  </div>
                </v-stepper-window-item>

                <v-stepper-window-item :value="2">
                  <div class="pa-2 pa-md-4">
                    <h2 class="text-h6 font-weight-bold mb-4">
                      {{ t('checkout.shippingMethod') }}
                    </h2>
                    <v-radio-group v-model="shippingMethod" hide-details>
                      <v-radio
                        :label="t('checkout.shippingStandard')"
                        value="standard"
                      />
                      <v-radio
                        :label="t('checkout.shippingExpress')"
                        value="express"
                      />
                    </v-radio-group>
                    <div class="d-flex justify-space-between mt-6">
                      <v-btn
                        variant="text"
                        class="text-none"
                        rounded="pill"
                        @click="step = 1"
                      >
                        {{ t('common.back') }}
                      </v-btn>
                      <v-btn
                        color="primary"
                        class="text-none"
                        rounded="pill"
                        @click="step = 3"
                      >
                        {{ t('buttons.continue') }}
                      </v-btn>
                    </div>
                  </div>
                </v-stepper-window-item>

                <v-stepper-window-item :value="3">
                  <div class="pa-2 pa-md-4">
                    <h2 class="text-h6 font-weight-bold mb-4">
                      {{ t('checkout.paymentMethod') }}
                    </h2>
                    <v-radio-group v-model="paymentMethod" hide-details>
                      <v-radio
                        :label="t('checkout.paymentCard')"
                        value="card"
                      />
                      <v-radio
                        :label="t('checkout.paymentCod')"
                        value="cod"
                      />
                      <v-radio
                        v-if="auth.isWholesale"
                        :label="t('checkout.paymentNet30')"
                        value="net30"
                      />
                    </v-radio-group>
                    <div class="d-flex justify-space-between mt-6">
                      <v-btn
                        variant="text"
                        class="text-none"
                        rounded="pill"
                        @click="step = 2"
                      >
                        {{ t('common.back') }}
                      </v-btn>
                      <v-btn
                        color="primary"
                        class="text-none"
                        rounded="pill"
                        @click="step = 4"
                      >
                        {{ t('buttons.continue') }}
                      </v-btn>
                    </div>
                  </div>
                </v-stepper-window-item>

                <v-stepper-window-item :value="4">
                  <div class="pa-2 pa-md-4">
                    <h2 class="text-h6 font-weight-bold mb-4">
                      {{ t('checkout.orderReview') }}
                    </h2>

                    <v-list lines="two" class="mb-4 bg-transparent">
                      <v-list-item
                        v-for="line in cart.lineItems"
                        :key="line.productId"
                        :title="productName(line.product)"
                        :subtitle="`${line.qty} × ${formatPrice(line.unitPrice)}`"
                      >
                        <template #append>
                          {{ formatPrice(line.lineTotal) }}
                        </template>
                      </v-list-item>
                    </v-list>

                    <p class="text-body-2 mb-1">
                      <strong>{{ t('checkout.shippingAddress') }}:</strong>
                      {{ address.fullName }}, {{ address.line1 }},
                      {{ address.city }}, {{ address.country }}
                    </p>
                    <p class="text-body-2 mb-1">
                      <strong>{{ t('checkout.shippingMethod') }}:</strong>
                      {{ shippingMethodLabel }}
                    </p>
                    <p class="text-body-2 mb-4">
                      <strong>{{ t('checkout.paymentMethod') }}:</strong>
                      {{ paymentMethodLabel }}
                    </p>

                    <div class="d-flex justify-space-between">
                      <v-btn
                        variant="text"
                        class="text-none"
                        rounded="pill"
                        @click="step = 3"
                      >
                        {{ t('common.back') }}
                      </v-btn>
                      <v-btn
                        color="primary"
                        class="text-none"
                        size="large"
                        rounded="pill"
                        :loading="placing"
                        :disabled="!cart.canCheckout"
                        @click="placeOrder"
                      >
                        {{ t('checkout.placeOrder') }}
                      </v-btn>
                    </div>
                  </div>
                </v-stepper-window-item>
              </v-stepper-window>
            </v-stepper>
          </v-card>
        </v-col>

        <v-col cols="12" md="4">
          <v-card class="dashboard-card" elevation="0" border>
            <h2 class="text-h6 font-weight-bold mb-4">{{ t('cart.summary') }}</h2>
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
            <div class="d-flex justify-space-between">
              <span class="text-h6 font-weight-bold">{{ t('cart.total') }}</span>
              <span class="text-h6 font-weight-bold">{{ formatPrice(cart.total) }}</span>
            </div>
          </v-card>
        </v-col>
      </v-row>
      </template>
    </v-container>
  </div>
</template>

<script setup>
definePageMeta({ layout: 'storefront' })

const { t, locale } = useAppLocale()
const { format } = useMoney()
const auth = useAuthStore()
const cart = useCartStore()
const orders = useOrdersStore()
const router = useRouter()
const { show } = useSnackbar()

const step = ref(1)
const placing = ref(false)
const shippingMethod = ref('standard')
const paymentMethod = ref('card')

const address = reactive({
  fullName: auth.user?.name || '',
  email: auth.user?.email || '',
  phone: '',
  line1: '',
  city: 'Cairo',
  country: 'EG',
  postalCode: '',
})

const blockingIssues = computed(() =>
  cart.orderConstraints.issues.filter((i) => i.code === 'moq' || i.code === 'min_order'),
)

const addressValid = computed(() =>
  Boolean(
    address.fullName.trim()
    && address.line1.trim()
    && address.city.trim()
    && address.country.trim(),
  ),
)

const shippingMethodLabel = computed(() =>
  shippingMethod.value === 'express'
    ? t('checkout.shippingExpress')
    : t('checkout.shippingStandard'),
)

const paymentMethodLabel = computed(() => {
  if (paymentMethod.value === 'cod') return t('checkout.paymentCod')
  if (paymentMethod.value === 'net30') return t('checkout.paymentNet30')
  return t('checkout.paymentCard')
})

function productName(product) {
  return product?.name?.[locale.value] || product?.name?.en || ''
}

function formatPrice(amount) {
  return format(amount)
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
  return ''
}

async function placeOrder() {
  placing.value = true
  try {
    const result = orders.placeOrder({
      paymentMethod: paymentMethod.value,
      shippingAddress: {
        fullName: address.fullName,
        email: address.email,
        phone: address.phone,
        line1: address.line1,
        city: address.city,
        country: address.country,
        postalCode: address.postalCode,
        shippingMethod: shippingMethod.value,
      },
    })

    if (!result.ok) {
      show(result.message || t('cart.empty'), 'error')
      return
    }

    if (result.earnedPoints) {
      show(t('loyalty.earned', { points: result.earnedPoints }), 'success')
    }

    await router.push({
      path: '/checkout/confirmation',
      query: { order: result.order.number },
    })
  } finally {
    placing.value = false
  }
}
</script>
