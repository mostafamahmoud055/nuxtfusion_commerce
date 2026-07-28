import { fashionImage } from '~/data/products'

export const blogPosts = [
  {
    id: 'post-1',
    slug: 'b2b-wholesale-playbook',
    title: {
      en: 'Wholesale fashion playbook for growing boutiques',
      ar: 'دليل جملة الأزياء للبوتيكات النامية',
    },
    excerpt: {
      en: 'How to structure seasonal price lists, MOQs, and RFQs so boutique buyers reorder with confidence.',
      ar: 'كيف تبني قوائم أسعار موسمية وحدود كمية وطلبات تسعير ليعيد البوتيكات الطلب بثقة.',
    },
    body: {
      en: 'Fashion wholesale works when sizing, restocks, and delivery windows stay predictable. Lead with clear MOQs per style, assign contract price lists by season, and keep RFQ turnaround under 48 hours. Pair Net 30 terms with pack shots so buyers approve collections faster.',
      ar: 'تنجح جملة الأزياء عندما تكون المقاسات وإعادة التوريد ومواعيد التسليم متوقعة. ابدأ بحدود كمية واضحة لكل موديل، واربط قوائم أسعار العقود بالموسم، وحافظ على الرد على طلبات التسعير خلال 48 ساعة. اربط شروط Net 30 بصور المنتجات ليوافق المشترون على المجموعات بسرعة.',
    },
    category: { en: 'Wholesale', ar: 'جملة' },
    author: 'NextFlow Style Desk',
    cover: fashionImage('photo-1469334031218-e382a71b716b', 1200, 640),
    publishedAt: '2026-06-12T09:00:00Z',
  },
  {
    id: 'post-2',
    slug: 'retail-flash-sales-that-convert',
    title: {
      en: 'Fashion flash sales that actually convert',
      ar: 'عروض فلاش للأزياء تحوّل فعلاً',
    },
    excerpt: {
      en: 'Countdown campaigns, size-run inventory rules, and coupon stacking that protect margin.',
      ar: 'حملات عد تنازلي وقواعد مخزون المقاسات وتكديس كوبونات يحمي الهامش.',
    },
    body: {
      en: 'Flash drops work when scarcity is real. Cap coupon usage, exclude already-markdown SKUs, and reserve size runs at checkout. Bundle accessories with bestsellers and keep guest checkout under three steps.',
      ar: 'تعمل عروض الفلاش عندما تكون الندرة حقيقية. ضع سقفاً للكوبون، واستبعد القطع المخفضة مسبقاً، واحجز المقاسات عند الدفع. اربط الإكسسوارات بالأفضل مبيعاً وحافظ على دفع الضيوف في أقل من ثلاث خطوات.',
    },
    category: { en: 'Retail', ar: 'تجزئة' },
    author: 'Growth Desk',
    cover: fashionImage('photo-1483985988355-763728e1935b', 1200, 640),
    publishedAt: '2026-07-01T11:30:00Z',
  },
  {
    id: 'post-3',
    slug: 'marketplace-seller-onboarding',
    title: {
      en: 'Apparel seller onboarding checklist',
      ar: 'قائمة تجهيز بائعي الملابس',
    },
    excerpt: {
      en: 'From lookbook quality to payouts — what clothing sellers need on day one.',
      ar: 'من جودة اللوك بوك إلى المدفوعات — ما يحتاجه بائعو الملابس في اليوم الأول.',
    },
    body: {
      en: 'Successful apparel sellers need accurate size charts, fabric details, and clear return windows. Provide low-stock alerts by size, order SLAs, and reports covering GMV, returns, and available balance.',
      ar: 'يحتاج بائعو الملابس الناجحون إلى جداول مقاسات دقيقة وتفاصيل أقمشة ونوافذ إرجاع واضحة. وفّر تنبيهات نقص المخزون حسب المقاس واتفاقيات الطلبات ولوحة تغطي المبيعات والمرتجعات والرصيد.',
    },
    category: { en: 'Marketplace', ar: 'سوق' },
    author: 'Seller Success',
    cover: fashionImage('photo-1558769132-cb1aea458c5e', 1200, 640),
    publishedAt: '2026-07-18T08:15:00Z',
  },
]

export function getPostBySlug(slug) {
  return blogPosts.find((p) => p.slug === slug) ?? null
}
