<!-- eslint-disable vue/multi-word-component-names -->
<script setup lang="ts">
import type { IndexCollectionItem } from '@nuxt/content'

defineProps<{
  page: IndexCollectionItem
}>()
</script>

<template>
  <section
    id="platform"
    class="section"
    aria-labelledby="platform-h"
  >
    <div class="wrap">
      <div class="grid">
        <div class="span-5 stack-5">
          <h2 id="platform-h">
            {{ page.platform.title }}
          </h2>
          <p class="t-lead">
            {{ page.platform.description }}
          </p>
          <ul class="rows">
            <li
              v-for="fact in page.platform.facts"
              :key="fact.label"
            >
              <span class="rows__name">{{ fact.label }}</span>
              <span class="rows__value">{{ fact.value }}</span>
            </li>
          </ul>
          <p>
            <a
              class="link"
              :href="page.platform.link.to"
            >{{ page.platform.link.label }}</a>
          </p>
        </div>
        <div class="frame frame--split span-6 start-7">
          <div
            class="dg"
            data-dg-still
            :data-diagram="JSON.stringify(page.platform.diagram)"
          />
        </div>
      </div>
    </div>
  </section>
</template>
