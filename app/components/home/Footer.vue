<!-- eslint-disable vue/multi-word-component-names -->
<script setup lang="ts">
const { global, footer } = useAppConfig()
const { data: projects } = await useHomeProjects()
const { data: page } = await useAsyncData('index', () => queryCollection('index').first())
const year = new Date().getFullYear()
const social = footer.links.filter(link => link.to.startsWith('http'))
</script>

<template>
  <footer
    v-if="page"
    id="contact"
    class="footer closing footer--dark ground-inverse"
    aria-labelledby="close-h"
  >
    <div class="wrap">
      <div class="closing__cta close--type">
        <div class="section-head">
          <h2 id="close-h">
            {{ page.contact.title }}
          </h2>
          <p>{{ page.contact.description }}</p>
        </div>
        <a
          class="btn btn--primary btn--xl"
          :href="global.meetingLink"
          target="_blank"
          rel="noopener"
        >Book a call<HomeArrow /></a>
      </div>
      <div class="closing__links">
        <div class="grid">
          <div class="span-4 stack-4">
            <a
              class="nav__logo"
              href="#top"
            ><span
              class="mark"
              data-mark="stack"
              aria-hidden="true"
            />{{ global.name }}</a>
          </div>
          <div class="span-2 footer__col">
            <h3>Work</h3>
            <ul>
              <li
                v-for="project in projects"
                :key="project.title"
              >
                <a
                  :href="project.url"
                  target="_blank"
                  rel="noopener"
                >{{ project.title }}</a>
              </li>
            </ul>
          </div>
          <div class="span-2 footer__col">
            <h3>Experience</h3>
            <ul>
              <li><a href="#platform">ERP platform</a></li>
              <li><a href="#experience">Roles and tools</a></li>
            </ul>
          </div>
          <div class="span-2 footer__col">
            <h3>Pages</h3>
            <ul>
              <li><a href="/projects">All projects</a></li>
              <li><a href="/blog">All notes</a></li>
              <li><a href="/about">About</a></li>
            </ul>
          </div>
          <div class="span-2 footer__col">
            <h3>Contact</h3>
            <ul>
              <li><a :href="`mailto:${global.email}`">Email</a></li>
              <li
                v-for="link in social"
                :key="link.to"
              >
                <a
                  :href="link.to"
                  target="_blank"
                  rel="noopener"
                >{{ link.label }}</a>
              </li>
            </ul>
          </div>
        </div>
        <div class="footer__legal">
          <span>&copy; {{ year }} {{ global.name }}</span>
          <span>Product names and logos are trademarks of their owners</span>
        </div>
      </div>
    </div>
  </footer>
</template>
