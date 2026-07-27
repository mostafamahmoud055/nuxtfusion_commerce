<template>
  <div class="storefront-shell">
    <v-app-bar
      flat
      elevation="0"
      height="72"
      color="surface"
      class="storefront-bar px-2 px-md-4"
      border="b"
    >
      <NuxtLink to="/" class="d-flex align-center text-decoration-none ga-2 me-4">
        <v-icon icon="mdi-fire" size="28" class="brand-accent" />
        <span class="text-h6 font-weight-bold text-high-emphasis d-none d-sm-inline">
          NextFlow
        </span>
      </NuxtLink>

      <div class="d-none d-md-flex align-center ga-1 flex-grow-1">
        <v-btn
          v-for="item in storefrontNav"
          :key="item.to"
          :to="item.to"
          variant="text"
          class="text-none"
          rounded="pill"
        >
          {{ t(item.titleKey) }}
        </v-btn>
      </div>

      <v-spacer class="d-md-none" />

      <div class="d-flex align-center ga-1 ga-sm-2">
        <v-btn
          icon
          variant="text"
          to="/products"
          class="d-md-none"
          :aria-label="t('nav.products')"
        >
          <v-icon icon="mdi-magnify" />
        </v-btn>
        <LanguageToggle />
        <CurrencyToggle />
        <ThemeToggle />
        <v-btn icon variant="text" to="/wishlist" :aria-label="t('nav.wishlist')">
          <v-badge
            v-if="wishlistCount"
            :content="wishlistCount"
            color="error"
            floating
          >
            <v-icon icon="mdi-heart-outline" />
          </v-badge>
          <v-icon v-else icon="mdi-heart-outline" />
        </v-btn>
        <v-btn icon variant="text" to="/cart" :aria-label="t('nav.cart')">
          <v-badge
            v-if="cartCount"
            :content="cartCount"
            color="error"
            floating
          >
            <v-icon icon="mdi-cart-outline" />
          </v-badge>
          <v-icon v-else icon="mdi-cart-outline" />
        </v-btn>
        <v-menu>
          <template #activator="{ props }">
            <v-btn
              v-bind="props"
              icon
              variant="text"
              :aria-label="t('nav.account')"
            >
              <v-icon icon="mdi-account-outline" />
            </v-btn>
          </template>
          <v-list min-width="220" rounded="lg" class="py-2">
            <template v-if="auth.isAuthenticated">
              <v-list-item
                :title="auth.user?.name"
                :subtitle="auth.user?.email"
                disabled
              />
              <v-divider class="my-1" />
              <v-list-item :to="accountHome" :title="t('account.dashboard')" prepend-icon="mdi-view-dashboard-outline" />
              <v-list-item
                v-if="auth.isAdmin"
                to="/admin"
                :title="t('nav.admin')"
                prepend-icon="mdi-shield-account-outline"
              />
              <v-list-item
                v-if="auth.isSeller"
                to="/seller"
                :title="t('nav.seller')"
                prepend-icon="mdi-storefront-outline"
              />
              <v-list-item
                :title="t('buttons.logout')"
                prepend-icon="mdi-logout"
                @click="auth.logout()"
              />
            </template>
            <template v-else>
              <v-list-item to="/signin" :title="t('buttons.signIn')" prepend-icon="mdi-login" />
              <v-list-item to="/signup" :title="t('buttons.signUp')" prepend-icon="mdi-account-plus-outline" />
              <v-divider class="my-1" />
              <v-list-item :title="t('buttons.demoRetail')" @click="demoLogin('retail')" />
              <v-list-item :title="t('buttons.demoWholesale')" @click="demoLogin('wholesale')" />
              <v-list-item :title="t('buttons.demoSeller')" @click="demoLogin('seller')" />
              <v-list-item :title="t('buttons.demoAdmin')" @click="demoLogin('admin')" />
            </template>
          </v-list>
        </v-menu>
        <v-btn
          icon
          variant="text"
          class="d-md-none"
          @click="drawer = !drawer"
        >
          <v-icon icon="mdi-menu" />
        </v-btn>
      </div>
    </v-app-bar>

    <v-navigation-drawer v-model="drawer" temporary location="start">
      <v-list nav class="pa-3">
        <v-list-item
          v-for="item in storefrontNav"
          :key="item.to"
          :to="item.to"
          :title="t(item.titleKey)"
          rounded="lg"
          @click="drawer = false"
        />
      </v-list>
    </v-navigation-drawer>

    <main class="storefront-main">
      <slot />
    </main>

    <StorefrontFooter />
  </div>
</template>

<script setup>
import { storefrontNav } from '~/config/storefrontNav'

const { t } = useAppLocale()
const auth = useAuthStore()
const cart = useCartStore()
const wishlist = useWishlistStore()
const { show } = useSnackbar()

const drawer = ref(false)

const cartCount = computed(() => cart.items.reduce((sum, i) => sum + i.qty, 0))
const wishlistCount = computed(() => wishlist.ids.length)

const accountHome = computed(() => {
  if (auth.isWholesale) return '/b2b'
  if (auth.isSeller) return '/seller'
  if (auth.isAdmin) return '/admin'
  return '/account'
})

function demoLogin(role) {
  auth.demoLogin(role)
  show(t('account.welcome'))
}
</script>

<style scoped>
.storefront-bar {
  border-color: rgba(var(--v-theme-on-surface), 0.08) !important;
}
</style>
