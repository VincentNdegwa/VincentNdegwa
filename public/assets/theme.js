// Light and dark switch for the home page. Writes the key @nuxtjs/color-mode reads on every
// other page, so the choice carries across the site.
const root = document.documentElement
const button = document.querySelector('[data-theme-toggle]')

const label = () => {
  const next = root.classList.contains('dark') ? 'light' : 'dark'
  button.setAttribute('aria-label', `Switch to ${next} mode`)
  return next
}

if (button) {
  label()
  button.addEventListener('click', () => {
    const next = label()
    root.classList.remove('light', 'dark')
    root.classList.add(next)
    root.dataset.tone = next
    try {
      localStorage.setItem('nuxt-color-mode', next)
    } catch {
      // Storage is blocked: the choice lasts for this page only.
    }
    label()
  })
}
