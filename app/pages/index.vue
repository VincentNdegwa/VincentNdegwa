<script setup lang="ts">
definePageMeta({
  layout: 'home'
})

const { data: page } = await useAsyncData('index', () => {
  return queryCollection('index').first()
})
if (!page.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Page not found',
    fatal: true
  })
}

useSeoMeta({
  title: page.value?.seo.title || page.value?.title,
  ogTitle: page.value?.seo.title || page.value?.title,
  description: page.value?.seo.description || page.value?.description,
  ogDescription: page.value?.seo.description || page.value?.description
})

useSchemaOrg([
  defineWebPage({ '@type': 'ProfilePage' })
])
</script>

<template>
  <main
    v-if="page"
    id="top"
  >
    <HomeHero :page />
    <HomeWork :page />
    <HomePlatform :page />
    <HomeExperience :page />
    <HomeMethod :page />
    <HomeNotes :page />
  </main>
</template>
