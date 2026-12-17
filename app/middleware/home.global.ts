// "/" ships without Nuxt's client scripts (see layouts/home.vue), so in-app links to it load the page itself.
export default defineNuxtRouteMiddleware((to, from) => {
  if (import.meta.client && to.path === '/' && from.path !== '/') {
    return navigateTo(to.fullPath, { external: true })
  }
})
