export const priceLists = [
  {
    id: 'pl-retail',
    name: { en: 'Retail Price List', ar: 'قائمة أسعار التجزئة' },
    channel: 'retail',
    currency: 'EGP',
    isDefault: true,
    active: true,
    description: {
      en: 'Standard consumer pricing for storefront checkout.',
      ar: 'أسعار المستهلك القياسية لصفحة المتجر.',
    },
  },
  {
    id: 'pl-wholesale-standard',
    name: { en: 'Wholesale Standard', ar: 'جملة قياسية' },
    channel: 'wholesale',
    currency: 'EGP',
    isDefault: true,
    active: true,
    description: {
      en: 'Base wholesale pricing for approved B2B accounts.',
      ar: 'أسعار الجملة الأساسية لحسابات B2B المعتمدة.',
    },
  },
  {
    id: 'pl-wholesale-volume',
    name: { en: 'Wholesale Volume', ar: 'جملة حجم' },
    channel: 'wholesale',
    currency: 'EGP',
    isDefault: false,
    active: true,
    description: {
      en: 'Volume-based tiers applied on top of wholesale base prices.',
      ar: 'شرائح كمية تُطبَّق فوق أسعار الجملة الأساسية.',
    },
  },
  {
    id: 'pl-partner',
    name: { en: 'Partner Preferred', ar: 'شريك مفضل' },
    channel: 'wholesale',
    currency: 'EGP',
    isDefault: false,
    active: false,
    description: {
      en: 'Negotiated partner rates (inactive sample).',
      ar: 'أسعار شركاء متفاوض عليها (عينة غير نشطة).',
    },
  },
]

export const discountRules = [
  {
    id: 'disc-save10',
    code: 'SAVE10',
    name: { en: 'Save 10%', ar: 'وفر 10٪' },
    type: 'percent',
    value: 10,
    channels: ['retail'],
    minSubtotal: 0,
    maxUses: null,
    active: true,
    startsAt: '2026-01-01T00:00:00Z',
    endsAt: null,
  },
  {
    id: 'disc-welcome15',
    code: 'WELCOME15',
    name: { en: 'Welcome 15%', ar: 'ترحيب 15٪' },
    type: 'percent',
    value: 15,
    channels: ['retail'],
    minSubtotal: 500,
    maxUses: 1,
    active: true,
    startsAt: '2026-01-01T00:00:00Z',
    endsAt: '2026-12-31T23:59:59Z',
  },
  {
    id: 'disc-bulk5',
    code: 'BULK5',
    name: { en: 'Wholesale Bulk 5%', ar: 'خصم جملة كمية 5٪' },
    type: 'percent',
    value: 5,
    channels: ['wholesale'],
    minSubtotal: 10000,
    maxUses: null,
    active: true,
    startsAt: '2026-01-01T00:00:00Z',
    endsAt: null,
  },
  {
    id: 'disc-freeship',
    code: 'FREESHIP',
    name: { en: 'Free Shipping', ar: 'شحن مجاني' },
    type: 'shipping',
    value: 100,
    channels: ['retail', 'wholesale'],
    minSubtotal: 2000,
    maxUses: null,
    active: true,
    startsAt: '2026-01-01T00:00:00Z',
    endsAt: null,
  },
  {
    id: 'disc-flash100',
    code: 'FLASH100',
    name: { en: 'Flash EGP 100 Off', ar: 'خصم فلاش 100 ج.م' },
    type: 'fixed',
    value: 100,
    channels: ['retail'],
    minSubtotal: 800,
    maxUses: 500,
    active: false,
    startsAt: '2026-06-01T00:00:00Z',
    endsAt: '2026-06-30T23:59:59Z',
  },
]

export function getPriceListById(id) {
  return priceLists.find((p) => p.id === id) ?? null
}

export function getActivePriceLists(channel = null) {
  return priceLists.filter((p) => {
    if (!p.active) return false
    if (channel && p.channel !== channel) return false
    return true
  })
}

export function getDiscountByCode(code) {
  const normalized = String(code || '').trim().toUpperCase()
  return discountRules.find((d) => d.code === normalized) ?? null
}

export function getActiveDiscountRules(channel = null) {
  return discountRules.filter((d) => {
    if (!d.active) return false
    if (channel && !d.channels.includes(channel)) return false
    return true
  })
}
