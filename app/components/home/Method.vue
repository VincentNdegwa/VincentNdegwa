<!-- eslint-disable vue/multi-word-component-names -->
<script setup lang="ts">
import type { IndexCollectionItem } from '@nuxt/content'

defineProps<{
  page: IndexCollectionItem
}>()
</script>

<template>
  <section
    id="method"
    class="section statement"
    data-moment="word-highlight"
    aria-labelledby="method-h"
  >
    <div class="wrap">
      <div class="section-head">
        <h2 id="method-h">
          {{ page.method.title }}
        </h2>
      </div>
      <p class="mo-wh__text">
        {{ page.method.statement }} <strong>{{ page.method.highlight }}</strong>
      </p>
      <div class="grid steps-text">
        <div
          v-for="step in page.method.steps"
          :key="step.title"
          class="span-4"
        >
          <h3 class="t-card">
            {{ step.title }}
          </h3>
          <p>{{ step.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
