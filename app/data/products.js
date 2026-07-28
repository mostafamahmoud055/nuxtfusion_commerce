/** Stable Unsplash fashion images (w/h via query). */
export function fashionImage(photoId, w = 600, h = 600) {
  return `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${w}&h=${h}&q=80`
}

export const categories = [
  {
    id: 'cat-men',
    slug: 'men',
    name: { en: 'Men', ar: 'رجالي' },
    description: {
      en: 'Shirts, trousers, jackets, and everyday essentials for men.',
      ar: 'قمصان وبناطيل وجاكيتات وأساسيات يومية للرجال.',
    },
  },
  {
    id: 'cat-women',
    slug: 'women',
    name: { en: 'Women', ar: 'حريمي' },
    description: {
      en: 'Dresses, tops, outerwear, and seasonal looks for women.',
      ar: 'فساتين وتوبات ومعاطف وإطلالات موسمية للنساء.',
    },
  },
  {
    id: 'cat-kids',
    slug: 'kids',
    name: { en: 'Kids', ar: 'أطفال' },
    description: {
      en: 'Comfortable and durable clothing for kids.',
      ar: 'ملابس مريحة ومتينة للأطفال.',
    },
  },
  {
    id: 'cat-accessories',
    slug: 'accessories',
    name: { en: 'Accessories', ar: 'إكسسوارات' },
    description: {
      en: 'Bags, belts, scarves, and finishing touches.',
      ar: 'حقائب وأحزمة وأوشحة ولمسات نهائية.',
    },
  },
  {
    id: 'cat-shoes',
    slug: 'shoes',
    name: { en: 'Shoes', ar: 'أحذية' },
    description: {
      en: 'Sneakers, boots, and formal footwear.',
      ar: 'سنيكرز وبوت وأحذية رسمية.',
    },
  },
]

export const brands = [
  {
    id: 'brand-nextech',
    slug: 'urbanthread',
    name: { en: 'UrbanThread', ar: 'أوربان ثريد' },
  },
  {
    id: 'brand-officepro',
    slug: 'softline',
    name: { en: 'SoftLine', ar: 'سوفت لاين' },
  },
  {
    id: 'brand-ergofit',
    slug: 'atelier',
    name: { en: 'Atelier', ar: 'أتيليه' },
  },
  {
    id: 'brand-uniformco',
    slug: 'streetform',
    name: { en: 'StreetForm', ar: 'ستريت فورم' },
  },
  {
    id: 'brand-packwise',
    slug: 'solecraft',
    name: { en: 'SoleCraft', ar: 'سول كرافت' },
  },
]

export const products = [
  {
    id: 'prod-wireless-headset',
    slug: 'classic-cotton-tee',
    name: {
      en: 'Classic Cotton Tee',
      ar: 'تيشيرت قطني كلاسيك',
    },
    description: {
      en: 'Soft midweight cotton tee with a clean crew neck. Everyday essential in multiple colors.',
      ar: 'تيشيرت قطني متوسط الوزن برقبة دائرية نظيفة. أساسي يومي بألوان متعددة.',
    },
    sku: 'UT-TS-001',
    brandId: 'brand-nextech',
    categoryId: 'cat-men',
    image: fashionImage('photo-1523381210434-271e8be1f52b'),
    retailPrice: 349,
    wholesalePrice: 249,
    compareAtPrice: 449,
    stock: 420,
    rating: 4.7,
    reviewCount: 186,
    featured: true,
    isNew: false,
    isFlash: true,
    tierPricing: [
      { minQty: 10, price: 229 },
      { minQty: 50, price: 209 },
      { minQty: 100, price: 189 },
    ],
    tags: ['men', 'tee', 'flash', 'cotton'],
  },
  {
    id: 'prod-usb-c-dock',
    slug: 'linen-summer-shirt',
    name: {
      en: 'Linen Summer Shirt',
      ar: 'قميص كتّان صيفي',
    },
    description: {
      en: 'Breathable linen shirt with relaxed fit — ideal for warm days and smart-casual looks.',
      ar: 'قميص كتّان قابل للتنفس بقصة مريحة — مثالي للأيام الحارة والإطلالات الكاجوال الأنيقة.',
    },
    sku: 'UT-SH-014',
    brandId: 'brand-nextech',
    categoryId: 'cat-men',
    image: fashionImage('photo-1596755094514-f87e34085b2c'),
    retailPrice: 799,
    wholesalePrice: 599,
    compareAtPrice: 999,
    stock: 180,
    rating: 4.5,
    reviewCount: 94,
    featured: true,
    isNew: true,
    isFlash: false,
    tierPricing: [
      { minQty: 5, price: 559 },
      { minQty: 20, price: 529 },
      { minQty: 50, price: 499 },
    ],
    tags: ['men', 'shirt', 'linen', 'new'],
  },
  {
    id: 'prod-mechanical-keyboard',
    slug: 'slim-chino-trousers',
    name: {
      en: 'Slim Chino Trousers',
      ar: 'بنطلون تشينو سليم',
    },
    description: {
      en: 'Tailored slim chinos with stretch comfort and a polished finish for work or weekends.',
      ar: 'تشينو سليم بقصة أنيقة وراحة مرنة ولمسة نهائية مرتبة للعمل أو نهاية الأسبوع.',
    },
    sku: 'UT-CH-220',
    brandId: 'brand-nextech',
    categoryId: 'cat-men',
    image: fashionImage('photo-1473966968600-fa801b869a1a'),
    retailPrice: 699,
    wholesalePrice: 519,
    stock: 210,
    rating: 4.6,
    reviewCount: 112,
    featured: false,
    isNew: true,
    isFlash: false,
    tierPricing: [
      { minQty: 10, price: 489 },
      { minQty: 30, price: 459 },
    ],
    tags: ['men', 'trousers', 'chino', 'new'],
  },
  {
    id: 'prod-a4-copy-paper',
    slug: 'floral-midi-dress',
    name: {
      en: 'Floral Midi Dress',
      ar: 'فستان ميدي مورد',
    },
    description: {
      en: 'Flowing midi dress with soft floral print and adjustable waist tie.',
      ar: 'فستان ميدي انسيابي بطباعة وردية ناعمة ورباط خصر قابل للتعديل.',
    },
    sku: 'SL-DR-080',
    brandId: 'brand-officepro',
    categoryId: 'cat-women',
    image: fashionImage('photo-1515372039744-b8f02a3ae446'),
    retailPrice: 1199,
    wholesalePrice: 899,
    stock: 140,
    rating: 4.4,
    reviewCount: 320,
    featured: true,
    isNew: false,
    isFlash: false,
    tierPricing: [
      { minQty: 10, price: 849 },
      { minQty: 30, price: 799 },
      { minQty: 80, price: 749 },
    ],
    tags: ['women', 'dress', 'midi'],
  },
  {
    id: 'prod-ballpoint-pens',
    slug: 'knit-crop-cardigan',
    name: {
      en: 'Knit Crop Cardigan',
      ar: 'كارديجان محبوك قصير',
    },
    description: {
      en: 'Lightweight cropped cardigan for layering over tanks and dresses.',
      ar: 'كارديجان قصير خفيف للارتداء فوق التوبات والفساتين.',
    },
    sku: 'SL-CD-050',
    brandId: 'brand-officepro',
    categoryId: 'cat-women',
    image: fashionImage('photo-1434389677669-e08b4cac3105'),
    retailPrice: 649,
    wholesalePrice: 479,
    compareAtPrice: 799,
    stock: 260,
    rating: 4.2,
    reviewCount: 78,
    featured: false,
    isNew: false,
    isFlash: true,
    tierPricing: [
      { minQty: 10, price: 449 },
      { minQty: 40, price: 419 },
      { minQty: 100, price: 389 },
    ],
    tags: ['women', 'knit', 'flash'],
  },
  {
    id: 'prod-ergonomic-chair',
    slug: 'tailored-blazer',
    name: {
      en: 'Tailored Blazer',
      ar: 'بليزر مفصل',
    },
    description: {
      en: 'Structured blazer with soft shoulder and single-button close — office to evening.',
      ar: 'بليزر بهيكل أنيق وكتف ناعم وإغلاق بزر واحد — من المكتب إلى المساء.',
    },
    sku: 'AT-BL-100',
    brandId: 'brand-ergofit',
    categoryId: 'cat-women',
    image: fashionImage('photo-1594938298603-c8148c4dae35'),
    retailPrice: 1899,
    wholesalePrice: 1499,
    compareAtPrice: 2299,
    stock: 96,
    rating: 4.8,
    reviewCount: 205,
    featured: true,
    isNew: false,
    isFlash: false,
    tierPricing: [
      { minQty: 5, price: 1399 },
      { minQty: 15, price: 1299 },
      { minQty: 30, price: 1199 },
    ],
    tags: ['women', 'blazer', 'featured'],
  },
  {
    id: 'prod-standing-desk',
    slug: 'kids-graphic-hoodie',
    name: {
      en: 'Kids Graphic Hoodie',
      ar: 'هودي أطفال برسمة',
    },
    description: {
      en: 'Cozy fleece hoodie with playful print and soft rib cuffs for everyday wear.',
      ar: 'هودي فليس دافئ بطباعة مرحة وأساور مضلعة ناعمة للارتداء اليومي.',
    },
    sku: 'AT-KD-200',
    brandId: 'brand-ergofit',
    categoryId: 'cat-kids',
    image: fashionImage('photo-1519238263530-99bdd11df2ea'),
    retailPrice: 449,
    wholesalePrice: 329,
    stock: 310,
    rating: 4.6,
    reviewCount: 67,
    featured: true,
    isNew: true,
    isFlash: false,
    tierPricing: [
      { minQty: 15, price: 309 },
      { minQty: 50, price: 289 },
    ],
    tags: ['kids', 'hoodie', 'new'],
  },
  {
    id: 'prod-polo-shirt',
    slug: 'oversized-denim-jacket',
    name: {
      en: 'Oversized Denim Jacket',
      ar: 'جاكيت دنيم أوفرسايز',
    },
    description: {
      en: 'Washed denim jacket with roomy fit and classic metal buttons.',
      ar: 'جاكيت دنيم مغسول بقصة واسعة وأزرار معدنية كلاسيكية.',
    },
    sku: 'SF-DJ-010',
    brandId: 'brand-uniformco',
    categoryId: 'cat-men',
    image: fashionImage('photo-1551028719-00167b16eac5'),
    retailPrice: 1299,
    wholesalePrice: 999,
    stock: 150,
    rating: 4.3,
    reviewCount: 143,
    featured: false,
    isNew: false,
    isFlash: false,
    tierPricing: [
      { minQty: 10, price: 949 },
      { minQty: 30, price: 899 },
      { minQty: 80, price: 849 },
    ],
    tags: ['men', 'denim', 'jacket'],
  },
  {
    id: 'prod-safety-vest',
    slug: 'leather-crossbody-bag',
    name: {
      en: 'Leather Crossbody Bag',
      ar: 'حقيبة جلد كروس بودي',
    },
    description: {
      en: 'Compact crossbody in soft leather with adjustable strap and zip pocket.',
      ar: 'حقيبة كروس بودي مدمجة من جلد ناعم بحزام قابل للتعديل وجيب بسحاب.',
    },
    sku: 'SF-BG-030',
    brandId: 'brand-uniformco',
    categoryId: 'cat-accessories',
    image: fashionImage('photo-1548036328-c9fa89d128fa'),
    retailPrice: 899,
    wholesalePrice: 679,
    compareAtPrice: 1099,
    stock: 220,
    rating: 4.1,
    reviewCount: 56,
    featured: false,
    isNew: false,
    isFlash: true,
    tierPricing: [
      { minQty: 10, price: 639 },
      { minQty: 40, price: 599 },
    ],
    tags: ['accessories', 'bag', 'flash'],
  },
  {
    id: 'prod-shipping-boxes',
    slug: 'city-runner-sneakers',
    name: {
      en: 'City Runner Sneakers',
      ar: 'سنيكرز سيتي رانر',
    },
    description: {
      en: 'Lightweight everyday sneakers with cushioned sole and breathable upper.',
      ar: 'سنيكرز يومي خفيف بنعل مبطن وجزء علوي قابل للتنفس.',
    },
    sku: 'SC-SN-025',
    brandId: 'brand-packwise',
    categoryId: 'cat-shoes',
    image: fashionImage('photo-1549298916-b41d501d3772'),
    retailPrice: 1499,
    wholesalePrice: 1149,
    stock: 190,
    rating: 4.5,
    reviewCount: 88,
    featured: true,
    isNew: false,
    isFlash: false,
    tierPricing: [
      { minQty: 8, price: 1099 },
      { minQty: 25, price: 1049 },
      { minQty: 60, price: 999 },
    ],
    tags: ['shoes', 'sneakers'],
  },
  {
    id: 'prod-bubble-mailers',
    slug: 'chelsea-leather-boots',
    name: {
      en: 'Chelsea Leather Boots',
      ar: 'بوت تشيلسي جلد',
    },
    description: {
      en: 'Classic chelsea boots in smooth leather with elastic side panels.',
      ar: 'بوت تشيلسي كلاسيك من جلد أملس مع جوانب مطاطية.',
    },
    sku: 'SC-BT-100',
    brandId: 'brand-packwise',
    categoryId: 'cat-shoes',
    image: fashionImage('photo-1608256246200-53e635b5b65f'),
    retailPrice: 2199,
    wholesalePrice: 1699,
    compareAtPrice: 2599,
    stock: 110,
    rating: 4.4,
    reviewCount: 61,
    featured: false,
    isNew: true,
    isFlash: false,
    tierPricing: [
      { minQty: 5, price: 1599 },
      { minQty: 20, price: 1499 },
    ],
    tags: ['shoes', 'boots', 'new'],
  },
  {
    id: 'prod-monitor-arm',
    slug: 'wool-blend-scarf',
    name: {
      en: 'Wool Blend Scarf',
      ar: 'وشاح صوف مخلوط',
    },
    description: {
      en: 'Soft wool-blend scarf with fringe edges — a winter wardrobe staple.',
      ar: 'وشاح من خليط صوف ناعم بحواف شراشيب — أساسي لخزانة الشتاء.',
    },
    sku: 'AT-SC-050',
    brandId: 'brand-ergofit',
    categoryId: 'cat-accessories',
    image: fashionImage('photo-1520903920243-00d872a2d1c9'),
    retailPrice: 399,
    wholesalePrice: 289,
    stock: 340,
    rating: 4.7,
    reviewCount: 129,
    featured: false,
    isNew: false,
    isFlash: false,
    tierPricing: [
      { minQty: 15, price: 269 },
      { minQty: 50, price: 249 },
    ],
    tags: ['accessories', 'scarf', 'winter'],
  },
]

export const HERO_IMAGE = fashionImage('photo-1441986300917-64674bd600d8', 1200, 800)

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
