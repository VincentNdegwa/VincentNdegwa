<!-- eslint-disable vue/multi-word-component-names -->
<script setup lang="ts">
import type { IndexCollectionItem } from '@nuxt/content'

defineProps<{
  page: IndexCollectionItem
}>()

const { data: posts } = await useAsyncData('home-notes', () =>
  queryCollection('blog').select('title', 'path', 'date').order('date', 'DESC').limit(4).all()
)

const month = (date: string | Date) => new Date(date).toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' })
</script>

<template>
  <section
    id="notes"
    class="section"
    aria-labelledby="notes-h"
  >
    <div class="wrap">
      <div class="section-head">
        <h2 id="notes-h">
          {{ page.notes.title }}
        </h2>
      </div>
      <ul class="rows">
        <li
          v-for="post in posts"
          :key="post.path"
        >
          <a
            class="link"
            :href="post.path"
          >{{ post.title }}</a>
          <span class="rows__value">{{ month(post.date) }}</span>
        </li>
      </ul>
      <a
        class="activity"
        :href="page.notes.github.url"
        target="_blank"
        rel="noopener"
      ><img
        :src="`https://ghchart.rshah.org/0E4A43/${page.notes.github.username}`"
        :alt="page.notes.github.label"
        width="663"
        height="104"
        loading="lazy"
      ></a>
    </div>
  </section>
</template>
