/**
 * Discount engine helpers for cart evaluation.
 * Catalog amounts are in EGP.
 */

function isRuleInWindow(rule, now = new Date()) {
  if (rule.startsAt && new Date(rule.startsAt) > now) return false
  if (rule.endsAt && new Date(rule.endsAt) < now) return false
  return true
}

function matchingLines(rule, lineItems) {
  if (rule.scope === 'brand' && rule.scopeId) {
    return lineItems.filter((line) => line.product?.brandId === rule.scopeId)
  }
  if (rule.scope === 'category' && rule.scopeId) {
    return lineItems.filter((line) => line.product?.categoryId === rule.scopeId)
  }
  if (rule.scope === 'product' && rule.scopeId) {
    return lineItems.filter((line) => line.productId === rule.scopeId)
  }
  if (rule.type === 'bxgy' && rule.productId) {
    return lineItems.filter((line) => line.productId === rule.productId)
  }
  if (rule.type === 'bundle' && Array.isArray(rule.bundleProductIds)) {
    return lineItems.filter((line) => rule.bundleProductIds.includes(line.productId))
  }
  return lineItems
}

function linesSubtotal(lines) {
  return lines.reduce((sum, line) => sum + (Number(line.lineTotal) || 0), 0)
}

/**
 * Calculate monetary discount for a rule against cart lines.
 * Shipping-type rules return 0 here (handled separately).
 */
export function calculateRuleDiscount(rule, lineItems = [], cartSubtotal = 0, now = new Date()) {
  if (!rule || !rule.active) return { amount: 0, freeShipping: false, reason: 'inactive' }
  if (!isRuleInWindow(rule, now)) return { amount: 0, freeShipping: false, reason: 'expired' }

  if (rule.minSubtotal && cartSubtotal < Number(rule.minSubtotal)) {
    return { amount: 0, freeShipping: false, reason: 'min_subtotal' }
  }

  if (rule.type === 'shipping') {
    return { amount: 0, freeShipping: true, reason: 'ok' }
  }

  if (rule.type === 'bxgy') {
    const buyQty = Math.max(1, Number(rule.buyQty) || 1)
    const getQty = Math.max(1, Number(rule.getQty) || 1)
    const lines = matchingLines(rule, lineItems)
    if (!lines.length) return { amount: 0, freeShipping: false, reason: 'no_match' }

    let discount = 0
    lines.forEach((line) => {
      const qty = Number(line.qty) || 0
      const group = buyQty + getQty
      const freeUnits = Math.floor(qty / group) * getQty
      discount += freeUnits * (Number(line.unitPrice) || 0)
    })
    return {
      amount: Math.round(discount * 100) / 100,
      freeShipping: false,
      reason: discount > 0 ? 'ok' : 'qty_insufficient',
    }
  }

  if (rule.type === 'bundle') {
    const required = Array.isArray(rule.bundleProductIds) ? rule.bundleProductIds : []
    if (!required.length) return { amount: 0, freeShipping: false, reason: 'invalid' }

    const idsInCart = new Set(lineItems.map((l) => l.productId))
    const complete = required.every((id) => idsInCart.has(id))
    if (!complete) return { amount: 0, freeShipping: false, reason: 'bundle_incomplete' }

    const lines = matchingLines(rule, lineItems)
    const base = linesSubtotal(lines)
    const amount = Math.round(base * (Number(rule.value) / 100) * 100) / 100
    return { amount, freeShipping: false, reason: 'ok' }
  }

  // percent / fixed — optionally scoped
  const scoped = matchingLines(rule, lineItems)
  const base = rule.scope || rule.category === 'brand' || rule.category === 'seasonal' || rule.category === 'product'
    ? linesSubtotal(scoped)
    : cartSubtotal

  if ((rule.scope || rule.category === 'brand' || rule.category === 'seasonal') && base <= 0) {
    return { amount: 0, freeShipping: false, reason: 'no_match' }
  }

  if (rule.type === 'percent') {
    const amount = Math.round(base * (Number(rule.value) / 100) * 100) / 100
    return { amount, freeShipping: false, reason: 'ok' }
  }

  if (rule.type === 'fixed') {
    const amount = Math.min(base, Number(rule.value) || 0)
    return { amount, freeShipping: false, reason: 'ok' }
  }

  return { amount: 0, freeShipping: false, reason: 'unsupported' }
}

export function evaluateCoupon(rule, lineItems, cartSubtotal, channel) {
  if (!rule) return { ok: false, message: 'Invalid coupon', discount: 0, freeShipping: false }
  if (!rule.active) return { ok: false, message: 'Inactive coupon', discount: 0, freeShipping: false }
  if (rule.channels && !rule.channels.includes(channel)) {
    return { ok: false, message: 'Coupon not valid for your account type', discount: 0, freeShipping: false }
  }

  const result = calculateRuleDiscount(rule, lineItems, cartSubtotal)
  if (result.reason === 'expired') {
    return { ok: false, message: 'Coupon expired', discount: 0, freeShipping: false }
  }
  if (result.reason === 'min_subtotal') {
    return { ok: false, message: `Minimum subtotal is ${rule.minSubtotal}`, discount: 0, freeShipping: false }
  }
  if (result.reason === 'bundle_incomplete') {
    return { ok: false, message: 'Add all bundle products to unlock this offer', discount: 0, freeShipping: false }
  }
  if (result.reason === 'qty_insufficient' || result.reason === 'no_match') {
    return { ok: false, message: 'Cart does not qualify for this offer', discount: 0, freeShipping: false }
  }

  return {
    ok: true,
    message: `Coupon ${rule.code} applied`,
    discount: result.amount,
    freeShipping: result.freeShipping,
  }
}
