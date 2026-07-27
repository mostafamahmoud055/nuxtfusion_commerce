<template>
  <div>
    <div class="mb-6 d-flex align-center justify-space-between flex-wrap ga-3">
      <div>
        <h1 class="text-h4 font-weight-bold text-high-emphasis dashboard-page-title mb-1">
          {{ t('admin.customers') }}
        </h1>
        <p class="text-body-2 text-medium-emphasis mb-0">
          {{ t('admin.retailCustomers') }} / {{ t('admin.wholesaleCustomers') }}
        </p>
      </div>
      <div class="d-flex ga-2 flex-wrap align-center">
        <v-btn-toggle v-model="roleFilter" mandatory density="compact" variant="outlined" divided>
          <v-btn value="all" class="text-none" size="small">All</v-btn>
          <v-btn value="retail" class="text-none" size="small">{{ t('pricing.retail') }}</v-btn>
          <v-btn value="wholesale" class="text-none" size="small">{{ t('pricing.wholesale') }}</v-btn>
        </v-btn-toggle>
        <v-text-field
          v-model="query"
          :placeholder="t('common.search')"
          prepend-inner-icon="mdi-magnify"
          variant="outlined"
          hide-details
          density="compact"
          style="max-width: 200px"
          clearable
        />
        <v-btn color="primary" class="text-none" prepend-icon="mdi-plus" @click="openCreate">
          {{ t('buttons.add') }}
        </v-btn>
      </div>
    </div>

    <v-card class="dashboard-card" elevation="0">
      <v-table>
        <thead>
          <tr>
            <th>{{ t('admin.customers') }}</th>
            <th>{{ t('auth.email') }}</th>
            <th>Role</th>
            <th>{{ t('b2b.companyProfile') }}</th>
            <th>{{ t('b2b.creditLimit') }}</th>
            <th>{{ t('admin.orders') }}</th>
            <th>{{ t('cart.total') }}</th>
            <th />
          </tr>
        </thead>
        <tbody>
          <tr v-for="customer in filtered" :key="customer.id">
            <td>
              <div class="font-weight-medium">{{ customer.name }}</div>
              <div class="text-caption text-medium-emphasis">{{ customer.city }}</div>
            </td>
            <td class="text-medium-emphasis">{{ customer.email }}</td>
            <td>
              <v-chip size="small" variant="tonal" class="text-none">{{ customer.role }}</v-chip>
            </td>
            <td>{{ customer.company || '—' }}</td>
            <td>
              <span v-if="customer.role === 'wholesale'">
                {{ format(customer.creditLimit) }}
              </span>
              <span v-else>—</span>
            </td>
            <td>{{ customer.ordersCount }}</td>
            <td>{{ format(customer.totalSpent) }}</td>
            <td class="text-end text-nowrap">
              <v-btn
                v-if="customer.role !== 'admin'"
                size="small"
                variant="text"
                class="text-none"
                @click="openEdit(customer)"
              >
                {{ t('common.edit') }}
              </v-btn>
              <v-btn
                v-if="customer.role !== 'admin'"
                size="small"
                variant="text"
                color="error"
                class="text-none"
                @click="onDelete(customer.id)"
              >
                {{ t('common.delete') }}
              </v-btn>
            </td>
          </tr>
        </tbody>
      </v-table>
      <p v-if="!filtered.length" class="text-body-2 text-medium-emphasis mb-0 pa-4">{{ t('common.empty') }}</p>
    </v-card>

    <v-dialog v-model="dialog" max-width="560">
      <v-card class="pa-4">
        <h3 class="text-h6 font-weight-bold mb-4">
          {{ editingId ? t('common.edit') : t('buttons.add') }} · {{ t('admin.customers') }}
        </h3>
        <v-text-field v-model="form.name" :label="t('auth.name')" variant="outlined" hide-details="auto" class="mb-3" />
        <v-text-field v-model="form.email" :label="t('auth.email')" variant="outlined" hide-details="auto" class="mb-3" />
        <v-text-field v-model="form.phone" label="Phone" variant="outlined" hide-details="auto" class="mb-3" />
        <v-select
          v-model="form.role"
          :items="[
            { title: t('pricing.retail'), value: 'retail' },
            { title: t('pricing.wholesale'), value: 'wholesale' },
          ]"
          item-title="title"
          item-value="value"
          label="Role"
          variant="outlined"
          hide-details="auto"
          class="mb-3"
        />
        <v-text-field v-model="form.city" label="City" variant="outlined" hide-details="auto" class="mb-3" />
        <template v-if="form.role === 'wholesale'">
          <v-text-field v-model="form.company" :label="t('auth.companyName')" variant="outlined" hide-details="auto" class="mb-3" />
          <v-text-field
            v-model.number="form.creditLimit"
            type="number"
            :label="t('b2b.creditLimit')"
            variant="outlined"
            hide-details="auto"
            class="mb-3"
          />
          <v-select
            v-model="form.status"
            :items="['active', 'pending', 'rejected']"
            label="Status"
            variant="outlined"
            hide-details="auto"
            class="mb-3"
          />
        </template>
        <div class="d-flex justify-end ga-2">
          <v-btn variant="tonal" class="text-none" @click="dialog = false">{{ t('common.cancel') }}</v-btn>
          <v-btn color="primary" class="text-none" @click="onSave">{{ t('common.save') }}</v-btn>
        </div>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup>
definePageMeta({
  layout: 'admin',
  middleware: ['admin'],
})

const { t } = useAppLocale()
const { format } = useMoney()
const admin = useAdminStore()
const { show } = useSnackbar()

const query = ref('')
const roleFilter = ref('all')
const dialog = ref(false)
const editingId = ref(null)
const form = reactive({
  name: '',
  email: '',
  phone: '',
  role: 'retail',
  city: 'Cairo',
  company: '',
  creditLimit: 50000,
  status: 'active',
})

const filtered = computed(() => {
  let list = admin.searchCustomers(query.value)
  if (roleFilter.value !== 'all') {
    list = list.filter((c) => c.role === roleFilter.value)
  }
  return list
})

function resetForm() {
  form.name = ''
  form.email = ''
  form.phone = ''
  form.role = 'retail'
  form.city = 'Cairo'
  form.company = ''
  form.creditLimit = 50000
  form.status = 'active'
}

function openCreate() {
  editingId.value = null
  resetForm()
  dialog.value = true
}

function openEdit(customer) {
  editingId.value = customer.id
  form.name = customer.name || ''
  form.email = customer.email || ''
  form.phone = customer.phone || ''
  form.role = customer.role === 'wholesale' ? 'wholesale' : 'retail'
  form.city = customer.city || 'Cairo'
  form.company = customer.company || ''
  form.creditLimit = customer.creditLimit || 50000
  form.status = customer.status || 'active'
  dialog.value = true
}

function onSave() {
  if (!form.name.trim() || !form.email.trim()) {
    show(t('common.empty'), 'warning')
    return
  }
  admin.upsertCustomer({
    id: editingId.value || undefined,
    name: form.name,
    email: form.email,
    phone: form.phone,
    role: form.role,
    city: form.city,
    company: form.company,
    creditLimit: form.creditLimit,
    status: form.status,
    approvalStatus: form.role === 'wholesale'
      ? (form.status === 'active' ? 'approved' : form.status)
      : undefined,
  })
  dialog.value = false
  show(t('common.save'))
}

function onDelete(id) {
  const ok = admin.deleteCustomer(id)
  show(ok ? t('common.delete') : t('common.empty'), ok ? 'success' : 'warning')
}
</script>
