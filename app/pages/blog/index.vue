<template>
  <div class="app-page">
    <v-container class="py-8">
      <div class="mb-6 d-flex align-center justify-space-between flex-wrap ga-3">
        <div>
          <h1 class="text-h4 font-weight-bold mb-1">{{ t('cms.blogTitle') }}</h1>
          <p class="text-body-1 text-medium-emphasis mb-0">{{ t('cms.blogSubtitle') }}</p>
        </div>
      </div>

      <v-row>
        <v-col v-for="post in posts" :key="post.id" cols="12" md="4">
          <v-card class="dashboard-card h-100 d-flex flex-column" elevation="0" border :to="`/blog/${post.slug}`">
            <v-img :src="post.cover" :alt="post.title?.[locale] || post.title?.en" aspect-ratio="16/9" cover />
            <div class="pa-4 d-flex flex-column flex-grow-1">
              <v-chip size="small" variant="tonal" class="text-none align-self-start mb-2">
                {{ post.category?.[locale] || post.category?.en }}
              </v-chip>
              <h2 class="text-h6 font-weight-bold mb-2">
                {{ post.title?.[locale] || post.title?.en }}
              </h2>
              <p class="text-body-2 text-medium-emphasis flex-grow-1 mb-3">
                {{ post.excerpt?.[locale] || post.excerpt?.en }}
              </p>
              <p class="text-caption text-medium-emphasis mb-0">
                {{ post.author }} · {{ formatDate(post.publishedAt) }}
              </p>
            </div>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script setup>
import { blogPosts } from '~/data/blog'

definePageMeta({ layout: 'storefront' })

const { t, locale } = useAppLocale()
const posts = blogPosts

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
