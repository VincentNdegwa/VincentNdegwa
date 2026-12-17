<!-- eslint-disable vue/multi-word-component-names -->
<script setup lang="ts">
import type { IndexCollectionItem } from '@nuxt/content'

defineProps<{
  page: IndexCollectionItem
}>()

const { data: projects } = await useHomeProjects()
const first = computed(() => (projects.value || []).slice(0, 2))
const second = computed(() => (projects.value || []).slice(2, 4))
</script>

<template>
  <section
    id="work"
    class="section g2"
    aria-labelledby="work-h"
  >
    <div class="wrap">
      <div class="group">
        <div class="section-head">
          <h2 id="work-h">
            {{ page.work.title }} <span class="muted">{{ page.work.description }}</span>
          </h2>
        </div>
        <div class="grid">
          <article
            v-for="project in first"
            :key="project.title"
            class="card card--row card--open span-6"
          >
            <h3>
              <a
                class="link"
                :href="project.url"
                target="_blank"
                rel="noopener"
              >{{ project.title }}, {{ project.category }}</a>
            </h3>
            <p>{{ project.summary }}</p>
            <div class="panel">
              <img
                class="frame__img"
                :src="project.cover"
                :srcset="homeSrcset(project.cover!, 1400)"
                sizes="(min-width: 1024px) 628px, calc(100vw - 48px)"
                :alt="`${project.title} home page`"
                width="1400"
                height="897"
                loading="lazy"
                style="object-position: 50% 0"
                data-source="client"
                :data-subject="project.title"
              >
            </div>
          </article>
        </div>
      </div>
      <div class="grid">
        <article
          v-for="project in second"
          :key="project.title"
          class="card card--row card--open span-6"
        >
          <h3>
            <a
              class="link"
              :href="project.url"
              target="_blank"
              rel="noopener"
            >{{ project.title }}, {{ project.category }}</a>
          </h3>
          <p>{{ project.summary }}</p>
          <div class="panel">
            <img
              class="frame__img"
              :src="project.cover"
              :srcset="homeSrcset(project.cover!, 1400)"
              sizes="(min-width: 1024px) 628px, calc(100vw - 48px)"
              :alt="`${project.title} home page`"
              width="1400"
              height="897"
              loading="lazy"
              style="object-position: 50% 0"
              data-source="client"
              :data-subject="project.title"
            >
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
