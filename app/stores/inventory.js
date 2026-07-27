import { defineStore } from 'pinia'
import { products as productsData } from '~/data/products'
import {
  inventoryHistorySeed,
  warehouses as warehousesData,
} from '~/data/inventory'

const LOW_STOCK_THRESHOLD = 100

export const useInventoryStore = defineStore('inventory', () => {
  const warehouses = ref(warehousesData.map((w) => ({ ...w })))
  const stocks = ref(
    productsData.map((p) => ({
      productId: p.id,
      sku: p.sku,
      name: p.name,
      warehouseId: 'wh-cairo',
      onHand: p.stock,
      reserved: Math.min(10, Math.floor(p.stock * 0.05)),
      reorderPoint: p.stock < 150 ? 50 : 100,
    })),
  )
  const history = ref(inventoryHistorySeed.map((h) => ({ ...h })))

  const lowStock = computed(() =>
    stocks.value.filter((s) => s.onHand - s.reserved < (s.reorderPoint || LOW_STOCK_THRESHOLD)),
  )

  const summary = computed(() => ({
    warehouses: warehouses.value.filter((w) => w.active).length,
    skus: stocks.value.length,
    lowStock: lowStock.value.length,
    outOfStock: stocks.value.filter((s) => s.onHand <= 0).length,
    totalUnits: stocks.value.reduce((sum, s) => sum + s.onHand, 0),
  }))

  function getStock(productId) {
    return stocks.value.find((s) => s.productId === productId) ?? null
  }

  function adjustStock(productId, qty, note = 'Manual adjustment', warehouseId = 'wh-cairo') {
    const row = getStock(productId)
    if (!row) return null
    const delta = Number(qty) || 0
    row.onHand = Math.max(0, row.onHand + delta)
    history.value = [
      {
        id: `ih-${Date.now()}`,
        productId,
        warehouseId: warehouseId || row.warehouseId,
        type: 'adjustment',
        qty: delta,
        note,
        createdAt: new Date().toISOString(),
      },
      ...history.value,
    ]
    return row
  }

  function transferStock(productId, fromWarehouseId, toWarehouseId, qty, note = 'Stock transfer') {
    const row = getStock(productId)
    if (!row) return null
    const amount = Math.max(0, Number(qty) || 0)
    if (amount <= 0 || row.onHand < amount) return null

    row.onHand -= amount
    row.warehouseId = toWarehouseId
    history.value = [
      {
        id: `ih-out-${Date.now()}`,
        productId,
        warehouseId: fromWarehouseId,
        type: 'transfer_out',
        qty: -amount,
        note,
        createdAt: new Date().toISOString(),
      },
      {
        id: `ih-in-${Date.now()}`,
        productId,
        warehouseId: toWarehouseId,
        type: 'transfer_in',
        qty: amount,
        note,
        createdAt: new Date().toISOString(),
      },
      ...history.value,
    ]
    return row
  }

  return {
    warehouses,
    stocks,
    history,
    lowStock,
    summary,
    getStock,
    adjustStock,
    transferStock,
    LOW_STOCK_THRESHOLD,
  }
})
