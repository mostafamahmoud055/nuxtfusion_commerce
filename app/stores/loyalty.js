import { defineStore } from 'pinia'
import { useAuthStore } from '~/stores/auth'

/** 1 point per 10 EGP spent; 100 points = 10 EGP redeem value */
export const POINTS_PER_EGP = 0.1
export const REDEEM_POINTS = 100
export const REDEEM_VALUE_EGP = 10

export const useLoyaltyStore = defineStore('loyalty', () => {
  const pointsByUser = ref({
    'cust-retail-1': 420,
    'cust-wholesale-1': 180,
    'cust-retail-2': 90,
  })
  const historyByUser = ref({
    'cust-retail-1': [
      {
        id: 'ly-1',
        type: 'earn',
        points: 170,
        note: { en: 'Order NF-R-1001', ar: 'طلب NF-R-1001' },
        createdAt: '2026-05-14T16:00:00Z',
      },
      {
        id: 'ly-2',
        type: 'earn',
        points: 250,
        note: { en: 'Welcome bonus', ar: 'مكافأة ترحيب' },
        createdAt: '2025-11-12T10:00:00Z',
      },
    ],
  })
  const redeemEnabled = ref(false)

  function currentUserId() {
    const auth = useAuthStore()
    return auth.user?.id || null
  }

  const balance = computed(() => {
    const id = currentUserId()
    if (!id) return 0
    return Number(pointsByUser.value[id] || 0)
  })

  const history = computed(() => {
    const id = currentUserId()
    if (!id) return []
    return historyByUser.value[id] || []
  })

  const redeemableValue = computed(() => {
    const blocks = Math.floor(balance.value / REDEEM_POINTS)
    return blocks * REDEEM_VALUE_EGP
  })

  const activeRedeemValue = computed(() =>
    redeemEnabled.value ? Math.min(redeemableValue.value, redeemableValue.value) : 0,
  )

  function ensureUser(id) {
    if (!id) return
    if (pointsByUser.value[id] == null) pointsByUser.value[id] = 0
    if (!historyByUser.value[id]) historyByUser.value[id] = []
  }

  function addHistory(id, entry) {
    ensureUser(id)
    historyByUser.value[id] = [entry, ...(historyByUser.value[id] || [])]
  }

  function earnFromOrder(order) {
    const auth = useAuthStore()
    const id = auth.user?.id
    if (!id || !order) return 0

    const total = Number(order.total) || 0
    const earned = Math.floor(total * POINTS_PER_EGP)
    if (earned <= 0) return 0

    ensureUser(id)
    pointsByUser.value[id] = (pointsByUser.value[id] || 0) + earned
    addHistory(id, {
      id: `ly-earn-${Date.now()}`,
      type: 'earn',
      points: earned,
      note: {
        en: `Order ${order.number}`,
        ar: `طلب ${order.number}`,
      },
      createdAt: new Date().toISOString(),
    })
    return earned
  }

  function setRedeemEnabled(value) {
    redeemEnabled.value = Boolean(value) && redeemableValue.value > 0
  }

  function consumeRedeemedPoints() {
    const auth = useAuthStore()
    const id = auth.user?.id
    if (!id || !redeemEnabled.value) return 0

    const value = redeemableValue.value
    if (value <= 0) {
      redeemEnabled.value = false
      return 0
    }

    const pointsUsed = Math.floor(value / REDEEM_VALUE_EGP) * REDEEM_POINTS
    ensureUser(id)
    pointsByUser.value[id] = Math.max(0, (pointsByUser.value[id] || 0) - pointsUsed)
    addHistory(id, {
      id: `ly-redeem-${Date.now()}`,
      type: 'redeem',
      points: -pointsUsed,
      note: {
        en: `Redeemed ${value} EGP`,
        ar: `استبدال بقيمة ${value} ج.م`,
      },
      createdAt: new Date().toISOString(),
    })
    redeemEnabled.value = false
    return value
  }

  return {
    balance,
    history,
    redeemEnabled,
    redeemableValue,
    activeRedeemValue,
    earnFromOrder,
    setRedeemEnabled,
    consumeRedeemedPoints,
    POINTS_PER_EGP,
    REDEEM_POINTS,
    REDEEM_VALUE_EGP,
  }
})
