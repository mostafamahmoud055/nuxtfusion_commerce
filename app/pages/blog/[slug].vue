<template>
  <div class="app-page">
    <v-container class="py-8" style="max-width: 860px">
      <v-alert v-if="!post" type="warning" variant="tonal" class="mb-4">
        {{ t('common.empty') }}
        <template #append>
          <v-btn class="text-none" variant="text" to="/blog">{{ t('common.back') }}</v-btn>
        </template>
      </v-alert>

      <template v-else>
        <v-btn class="text-none mb-4" variant="text" to="/blog" prepend-icon="mdi-arrow-left">
          {{ t('cms.blogTitle') }}
        </v-btn>
        <v-chip size="small" variant="tonal" class="text-none mb-3">
          {{ post.category?.[locale] || post.category?.en }}
        </v-chip>
        <h1 class="text-h4 font-weight-bold mb-2">
          {{ post.title?.[locale] || post.title?.en }}
        </h1>
        <p class="text-body-2 text-medium-emphasis mb-6">
          {{ post.author }} · {{ formatDate(post.publishedAt) }}
        </p>
        <v-img
          :src="post.cover"
          :alt="post.title?.[locale] || post.title?.en"
          aspect-ratio="16/9"
          cover
          class="rounded-lg mb-6"
        />
        <p class="text-body-1 text-medium-emphasis" style="line-height: 1.8; white-space: pre-line">
          {{ post.body?.[locale] || post.body?.en }}
        </p>
      </template>
    </v-container>
  </div>
</template>

<script setup>
import { getPostBySlug } from '~/data/blog'

definePageMeta({ layout: 'storefront' })

const { t, locale } = useAppLocale()
const route = useRoute()
const post = computed(() => getPostBySlug(route.params.slug))

function formatDate(value) {
  try {
    return new Intl.DateTimeFormat(locale.value === 'ar' ? 'ar-EG' : 'en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(new Date(value))
  } catch {
    return value
  }
}
</script>
