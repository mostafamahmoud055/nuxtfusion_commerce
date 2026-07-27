<template>
  <div class="app-page">
    <v-container class="py-8">
      <v-card class="dashboard-card" elevation="0" border>
        <h1 class="text-h4 font-weight-bold mb-4">{{ t('cms.faqTitle') }}</h1>
        <p class="text-body-1 text-medium-emphasis mb-6" style="max-width: 48rem">
          {{ t('cms.faqBody') }}
        </p>
        <v-expansion-panels variant="accordion" rounded="lg">
          <v-expansion-panel
            v-for="(item, index) in faqItems"
            :key="index"
            :title="item.q"
            :text="item.a"
          />
        </v-expansion-panels>
      </v-card>
    </v-container>
  </div>
</template>

<script setup>
definePageMeta({ layout: 'storefront' })

const { t } = useAppLocale()

const faqItems = computed(() => [
  { q: t('cart.shipping'), a: t('cms.faqBody') },
  { q: t('nav.b2b'), a: t('cms.aboutBody') },
  { q: t('account.tracking'), a: t('cms.contactBody') },
])
</script>
