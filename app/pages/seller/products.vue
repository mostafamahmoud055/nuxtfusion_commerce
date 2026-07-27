<template>
  <div>
    <div class="mb-6 d-flex align-center justify-space-between flex-wrap ga-3">
      <div>
        <h1 class="text-h4 font-weight-bold text-high-emphasis dashboard-page-title mb-1">
          {{ t('seller.products') }}
        </h1>
        <p class="text-body-2 text-medium-emphasis mb-0">{{ seller.products.length }} SKUs</p>
      </div>
      <v-btn color="primary" class="text-none" prepend-icon="mdi-plus" @click="openCreate">
        {{ t('buttons.add') }}
      </v-btn>
    </div>

    <v-card class="dashboard-card" elevation="0">
      <v-table>
        <thead>
          <tr>
            <th>{{ t('seller.products') }}</th>
            <th>SKU</th>
            <th>{{ t('cart.total') }}</th>
            <th>{{ t('seller.inventory') }}</th>
            <th>Sold</th>
            <th>Status</th>
            <th />
          </tr>
        </thead>
        <tbody>
          <tr v-for="product in seller.products" :key="product.id">
            <td class="font-weight-medium">{{ product.name?.[locale] || product.name?.en }}</td>
            <td class="text-medium-emphasis">{{ product.sku }}</td>
            <td>{{ format(product.price) }}</td>
            <td>{{ product.stock }}</td>
            <td>{{ product.sold }}</td>
            <td>
              <v-chip size="small" variant="tonal" :color="statusColor(product.status)" class="text-none">
                {{ product.status }}
              </v-chip>
            </td>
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
      <p v-if="!seller.products.length" class="text-body-2 text-medium-emphasis mb-0 pa-4">{{ t('common.empty') }}</p>
    </v-card>

    <v-dialog v-model="dialog" max-width="520">
      <v-card class="pa-4">
        <h3 class="text-h6 font-weight-bold mb-4">
          {{ editingId ? t('common.edit') : t('buttons.add') }} · {{ t('seller.products') }}
        </h3>
        <v-text-field v-model="form.nameEn" label="Name (EN)" variant="outlined" hide-details="auto" class="mb-3" />
        <v-text-field v-model="form.nameAr" label="Name (AR)" variant="outlined" hide-details="auto" class="mb-3" />
        <v-text-field v-model="form.sku" label="SKU" variant="outlined" hide-details="auto" class="mb-3" />
        <v-text-field v-model.number="form.price" type="number" label="Price" variant="outlined" hide-details="auto" class="mb-3" />
        <v-text-field
          v-model.number="form.stock"
          type="number"
          :label="t('seller.inventory')"
          variant="outlined"
          hide-details="auto"
          class="mb-4"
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
  layout: 'seller',
  middleware: ['seller'],
})

const { t, locale } = useAppLocale()
const { format } = useMoney()
const seller = useSellerStore()
const { show } = useSnackbar()

const dialog = ref(false)
const editingId = ref(null)
const form = reactive({
  nameEn: '',
  nameAr: '',
  sku: '',
  price: 0,
  stock: 0,
})

function statusColor(status) {
  const map = {
    active: 'success',
    low_stock: 'warning',
    out_of_stock: 'error',
  }
  return map[status] || 'default'
}

function resetForm() {
  form.nameEn = ''
  form.nameAr = ''
  form.sku = ''
  form.price = 0
  form.stock = 50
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
  form.price = product.price || 0
  form.stock = product.stock || 0
  dialog.value = true
}

function onSave() {
  if (!form.nameEn.trim()) {
    show(t('common.empty'), 'warning')
    return
  }
  seller.upsertProduct({
    id: editingId.value || undefined,
    nameEn: form.nameEn,
    nameAr: form.nameAr || form.nameEn,
    sku: form.sku,
    price: form.price,
    stock: form.stock,
  })
  dialog.value = false
  show(t('common.save'))
}

function onDelete(id) {
  seller.deleteProduct(id)
  show(t('common.delete'))
}
</script>
