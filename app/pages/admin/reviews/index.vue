<template>
  <div>
    <div class="mb-6 d-flex align-center justify-space-between flex-wrap ga-3">
      <div>
        <h1 class="text-h4 font-weight-bold text-high-emphasis dashboard-page-title mb-1">
          {{ t('admin.reviews') }}
        </h1>
        <p class="text-body-2 text-medium-emphasis mb-0">
          {{ t('admin.reviewModeration') }} · {{ reviews.items.length }} ·
          {{ t('admin.pendingApprovals') }}: {{ reviews.pendingCount }}
        </p>
      </div>
      <v-btn-toggle v-model="statusFilter" mandatory density="compact" variant="outlined" divided>
        <v-btn value="all" class="text-none" size="small">All</v-btn>
        <v-btn value="pending" class="text-none" size="small">Pending</v-btn>
        <v-btn value="approved" class="text-none" size="small">Approved</v-btn>
        <v-btn value="rejected" class="text-none" size="small">Rejected</v-btn>
      </v-btn-toggle>
    </div>

    <v-card class="dashboard-card" elevation="0">
      <v-table>
        <thead>
          <tr>
            <th>{{ t('admin.products') }}</th>
            <th>Author</th>
            <th>Rating</th>
            <th>Review</th>
            <th>Status</th>
            <th />
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in filtered" :key="row.id">
            <td class="font-weight-medium">{{ productLabel(row.productId) }}</td>
            <td>
              <div>{{ row.author }}</div>
              <div class="text-caption text-medium-emphasis">{{ formatDate(row.createdAt) }}</div>
            </td>
            <td>
              <v-rating :model-value="row.rating" density="compact" size="16" readonly color="warning" />
            </td>
            <td style="max-width: 280px">
              <div class="font-weight-medium text-truncate">{{ row.title?.[locale] || row.title?.en }}</div>
              <div class="text-caption text-medium-emphasis text-truncate">{{ row.body?.[locale] || row.body?.en }}</div>
            </td>
            <td>
              <v-chip size="small" variant="tonal" :color="statusColor(row.status)" class="text-none">
                {{ row.status }}
              </v-chip>
            </td>
            <td class="text-end text-nowrap">
              <v-btn
                v-if="row.status !== 'approved'"
                size="small"
                variant="tonal"
                color="success"
                class="text-none me-1"
                @click="onApprove(row.id)"
              >
                {{ t('admin.approveReview') }}
              </v-btn>
              <v-btn
                v-if="row.status !== 'rejected'"
                size="small"
                variant="tonal"
                class="text-none me-1"
                @click="onReject(row.id)"
              >
                {{ t('admin.rejectReview') }}
              </v-btn>
              <v-btn size="small" variant="text" class="text-none" @click="openEdit(row)">
                {{ t('common.edit') }}
              </v-btn>
              <v-btn size="small" variant="text" color="error" class="text-none" @click="onDelete(row.id)">
                {{ t('common.delete') }}
              </v-btn>
            </td>
          </tr>
        </tbody>
      </v-table>
      <p v-if="!filtered.length" class="text-body-2 text-medium-emphasis mb-0 pa-4">{{ t('common.empty') }}</p>
    </v-card>

    <v-dialog v-model="dialog" max-width="560">
      <v-card class="pa-4">
        <h3 class="text-h6 font-weight-bold mb-4">{{ t('common.edit') }} · {{ t('admin.reviews') }}</h3>
        <v-text-field v-model="form.author" label="Author" variant="outlined" hide-details="auto" class="mb-3" />
        <v-slider v-model="form.rating" :min="1" :max="5" :step="1" thumb-label show-ticks class="mb-3" />
        <v-text-field v-model="form.title" label="Title" variant="outlined" hide-details="auto" class="mb-3" />
        <v-textarea v-model="form.body" label="Body" variant="outlined" rows="3" hide-details="auto" class="mb-3" />
        <v-select
          v-model="form.status"
          :items="['pending', 'approved', 'rejected']"
          label="Status"
          variant="outlined"
          hide-details="auto"
          class="mb-3"
        />
        <v-switch v-model="form.verified" color="primary" hide-details density="compact" label="Verified purchase" class="mb-4" />
        <div class="d-flex justify-end ga-2">
          <v-btn variant="tonal" class="text-none" @click="dialog = false">{{ t('common.cancel') }}</v-btn>
          <v-btn color="primary" class="text-none" @click="onSave">{{ t('common.save') }}</v-btn>
        </div>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup>
definePageMeta({
  layout: 'admin',
  middleware: ['admin'],
})

const { t, locale } = useAppLocale()
const reviews = useReviewsStore()
const catalog = useCatalogStore()
const { show } = useSnackbar()

const statusFilter = ref('all')
const dialog = ref(false)
const editingId = ref(null)
const form = reactive({
  author: '',
  rating: 5,
  title: '',
  body: '',
  status: 'pending',
  verified: false,
  productId: '',
})

const filtered = computed(() => {
  if (statusFilter.value === 'all') return reviews.items
  return reviews.items.filter((r) => r.status === statusFilter.value)
})

function productLabel(productId) {
  const product = catalog.getById(productId)
  return product?.name?.[locale.value] || product?.name?.en || productId
}

function statusColor(status) {
  const map = { pending: 'warning', approved: 'success', rejected: 'error' }
  return map[status] || 'default'
}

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

function onApprove(id) {
  reviews.setStatus(id, 'approved')
  show(t('admin.approveReview'))
}

function onReject(id) {
  reviews.setStatus(id, 'rejected')
  show(t('admin.rejectReview'))
}

function openEdit(row) {
  editingId.value = row.id
  form.author = row.author || ''
  form.rating = row.rating || 5
  form.title = row.title?.[locale.value] || row.title?.en || ''
  form.body = row.body?.[locale.value] || row.body?.en || ''
  form.status = row.status || 'pending'
  form.verified = !!row.verified
  form.productId = row.productId
  dialog.value = true
}

function onSave() {
  reviews.upsertReview({
    id: editingId.value,
    productId: form.productId,
    author: form.author,
    rating: form.rating,
    title: form.title,
    body: form.body,
    status: form.status,
    verified: form.verified,
  })
  dialog.value = false
  show(t('common.save'))
}

function onDelete(id) {
  reviews.deleteReview(id)
  show(t('common.delete'))
}
</script>
