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
            {{ t('auth.signInTitle') }}
          </h1>
          <p class="text-body-2 text-medium-emphasis mb-8 auth-header__subtitle animate" style="--delay: 2">
            {{ t('auth.signInSubtitle') }}
          </p>

          <v-form @submit.prevent="onSubmit">
            <v-text-field
              v-model="form.email"
              class="auth-input animate"
              style="--delay: 3"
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
              style="--delay: 4"
              :label="t('auth.password')"
              :type="showPassword ? 'text' : 'password'"
              prepend-inner-icon="mdi-lock-outline"
              :append-inner-icon="showPassword ? 'mdi-eye-off-outline' : 'mdi-eye-outline'"
              variant="outlined"
              hide-details="auto"
              autocomplete="current-password"
              @click:append-inner="showPassword = !showPassword"
            />

            <div class="d-flex align-center justify-space-between mt-3 mb-6 animate" style="--delay: 5">
              <v-checkbox
                v-model="form.remember"
                :label="t('auth.remember')"
                density="compact"
                hide-details
                class="ma-0"
              />
              <span class="text-caption text-medium-emphasis">{{ t('auth.forgot') }}</span>
            </div>

            <v-btn
              type="submit"
              block
              size="large"
              color="primary"
              rounded="pill"
              class="text-none animate"
              style="--delay: 6"
            >
              {{ t('buttons.signIn') }}
            </v-btn>
          </v-form>

          <div class="d-flex align-center ga-3 my-6 auth-social-divider animate" style="--delay: 7">
            <v-divider />
            <span class="text-caption text-medium-emphasis text-no-wrap">Demo</span>
            <v-divider />
          </div>

          <div class="d-flex flex-column ga-2 animate" style="--delay: 8">
            <v-btn
              variant="outlined"
              class="auth-social-btn text-none"
              prepend-icon="mdi-account-outline"
              @click="onDemo('retail')"
            >
              {{ t('buttons.demoRetail') }}
            </v-btn>
            <v-btn
              variant="outlined"
              class="auth-social-btn text-none"
              prepend-icon="mdi-domain"
              @click="onDemo('wholesale')"
            >
              {{ t('buttons.demoWholesale') }}
            </v-btn>
            <v-btn
              variant="outlined"
              class="auth-social-btn text-none"
              prepend-icon="mdi-storefront-outline"
              @click="onDemo('seller')"
            >
              {{ t('buttons.demoSeller') }}
            </v-btn>
            <v-btn
              variant="outlined"
              class="auth-social-btn text-none"
              prepend-icon="mdi-shield-account-outline"
              @click="onDemo('admin')"
            >
              {{ t('buttons.demoAdmin') }}
            </v-btn>
          </div>

          <p class="text-center text-body-2 text-medium-emphasis mt-8 mb-0 auth-footer-text animate" style="--delay: 9">
            {{ t('auth.noAccount') }}
            <NuxtLink to="/signup" class="auth-link ms-1">{{ t('auth.createAccount') }}</NuxtLink>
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
  email: '',
  password: '',
  remember: true,
})

function redirectForRole(role) {
  if (role === 'admin') return navigateTo('/admin')
  if (role === 'wholesale') return navigateTo('/b2b')
  if (role === 'seller') return navigateTo('/seller')
  return navigateTo('/account')
}

function onSubmit() {
  const user = auth.login(form.email, form.password)
  return redirectForRole(user?.role)
}

function onDemo(roleName) {
  const user = auth.demoLogin(roleName)
  return redirectForRole(user?.role)
}
</script>
