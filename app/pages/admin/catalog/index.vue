<template>
  <div>
    <div class="mb-6 d-flex align-center justify-space-between flex-wrap ga-3">
      <div>
        <h1 class="text-h4 font-weight-bold text-high-emphasis dashboard-page-title mb-1">
          {{ t('admin.catalog') }}
        </h1>
        <p class="text-body-2 text-medium-emphasis mb-0">
          {{ t('admin.categories') }} · {{ t('admin.brands') }}
        </p>
      </div>
      <v-btn color="primary" class="text-none" prepend-icon="mdi-plus" @click="openCreate">
        {{ t('buttons.add') }} · {{ tab === 'categories' ? t('admin.categories') : t('admin.brands') }}
      </v-btn>
    </div>

    <v-tabs v-model="tab" color="primary" class="mb-4">
      <v-tab value="categories" class="text-none">{{ t('admin.categories') }} ({{ catalog.categories.length }})</v-tab>
      <v-tab value="brands" class="text-none">{{ t('admin.brands') }} ({{ catalog.brands.length }})</v-tab>
    </v-tabs>

    <v-card class="dashboard-card" elevation="0">
      <v-table v-if="tab === 'categories'">
        <thead>
          <tr>
            <th>{{ t('admin.categories') }}</th>
            <th>Slug</th>
            <th>{{ t('admin.products') }}</th>
            <th />
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in catalog.categories" :key="row.id">
            <td>
              <div class="font-weight-medium">{{ row.name?.[locale] || row.name?.en }}</div>
              <div class="text-caption text-medium-emphasis">{{ row.description?.[locale] || row.description?.en }}</div>
            </td>
            <td class="text-medium-emphasis">{{ row.slug }}</td>
            <td>{{ productCountByCategory(row.id) }}</td>
            <td class="text-end text-nowrap">
              <v-btn size="small" variant="text" class="text-none" @click="openEdit(row)">{{ t('common.edit') }}</v-btn>
              <v-btn size="small" variant="text" color="error" class="text-none" @click="onDelete(row.id)">{{ t('common.delete') }}</v-btn>
            </td>
          </tr>
        </tbody>
      </v-table>

      <v-table v-else>
        <thead>
          <tr>
            <th>{{ t('admin.brands') }}</th>
            <th>Slug</th>
            <th>{{ t('admin.products') }}</th>
            <th />
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in catalog.brands" :key="row.id">
            <td class="font-weight-medium">{{ row.name?.[locale] || row.name?.en }}</td>
            <td class="text-medium-emphasis">{{ row.slug }}</td>
            <td>{{ productCountByBrand(row.id) }}</td>
            <td class="text-end text-nowrap">
              <v-btn size="small" variant="text" class="text-none" @click="openEdit(row)">{{ t('common.edit') }}</v-btn>
              <v-btn size="small" variant="text" color="error" class="text-none" @click="onDelete(row.id)">{{ t('common.delete') }}</v-btn>
            </td>
          </tr>
        </tbody>
      </v-table>
    </v-card>

    <v-dialog v-model="dialog" max-width="520">
      <v-card class="pa-4">
        <h3 class="text-h6 font-weight-bold mb-4">
          {{ editingId ? t('common.edit') : t('buttons.add') }} ·
          {{ tab === 'categories' ? t('admin.categories') : t('admin.brands') }}
        </h3>
        <v-text-field v-model="form.nameEn" label="Name (EN)" variant="outlined" hide-details="auto" class="mb-3" />
        <v-text-field v-model="form.nameAr" label="Name (AR)" variant="outlined" hide-details="auto" class="mb-3" />
        <v-text-field v-model="form.slug" label="Slug" variant="outlined" hide-details="auto" class="mb-3" />
        <v-textarea
          v-if="tab === 'categories'"
          v-model="form.descriptionEn"
          label="Description (EN)"
          variant="outlined"
          rows="2"
          hide-details="auto"
          class="mb-3"
        />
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
const catalog = useCatalogStore()
const { show } = useSnackbar()

const tab = ref('categories')
const dialog = ref(false)
const editingId = ref(null)
const form = reactive({
  nameEn: '',
  nameAr: '',
  slug: '',
  descriptionEn: '',
})

function productCountByCategory(id) {
  return catalog.products.filter((p) => p.categoryId === id).length
}

function productCountByBrand(id) {
  return catalog.products.filter((p) => p.brandId === id).length
}

function resetForm() {
  form.nameEn = ''
  form.nameAr = ''
  form.slug = ''
  form.descriptionEn = ''
}

function openCreate() {
  editingId.value = null
  resetForm()
  dialog.value = true
}

function openEdit(row) {
  editingId.value = row.id
  form.nameEn = row.name?.en || ''
  form.nameAr = row.name?.ar || ''
  form.slug = row.slug || ''
  form.descriptionEn = row.description?.en || ''
  dialog.value = true
}

function onSave() {
  if (!form.nameEn.trim()) {
    show(t('common.empty'), 'warning')
    return
  }
  const payload = {
    id: editingId.value || undefined,
    nameEn: form.nameEn,
    nameAr: form.nameAr || form.nameEn,
    slug: form.slug || undefined,
    descriptionEn: form.descriptionEn,
  }
  if (tab.value === 'categories') catalog.upsertCategory(payload)
  else catalog.upsertBrand(payload)
  dialog.value = false
  show(t('common.save'))
}

function onDelete(id) {
  const result = tab.value === 'categories'
    ? catalog.deleteCategory(id)
    : catalog.deleteBrand(id)
  if (!result.ok) {
    show(result.reason === 'in_use' ? 'In use by products' : t('common.empty'), 'warning')
    return
  }
  show(t('common.delete'))
}
</script>
