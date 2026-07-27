<template>
  <div>
    <div class="mb-6 d-flex align-center justify-space-between flex-wrap ga-3">
      <div>
        <h1 class="text-h4 font-weight-bold text-high-emphasis dashboard-page-title mb-1">
          {{ t('admin.productManagement') }}
        </h1>
        <p class="text-body-2 text-medium-emphasis mb-0">{{ t('admin.products') }} · {{ products.length }}</p>
      </div>
      <div class="d-flex ga-2 flex-wrap align-center">
        <v-text-field
          v-model="query"
          :placeholder="t('common.search')"
          prepend-inner-icon="mdi-magnify"
          variant="outlined"
          hide-details
          density="compact"
          style="max-width: 240px"
          clearable
        />
        <v-btn color="primary" class="text-none" prepend-icon="mdi-plus" @click="openCreate">
          {{ t('buttons.add') }}
        </v-btn>
      </div>
    </div>

    <v-card class="dashboard-card" elevation="0">
      <v-table>
        <thead>
          <tr>
            <th>{{ t('admin.products') }}</th>
            <th>SKU</th>
            <th>{{ t('pricing.retail') }}</th>
            <th>{{ t('pricing.wholesale') }}</th>
            <th>{{ t('admin.inventory') }}</th>
            <th>{{ t('admin.categories') }}</th>
            <th />
          </tr>
        </thead>
        <tbody>
          <tr v-for="product in filtered" :key="product.id">
            <td class="font-weight-medium">{{ product.name?.[locale] || product.name?.en }}</td>
            <td class="text-medium-emphasis">{{ product.sku }}</td>
            <td>{{ format(product.retailPrice) }}</td>
            <td>{{ format(product.wholesalePrice) }}</td>
            <td>
              <v-chip
                size="small"
                variant="tonal"
                :color="product.stock < 100 ? 'warning' : 'success'"
                class="text-none"
              >
                {{ product.stock }}
              </v-chip>
            </td>
            <td class="text-medium-emphasis">{{ categoryLabel(product.categoryId) }}</td>
            <td class="text-end text-nowrap">
              <v-btn size="small" variant="text" class="text-none" @click="openEdit(product)">
                {{ t('common.edit') }}
              </v-btn>
              <v-btn size="small" variant="text" color="error" class="text-none" @click="onDelete(product.id)">
                {{ t('common.delete') }}
              </v-btn>
            </td>
          </tr>
        </tbody>
      </v-table>
      <p v-if="!filtered.length" class="text-body-2 text-medium-emphasis mb-0 pa-4">{{ t('common.empty') }}</p>
    </v-card>

    <v-dialog v-model="dialog" max-width="640">
      <v-card class="pa-4">
        <h3 class="text-h6 font-weight-bold mb-4">
          {{ editingId ? t('common.edit') : t('buttons.add') }} · {{ t('admin.products') }}
        </h3>
        <v-row dense>
          <v-col cols="12" md="6">
            <v-text-field v-model="form.nameEn" label="Name (EN)" variant="outlined" hide-details="auto" class="mb-3" />
          </v-col>
          <v-col cols="12" md="6">
            <v-text-field v-model="form.nameAr" label="Name (AR)" variant="outlined" hide-details="auto" class="mb-3" />
          </v-col>
          <v-col cols="12" md="6">
            <v-text-field v-model="form.sku" label="SKU" variant="outlined" hide-details="auto" class="mb-3" />
          </v-col>
          <v-col cols="12" md="6">
            <v-text-field v-model.number="form.stock" type="number" :label="t('admin.inventory')" variant="outlined" hide-details="auto" class="mb-3" />
          </v-col>
          <v-col cols="12" md="6">
            <v-select
              v-model="form.categoryId"
              :items="categoryOptions"
              item-title="title"
              item-value="value"
              :label="t('admin.categories')"
              variant="outlined"
              hide-details="auto"
              class="mb-3"
            />
          </v-col>
          <v-col cols="12" md="6">
            <v-select
              v-model="form.brandId"
              :items="brandOptions"
              item-title="title"
              item-value="value"
              :label="t('admin.brands')"
              variant="outlined"
              hide-details="auto"
              class="mb-3"
            />
          </v-col>
          <v-col cols="12" md="6">
            <v-text-field v-model.number="form.retailPrice" type="number" :label="t('pricing.retail')" variant="outlined" hide-details="auto" class="mb-3" />
          </v-col>
          <v-col cols="12" md="6">
            <v-text-field v-model.number="form.wholesalePrice" type="number" :label="t('pricing.wholesale')" variant="outlined" hide-details="auto" class="mb-3" />
          </v-col>
          <v-col cols="12">
            <v-textarea v-model="form.descriptionEn" label="Description (EN)" variant="outlined" rows="2" hide-details="auto" class="mb-3" />
          </v-col>
          <v-col cols="12" class="d-flex ga-4 flex-wrap">
            <v-switch v-model="form.featured" color="primary" hide-details density="compact" label="Featured" />
            <v-switch v-model="form.isNew" color="primary" hide-details density="compact" label="New" />
            <v-switch v-model="form.isFlash" color="primary" hide-details density="compact" label="Flash" />
          </v-col>
        </v-row>
        <div class="d-flex justify-end ga-2 mt-4">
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
const { format } = useMoney()
const catalog = useCatalogStore()
const { show } = useSnackbar()

const query = ref('')
const dialog = ref(false)
const editingId = ref(null)
const form = reactive({
  nameEn: '',
  nameAr: '',
  sku: '',
  stock: 100,
  categoryId: null,
  brandId: null,
  retailPrice: 0,
  wholesalePrice: 0,
  descriptionEn: '',
  featured: false,
  isNew: true,
  isFlash: false,
})

const products = computed(() => catalog.products || [])

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return products.value
  return products.value.filter((p) => {
    const hay = [p.name?.en, p.name?.ar, p.sku, p.categoryId].filter(Boolean).join(' ').toLowerCase()
    return hay.includes(q)
  })
})

const categoryOptions = computed(() =>
  catalog.categories.map((c) => ({
    title: c.name?.[locale.value] || c.name?.en,
    value: c.id,
  })),
)

const brandOptions = computed(() =>
  catalog.brands.map((b) => ({
    title: b.name?.[locale.value] || b.name?.en,
    value: b.id,
  })),
)

function categoryLabel(id) {
  const cat = catalog.getCategoryById(id)
  return cat?.name?.[locale.value] || cat?.name?.en || id
}

function resetForm() {
  form.nameEn = ''
  form.nameAr = ''
  form.sku = ''
  form.stock = 100
  form.categoryId = catalog.categories[0]?.id || null
  form.brandId = catalog.brands[0]?.id || null
  form.retailPrice = 0
  form.wholesalePrice = 0
  form.descriptionEn = ''
  form.featured = false
  form.isNew = true
  form.isFlash = false
}

function openCreate() {
  editingId.value = null
  resetForm()
  dialog.value = true
}

function openEdit(product) {
  editingId.value = product.id
  form.nameEn = product.name?.en || ''
  form.nameAr = product.name?.ar || ''
  form.sku = product.sku || ''
  form.stock = product.stock || 0
  form.categoryId = product.categoryId
  form.brandId = product.brandId
  form.retailPrice = product.retailPrice || 0
  form.wholesalePrice = product.wholesalePrice || 0
  form.descriptionEn = product.description?.en || ''
  form.featured = !!product.featured
  form.isNew = !!product.isNew
  form.isFlash = !!product.isFlash
  dialog.value = true
}

function onSave() {
  if (!form.nameEn.trim()) {
    show(t('common.empty'), 'warning')
    return
  }
  catalog.upsertProduct({
    id: editingId.value || undefined,
    nameEn: form.nameEn,
    nameAr: form.nameAr || form.nameEn,
    sku: form.sku,
    stock: form.stock,
    categoryId: form.categoryId,
    brandId: form.brandId,
    retailPrice: form.retailPrice,
    wholesalePrice: form.wholesalePrice,
    descriptionEn: form.descriptionEn,
    featured: form.featured,
    isNew: form.isNew,
    isFlash: form.isFlash,
  })
  dialog.value = false
  show(t('common.save'))
}

function onDelete(id) {
  catalog.deleteProduct(id)
  show(t('common.delete'))
}
</script>
