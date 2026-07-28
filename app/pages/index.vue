<template>
  <div class="app-page">
    <v-container class="py-8">
      <v-sheet class="dashboard-card hero-banner overflow-hidden mb-10 pa-0" border>
        <v-row align="center" no-gutters>
          <v-col cols="12" md="7" class="pa-6 pa-md-10">
            <h1 class="text-h4 text-md-h3 font-weight-bold mb-3 text-white">
              {{ t('home.heroTitle') }}
            </h1>
            <p class="text-body-1 mb-6 text-white" style="max-width: 36rem; opacity: 0.85">
              {{ t('home.heroSubtitle') }}
            </p>
            <v-btn
              color="white"
              size="large"
              class="text-none"
              rounded="pill"
              to="/products"
            >
              {{ t('home.shopNow') }}
            </v-btn>
          </v-col>
          <v-col cols="12" md="5" class="pa-4 pa-md-6">
            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&h=800&q=80"
              alt="NextFlow fashion"
              class="rounded-xl"
              loading="eager"
              referrerpolicy="no-referrer"
              style="width: 100%; height: auto; display: block; aspect-ratio: 16/11; object-fit: cover"
            >
          </v-col>
        </v-row>
      </v-sheet>

      <section class="mb-10">
        <div class="d-flex align-center justify-space-between mb-4">
          <h2 class="text-h5 font-weight-bold">{{ t('home.categories') }}</h2>
          <v-btn variant="text" class="text-none" to="/products" rounded="pill">
            {{ t('common.viewAll') }}
          </v-btn>
        </div>
        <div class="d-flex flex-wrap ga-2">
          <v-chip
            v-for="cat in catalog.categories"
            :key="cat.id"
            :to="`/products?category=${cat.slug}`"
            size="large"
            variant="outlined"
            class="text-none"
            rounded="pill"
          >
            {{ cat.name?.[locale] || cat.name?.en }}
          </v-chip>
        </div>
      </section>

      <section class="mb-10">
        <div class="d-flex align-center justify-space-between mb-4">
          <h2 class="text-h5 font-weight-bold">{{ t('home.featuredProducts') }}</h2>
          <v-btn variant="text" class="text-none" to="/products" rounded="pill">
            {{ t('common.viewAll') }}
          </v-btn>
        </div>
        <v-row>
          <v-col
            v-for="product in featuredProducts"
            :key="product.id"
            cols="12"
            sm="6"
            md="4"
            lg="3"
          >
            <ProductCard :product="product" />
          </v-col>
        </v-row>
      </section>

      <section class="mb-10">
        <div class="d-flex align-center justify-space-between mb-4">
          <h2 class="text-h5 font-weight-bold">{{ t('home.newArrivals') }}</h2>
          <v-btn variant="text" class="text-none" to="/products" rounded="pill">
            {{ t('common.viewAll') }}
          </v-btn>
        </div>
        <v-row>
          <v-col
            v-for="product in newProducts"
            :key="product.id"
            cols="12"
            sm="6"
            md="4"
            lg="3"
          >
            <ProductCard :product="product" />
          </v-col>
        </v-row>
      </section>

      <section class="mb-10">
        <div class="d-flex align-center justify-space-between mb-4">
          <h2 class="text-h5 font-weight-bold">{{ t('home.flashSales') }}</h2>
          <v-btn
            variant="text"
            class="text-none"
            to="/products?flash=1"
            rounded="pill"
          >
            {{ t('common.viewAll') }}
          </v-btn>
        </div>
        <v-row>
          <v-col
            v-for="product in flashProducts"
            :key="product.id"
            cols="12"
            sm="6"
            md="4"
            lg="3"
          >
            <ProductCard :product="product" />
          </v-col>
        </v-row>
      </section>

      <section class="mb-10">
        <h2 class="text-h5 font-weight-bold mb-4">{{ t('home.brands') }}</h2>
        <div class="d-flex flex-wrap ga-3">
          <v-card
            v-for="brand in catalog.brands"
            :key="brand.id"
            class="dashboard-card pa-4 text-center"
            elevation="0"
            border
            min-width="140"
          >
            <p class="font-weight-bold mb-0">
              {{ brand.name?.[locale] || brand.name?.en }}
            </p>
          </v-card>
        </div>
      </section>

      <section>
        <v-sheet class="dashboard-card pa-6 pa-md-8" color="surface" border>
          <v-row align="center">
            <v-col cols="12" md="6">
              <h2 class="text-h5 font-weight-bold mb-2">{{ t('home.newsletterTitle') }}</h2>
              <p class="text-body-2 text-medium-emphasis mb-0">
                {{ t('home.newsletterSubtitle') }}
              </p>
            </v-col>
            <v-col cols="12" md="6">
              <div class="d-flex flex-column flex-sm-row ga-2">
                <v-text-field
                  v-model="newsletterEmail"
                  :placeholder="t('home.newsletterPlaceholder')"
                  density="comfortable"
                  hide-details
                  class="flex-grow-1"
                />
                <v-btn
                  color="primary"
                  class="text-none"
                  rounded="pill"
                  @click="subscribe"
                >
                  {{ t('home.newsletterCta') }}
                </v-btn>
              </div>
            </v-col>
          </v-row>
        </v-sheet>
      </section>
    </v-container>
  </div>
</template>

<script setup>
definePageMeta({ layout: 'storefront' })

const { t, locale } = useAppLocale()
const catalog = useCatalogStore()
const { show } = useSnackbar()

const newsletterEmail = ref('')

const featuredProducts = computed(() =>
  catalog.products.filter((p) => p.featured).slice(0, 4),
)
const newProducts = computed(() =>
  catalog.products.filter((p) => p.isNew).slice(0, 4),
)
const flashProducts = computed(() =>
  catalog.products.filter((p) => p.isFlash).slice(0, 4),
)

function subscribe() {
  if (!newsletterEmail.value.trim()) return
  show(t('home.newsletterCta'), 'success')
  newsletterEmail.value = ''
}
</script>
