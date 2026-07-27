export const blogPosts = [
  {
    id: 'post-1',
    slug: 'b2b-wholesale-playbook',
    title: {
      en: 'B2B wholesale playbook for growing teams',
      ar: 'دليل الجملة للشركات للفرق النامية',
    },
    excerpt: {
      en: 'How to structure price lists, credit limits, and RFQs so wholesale buyers reorder with confidence.',
      ar: 'كيف تبني قوائم الأسعار وحدود الائتمان وطلبات عروض الأسعار ليعيد تجار الجملة الطلب بثقة.',
    },
    body: {
      en: 'Wholesale commerce succeeds when pricing, credit, and fulfillment stay aligned. Start with clear MOQs, assign contract price lists, and keep RFQ turnaround under 48 hours. Pair Net 30 terms with automated statements so finance and purchasing share one source of truth.',
      ar: 'تنجح تجارة الجملة عندما تتوافق الأسعار والائتمان والتنفيذ. ابدأ بحدود كمية واضحة، واربط قوائم أسعار العقود، وحافظ على الرد على طلبات عروض الأسعار خلال 48 ساعة. اربط شروط Net 30 بكشوف حساب آلية ليكون للمالية والمشتريات مصدر واحد للحقيقة.',
    },
    category: { en: 'Wholesale', ar: 'جملة' },
    author: 'NextFusion Team',
    cover: 'https://picsum.photos/seed/nf-blog-wholesale/1200/640',
    publishedAt: '2026-06-12T09:00:00Z',
  },
  {
    id: 'post-2',
    slug: 'retail-flash-sales-that-convert',
    title: {
      en: 'Retail flash sales that actually convert',
      ar: 'عروض فلاش للتجزئة تحوّل فعلاً',
    },
    excerpt: {
      en: 'Practical patterns for countdown campaigns, coupon stacking rules, and inventory-safe promotions.',
      ar: 'أنماط عملية لحملات العد التنازلي وقواعد تكديس الكوبونات والعروض الآمنة للمخزون.',
    },
    body: {
      en: 'Flash sales work best when scarcity is real. Cap coupon usage, exclude already-discounted SKUs, and sync stock reservations with the cart. Use bundle offers for high-margin accessories and keep the checkout path under three steps for guest buyers.',
      ar: 'تعمل عروض الفلاش بشكل أفضل عندما يكون الندرة حقيقية. ضع سقفاً لاستخدام الكوبون، واستبعد المنتجات المخفضة مسبقاً، وزامن حجز المخزون مع السلة. استخدم الباقات للإكسسوارات ذات الهامش المرتفع، وحافظ على مسار الدفع في أقل من ثلاث خطوات للضيوف.',
    },
    category: { en: 'Retail', ar: 'تجزئة' },
    author: 'Growth Desk',
    cover: 'https://picsum.photos/seed/nf-blog-flash/1200/640',
    publishedAt: '2026-07-01T11:30:00Z',
  },
  {
    id: 'post-3',
    slug: 'marketplace-seller-onboarding',
    title: {
      en: 'Marketplace seller onboarding checklist',
      ar: 'قائمة تجهيز بائعي الماركت بليس',
    },
    excerpt: {
      en: 'From catalog quality to payouts — what sellers need on day one inside a multi-vendor platform.',
      ar: 'من جودة الكتالوج إلى المدفوعات — ما يحتاجه البائعون في اليوم الأول داخل منصة متعددة البائعين.',
    },
    body: {
      en: 'Successful marketplace sellers need clean product data, transparent commission rules, and predictable withdrawal cycles. Provide inventory alerts, order SLAs, and a simple reports board covering GMV, returns, and available balance.',
      ar: 'يحتاج بائعو الماركت بليس الناجحون إلى بيانات منتجات نظيفة وقواعد عمولة واضحة ودورات سحب متوقعة. وفّر تنبيهات المخزون واتفاقيات مستوى الخدمة للطلبات ولوحة تقارير بسيطة تغطي حجم المبيعات والمرتجعات والرصيد المتاح.',
    },
    category: { en: 'Marketplace', ar: 'سوق' },
    author: 'Seller Success',
    cover: 'https://picsum.photos/seed/nf-blog-seller/1200/640',
    publishedAt: '2026-07-18T08:15:00Z',
  },
]

export function getPostBySlug(slug) {
  return blogPosts.find((p) => p.slug === slug) ?? null
}
