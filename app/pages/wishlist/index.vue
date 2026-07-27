<template>
  <div class="app-page">
    <v-container class="py-8">
      <div class="d-flex align-center justify-space-between flex-wrap ga-3 mb-6">
        <h1 class="text-h4 font-weight-bold mb-0">{{ t('nav.wishlist') }}</h1>
        <v-btn
          v-if="wishlist.products.length"
          variant="text"
          class="text-none"
          rounded="pill"
          @click="wishlist.clear()"
        >
          {{ t('common.delete') }}
        </v-btn>
      </div>

      <v-alert v-if="!wishlist.products.length" type="info" variant="tonal">
        {{ t('common.empty') }}
        <template #append>
          <v-btn class="text-none" to="/products" rounded="pill">
            {{ t('cart.emptyCta') }}
          </v-btn>
        </template>
      </v-alert>

      <v-row v-else>
        <v-col
          v-for="product in wishlist.products"
          :key="product.id"
          cols="12"
          sm="6"
          md="4"
          lg="3"
        >
          <ProductCard :product="product" />
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script setup>
definePageMeta({ layout: 'storefront' })

const { t } = useAppLocale()
const wishlist = useWishlistStore()
</script>
