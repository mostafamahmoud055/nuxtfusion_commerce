<template>
  <div>
    <div class="mb-6 d-flex align-center justify-space-between flex-wrap ga-3">
      <div>
        <h1 class="text-h4 font-weight-bold text-high-emphasis dashboard-page-title mb-1">
          {{ t('admin.inventory') }}
        </h1>
        <p class="text-body-2 text-medium-emphasis mb-0">
          {{ t('admin.warehouses') }} · {{ t('admin.lowStock') }} · {{ t('admin.stockAdjustment') }}
        </p>
      </div>
    </div>

    <v-row class="dashboard-content-row mb-4">
      <v-col v-for="card in summaryCards" :key="card.label" cols="6" sm="4" md="2">
        <v-card class="dashboard-card" elevation="0">
          <p class="text-caption text-medium-emphasis mb-1">{{ card.label }}</p>
          <p class="text-h6 font-weight-bold dashboard-stat-value mb-0">{{ card.value }}</p>
        </v-card>
      </v-col>
    </v-row>

    <v-tabs v-model="tab" color="primary" class="mb-4">
      <v-tab value="stock" class="text-none">{{ t('admin.inventory') }}</v-tab>
      <v-tab value="low" class="text-none">{{ t('admin.lowStock') }}</v-tab>
      <v-tab value="warehouses" class="text-none">{{ t('admin.warehouses') }}</v-tab>
      <v-tab value="history" class="text-none">{{ t('admin.inventoryHistory') }}</v-tab>
    </v-tabs>

    <v-card class="dashboard-card" elevation="0">
      <template v-if="tab === 'stock' || tab === 'low'">
        <v-table>
          <thead>
            <tr>
              <th>{{ t('admin.products') }}</th>
              <th>SKU</th>
              <th>{{ t('admin.warehouses') }}</th>
              <th>On hand</th>
              <th>Reserved</th>
              <th>Available</th>
              <th />
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in stockRows" :key="row.productId">
              <td class="font-weight-medium">{{ row.name?.[locale] || row.name?.en }}</td>
              <td class="text-medium-emphasis">{{ row.sku }}</td>
              <td>{{ warehouseName(row.warehouseId) }}</td>
              <td>{{ row.onHand }}</td>
              <td>{{ row.reserved }}</td>
              <td>
                <v-chip
                  size="small"
                  variant="tonal"
                  :color="row.onHand - row.reserved < row.reorderPoint ? 'warning' : 'success'"
                  class="text-none"
                >
                  {{ row.onHand - row.reserved }}
                </v-chip>
              </td>
              <td class="text-end">
                <v-btn size="small" variant="tonal" class="text-none me-1" @click="openAdjust(row)">
                  {{ t('admin.stockAdjustment') }}
                </v-btn>
                <v-btn size="small" variant="text" class="text-none" @click="openTransfer(row)">
                  {{ t('admin.stockTransfer') }}
                </v-btn>
              </td>
            </tr>
          </tbody>
        </v-table>
      </template>

      <template v-else-if="tab === 'warehouses'">
        <v-table>
          <thead>
            <tr>
              <th>{{ t('admin.warehouses') }}</th>
              <th>City</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="wh in inventory.warehouses" :key="wh.id">
              <td class="font-weight-medium">{{ wh.name?.[locale] || wh.name?.en }}</td>
              <td>{{ wh.city }}</td>
              <td>
                <v-chip size="small" variant="tonal" :color="wh.active ? 'success' : 'default'" class="text-none">
                  {{ wh.active ? 'active' : 'inactive' }}
                </v-chip>
              </td>
            </tr>
          </tbody>
        </v-table>
      </template>

      <template v-else>
        <v-table>
          <thead>
            <tr>
              <th>ID</th>
              <th>{{ t('admin.products') }}</th>
              <th>{{ t('admin.warehouses') }}</th>
              <th>Type</th>
              <th>Qty</th>
              <th>Note</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in inventory.history" :key="row.id">
              <td class="text-caption">{{ row.id }}</td>
              <td>{{ productName(row.productId) }}</td>
              <td>{{ warehouseName(row.warehouseId) }}</td>
              <td>
                <v-chip size="small" variant="tonal" class="text-none">{{ row.type }}</v-chip>
              </td>
              <td>{{ row.qty > 0 ? `+${row.qty}` : row.qty }}</td>
              <td class="text-medium-emphasis">{{ row.note }}</td>
              <td class="text-caption">{{ formatDate(row.createdAt) }}</td>
            </tr>
          </tbody>
        </v-table>
      </template>
    </v-card>

    <v-dialog v-model="adjustDialog" max-width="420">
      <v-card class="pa-4">
        <h3 class="text-h6 font-weight-bold mb-4">{{ t('admin.stockAdjustment') }}</h3>
        <v-text-field v-model.number="adjustForm.qty" type="number" label="Qty (+/-)" variant="outlined" hide-details="auto" class="mb-3" />
        <v-text-field v-model="adjustForm.note" label="Note" variant="outlined" hide-details="auto" class="mb-4" />
        <div class="d-flex justify-end ga-2">
          <v-btn variant="tonal" class="text-none" @click="adjustDialog = false">{{ t('common.cancel') }}</v-btn>
          <v-btn color="primary" class="text-none" @click="saveAdjust">{{ t('common.save') }}</v-btn>
        </div>
      </v-card>
    </v-dialog>

    <v-dialog v-model="transferDialog" max-width="460">
      <v-card class="pa-4">
        <h3 class="text-h6 font-weight-bold mb-4">{{ t('admin.stockTransfer') }}</h3>
        <v-select
          v-model="transferForm.toWarehouseId"
          :items="warehouseOptions"
          item-title="title"
          item-value="value"
          :label="t('admin.warehouses')"
          variant="outlined"
          hide-details="auto"
          class="mb-3"
        />
        <v-text-field v-model.number="transferForm.qty" type="number" label="Qty" variant="outlined" hide-details="auto" class="mb-4" />
        <div class="d-flex justify-end ga-2">
          <v-btn variant="tonal" class="text-none" @click="transferDialog = false">{{ t('common.cancel') }}</v-btn>
          <v-btn color="primary" class="text-none" @click="saveTransfer">{{ t('common.save') }}</v-btn>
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
const inventory = useInventoryStore()
const catalog = useCatalogStore()
const { show } = useSnackbar()

const tab = ref('stock')
const adjustDialog = ref(false)
const transferDialog = ref(false)
const selectedId = ref(null)
const adjustForm = reactive({ qty: 10, note: 'Manual adjustment' })
const transferForm = reactive({ toWarehouseId: 'wh-alex', qty: 10 })

const summaryCards = computed(() => [
  { label: t('admin.warehouses'), value: String(inventory.summary.warehouses) },
  { label: 'SKUs', value: String(inventory.summary.skus) },
  { label: t('admin.lowStock'), value: String(inventory.summary.lowStock) },
  { label: t('product.outOfStock'), value: String(inventory.summary.outOfStock) },
  { label: 'Units', value: String(inventory.summary.totalUnits) },
])

const stockRows = computed(() =>
  tab.value === 'low' ? inventory.lowStock : inventory.stocks,
)

const warehouseOptions = computed(() =>
  inventory.warehouses.map((w) => ({
    title: w.name?.[locale.value] || w.name?.en,
    value: w.id,
  })),
)

function warehouseName(id) {
  const wh = inventory.warehouses.find((w) => w.id === id)
  return wh?.name?.[locale.value] || wh?.name?.en || id
}

function productName(productId) {
  const product = catalog.getById(productId)
  return product?.name?.[locale.value] || product?.name?.en || productId
}

function formatDate(value) {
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

function openAdjust(row) {
  selectedId.value = row.productId
  adjustForm.qty = 10
  adjustForm.note = 'Manual adjustment'
  adjustDialog.value = true
}

function openTransfer(row) {
  selectedId.value = row.productId
  transferForm.toWarehouseId = 'wh-alex'
  transferForm.qty = 10
  transferDialog.value = true
}

function saveAdjust() {
  inventory.adjustStock(selectedId.value, adjustForm.qty, adjustForm.note)
  adjustDialog.value = false
  show(t('common.save'))
}

function saveTransfer() {
  const row = inventory.getStock(selectedId.value)
  const result = inventory.transferStock(
    selectedId.value,
    row?.warehouseId || 'wh-cairo',
    transferForm.toWarehouseId,
    transferForm.qty,
  )
  transferDialog.value = false
  show(result ? t('common.save') : t('common.empty'), result ? 'success' : 'warning')
}
</script>
