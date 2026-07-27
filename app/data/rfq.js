export const rfqs = [
  {
    id: 'rfq-5001',
    number: 'RFQ-5001',
    customerId: 'cust-wholesale-1',
    customerName: 'Karim Farouk',
    company: 'Nile Office Supplies',
    email: 'karim@nileoffice.com',
    status: 'quoted',
    notes: 'Need delivery within 10 business days to Industrial Zone A.',
    items: [
      {
        productId: 'prod-a4-copy-paper',
        name: { en: 'A4 Copy Paper Box (5 Reams)', ar: 'صندوق ورق تصوير A4 (5 رزم)' },
        sku: 'OP-PP-080',
        qty: 200,
        targetPrice: 115,
        quotedPrice: 119,
      },
      {
        productId: 'prod-ballpoint-pens',
        name: { en: 'Ballpoint Pen Pack (50)', ar: 'عبوة أقلام جافة (50)' },
        sku: 'OP-PN-050',
        qty: 150,
        targetPrice: 35,
        quotedPrice: 38,
      },
    ],
    createdAt: '2026-06-10T09:00:00Z',
    updatedAt: '2026-06-12T14:20:00Z',
  },
  {
    id: 'rfq-5002',
    number: 'RFQ-5002',
    customerId: 'cust-wholesale-2',
    customerName: 'Nour El Din',
    company: 'Delta Tech Trading',
    email: 'purchasing@deltatech.eg',
    status: 'pending',
    notes: 'Looking for volume pricing on docking stations for Q3 rollout.',
    items: [
      {
        productId: 'prod-usb-c-dock',
        name: { en: 'USB-C Docking Station', ar: 'محطة إرساء USB-C' },
        sku: 'NT-DK-014',
        qty: 80,
        targetPrice: 1650,
        quotedPrice: null,
      },
      {
        productId: 'prod-monitor-arm',
        name: { en: 'Dual Monitor Arm', ar: 'ذراع شاشات مزدوج' },
        sku: 'EF-MA-050',
        qty: 80,
        targetPrice: 980,
        quotedPrice: null,
      },
    ],
    createdAt: '2026-07-15T11:30:00Z',
    updatedAt: '2026-07-15T11:30:00Z',
  },
  {
    id: 'rfq-5003',
    number: 'RFQ-5003',
    customerId: 'cust-wholesale-3',
    customerName: 'Hana Youssef',
    company: 'BrightPack Logistics',
    email: 'hana@brightpack.com',
    status: 'accepted',
    notes: 'Approved quote — convert to PO when credit is cleared.',
    items: [
      {
        productId: 'prod-shipping-boxes',
        name: { en: 'Corrugated Shipping Boxes (25)', ar: 'صناديق شحن مموجة (25)' },
        sku: 'PW-BX-025',
        qty: 250,
        targetPrice: 160,
        quotedPrice: 165,
      },
    ],
    createdAt: '2026-05-28T16:45:00Z',
    updatedAt: '2026-06-01T10:00:00Z',
  },
  {
    id: 'rfq-5004',
    number: 'RFQ-5004',
    customerId: 'cust-wholesale-1',
    customerName: 'Karim Farouk',
    company: 'Nile Office Supplies',
    email: 'karim@nileoffice.com',
    status: 'rejected',
    notes: 'Target price too low for current cost structure.',
    items: [
      {
        productId: 'prod-ergonomic-chair',
        name: { en: 'Ergonomic Mesh Chair', ar: 'كرسي شبكي مريح' },
        sku: 'EF-CH-100',
        qty: 40,
        targetPrice: 2800,
        quotedPrice: 3199,
      },
    ],
    createdAt: '2026-03-05T08:20:00Z',
    updatedAt: '2026-03-08T12:00:00Z',
  },
]

export const RFQ_STATUSES = ['pending', 'quoted', 'accepted', 'rejected', 'cancelled']

export function getRfqById(id) {
  return rfqs.find((r) => r.id === id) ?? null
}

export function getRfqsByCustomer(customerId) {
  return rfqs.filter((r) => r.customerId === customerId)
}

export function getRfqsByStatus(status) {
  return rfqs.filter((r) => r.status === status)
}
