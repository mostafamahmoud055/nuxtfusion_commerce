export const reviews = [
  {
    id: 'rev-1001',
    productId: 'prod-wireless-headset',
    author: 'Sara Ahmed',
    rating: 5,
    title: { en: 'Excellent for long calls', ar: 'ممتازة للمكالمات الطويلة' },
    body: {
      en: 'Comfortable fit and battery lasts all day. Noise cancelling is strong enough for open offices.',
      ar: 'مريحة والبطارية تدوم طوال اليوم. إلغاء الضوضاء قوي بما يكفي للمكاتب المفتوحة.',
    },
    verified: true,
    helpful: 24,
    createdAt: '2026-05-18T10:00:00Z',
  },
  {
    id: 'rev-1002',
    productId: 'prod-wireless-headset',
    author: 'Omar Hassan',
    rating: 4,
    title: { en: 'Great value', ar: 'قيمة ممتازة' },
    body: {
      en: 'Clear mic quality. Wish the ear cushions were a bit softer after 6+ hours.',
      ar: 'جودة الميكروفون واضحة. أتمنى أن تكون وسائد الأذن أنعم بعد أكثر من 6 ساعات.',
    },
    verified: true,
    helpful: 11,
    createdAt: '2026-06-02T14:20:00Z',
  },
  {
    id: 'rev-1003',
    productId: 'prod-usb-c-dock',
    author: 'Karim Farouk',
    rating: 5,
    title: { en: 'Solid docking station', ar: 'محطة إرساء قوية' },
    body: {
      en: 'Dual 4K works without issues. We ordered 40 units for our B2B rollout.',
      ar: 'شاشتان بدقة 4K تعملان بدون مشاكل. طلبنا 40 وحدة لنشر B2B.',
    },
    verified: true,
    helpful: 31,
    createdAt: '2026-06-20T09:10:00Z',
  },
  {
    id: 'rev-1004',
    productId: 'prod-ergonomic-chair',
    author: 'Layla Mansour',
    rating: 5,
    title: { en: 'Back pain gone', ar: 'اختفى ألم الظهر' },
    body: {
      en: 'Adjustable lumbar support is excellent. Assembly was straightforward.',
      ar: 'دعم أسفل الظهر القابل للتعديل ممتاز. التجميع كان سهلاً.',
    },
    verified: false,
    helpful: 18,
    createdAt: '2026-04-11T16:45:00Z',
  },
  {
    id: 'rev-1005',
    productId: 'prod-mechanical-keyboard',
    author: 'Nour El Din',
    rating: 4,
    title: { en: 'Nice switches', ar: 'مفاتيح ممتازة' },
    body: {
      en: 'Typing feel is premium. RGB software could be simpler.',
      ar: 'إحساس الكتابة فاخر. برنامج الإضاءة يمكن أن يكون أبسط.',
    },
    verified: true,
    helpful: 7,
    createdAt: '2026-07-01T11:00:00Z',
  },
  {
    id: 'rev-1006',
    productId: 'prod-a4-copy-paper',
    author: 'Hana Youssef',
    rating: 5,
    title: { en: 'Consistent wholesale quality', ar: 'جودة جملة ثابتة' },
    body: {
      en: 'No jams across our office fleet. Packaging arrives intact every time.',
      ar: 'لا انحشار عبر أسطول المكاتب. التغليف يصل سليماً في كل مرة.',
    },
    verified: true,
    helpful: 9,
    createdAt: '2026-05-28T08:30:00Z',
  },
]

export function getReviewsByProductId(productId) {
  return reviews.filter((r) => r.productId === productId)
}
