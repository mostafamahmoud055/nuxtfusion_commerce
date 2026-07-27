<template>
  <v-card class="dashboard-card mt-8" elevation="0" border>
    <div class="d-flex align-center justify-space-between flex-wrap ga-3 mb-4">
      <div>
        <h2 class="text-h6 font-weight-bold mb-1">{{ t('product.reviews') }}</h2>
        <div class="d-flex align-center ga-2">
          <v-rating
            :model-value="average"
            readonly
            density="compact"
            size="small"
            color="warning"
            half-increments
          />
          <span class="text-body-2 text-medium-emphasis">
            {{ average }} · {{ list.length }} {{ t('product.reviews') }}
          </span>
        </div>
      </div>
      <v-btn variant="tonal" class="text-none" prepend-icon="mdi-pencil-outline" @click="dialog = true">
        {{ t('product.writeReview') }}
      </v-btn>
    </div>

    <div v-if="list.length" class="d-flex flex-column ga-4">
      <div
        v-for="review in list"
        :key="review.id"
        class="pa-4 rounded-lg"
        style="background: rgba(var(--v-theme-on-surface), 0.03)"
      >
        <div class="d-flex align-center justify-space-between flex-wrap ga-2 mb-2">
          <div class="d-flex align-center ga-2">
            <span class="font-weight-bold">{{ review.author }}</span>
            <v-chip v-if="review.verified" size="x-small" variant="tonal" color="success" class="text-none">
              {{ t('product.verifiedPurchase') }}
            </v-chip>
          </div>
          <span class="text-caption text-medium-emphasis">{{ formatDate(review.createdAt) }}</span>
        </div>
        <v-rating
          :model-value="review.rating"
          readonly
          density="compact"
          size="x-small"
          color="warning"
          class="mb-2"
        />
        <p class="font-weight-medium mb-1">
          {{ review.title?.[locale] || review.title?.en }}
        </p>
        <p class="text-body-2 text-medium-emphasis mb-3">
          {{ review.body?.[locale] || review.body?.en }}
        </p>
        <v-btn
          size="small"
          variant="text"
          class="text-none"
          prepend-icon="mdi-thumb-up-outline"
          @click="onHelpful(review.id)"
        >
          {{ t('product.helpful') }} ({{ review.helpful || 0 }})
        </v-btn>
      </div>
    </div>
    <p v-else class="text-body-2 text-medium-emphasis mb-0">{{ t('common.empty') }}</p>

    <v-dialog v-model="dialog" max-width="520">
      <v-card class="pa-4">
        <h3 class="text-h6 font-weight-bold mb-4">{{ t('product.writeReview') }}</h3>
        <v-rating v-model="form.rating" color="warning" class="mb-3" />
        <v-text-field
          v-model="form.title"
          :label="t('product.reviewTitle')"
          variant="outlined"
          hide-details="auto"
          class="mb-3"
        />
        <v-textarea
          v-model="form.body"
          :label="t('product.reviewBody')"
          variant="outlined"
          hide-details="auto"
          rows="4"
          class="mb-4"
        />
        <div class="d-flex justify-end ga-2">
          <v-btn variant="tonal" class="text-none" @click="dialog = false">{{ t('common.cancel') }}</v-btn>
          <v-btn color="primary" class="text-none" @click="onSubmit">{{ t('buttons.submit') }}</v-btn>
        </div>
      </v-card>
    </v-dialog>
  </v-card>
</template>

<script setup>
const props = defineProps({
  productId: {
    type: String,
    required: true,
  },
})

const { t, locale } = useAppLocale()
const auth = useAuthStore()
const reviews = useReviewsStore()
const { show } = useSnackbar()

const dialog = ref(false)
const form = reactive({
  rating: 5,
  title: '',
  body: '',
})

const list = computed(() => reviews.byProduct(props.productId))
const average = computed(() => reviews.averageFor(props.productId) || 0)

function formatDate(value) {
  if (!value) return ''
  try {
    return new Intl.DateTimeFormat(locale.value === 'ar' ? 'ar-EG' : 'en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(new Date(value))
  } catch {
    return value
  }
}

function onHelpful(id) {
  reviews.markHelpful(id)
}

function onSubmit() {
  if (!form.body.trim()) {
    show(t('product.reviewBody'), 'warning')
    return
  }
  const result = reviews.add({
    productId: props.productId,
    author: auth.user?.name || 'Guest',
    rating: form.rating,
    title: form.title || t('product.reviews'),
    body: form.body,
  })
  if (result.ok) {
    dialog.value = false
    form.title = ''
    form.body = ''
    form.rating = 5
    show(t('common.save'), 'success')
  }
}
</script>
