<template>
  <v-menu>
    <template #activator="{ props }">
      <v-btn
        v-bind="props"
        :aria-label="t('common.currency')"
        variant="flat"
        color="surface"
        class="currency-toggle"
        rounded="pill"
        height="40"
        :ripple="false"
      >
        <span class="currency-toggle__label">{{ currency.code }}</span>
      </v-btn>
    </template>
    <v-list min-width="140" rounded="lg" density="compact" class="py-1">
      <v-list-item
        v-for="item in currency.options"
        :key="item.code"
        :active="item.code === currency.code"
        :title="item.code"
        :subtitle="item.label"
        @click="currency.setCurrency(item.code)"
      />
    </v-list>
  </v-menu>
</template>

<script setup>
const { t } = useAppLocale()
const currency = useCurrencyStore()
</script>

<style scoped>
.currency-toggle {
  flex: none;
  min-width: 52px;
  padding-inline: 10px;
  background-color: rgb(var(--v-theme-surface)) !important;
  color: rgba(var(--v-theme-on-surface), var(--v-high-emphasis-opacity));
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.02em;
  transition: background-color 0.2s ease, transform 0.15s ease;
}

.currency-toggle :deep(.v-btn__overlay) {
  opacity: 0;
}

.currency-toggle__label {
  display: block;
  text-align: center;
}

@media (hover: hover) {
  .currency-toggle:hover {
    background-color: rgb(var(--v-theme-surface-bright)) !important;
    transform: scale(1.06);
  }
}
</style>
