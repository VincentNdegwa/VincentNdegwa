// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt({
  // Vendored: the home page's CSS and JS kit, and agent skills.
  ignores: ['public/assets/**', '.agents/**', '.claude/**', '.junie/**', '.windsurf/**']
}, {
  rules: {
    '@typescript-eslint/no-explicit-any': 'off'
  }
})
