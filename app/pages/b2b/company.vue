<template>
  <div>
    <div class="mb-6">
      <h1 class="text-h4 font-weight-bold text-high-emphasis dashboard-page-title">
        {{ t('b2b.companyProfile') }}
      </h1>
      <p class="text-body-1 text-medium-emphasis mt-1 mb-0">{{ t('b2b.taxInfo') }} · {{ t('b2b.branches') }}</p>
    </div>

    <v-row>
      <v-col cols="12" md="7">
        <v-card class="dashboard-card" elevation="0">
          <v-form @submit.prevent="onSave">
            <v-text-field
              v-model="form.company"
              :label="t('b2b.companyProfile')"
              variant="outlined"
              hide-details="auto"
              class="mb-3"
            />
            <v-text-field
              v-model="form.contactName"
              :label="t('auth.name')"
              variant="outlined"
              hide-details="auto"
              class="mb-3"
            />
            <v-text-field
              v-model="form.email"
              :label="t('auth.email')"
              variant="outlined"
              hide-details="auto"
              class="mb-3"
            />
            <v-text-field
              v-model="form.taxId"
              :label="t('b2b.taxInfo')"
              variant="outlined"
              hide-details="auto"
              class="mb-3"
            />
            <v-text-field
              v-model="form.city"
              label="City"
              variant="outlined"
              hide-details="auto"
              class="mb-6"
            />
            <v-btn type="submit" color="primary" class="text-none">{{ t('common.save') }}</v-btn>
          </v-form>
        </v-card>
      </v-col>
      <v-col cols="12" md="5">
        <v-card class="dashboard-card" elevation="0">
          <h2 class="text-h6 font-weight-bold dashboard-section-title mb-4">{{ t('b2b.branches') }}</h2>
          <div v-for="branch in branches" :key="branch.name" class="mb-4">
            <p class="font-weight-medium mb-0">{{ branch.name }}</p>
            <p class="text-body-2 text-medium-emphasis mb-0">{{ branch.address }}</p>
          </div>
        </v-card>
      </v-col>
    </v-row>
  </div>
</template>

<script setup>
definePageMeta({
  layout: 'portal',
  middleware: ['b2b'],
})

const { t } = useAppLocale()
const auth = useAuthStore()
const { show } = useSnackbar()

const form = reactive({
  company: auth.user?.company || '',
  contactName: auth.user?.name || '',
  email: auth.user?.email || '',
  taxId: 'EG-TAX-204589',
  city: 'Cairo',
})

const branches = [
  { name: 'Head Office', address: 'Smart Village, Giza' },
  { name: 'Warehouse A', address: '10th of Ramadan Industrial Zone' },
]

function onSave() {
  if (auth.user) {
    auth.user.company = form.company
    auth.user.name = form.contactName
    auth.user.email = form.email
  }
  show(t('common.save'))
}
</script>
