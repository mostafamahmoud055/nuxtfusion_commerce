<template>
  <v-container class="auth-page pa-4 pa-sm-6 pa-md-8" fluid>
    <v-row align="start" align-sm="center" justify="center" class="auth-page__row ma-0">
      <v-col cols="12" sm="10" md="7" lg="5" xl="4" class="auth-page__col pa-0">
        <v-card class="auth-card" elevation="0" color="surface">
          <div class="auth-header__brand mb-6 d-flex align-center ga-2 animate" style="--delay: 0">
            <v-icon icon="mdi-fire" size="32" color="primary" />
            <span class="text-h6 font-weight-bold">{{ t('common.appName') }}</span>
          </div>

          <h1 class="text-h4 font-weight-bold mb-2 auth-header__title animate" style="--delay: 1">
            {{ t('auth.signUpTitle') }}
          </h1>
          <p class="text-body-2 text-medium-emphasis mb-8 auth-header__subtitle animate" style="--delay: 2">
            {{ t('auth.signUpSubtitle') }}
          </p>

          <v-form @submit.prevent="onSubmit">
            <v-text-field
              v-model="form.name"
              class="auth-input animate"
              style="--delay: 3"
              :label="t('auth.name')"
              prepend-inner-icon="mdi-account-outline"
              variant="outlined"
              hide-details="auto"
              autocomplete="name"
            />
            <v-text-field
              v-model="form.email"
              class="auth-input mt-3 animate"
              style="--delay: 4"
              :label="t('auth.email')"
              type="email"
              prepend-inner-icon="mdi-email-outline"
              variant="outlined"
              hide-details="auto"
              autocomplete="email"
            />
            <v-text-field
              v-model="form.password"
              class="auth-input mt-3 animate"
              style="--delay: 5"
              :label="t('auth.password')"
              :type="showPassword ? 'text' : 'password'"
              prepend-inner-icon="mdi-lock-outline"
              :append-inner-icon="showPassword ? 'mdi-eye-off-outline' : 'mdi-eye-outline'"
              variant="outlined"
              hide-details="auto"
              autocomplete="new-password"
              @click:append-inner="showPassword = !showPassword"
            />

            <v-btn
              type="submit"
              block
              size="large"
              color="primary"
              rounded="pill"
              class="text-none mt-6 animate"
              style="--delay: 6"
            >
              {{ t('auth.createAccount') }}
            </v-btn>
          </v-form>

          <p class="text-center text-body-2 text-medium-emphasis mt-6 mb-0 animate" style="--delay: 7">
            <NuxtLink to="/signup/wholesale" class="auth-link">{{ t('auth.requestWholesale') }}</NuxtLink>
          </p>

          <p class="text-center text-body-2 text-medium-emphasis mt-4 mb-0 auth-footer-text animate" style="--delay: 8">
            {{ t('auth.hasAccount') }}
            <NuxtLink to="/signin" class="auth-link ms-1">{{ t('buttons.signIn') }}</NuxtLink>
          </p>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
definePageMeta({
  layout: 'blank',
})

const { t } = useAppLocale()
const auth = useAuthStore()

const showPassword = ref(false)
const form = reactive({
  name: '',
  email: '',
  password: '',
})

function onSubmit() {
  auth.registerRetail({ ...form })
  return navigateTo('/account')
}
</script>
