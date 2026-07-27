<template>
  <div class="app-page">
    <v-container class="py-8">
      <v-card class="dashboard-card text-center pa-8 mx-auto" elevation="0" border style="max-width: 560px">
        <v-icon icon="mdi-check-circle" color="success" size="64" class="mb-4" />
        <h1 class="text-h4 font-weight-bold mb-2">{{ t('checkout.confirmation') }}</h1>
        <p class="text-body-1 text-medium-emphasis mb-4">
          {{ t('checkout.confirmationMessage') }}
        </p>
        <p v-if="orderNumber" class="text-body-1 mb-6">
          <strong>{{ t('checkout.orderNumber') }}:</strong> {{ orderNumber }}
        </p>
        <div class="d-flex justify-center flex-wrap ga-2">
          <v-btn color="primary" class="text-none" rounded="pill" to="/">
            {{ t('checkout.backToHome') }}
          </v-btn>
          <v-btn variant="outlined" class="text-none" rounded="pill" to="/products">
            {{ t('cart.emptyCta') }}
          </v-btn>
        </div>
      </v-card>
    </v-container>
  </div>
</template>

<script setup>
definePageMeta({ layout: 'storefront' })

const { t } = useAppLocale()
const route = useRoute()

const orderNumber = computed(() => route.query.order || '')
</script>
