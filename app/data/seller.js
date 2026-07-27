export const sellerProducts = [
  {
    id: 'sp-1',
    name: { en: 'Seller Wireless Mouse', ar: 'ماوس لاسلكي للبائع' },
    sku: 'SL-MS-01',
    price: 349,
    stock: 120,
    status: 'active',
    sold: 86,
  },
  {
    id: 'sp-2',
    name: { en: 'Seller USB Hub 7-Port', ar: 'موزع USB بـ 7 منافذ' },
    sku: 'SL-HB-07',
    price: 499,
    stock: 45,
    status: 'active',
    sold: 52,
  },
  {
    id: 'sp-3',
    name: { en: 'Seller Desk Organizer', ar: 'منظم مكتب للبائع' },
    sku: 'SL-DO-12',
    price: 189,
    stock: 8,
    status: 'low_stock',
    sold: 140,
  },
  {
    id: 'sp-4',
    name: { en: 'Seller Cable Pack', ar: 'باقة كابلات للبائع' },
    sku: 'SL-CB-04',
    price: 129,
    stock: 0,
    status: 'out_of_stock',
    sold: 210,
  },
]

export const sellerOrders = [
  {
    id: 'so-9001',
    number: 'SL-9001',
    customer: 'Sara Ahmed',
    total: 698,
    status: 'processing',
    createdAt: '2026-07-25T10:00:00Z',
  },
  {
    id: 'so-9002',
    number: 'SL-9002',
    customer: 'Omar Hassan',
    total: 499,
    status: 'shipped',
    createdAt: '2026-07-22T14:20:00Z',
  },
  {
    id: 'so-9003',
    number: 'SL-9003',
    customer: 'Layla Mansour',
    total: 318,
    status: 'delivered',
    createdAt: '2026-07-18T09:40:00Z',
  },
]

export const sellerWithdrawals = [
  {
    id: 'wd-1',
    amount: 4500,
    method: 'Bank transfer',
    status: 'paid',
    requestedAt: '2026-07-01T08:00:00Z',
  },
  {
    id: 'wd-2',
    amount: 2800,
    method: 'Bank transfer',
    status: 'pending',
    requestedAt: '2026-07-20T12:00:00Z',
  },
]
