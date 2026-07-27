<template>
  <div class="app-page">
    <v-container class="py-8">
      <v-card class="dashboard-card" elevation="0" border>
        <h1 class="text-h4 font-weight-bold mb-4">{{ t('cms.aboutTitle') }}</h1>
        <p class="text-body-1 text-medium-emphasis mb-0" style="max-width: 48rem">
          {{ t('cms.aboutBody') }}
        </p>
      </v-card>
    </v-container>
  </div>
</template>

<script setup>
definePageMeta({ layout: 'storefront' })

const { t } = useAppLocale()
</script>
