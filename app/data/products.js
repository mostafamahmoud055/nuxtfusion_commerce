export const categories = [
  {
    id: 'cat-electronics',
    slug: 'electronics',
    name: { en: 'Electronics', ar: 'إلكترونيات' },
    description: {
      en: 'Devices, accessories, and smart office tech.',
      ar: 'أجهزة وإكسسوارات وتقنيات مكتبية ذكية.',
    },
  },
  {
    id: 'cat-office',
    slug: 'office-supplies',
    name: { en: 'Office Supplies', ar: 'مستلزمات مكتبية' },
    description: {
      en: 'Everyday essentials for productive workplaces.',
      ar: 'أساسيات يومية لبيئات العمل المنتجة.',
    },
  },
  {
    id: 'cat-furniture',
    slug: 'furniture',
    name: { en: 'Furniture', ar: 'أثاث' },
    description: {
      en: 'Ergonomic desks, chairs, and storage solutions.',
      ar: 'مكاتب وكراسي وحلول تخزين مريحة.',
    },
  },
  {
    id: 'cat-apparel',
    slug: 'apparel',
    name: { en: 'Apparel', ar: 'ملابس' },
    description: {
      en: 'Corporate wear and branded uniforms.',
      ar: 'ملابس شركات وزي موحد بعلامة تجارية.',
    },
  },
  {
    id: 'cat-packaging',
    slug: 'packaging',
    name: { en: 'Packaging', ar: 'تغليف' },
    description: {
      en: 'Shipping boxes, mailers, and protective materials.',
      ar: 'صناديق شحن وأغلفة ومواد حماية.',
    },
  },
]

export const brands = [
  {
    id: 'brand-nextech',
    slug: 'nextech',
    name: { en: 'NexTech', ar: 'نكس تك' },
  },
  {
    id: 'brand-officepro',
    slug: 'officepro',
    name: { en: 'OfficePro', ar: 'أوفيس برو' },
  },
  {
    id: 'brand-ergofit',
    slug: 'ergofit',
    name: { en: 'ErgoFit', ar: 'إرجو فت' },
  },
  {
    id: 'brand-uniformco',
    slug: 'uniformco',
    name: { en: 'UniformCo', ar: 'يونيفورم كو' },
  },
  {
    id: 'brand-packwise',
    slug: 'packwise',
    name: { en: 'PackWise', ar: 'باك وايز' },
  },
]

export const products = [
  {
    id: 'prod-wireless-headset',
    slug: 'wireless-headset-pro',
    name: {
      en: 'Wireless Headset Pro',
      ar: 'سماعة رأس لاسلكية برو',
    },
    description: {
      en: 'Noise-cancelling Bluetooth headset with 30-hour battery life for call centers and hybrid teams.',
      ar: 'سماعة بلوتوث بخاصية إلغاء الضوضاء وبطارية تدوم 30 ساعة لمراكز الاتصال والفرق الهجينة.',
    },
    sku: 'NT-HS-001',
    brandId: 'brand-nextech',
    categoryId: 'cat-electronics',
    image: 'https://picsum.photos/seed/wireless-headset-pro/600/600',
    retailPrice: 1299,
    wholesalePrice: 999,
    compareAtPrice: 1499,
    stock: 240,
    rating: 4.7,
    reviewCount: 186,
    featured: true,
    isNew: false,
    isFlash: true,
    tierPricing: [
      { minQty: 10, price: 949 },
      { minQty: 50, price: 899 },
      { minQty: 100, price: 849 },
    ],
    tags: ['audio', 'bluetooth', 'flash'],
  },
  {
    id: 'prod-usb-c-dock',
    slug: 'usb-c-docking-station',
    name: {
      en: 'USB-C Docking Station',
      ar: 'محطة إرساء USB-C',
    },
    description: {
      en: '12-in-1 docking station with dual 4K HDMI, Gigabit Ethernet, and 100W power delivery.',
      ar: 'محطة إرساء 12 في 1 مع HDMI مزدوج 4K وإيثرنت جيجابت وتغذية طاقة 100 واط.',
    },
    sku: 'NT-DK-014',
    brandId: 'brand-nextech',
    categoryId: 'cat-electronics',
    image: 'https://picsum.photos/seed/usb-c-docking-station/600/600',
    retailPrice: 2499,
    wholesalePrice: 1999,
    compareAtPrice: 2799,
    stock: 120,
    rating: 4.5,
    reviewCount: 94,
    featured: true,
    isNew: true,
    isFlash: false,
    tierPricing: [
      { minQty: 5, price: 1899 },
      { minQty: 20, price: 1799 },
      { minQty: 50, price: 1699 },
    ],
    tags: ['dock', 'usb-c', 'new'],
  },
  {
    id: 'prod-mechanical-keyboard',
    slug: 'mechanical-keyboard-rgb',
    name: {
      en: 'Mechanical Keyboard RGB',
      ar: 'لوحة مفاتيح ميكانيكية RGB',
    },
    description: {
      en: 'Hot-swappable mechanical keyboard with RGB backlight and compact 75% layout.',
      ar: 'لوحة مفاتيح ميكانيكية قابلة للتبديل مع إضاءة RGB وتصميم مدمج 75٪.',
    },
    sku: 'NT-KB-220',
    brandId: 'brand-nextech',
    categoryId: 'cat-electronics',
    image: 'https://picsum.photos/seed/mechanical-keyboard-rgb/600/600',
    retailPrice: 1899,
    wholesalePrice: 1499,
    stock: 85,
    rating: 4.6,
    reviewCount: 112,
    featured: false,
    isNew: true,
    isFlash: false,
    tierPricing: [
      { minQty: 10, price: 1399 },
      { minQty: 30, price: 1299 },
    ],
    tags: ['keyboard', 'rgb', 'new'],
  },
  {
    id: 'prod-a4-copy-paper',
    slug: 'a4-copy-paper-box',
    name: {
      en: 'A4 Copy Paper Box (5 Reams)',
      ar: 'صندوق ورق تصوير A4 (5 رزم)',
    },
    description: {
      en: 'Premium 80gsm A4 copy paper, 5 reams per box. Ideal for high-volume offices.',
      ar: 'ورق تصوير A4 فاخر 80 جم، 5 رزم في الصندوق. مثالي للمكاتب ذات الحجم الكبير.',
    },
    sku: 'OP-PP-080',
    brandId: 'brand-officepro',
    categoryId: 'cat-office',
    image: 'https://picsum.photos/seed/a4-copy-paper-box/600/600',
    retailPrice: 189,
    wholesalePrice: 149,
    stock: 1500,
    rating: 4.4,
    reviewCount: 320,
    featured: true,
    isNew: false,
    isFlash: false,
    tierPricing: [
      { minQty: 20, price: 139 },
      { minQty: 50, price: 129 },
      { minQty: 100, price: 119 },
    ],
    tags: ['paper', 'office', 'bulk'],
  },
  {
    id: 'prod-ballpoint-pens',
    slug: 'ballpoint-pen-pack-50',
    name: {
      en: 'Ballpoint Pen Pack (50)',
      ar: 'عبوة أقلام جافة (50)',
    },
    description: {
      en: 'Smooth-writing blue ballpoint pens in a resealable pack of 50.',
      ar: 'أقلام جافة زرقاء سلسة الكتابة في عبوة قابلة للإغلاق من 50 قلمًا.',
    },
    sku: 'OP-PN-050',
    brandId: 'brand-officepro',
    categoryId: 'cat-office',
    image: 'https://picsum.photos/seed/ballpoint-pen-pack-50/600/600',
    retailPrice: 79,
    wholesalePrice: 55,
    compareAtPrice: 99,
    stock: 2200,
    rating: 4.2,
    reviewCount: 78,
    featured: false,
    isNew: false,
    isFlash: true,
    tierPricing: [
      { minQty: 10, price: 49 },
      { minQty: 50, price: 42 },
      { minQty: 100, price: 38 },
    ],
    tags: ['pens', 'office', 'flash'],
  },
  {
    id: 'prod-ergonomic-chair',
    slug: 'ergonomic-mesh-chair',
    name: {
      en: 'Ergonomic Mesh Chair',
      ar: 'كرسي شبكي مريح',
    },
    description: {
      en: 'Adjustable lumbar support, breathable mesh back, and 4D armrests for all-day comfort.',
      ar: 'دعم قطني قابل للتعديل وظهر شبكي قابل للتنفس ومساند ذراعين 4D لراحة طوال اليوم.',
    },
    sku: 'EF-CH-100',
    brandId: 'brand-ergofit',
    categoryId: 'cat-furniture',
    image: 'https://picsum.photos/seed/ergonomic-mesh-chair/600/600',
    retailPrice: 4599,
    wholesalePrice: 3799,
    compareAtPrice: 5299,
    stock: 64,
    rating: 4.8,
    reviewCount: 205,
    featured: true,
    isNew: false,
    isFlash: false,
    tierPricing: [
      { minQty: 5, price: 3599 },
      { minQty: 15, price: 3399 },
      { minQty: 30, price: 3199 },
    ],
    tags: ['chair', 'ergonomic', 'featured'],
  },
  {
    id: 'prod-standing-desk',
    slug: 'electric-standing-desk',
    name: {
      en: 'Electric Standing Desk',
      ar: 'مكتب واقف كهربائي',
    },
    description: {
      en: 'Dual-motor sit-stand desk with memory presets and cable management tray.',
      ar: 'مكتب جلوس/وقوف بمحركين مع إعدادات ذاكرة وصينية إدارة الكابلات.',
    },
    sku: 'EF-DK-200',
    brandId: 'brand-ergofit',
    categoryId: 'cat-furniture',
    image: 'https://picsum.photos/seed/electric-standing-desk/600/600',
    retailPrice: 6999,
    wholesalePrice: 5799,
    stock: 42,
    rating: 4.6,
    reviewCount: 67,
    featured: true,
    isNew: true,
    isFlash: false,
    tierPricing: [
      { minQty: 3, price: 5499 },
      { minQty: 10, price: 5199 },
    ],
    tags: ['desk', 'standing', 'new'],
  },
  {
    id: 'prod-polo-shirt',
    slug: 'corporate-polo-shirt',
    name: {
      en: 'Corporate Polo Shirt',
      ar: 'قميص بولو للشركات',
    },
    description: {
      en: 'Moisture-wicking polo available in multiple colors. Bulk embroidery ready.',
      ar: 'قميص بولو ماص للرطوبة بألوان متعددة. جاهز للتطريز بالجملة.',
    },
    sku: 'UC-PL-010',
    brandId: 'brand-uniformco',
    categoryId: 'cat-apparel',
    image: 'https://picsum.photos/seed/corporate-polo-shirt/600/600',
    retailPrice: 249,
    wholesalePrice: 179,
    stock: 800,
    rating: 4.3,
    reviewCount: 143,
    featured: false,
    isNew: false,
    isFlash: false,
    tierPricing: [
      { minQty: 25, price: 159 },
      { minQty: 100, price: 139 },
      { minQty: 250, price: 119 },
    ],
    tags: ['apparel', 'uniform', 'bulk'],
  },
  {
    id: 'prod-safety-vest',
    slug: 'hi-vis-safety-vest',
    name: {
      en: 'Hi-Vis Safety Vest',
      ar: 'سترة سلامة عاكسة',
    },
    description: {
      en: 'ANSI-compliant high-visibility vest with reflective strips and zip closure.',
      ar: 'سترة عالية الرؤية متوافقة مع المعايير مع شرائط عاكسة وسحاب.',
    },
    sku: 'UC-SV-030',
    brandId: 'brand-uniformco',
    categoryId: 'cat-apparel',
    image: 'https://picsum.photos/seed/hi-vis-safety-vest/600/600',
    retailPrice: 129,
    wholesalePrice: 89,
    compareAtPrice: 149,
    stock: 1100,
    rating: 4.1,
    reviewCount: 56,
    featured: false,
    isNew: false,
    isFlash: true,
    tierPricing: [
      { minQty: 50, price: 79 },
      { minQty: 200, price: 69 },
    ],
    tags: ['safety', 'apparel', 'flash'],
  },
  {
    id: 'prod-shipping-boxes',
    slug: 'corrugated-shipping-boxes',
    name: {
      en: 'Corrugated Shipping Boxes (25)',
      ar: 'صناديق شحن مموجة (25)',
    },
    description: {
      en: 'Double-wall corrugated boxes, medium size, pack of 25. Crush-resistant for parcel shipping.',
      ar: 'صناديق مموجة بجدار مزدوج، حجم متوسط، عبوة من 25. مقاومة للضغط للشحن.',
    },
    sku: 'PW-BX-025',
    brandId: 'brand-packwise',
    categoryId: 'cat-packaging',
    image: 'https://picsum.photos/seed/corrugated-shipping-boxes/600/600',
    retailPrice: 299,
    wholesalePrice: 229,
    stock: 600,
    rating: 4.5,
    reviewCount: 88,
    featured: true,
    isNew: false,
    isFlash: false,
    tierPricing: [
      { minQty: 10, price: 209 },
      { minQty: 40, price: 189 },
      { minQty: 100, price: 169 },
    ],
    tags: ['packaging', 'boxes', 'bulk'],
  },
  {
    id: 'prod-bubble-mailers',
    slug: 'padded-bubble-mailers',
    name: {
      en: 'Padded Bubble Mailers (100)',
      ar: 'أغلفة فقاعات مبطنة (100)',
    },
    description: {
      en: 'Self-seal bubble mailers for small electronics and fragile items. Pack of 100.',
      ar: 'أغلفة فقاعات ذاتية الإغلاق للإلكترونيات الصغيرة والمواد الهشة. عبوة من 100.',
    },
    sku: 'PW-ML-100',
    brandId: 'brand-packwise',
    categoryId: 'cat-packaging',
    image: 'https://picsum.photos/seed/padded-bubble-mailers/600/600',
    retailPrice: 349,
    wholesalePrice: 269,
    compareAtPrice: 399,
    stock: 450,
    rating: 4.4,
    reviewCount: 61,
    featured: false,
    isNew: true,
    isFlash: false,
    tierPricing: [
      { minQty: 5, price: 249 },
      { minQty: 20, price: 229 },
    ],
    tags: ['packaging', 'mailers', 'new'],
  },
  {
    id: 'prod-monitor-arm',
    slug: 'dual-monitor-arm',
    name: {
      en: 'Dual Monitor Arm',
      ar: 'ذراع شاشات مزدوج',
    },
    description: {
      en: 'Gas-spring dual monitor mount supporting up to 32" screens with full tilt and swivel.',
      ar: 'حامل شاشات مزدوج بنابض غاز يدعم شاشات حتى 32 بوصة مع إمالة ودوران كاملين.',
    },
    sku: 'EF-MA-050',
    brandId: 'brand-ergofit',
    categoryId: 'cat-furniture',
    image: 'https://picsum.photos/seed/dual-monitor-arm/600/600',
    retailPrice: 1599,
    wholesalePrice: 1249,
    stock: 95,
    rating: 4.7,
    reviewCount: 129,
    featured: false,
    isNew: false,
    isFlash: false,
    tierPricing: [
      { minQty: 5, price: 1149 },
      { minQty: 20, price: 1049 },
    ],
    tags: ['monitor', 'ergonomic'],
  },
]

export function getProductById(id) {
  return products.find((p) => p.id === id) ?? null
}

export function getProductBySlug(slug) {
  return products.find((p) => p.slug === slug) ?? null
}

export function getProductsByCategory(categoryId) {
  return products.filter((p) => p.categoryId === categoryId)
}

export function getProductsByBrand(brandId) {
  return products.filter((p) => p.brandId === brandId)
}

export function getFeaturedProducts(limit = 8) {
  return products.filter((p) => p.featured).slice(0, limit)
}

export function getNewProducts(limit = 8) {
  return products.filter((p) => p.isNew).slice(0, limit)
}

export function getFlashProducts(limit = 8) {
  return products.filter((p) => p.isFlash).slice(0, limit)
}

export function getCategoryById(id) {
  return categories.find((c) => c.id === id) ?? null
}

export function getCategoryBySlug(slug) {
  return categories.find((c) => c.slug === slug) ?? null
}

export function getBrandById(id) {
  return brands.find((b) => b.id === id) ?? null
}

export function getBrandBySlug(slug) {
  return brands.find((b) => b.slug === slug) ?? null
}

export function searchProducts(query = '') {
  const q = String(query).trim().toLowerCase()
  if (!q) return [...products]

  return products.filter((p) => {
    const haystack = [
      p.sku,
      p.slug,
      p.name?.en,
      p.name?.ar,
      p.description?.en,
      p.description?.ar,
      ...(p.tags ?? []),
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()

    return haystack.includes(q)
  })
}
