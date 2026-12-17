import type { NavigationMenuItem } from '@nuxt/ui'

export const navLinks: NavigationMenuItem[] = [{
  label: 'What I do',
  icon: 'i-lucide-layers',
  to: '/#services'
}, {
  label: 'Work',
  icon: 'i-lucide-briefcase',
  to: '/#work'
}, {
  label: 'Experience',
  icon: 'i-lucide-route',
  to: '/#experience'
}, {
  label: 'Notes',
  icon: 'i-lucide-notebook-pen',
  to: '/blog'
}, {
  label: 'About',
  icon: 'i-lucide-user',
  to: '/about'
}]
