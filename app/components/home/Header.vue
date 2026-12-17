<!-- eslint-disable vue/multi-word-component-names -->
<script setup lang="ts">
const { global } = useAppConfig()
const links = [
  { label: 'What I do', to: '#services' },
  { label: 'Work', to: '#work' },
  { label: 'Experience', to: '#experience' },
  { label: 'Notes', to: '#notes' },
  { label: 'About', to: '/about' }
]
</script>

<template>
  <header class="nav nav--split">
    <div class="wrap nav__bar">
      <a
        class="skip-link"
        href="#top"
      >Skip to content</a>
      <a
        class="nav__logo"
        href="#top"
      ><span
        class="mark"
        data-mark="stack"
        aria-hidden="true"
      />{{ global.name }}</a>
      <nav
        class="nav__links"
        aria-label="Main"
      >
        <div
          v-for="link in links"
          :key="link.to"
          class="nav__item"
        >
          <a
            class="nav__link"
            :href="link.to"
          >{{ link.label }}</a>
        </div>
      </nav>
      <div class="nav__actions">
        <button
          class="theme-toggle"
          type="button"
          data-theme-toggle
          aria-label="Switch between light and dark mode"
        >
          <svg
            class="theme-toggle__moon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.75"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          ><path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" /></svg>
          <svg
            class="theme-toggle__sun"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.75"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          ><circle
            cx="12"
            cy="12"
            r="4"
          /><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" /></svg>
        </button>
        <a
          class="btn btn--primary"
          :href="global.meetingLink"
          target="_blank"
          rel="noopener"
        >Book a call</a>
      </div>
      <button
        class="nav__toggle"
        type="button"
        aria-expanded="false"
        aria-label="Menu"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 18 18"
          aria-hidden="true"
        ><path
          d="M2 5h14M2 13h14"
          stroke="currentColor"
          stroke-width="1.6"
          stroke-linecap="round"
        /></svg>
      </button>
    </div>
  </header>
</template>
