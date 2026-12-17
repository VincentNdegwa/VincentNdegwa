<script setup lang="ts">
const route = useRoute()

const { data: project } = await useAsyncData(route.path, () => {
  return queryCollection('projects').where('stem', '=', `projects/${route.params.slug}`).first()
})
if (!project.value?.steps?.length) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
}

const title = project.value.title
const description = project.value.summary

useSeoMeta({ title, ogTitle: title, description, ogDescription: description })
</script>

<template>
  <article v-if="project">
    <div class="wrap pt-8 pb-20 sm:pt-12 sm:pb-28">
      <NuxtLink
        to="/projects"
        class="inline-flex items-center gap-1.5 py-2 text-[15px] font-medium text-ink-2 hover:text-accent"
      >
        <UIcon
          name="i-lucide-arrow-left"
          class="size-4"
        />
        All projects
      </NuxtLink>

      <Reveal
        on-load
        class="mt-6 flex max-w-3xl flex-col items-start gap-6"
      >
        <h1 class="text-[clamp(38px,5vw,68px)] font-semibold leading-[1.05] tracking-[-0.03em] text-ink [font-stretch:82%]">
          {{ project.title }}
        </h1>
        <p class="max-w-[60ch] text-lg leading-relaxed text-ink-2">
          {{ project.description }}
        </p>
        <div
          v-if="project.stage || project.url || project.repository"
          class="flex flex-wrap items-center gap-3"
        >
          <span
            v-if="project.stage"
            class="rounded-full bg-surface-2 px-3 py-1.5 text-sm font-semibold text-ink-2"
          >{{ project.stage }}</span>
          <AppButton
            v-if="project.url"
            :to="project.url"
            label="Open the live site"
          />
          <AppButton
            v-if="project.repository"
            :to="project.repository"
            label="Read the source"
            variant="outline"
          />
        </div>
      </Reveal>

      <NuxtImg
        v-if="project.image"
        :src="project.image"
        :alt="project.imageAlt || project.title"
        width="2000"
        height="1281"
        format="webp"
        class="mt-12 h-auto w-full rounded-2xl border border-line object-cover object-left-top max-sm:aspect-[4/3]"
      />

      <section class="mt-16 sm:mt-24">
        <h2 class="text-3xl font-semibold tracking-[-0.02em] text-ink sm:text-4xl">
          How it works
        </h2>
        <ol class="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          <li
            v-for="step in project.steps"
            :key="step.title"
            class="border-t border-line pt-5"
          >
            <h3 class="text-lg font-semibold text-ink">
              {{ step.title }}
            </h3>
            <p class="mt-2 text-[15px] leading-relaxed text-ink-2">
              {{ step.description }}
            </p>
          </li>
        </ol>
      </section>

      <NuxtImg
        v-for="image in project.gallery"
        :key="image.src"
        :src="image.src"
        :alt="image.alt"
        width="1400"
        height="897"
        format="webp"
        loading="lazy"
        class="mt-16 h-auto w-full rounded-2xl border border-line object-cover object-left-top max-sm:aspect-[4/3] sm:mt-24"
      />

      <div class="mt-16 grid gap-x-16 gap-y-12 sm:mt-24 lg:grid-cols-2">
        <section v-if="project.stack?.length">
          <h2 class="text-2xl font-semibold tracking-[-0.015em] text-ink">
            Tools
          </h2>
          <dl class="mt-5">
            <div
              v-for="item in project.stack"
              :key="item.label"
              class="flex flex-wrap justify-between gap-x-6 gap-y-1 border-t border-line py-3.5 text-[15px]"
            >
              <dt class="text-ink-2">
                {{ item.label }}
              </dt>
              <dd class="font-semibold text-ink">
                {{ item.value }}
              </dd>
            </div>
          </dl>
        </section>
        <div class="flex flex-col gap-10">
          <section v-if="project.challenge">
            <h2 class="text-2xl font-semibold tracking-[-0.015em] text-ink">
              The hard part
            </h2>
            <p class="mt-4 max-w-[60ch] leading-relaxed text-ink-2">
              {{ project.challenge }}
            </p>
          </section>
          <section v-if="project.test">
            <h2 class="text-2xl font-semibold tracking-[-0.015em] text-ink">
              The test plan
            </h2>
            <p class="mt-4 max-w-[60ch] leading-relaxed text-ink-2">
              {{ project.test }}
            </p>
          </section>
        </div>
      </div>
    </div>

    <LandingContact
      title="Have a role or a project?"
      description="I am open to full-time and freelance work in AI, automation and software engineering."
    />
  </article>
</template>
