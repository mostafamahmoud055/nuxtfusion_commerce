<template>
  <div>
    <div class="mb-6">
      <h1 class="text-h4 font-weight-bold text-high-emphasis dashboard-page-title">
        {{ t('account.profile') }}
      </h1>
      <p class="text-body-1 text-medium-emphasis mt-1 mb-0">{{ t('account.personalInfo') }}</p>
    </div>

    <v-card class="dashboard-card" elevation="0" max-width="640">
      <v-form @submit.prevent="onSave">
        <v-text-field
          v-model="form.name"
          :label="t('auth.name')"
          variant="outlined"
          hide-details="auto"
          class="mb-3"
        />
        <v-text-field
          v-model="form.email"
          :label="t('auth.email')"
          type="email"
          variant="outlined"
          hide-details="auto"
          class="mb-3"
        />
        <v-text-field
          v-model="form.phone"
          label="Phone"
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

        <div class="d-flex ga-2">
          <v-btn type="submit" color="primary" class="text-none">
            {{ t('common.save') }}
          </v-btn>
          <v-btn variant="tonal" class="text-none" @click="resetForm">
            {{ t('common.cancel') }}
          </v-btn>
        </div>
      </v-form>
    </v-card>
  </div>
</template>

<script setup>
definePageMeta({
  layout: 'portal',
  middleware: ['auth'],
})

const { t } = useAppLocale()
const auth = useAuthStore()
const { show } = useSnackbar()

const form = reactive({
  name: '',
  email: '',
  phone: '',
  city: '',
})

function resetForm() {
  form.name = auth.user?.name || ''
  form.email = auth.user?.email || ''
  form.phone = auth.user?.phone || ''
  form.city = auth.user?.city || 'Cairo'
}

function onSave() {
  if (auth.user) {
    auth.user.name = form.name
    auth.user.email = form.email
    auth.user.phone = form.phone
    auth.user.city = form.city
  }
  show(t('common.save'), 'success')
}

onMounted(resetForm)
</script>
