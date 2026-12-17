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

const { data: projects } = await useAsyncData('index-projects', () => {
  return queryCollection('projects').where('featured', '=', true).order('order', 'ASC').all()
})

const agentProjects = computed(() => (projects.value || []).filter(project => project.steps?.length))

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
    <HomeServices :page />
    <HomeStory
      id="work"
      :story="page.work"
    />
    <HomeCrm :page />
    <HomeStory
      id="platform"
      :story="page.platform"
    />
    <HomeProjects
      :page
      :projects="agentProjects"
    />
    <HomeExperience :page />
    <HomeMethod :page />
    <HomeNotes :page />
  </main>
</template>
