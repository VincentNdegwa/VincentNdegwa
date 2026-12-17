<!-- eslint-disable vue/multi-word-component-names -->
<script setup lang="ts">
import type { IndexCollectionItem } from '@nuxt/content'

defineProps<{
  page: IndexCollectionItem
}>()

const { global } = useAppConfig()
</script>

<template>
  <section
    class="hero hero--split"
    data-enter
    aria-labelledby="hero-h"
  >
    <div class="wrap">
      <div class="hero-text grid hero__grid">
        <div class="hero__text span-5">
          <h1 id="hero-h">
            {{ page.hero.headline }}
          </h1>
          <p class="hero__lead">
            {{ page.hero.intro }}
          </p>
          <div class="btn-row">
            <a
              class="btn btn--primary"
              :href="global.meetingLink"
              target="_blank"
              rel="noopener"
            >Book a call<HomeArrow /></a>
            <a
              class="btn btn--secondary"
              href="#work"
            >See the work</a>
          </div>
        </div>
        <div class="hero__media span-6 start-7">
          <img
            :src="page.hero.image.src"
            :srcset="homeSrcset(page.hero.image.src, 1052)"
            sizes="(min-width: 1024px) 628px, calc(100vw - 48px)"
            :alt="page.hero.image.alt"
            width="1052"
            height="1200"
            style="--ly-pos: 50% 60%"
            fetchpriority="high"
            data-source="client"
            data-subject="project"
          >
          <div class="ly-float hero-card">
            <img
              :src="page.hero.portrait.src"
              :alt="page.hero.portrait.alt"
              width="210"
              height="210"
              data-source="client"
              data-subject="portrait"
            >
            <p class="ly-float__title">
              {{ global.available ? page.hero.status : page.hero.unavailableStatus }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
