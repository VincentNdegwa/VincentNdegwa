<!-- eslint-disable vue/multi-word-component-names -->
<script setup lang="ts">
import type { IndexCollectionItem, ProjectsCollectionItem } from '@nuxt/content'

defineProps<{
  page: IndexCollectionItem
  projects: ProjectsCollectionItem[]
}>()
</script>

<template>
  <section
    id="projects"
    class="section"
    aria-labelledby="projects-h"
  >
    <div class="wrap">
      <div class="section-head">
        <h2 id="projects-h">
          {{ page.projects.title }}
        </h2>
        <p>{{ page.projects.description }}</p>
      </div>
      <div class="project-grid">
        <article
          v-for="(project, index) in projects"
          :key="project.id"
          class="project"
        >
          <div class="project__shot">
            <img
              v-if="project.image"
              :src="project.image"
              :srcset="homeSrcset(project.image, 2000)"
              :sizes="index ? '(min-width: 1024px) 620px, calc(100vw - 48px)' : '(min-width: 1024px) 850px, calc(100vw - 48px)'"
              :alt="project.imageAlt || project.title"
              width="2000"
              height="1281"
              loading="lazy"
              data-source="client"
              :data-subject="project.title"
            >
          </div>
          <div class="project__text">
            <h3>{{ project.title }}</h3>
            <p>{{ project.summary }}</p>
            <p class="project__foot">
              <a
                class="link"
                :href="projectPath(project)"
                :aria-label="`How it works: ${project.title}`"
              >How it works</a>
              <span
                v-if="project.stage"
                class="muted"
              >{{ project.stage }}</span>
            </p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
