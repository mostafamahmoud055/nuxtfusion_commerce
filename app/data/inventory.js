export const warehouses = [
  {
    id: 'wh-cairo',
    name: { en: 'Cairo Main Warehouse', ar: 'مخزن القاهرة الرئيسي' },
    city: 'Cairo',
    active: true,
  },
  {
    id: 'wh-alex',
    name: { en: 'Alexandria Hub', ar: 'مركز الإسكندرية' },
    city: 'Alexandria',
    active: true,
  },
  {
    id: 'wh-10ramadan',
    name: { en: '10th of Ramadan DC', ar: 'مركز العاشر من رمضان' },
    city: '10th of Ramadan',
    active: true,
  },
]

export const inventoryHistorySeed = [
  {
    id: 'ih-1',
    productId: 'prod-wireless-headset',
    warehouseId: 'wh-cairo',
    type: 'adjustment',
    qty: -5,
    note: 'Damaged units write-off',
    createdAt: '2026-07-20T10:00:00Z',
  },
  {
    id: 'ih-2',
    productId: 'prod-a4-copy-paper',
    warehouseId: 'wh-10ramadan',
    type: 'transfer_in',
    qty: 200,
    note: 'Transfer from Cairo',
    createdAt: '2026-07-18T14:30:00Z',
  },
  {
    id: 'ih-3',
    productId: 'prod-usb-c-dock',
    warehouseId: 'wh-alex',
    type: 'adjustment',
    qty: 40,
    note: 'Stock count correction',
    createdAt: '2026-07-12T09:15:00Z',
  },
]
