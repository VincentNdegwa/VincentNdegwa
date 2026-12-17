// The home page is styled by the kit in public/assets alone (see app/layouts/home.vue), so the
// Tailwind and Nuxt UI bundle would only block its first paint.
export default defineNitroPlugin((nitro) => {
  nitro.hooks.hook('render:html', (html, { event }) => {
    if (event.path.split('?')[0] !== '/') return
    html.head = html.head.map(chunk => chunk.replace(/<link[^>]+href="\/_nuxt\/[^"]+\.css[^"]*"[^>]*>/g, ''))
  })
})
