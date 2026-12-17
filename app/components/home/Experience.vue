<!-- eslint-disable vue/multi-word-component-names -->
<script setup lang="ts">
import type { IndexCollectionItem } from '@nuxt/content'

defineProps<{
  page: IndexCollectionItem
}>()
</script>

<template>
  <section
    id="experience"
    class="section ground-surface"
    aria-labelledby="experience-h"
  >
    <div class="wrap">
      <div class="section-head">
        <h2 id="experience-h">
          {{ page.experience.title }}
        </h2>
      </div>
      <div class="grid">
        <ul class="rows span-5">
          <li
            v-for="item in page.experience.items"
            :key="item.position"
          >
            <span class="rows__name">{{ item.position }}, {{ item.company.name }}</span>
            <span class="rows__value muted">{{ item.date }}</span>
            <p>{{ item.summary }}</p>
          </li>
        </ul>
        <div class="tool-panel span-6 start-7">
          <ul
            class="tool-grid"
            :aria-label="page.tools.title"
          >
            <li
              v-for="tool in page.tools.items"
              :key="tool.name"
            >
              <span class="ic-tile ic-tile--48"><img
                class="ic"
                :class="tool.shape && `ic-${tool.shape}`"
                :src="`/assets/icons/${tool.icon}.svg`"
                alt=""
                width="28"
                height="28"
                loading="lazy"
              ></span>
              <span class="t-label">{{ tool.name }}</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
