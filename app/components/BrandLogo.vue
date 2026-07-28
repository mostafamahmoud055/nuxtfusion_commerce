<template>
  <img
    :src="src"
    :alt="alt"
    class="brand-logo"
    :class="[`brand-logo--${size}`, { 'brand-logo--block': block }]"
    :style="imgStyle"
  >
</template>

<script setup>
const props = defineProps({
  size: {
    type: String,
    default: 'md', // sm | md | lg
  },
  alt: {
    type: String,
    default: 'Next Flow',
  },
  /** When true, logo fills container width (auth/hero). */
  block: {
    type: Boolean,
    default: false,
  },
  height: {
    type: [Number, String],
    default: null,
  },
})

const config = useRuntimeConfig()
const src = computed(() => {
  const base = config.app?.baseURL || '/'
  const normalized = base.endsWith('/') ? base : `${base}/`
  return `${normalized}logo.png`
})

const heightMap = {
  sm: 28,
  md: 40,
  lg: 56,
}

const imgStyle = computed(() => {
  if (props.block) return { width: '100%', maxWidth: '280px', height: 'auto' }
  const h = props.height != null ? Number(props.height) : heightMap[props.size] || 40
  return { height: `${h}px`, width: 'auto' }
})
</script>

<style scoped>
.brand-logo {
  display: block;
  object-fit: contain;
  border-radius: 8px;
}

.brand-logo--sm {
  border-radius: 6px;
}

.brand-logo--lg {
  border-radius: 10px;
}
</style>
