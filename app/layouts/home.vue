<script setup lang="ts">
// The home page runs on the plain CSS and JS kit in public/assets. Nuxt's own client
// scripts are off for "/" (routeRules in nuxt.config.ts), so nothing hydrates over the
// kit's DOM changes; middleware/home.global.ts makes every visit to "/" a full page load.
// server/plugins/home-css.ts leaves the Tailwind bundle out of this page for the same reason.
const stylesheets = ['system.css', 'ui/cards.css', 'motion/motion.css', 'layout/layout.css', 'icons/icon.css', 'diagrams/diagram.css', 'home.css']
const scripts = ['system.js', 'motion/motion.js', 'layout/layout.js', 'diagrams/mount.js', 'theme.js']
const preloads = ['moments/moments.js', 'moments/lib.js', 'moments/word-highlight/moment.js']

useHead({
  htmlAttrs: {
    'data-type': 'service',
    'data-radius': 'soft',
    'data-buttons': 'solid',
    'data-motion': ''
  },
  meta: [
    { name: 'site-kind', content: 'other' },
    { name: 'page-type', content: 'service' }
  ],
  link: [
    { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
    { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
    { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Instrument+Sans:wdth,wght@75..100,400..700&display=swap' },
    ...stylesheets.map(file => ({ rel: 'stylesheet' as const, href: `/assets/${file}` })),
    ...preloads.map(file => ({ rel: 'modulepreload' as const, href: `/assets/${file}` }))
  ],
  script: [
    // Set before first paint so the hero's entrance and the statement never flash; both time out on their own.
    { innerHTML: 'document.documentElement.classList.add("m-enter","mo-js");setTimeout(()=>document.documentElement.classList.add("m-enter-done"),700);setTimeout(()=>document.documentElement.classList.add("mo-safe"),2500)' },
    ...scripts.map(file => ({ type: 'module' as const, src: `/assets/${file}`, tagPosition: 'bodyClose' as const }))
  ]
})
</script>

<template>
  <div>
    <HomeHeader />
    <slot />
    <HomeFooter />
  </div>
</template>
