export const paymentGateways = [
  {
    id: 'paymob',
    name: 'Paymob',
    type: 'card',
    active: true,
    feePercent: 2.5,
  },
  {
    id: 'fawry',
    name: 'Fawry',
    type: 'wallet',
    active: true,
    feePercent: 1.8,
  },
  {
    id: 'cod',
    name: 'Cash on Delivery',
    type: 'cod',
    active: true,
    feePercent: 0,
  },
  {
    id: 'bank',
    name: 'Bank Transfer',
    type: 'transfer',
    active: false,
    feePercent: 0,
  },
]

export const paymentTransactions = [
  {
    id: 'txn-9001',
    orderNumber: 'NF-R-1001',
    gateway: 'Paymob',
    amount: 1710.98,
    status: 'captured',
    createdAt: '2026-05-10T09:25:00Z',
  },
  {
    id: 'txn-9002',
    orderNumber: 'NF-R-1002',
    gateway: 'Fawry',
    amount: 1299,
    status: 'pending',
    createdAt: '2026-06-02T11:10:00Z',
  },
  {
    id: 'txn-9003',
    orderNumber: 'NF-W-2001',
    gateway: 'Bank Transfer',
    amount: 24500,
    status: 'captured',
    createdAt: '2026-07-15T08:40:00Z',
  },
  {
    id: 'txn-9004',
    orderNumber: 'NF-R-1003',
    gateway: 'Paymob',
    amount: 450,
    status: 'refunded',
    createdAt: '2026-07-01T16:00:00Z',
  },
]

export const shippingMethods = [
  {
    id: 'std',
    name: { en: 'Standard Delivery', ar: 'توصيل عادي' },
    carrier: 'Aramex',
    etaDays: '2-4',
    rate: 50,
    active: true,
  },
  {
    id: 'exp',
    name: { en: 'Express Delivery', ar: 'توصيل سريع' },
    carrier: 'Bosta',
    etaDays: '1-2',
    rate: 90,
    active: true,
  },
  {
    id: 'pickup',
    name: { en: 'Store Pickup', ar: 'استلام من الفرع' },
    carrier: 'NextFusion',
    etaDays: '0',
    rate: 0,
    active: true,
  },
]

export const shippingZones = [
  { id: 'z-cairo', name: 'Greater Cairo', countries: ['EG'], cities: ['Cairo', 'Giza'], rateModifier: 1 },
  { id: 'z-alex', name: 'Alexandria', countries: ['EG'], cities: ['Alexandria'], rateModifier: 1.2 },
  { id: 'z-delta', name: 'Delta & Canal', countries: ['EG'], cities: ['Mansoura', 'Ismailia'], rateModifier: 1.4 },
]
