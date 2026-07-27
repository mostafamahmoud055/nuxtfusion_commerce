<template>
  <div>
    <div class="mb-6">
      <h1 class="text-h4 font-weight-bold text-high-emphasis dashboard-page-title">
        {{ t('admin.settings') }}
      </h1>
      <p class="text-body-1 text-medium-emphasis mt-1 mb-0">
        {{ t('admin.stores') }} · {{ t('admin.languages') }} · {{ t('admin.currencies') }}
      </p>
    </div>

    <v-row>
      <v-col cols="12" md="6">
        <v-card class="dashboard-card" elevation="0">
          <h2 class="text-h6 font-weight-bold dashboard-section-title mb-4">{{ t('admin.stores') }}</h2>
          <v-text-field
            v-model="form.storeName"
            :label="t('common.appName')"
            variant="outlined"
            hide-details="auto"
            class="mb-3"
          />
          <v-text-field
            v-model="form.supportEmail"
            :label="t('auth.email')"
            variant="outlined"
            hide-details="auto"
            class="mb-3"
          />
          <v-select
            v-model="form.defaultCurrency"
            :items="['EGP', 'USD', 'EUR', 'SAR']"
            :label="t('admin.currencies')"
            variant="outlined"
            hide-details="auto"
            class="mb-3"
          />
          <v-select
            v-model="form.defaultLocale"
            :items="[
              { title: t('locale.en'), value: 'en' },
              { title: t('locale.ar'), value: 'ar' },
            ]"
            :label="t('admin.languages')"
            variant="outlined"
            hide-details="auto"
            class="mb-6"
          />
          <v-btn color="primary" class="text-none" @click="onSave">{{ t('common.save') }}</v-btn>
        </v-card>
      </v-col>

      <v-col cols="12" md="6">
        <v-card class="dashboard-card" elevation="0">
          <h2 class="text-h6 font-weight-bold dashboard-section-title mb-4">{{ t('admin.taxes') }}</h2>
          <v-text-field
            v-model.number="form.taxRate"
            label="VAT %"
            type="number"
            variant="outlined"
            hide-details="auto"
            class="mb-3"
          />
          <v-switch
            v-model="form.taxInclusive"
            label="Prices include tax"
            color="primary"
            hide-details
            class="mb-3"
          />
          <v-switch
            v-model="form.multiStore"
            label="Multi-store enabled"
            color="primary"
            hide-details
            class="mb-3"
          />
          <v-switch
            v-model="form.guestCheckout"
            label="Guest checkout"
            color="primary"
            hide-details
          />
        </v-card>
      </v-col>
    </v-row>
  </div>
</template>

<script setup>
definePageMeta({
  layout: 'admin',
  middleware: ['admin'],
})

const { t } = useAppLocale()
const { show } = useSnackbar()

const form = reactive({
  storeName: 'NextFusion Commerce',
  supportEmail: 'support@nextfusion.demo',
  defaultCurrency: 'EGP',
  defaultLocale: 'en',
  taxRate: 14,
  taxInclusive: false,
  multiStore: true,
  guestCheckout: true,
})

function onSave() {
  show(t('common.save'))
}
</script>
