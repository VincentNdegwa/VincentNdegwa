<!-- eslint-disable vue/multi-word-component-names -->
<script setup lang="ts">
import type { IndexCollectionItem } from '@nuxt/content'

defineProps<{
  page: IndexCollectionItem
}>()
</script>

<template>
  <section
    id="crm"
    class="section ground-surface"
    aria-labelledby="crm-h"
  >
    <div class="wrap">
      <div class="section-head">
        <h2 id="crm-h">
          {{ page.crm.title }}
        </h2>
        <p>{{ page.crm.description }}</p>
      </div>
      <div class="crm-shot">
        <img
          :src="page.crm.image.src"
          :srcset="homeSrcset(page.crm.image.src, 2000)"
          sizes="(min-width: 1328px) 1280px, (min-width: 640px) calc(100vw - 48px), 560px"
          :alt="page.crm.image.alt"
          width="2000"
          height="1281"
          loading="lazy"
          data-source="client"
          data-subject="CRM"
        >
      </div>
    </div>
  </section>
</template>
