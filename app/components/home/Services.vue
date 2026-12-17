<!-- eslint-disable vue/multi-word-component-names -->
<script setup lang="ts">
import type { IndexCollectionItem } from '@nuxt/content'

defineProps<{
  page: IndexCollectionItem
}>()
</script>

<template>
  <section
    id="services"
    class="section"
    aria-labelledby="services-h"
  >
    <div class="wrap">
      <div class="section-head">
        <h2 id="services-h">
          {{ page.services.title }}
        </h2>
      </div>
      <div class="grid">
        <article
          v-for="item in page.services.items"
          :key="item.title"
          class="card card--row card--open span-4"
        >
          <h3>{{ item.title }}</h3>
          <p>{{ item.description }}</p>
          <div class="panel">
            <img
              class="frame__img"
              :src="item.image.src"
              :srcset="homeSrcset(item.image.src, 1400)"
              sizes="(min-width: 1024px) 410px, calc(100vw - 48px)"
              :alt="item.image.alt"
              width="1400"
              height="897"
              loading="lazy"
              style="object-position: 50% 0"
              data-source="client"
              :data-subject="item.title"
            >
          </div>
          <div class="card-link">
            <a
              class="link"
              :href="item.link.to"
              :target="item.link.to.startsWith('http') ? '_blank' : undefined"
              :rel="item.link.to.startsWith('http') ? 'noopener' : undefined"
            >{{ item.link.label }}</a>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
