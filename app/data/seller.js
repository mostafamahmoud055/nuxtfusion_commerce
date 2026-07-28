export const sellerProducts = [
  {
    id: 'sp-1',
    name: { en: 'Seller Relaxed Tee', ar: 'تيشيرت مريح للبائع' },
    sku: 'SL-TS-01',
    price: 299,
    stock: 120,
    status: 'active',
    sold: 86,
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=600&h=600&q=80',
  },
  {
    id: 'sp-2',
    name: { en: 'Seller Cargo Pants', ar: 'بنطلون كارجو للبائع' },
    sku: 'SL-CG-07',
    price: 699,
    stock: 45,
    status: 'active',
    sold: 52,
    image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=600&h=600&q=80',
  },
  {
    id: 'sp-3',
    name: { en: 'Seller Canvas Tote', ar: 'حقيبة كانفاس للبائع' },
    sku: 'SL-TO-12',
    price: 249,
    stock: 8,
    status: 'low_stock',
    sold: 140,
    image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=600&h=600&q=80',
  },
  {
    id: 'sp-4',
    name: { en: 'Seller Beanie Pack', ar: 'طقم بيني للبائع' },
    sku: 'SL-BN-04',
    price: 179,
    stock: 0,
    status: 'out_of_stock',
    sold: 210,
    image: 'https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?auto=format&fit=crop&w=600&h=600&q=80',
  },
]

export const sellerOrders = [
  {
    id: 'so-9001',
    number: 'SL-9001',
    customer: 'Sara Ahmed',
    total: 598,
    status: 'processing',
    createdAt: '2026-07-25T10:00:00Z',
  },
  {
    id: 'so-9002',
    number: 'SL-9002',
    customer: 'Omar Hassan',
    total: 699,
    status: 'shipped',
    createdAt: '2026-07-22T14:20:00Z',
  },
  {
    id: 'so-9003',
    number: 'SL-9003',
    customer: 'Layla Mansour',
    total: 428,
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
