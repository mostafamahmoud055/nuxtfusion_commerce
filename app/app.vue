<template>
  <v-app :dir="dir">
    <NuxtLayout>
      <GlobalSnackbar />
      <NuxtPage />
    </NuxtLayout>
  </v-app>
</template>

<script setup>
import {
  getLocaleDirection,
  resolveLocale,
} from '~/utils/localeHelpers'

const { locale, t } = useI18n()
const dir = computed(() => getLocaleDirection(resolveLocale(locale.value)))

const i18nHead = useLocaleHead({
  dir: true,
  lang: true,
  seo: true,
})

useHead(i18nHead)

const config = useRuntimeConfig()
const faviconHref = computed(() => {
  const base = config.app?.baseURL || '/'
  const normalized = base.endsWith('/') ? base : `${base}/`
  return `${normalized}logo.png`
})

useHead({
  titleTemplate: (title) => (title ? `${title} · ${t('common.appName')}` : t('common.appName')),
  link: [
    { rel: 'icon', type: 'image/png', href: faviconHref },
    { rel: 'shortcut icon', type: 'image/png', href: faviconHref },
    { rel: 'apple-touch-icon', href: faviconHref },
  ],
})

useSeoMeta({
  description: () => t('common.metaDescription'),
  ogTitle: () => t('common.appName'),
  ogDescription: () => t('common.metaDescription'),
  ogImage: faviconHref,
})
</script>
