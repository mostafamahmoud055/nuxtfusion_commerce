<template>
  <v-layout class="app-layout" :class="isRail ? 'is-rail' : 'is-expanded'">
    <v-app-bar flat elevation="0" color="background" height="80" class="px-4">
      <NuxtLink to="/" class="d-flex align-center text-decoration-none ga-2">
        <v-icon icon="mdi-fire" size="28" class="brand-accent" />
        <span class="text-h6 font-weight-bold text-high-emphasis">NextFlow</span>
      </NuxtLink>
      <v-spacer />
      <div class="d-flex align-center ga-2">
        <CurrencyToggle />
        <LanguageToggle />
        <ThemeToggle />
        <v-btn
          v-if="auth.isAuthenticated"
          variant="text"
          class="text-none"
          prepend-icon="mdi-logout"
          @click="onLogout"
        >
          {{ t('buttons.logout') }}
        </v-btn>
      </div>
    </v-app-bar>

    <v-navigation-drawer
      permanent
      absolute
      :rail="isRail"
      rail-width="88"
      width="280"
      color="transparent"
      border="0"
      elevation="0"
    >
      <div class="sidebar-container" @click="isRail = false">
        <v-sheet class="floating-sidebar d-flex flex-column py-4" color="surface" elevation="0">
          <div
            class="mb-2 d-flex align-center"
            :class="isRail ? 'justify-center px-0' : 'justify-space-between px-4'"
          >
            <span v-if="!isRail" class="text-body-2 font-weight-bold">{{ t(navTitleKey) }}</span>
            <v-btn icon variant="text" size="small" @click.stop="isRail = !isRail">
              <v-icon :icon="isRail ? 'mdi-menu' : 'mdi-menu-open'" />
            </v-btn>
          </div>
          <v-list density="compact" nav class="flex-grow-1" :class="isRail ? 'px-0' : 'px-3'">
            <v-list-item
              v-for="item in navItems"
              :key="item.to"
              :to="item.to"
              class="nav-item mb-1"
              :ripple="false"
              rounded="lg"
            >
              <template #prepend>
                <div
                  class="nav-icon-wrapper d-flex align-center justify-center"
                  :class="{ 'me-3': !isRail }"
                >
                  <v-icon :icon="item.icon" size="20" />
                </div>
              </template>
              <v-list-item-title v-if="!isRail" class="font-weight-medium">
                {{ t(item.titleKey) }}
              </v-list-item-title>
            </v-list-item>
          </v-list>
          <div v-if="!isRail" class="px-4 pt-2">
            <v-btn block variant="tonal" class="text-none" to="/" prepend-icon="mdi-storefront-outline">
              {{ t('nav.home') }}
            </v-btn>
          </div>
        </v-sheet>
      </div>
    </v-navigation-drawer>

    <v-main>
      <v-container fluid class="app-page py-6">
        <slot />
      </v-container>
    </v-main>
  </v-layout>
</template>

<script setup>
import { portalNav, b2bNav } from '~/config/portalNav'

const { t } = useAppLocale()
const auth = useAuthStore()
const route = useRoute()
const isRail = ref(true)

const isB2b = computed(() => route.path.startsWith('/b2b') || auth.isWholesale)

const navItems = computed(() => (isB2b.value ? [...portalNav, ...b2bNav] : portalNav))
const navTitleKey = computed(() => (isB2b.value ? 'b2b.title' : 'account.dashboard'))

function onLogout() {
  auth.logout()
  navigateTo('/')
}
</script>
