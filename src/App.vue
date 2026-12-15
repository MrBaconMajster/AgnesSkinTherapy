<script setup>
import { ref } from 'vue'
import { RouterLink, RouterView } from 'vue-router'
import { treatments } from './data/treatments.js'

const menuOpen = ref(false)
const treatmentsMenu = ref(null)

function closeMenu() {
  menuOpen.value = false
  if (treatmentsMenu.value) treatmentsMenu.value.open = false
}
</script>

<template>
  <div>
    <header class="site-header">
      <RouterLink class="wordmark" to="/" aria-label="AGNES Skin Therapy home" @click="closeMenu">
        <span class="wordmark-name">AGNES</span>
        <span class="wordmark-subtitle">Skin Therapy</span>
      </RouterLink>

      <button
        class="menu-toggle"
        type="button"
        :aria-expanded="menuOpen"
        aria-controls="primary-navigation"
        :aria-label="menuOpen ? 'Close navigation menu' : 'Open navigation menu'"
        @click="menuOpen = !menuOpen"
      >
        <span></span>
        <span></span>
      </button>

      <nav
        id="primary-navigation"
        class="navigation"
        :class="{ 'navigation-open': menuOpen }"
        aria-label="Main navigation"
      >
        <RouterLink to="/#approach" @click="closeMenu">Our approach</RouterLink>
        <details ref="treatmentsMenu" class="nav-dropdown">
          <summary>
            Treatments <span class="nav-dropdown-chevron" aria-hidden="true"></span>
          </summary>
          <div class="nav-dropdown-menu">
            <RouterLink
              v-for="treatment in treatments"
              :key="treatment.slug"
              :to="`/treatments/${treatment.slug}`"
              @click="closeMenu"
            >
              {{ treatment.shortTitle }}
            </RouterLink>
          </div>
        </details>
        <RouterLink to="/#prices" @click="closeMenu">Prices</RouterLink>
        <RouterLink to="/#about" @click="closeMenu">About</RouterLink>
        <RouterLink class="navigation-cta" to="/#contact" @click="closeMenu">
          Get in touch <span aria-hidden="true">↗</span>
        </RouterLink>
      </nav>
    </header>

    <RouterView />

    <footer class="site-footer">
      <RouterLink class="wordmark footer-wordmark" to="/" aria-label="AGNES Skin Therapy, home">
        <span class="wordmark-name">AGNES</span>
        <span class="wordmark-subtitle">Skin Therapy</span>
      </RouterLink>
      <span class="footer-note">Aesthetic Medicine · Limerick</span>
      <div class="footer-socials" aria-label="Social media">
        <a
          class="footer-social-link"
          href="https://www.facebook.com/profile.php?id=100041167135762"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Agnes Skin Therapy on Facebook"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.3v3.2h2.8V21h3.4Z"
              fill="currentColor"
            />
          </svg>
        </a>
        <a
          class="footer-social-link"
          href="https://www.instagram.com/agnes_skin_therapy/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Agnes Skin Therapy on Instagram"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect
              x="3.5"
              y="3.5"
              width="17"
              height="17"
              rx="5"
              fill="none"
              stroke="currentColor"
              stroke-width="1.7"
            />
            <circle
              cx="12"
              cy="12"
              r="4"
              fill="none"
              stroke="currentColor"
              stroke-width="1.7"
            />
            <circle cx="17.6" cy="6.7" r="1.1" fill="currentColor" />
          </svg>
        </a>
      </div>
      <RouterLink class="footer-top" to="/#home">Back to top ↑</RouterLink>
      <span class="footer-credit">© {{ new Date().getFullYear() }} Agnes Skin Therapy</span>
    </footer>
  </div>
</template>
