import { defineStore } from 'pinia'

const DEMO_USERS = {
  guest: null,
  retail: {
    id: 'cust-retail-1',
    name: 'Sara Ahmed',
    email: 'sara.ahmed@example.com',
    role: 'retail',
    company: null,
    creditLimit: 0,
    availableCredit: 0,
  },
  wholesale: {
    id: 'cust-wholesale-1',
    name: 'Karim Farouk',
    email: 'karim@nileoffice.com',
    role: 'wholesale',
    company: 'Nile Office Supplies',
    creditLimit: 150000,
    availableCredit: 112450,
    moq: 10,
    minOrderAmount: 5000,
    paymentTerms: 'Net 30',
  },
  seller: {
    id: 'seller-1',
    name: 'Mariam Seller',
    email: 'seller@nextfusion.com',
    role: 'seller',
    company: 'Mariam Marketplace Store',
    creditLimit: 0,
    availableCredit: 0,
  },
  admin: {
    id: 'cust-admin-1',
    name: 'Admin User',
    email: 'admin@nextfusion.com',
    role: 'admin',
    company: 'NextFusion Commerce',
    creditLimit: 0,
    availableCredit: 0,
  },
}

function resolveRoleFromEmail(email, roleHint) {
  if (roleHint && ['guest', 'retail', 'wholesale', 'seller', 'admin'].includes(roleHint)) {
    return roleHint
  }

  const value = String(email || '').toLowerCase()
  if (value.includes('admin')) return 'admin'
  if (value.includes('seller')) return 'seller'
  if (value.includes('wholesale') || value.includes('b2b')) return 'wholesale'
  return 'retail'
}

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)

  const isAuthenticated = computed(() => !!user.value)
  const isWholesale = computed(() => user.value?.role === 'wholesale')
  const isAdmin = computed(() => user.value?.role === 'admin')
  const isRetail = computed(() => user.value?.role === 'retail')
  const isSeller = computed(() => user.value?.role === 'seller')
  const role = computed(() => user.value?.role ?? 'guest')

  function login(email, _password, roleHint) {
    const resolvedRole = resolveRoleFromEmail(email, roleHint)
    const demo = DEMO_USERS[resolvedRole]

    if (demo) {
      user.value = {
        ...demo,
        email: email || demo.email,
      }
    } else {
      user.value = {
        id: `user-${Date.now()}`,
        name: String(email || 'Guest').split('@')[0],
        email: email || '',
        role: resolvedRole,
        company: resolvedRole === 'wholesale' ? 'New Wholesale Co.' : null,
        creditLimit: resolvedRole === 'wholesale' ? 50000 : 0,
        availableCredit: resolvedRole === 'wholesale' ? 50000 : 0,
      }
    }

    return user.value
  }

  function logout() {
    user.value = null
  }

  function registerRetail({ name, email, password: _password } = {}) {
    user.value = {
      id: `cust-retail-${Date.now()}`,
      name: name || 'Retail Customer',
      email: email || `retail-${Date.now()}@example.com`,
      role: 'retail',
      company: null,
      creditLimit: 0,
      availableCredit: 0,
    }
    return user.value
  }

  function registerWholesale({ name, email, company, password: _password } = {}) {
    user.value = {
      id: `cust-wholesale-${Date.now()}`,
      name: name || 'Wholesale Buyer',
      email: email || `wholesale-${Date.now()}@example.com`,
      role: 'wholesale',
      company: company || 'Wholesale Company',
      creditLimit: 50000,
      availableCredit: 50000,
    }
    return user.value
  }

  function demoLogin(roleName = 'retail') {
    const key = String(roleName || 'retail').toLowerCase()
    if (key === 'guest') {
      logout()
      return null
    }

    const demo = DEMO_USERS[key]
    if (!demo) {
      return login(`demo@${key}.com`, 'demo', 'retail')
    }

    user.value = { ...demo }
    return user.value
  }

  return {
    user,
    isAuthenticated,
    isWholesale,
    isAdmin,
    isRetail,
    isSeller,
    role,
    login,
    logout,
    registerRetail,
    registerWholesale,
    demoLogin,
  }
})
