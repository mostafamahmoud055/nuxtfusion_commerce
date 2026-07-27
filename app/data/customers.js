export const customers = [
  {
    id: 'cust-retail-1',
    name: 'Sara Ahmed',
    email: 'sara.ahmed@example.com',
    phone: '+20 100 111 2201',
    role: 'retail',
    company: null,
    city: 'Cairo',
    country: 'EG',
    creditLimit: 0,
    availableCredit: 0,
    ordersCount: 3,
    totalSpent: 4287,
    status: 'active',
    createdAt: '2025-11-12T10:00:00Z',
  },
  {
    id: 'cust-retail-2',
    name: 'Omar Hassan',
    email: 'omar.hassan@example.com',
    phone: '+20 101 222 3302',
    role: 'retail',
    company: null,
    city: 'Giza',
    country: 'EG',
    creditLimit: 0,
    availableCredit: 0,
    ordersCount: 1,
    totalSpent: 1299,
    status: 'active',
    createdAt: '2026-01-08T14:30:00Z',
  },
  {
    id: 'cust-retail-3',
    name: 'Layla Mansour',
    email: 'layla.mansour@example.com',
    phone: '+20 102 333 4403',
    role: 'retail',
    company: null,
    city: 'Alexandria',
    country: 'EG',
    creditLimit: 0,
    availableCredit: 0,
    ordersCount: 0,
    totalSpent: 0,
    status: 'active',
    createdAt: '2026-03-22T09:15:00Z',
  },
  {
    id: 'cust-wholesale-1',
    name: 'Karim Farouk',
    email: 'karim@nileoffice.com',
    phone: '+20 120 444 5504',
    role: 'wholesale',
    company: 'Nile Office Supplies',
    city: 'Cairo',
    country: 'EG',
    creditLimit: 150000,
    availableCredit: 112450,
    ordersCount: 12,
    totalSpent: 87550,
    status: 'active',
    createdAt: '2025-06-01T08:00:00Z',
  },
  {
    id: 'cust-wholesale-2',
    name: 'Nour El Din',
    email: 'purchasing@deltatech.eg',
    phone: '+20 121 555 6605',
    role: 'wholesale',
    company: 'Delta Tech Trading',
    city: '6th of October',
    country: 'EG',
    creditLimit: 250000,
    availableCredit: 198200,
    ordersCount: 8,
    totalSpent: 124800,
    status: 'active',
    createdAt: '2025-08-18T11:45:00Z',
  },
  {
    id: 'cust-wholesale-3',
    name: 'Hana Youssef',
    email: 'hana@brightpack.com',
    phone: '+20 122 666 7706',
    role: 'wholesale',
    company: 'BrightPack Logistics',
    city: 'Cairo',
    country: 'EG',
    creditLimit: 80000,
    availableCredit: 12500,
    ordersCount: 5,
    totalSpent: 67500,
    status: 'credit_hold',
    createdAt: '2025-09-30T16:20:00Z',
  },
  {
    id: 'cust-admin-1',
    name: 'Admin User',
    email: 'admin@nextfusion.com',
    phone: '+20 100 000 0001',
    role: 'admin',
    company: 'NextFusion Commerce',
    city: 'Cairo',
    country: 'EG',
    creditLimit: 0,
    availableCredit: 0,
    ordersCount: 0,
    totalSpent: 0,
    status: 'active',
    createdAt: '2025-01-01T00:00:00Z',
  },
]

export function getCustomerById(id) {
  return customers.find((c) => c.id === id) ?? null
}

export function getCustomerByEmail(email) {
  const normalized = String(email || '').trim().toLowerCase()
  return customers.find((c) => c.email.toLowerCase() === normalized) ?? null
}

export function getRetailCustomers() {
  return customers.filter((c) => c.role === 'retail')
}

export function getWholesaleCustomers() {
  return customers.filter((c) => c.role === 'wholesale')
}
