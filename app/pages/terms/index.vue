<template>
  <div class="app-page">
    <v-container class="py-8" style="max-width: 860px">
      <v-card class="dashboard-card" elevation="0" border>
        <h1 class="text-h4 font-weight-bold mb-4">{{ t('cms.termsTitle') }}</h1>
        <p class="text-body-1 text-medium-emphasis mb-4" style="line-height: 1.8">
          {{ t('cms.termsIntro') }}
        </p>
        <div v-for="section in sections" :key="section.title" class="mb-5">
          <h2 class="text-h6 font-weight-bold mb-2">{{ section.title }}</h2>
          <p class="text-body-2 text-medium-emphasis mb-0" style="line-height: 1.75">
            {{ section.body }}
          </p>
        </div>
      </v-card>
    </v-container>
  </div>
</template>

<script setup>
definePageMeta({ layout: 'storefront' })

const { t } = useAppLocale()

const sections = computed(() => [
  { title: t('cms.termsAccountsTitle'), body: t('cms.termsAccountsBody') },
  { title: t('cms.termsOrdersTitle'), body: t('cms.termsOrdersBody') },
  { title: t('cms.termsLiabilityTitle'), body: t('cms.termsLiabilityBody') },
])
</script>
