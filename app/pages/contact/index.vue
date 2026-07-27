<template>
  <div class="app-page">
    <v-container class="py-8">
      <v-card class="dashboard-card" elevation="0" border>
        <h1 class="text-h4 font-weight-bold mb-4">{{ t('cms.contactTitle') }}</h1>
        <p class="text-body-1 text-medium-emphasis mb-6" style="max-width: 48rem">
          {{ t('cms.contactBody') }}
        </p>
        <v-row dense style="max-width: 40rem">
          <v-col cols="12" sm="6">
            <v-text-field :label="t('auth.name')" />
          </v-col>
          <v-col cols="12" sm="6">
            <v-text-field :label="t('auth.email')" type="email" />
          </v-col>
          <v-col cols="12">
            <v-textarea :label="t('cms.contactTitle')" rows="4" />
          </v-col>
          <v-col cols="12">
            <v-btn color="primary" class="text-none" rounded="pill" @click="submit">
              {{ t('buttons.submit') }}
            </v-btn>
          </v-col>
        </v-row>
      </v-card>
    </v-container>
  </div>
</template>

<script setup>
definePageMeta({ layout: 'storefront' })

const { t } = useAppLocale()
const { show } = useSnackbar()

function submit() {
  show(t('buttons.submit'), 'success')
}
</script>
