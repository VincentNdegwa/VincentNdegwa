<!-- eslint-disable vue/multi-word-component-names -->
<script setup lang="ts">
import type { IndexCollectionItem } from '@nuxt/content'

defineProps<{
  id: string
  story: IndexCollectionItem['work']
}>()
</script>

<template>
  <section
    :id="id"
    class="section story"
    :aria-labelledby="`${id}-h`"
  >
    <div class="wrap">
      <div class="grid">
        <div class="span-5 stack-5">
          <h2 :id="`${id}-h`">
            {{ story.title }}
          </h2>
          <p class="t-lead">
            {{ story.description }}
          </p>
          <ul class="rows">
            <li
              v-for="fact in story.facts"
              :key="fact.label"
            >
              <span class="rows__name">{{ fact.label }}</span>
              <span class="rows__value">{{ fact.value }}</span>
            </li>
          </ul>
          <p>
            <a
              class="link"
              :href="story.link.to"
              :target="story.link.to.startsWith('http') ? '_blank' : undefined"
              :rel="story.link.to.startsWith('http') ? 'noopener' : undefined"
            >{{ story.link.label }}</a>
          </p>
        </div>
        <div class="frame frame--split span-6 start-7">
          <div
            class="dg"
            data-dg-still
            :data-diagram="JSON.stringify(story.diagram)"
          />
        </div>
      </div>
    </div>
  </section>
</template>
