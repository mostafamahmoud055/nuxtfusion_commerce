<template>
  <footer class="storefront-footer mt-12 py-10 bg-surface">
    <v-container class="app-page">
      <v-row>
        <v-col cols="12" md="4">
          <div class="d-flex align-center ga-2 mb-3">
            <v-icon icon="mdi-fire" class="brand-accent" />
            <span class="text-h6 font-weight-bold">NextFlow</span>
          </div>
          <p class="text-body-2 text-medium-emphasis">
            {{ t('home.footerAbout') }}
          </p>
        </v-col>
        <v-col cols="6" md="2">
          <p class="font-weight-bold mb-3">{{ t('nav.products') }}</p>
          <div class="d-flex flex-column ga-2">
            <NuxtLink class="text-body-2 text-medium-emphasis text-decoration-none" to="/products">
              {{ t('nav.products') }}
            </NuxtLink>
            <NuxtLink class="text-body-2 text-medium-emphasis text-decoration-none" to="/wishlist">
              {{ t('nav.wishlist') }}
            </NuxtLink>
            <NuxtLink class="text-body-2 text-medium-emphasis text-decoration-none" to="/compare">
              {{ t('nav.compare') }}
            </NuxtLink>
          </div>
        </v-col>
        <v-col cols="6" md="3">
          <p class="font-weight-bold mb-3">{{ t('cms.aboutTitle') }}</p>
          <div class="d-flex flex-column ga-2">
            <NuxtLink class="text-body-2 text-medium-emphasis text-decoration-none" to="/about">
              {{ t('nav.about') }}
            </NuxtLink>
            <NuxtLink class="text-body-2 text-medium-emphasis text-decoration-none" to="/blog">
              {{ t('nav.blog') }}
            </NuxtLink>
            <NuxtLink class="text-body-2 text-medium-emphasis text-decoration-none" to="/contact">
              {{ t('nav.contact') }}
            </NuxtLink>
            <NuxtLink class="text-body-2 text-medium-emphasis text-decoration-none" to="/faq">
              {{ t('nav.faq') }}
            </NuxtLink>
            <NuxtLink class="text-body-2 text-medium-emphasis text-decoration-none" to="/privacy">
              {{ t('nav.privacy') }}
            </NuxtLink>
            <NuxtLink class="text-body-2 text-medium-emphasis text-decoration-none" to="/terms">
              {{ t('nav.terms') }}
            </NuxtLink>
          </div>
        </v-col>
        <v-col cols="12" md="3">
          <p class="font-weight-bold mb-3">{{ t('home.newsletterTitle') }}</p>
          <p class="text-body-2 text-medium-emphasis mb-3">{{ t('home.newsletterSubtitle') }}</p>
          <div class="d-flex ga-2">
            <v-text-field
              v-model="email"
              density="compact"
              hide-details
              :placeholder="t('home.newsletterPlaceholder')"
            />
            <v-btn color="primary" class="text-none" @click="subscribe">
              {{ t('home.newsletterCta') }}
            </v-btn>
          </div>
        </v-col>
      </v-row>
      <v-divider class="my-6" />
      <p class="text-body-2 text-medium-emphasis text-center mb-0">
        {{ t('home.footerRights') }}
      </p>
    </v-container>
  </footer>
</template>

<script setup>
const { t } = useAppLocale()
const { show } = useSnackbar()
const email = ref('')

function subscribe() {
  if (!email.value) return
  show(t('home.newsletterCta'))
  email.value = ''
}
</script>
