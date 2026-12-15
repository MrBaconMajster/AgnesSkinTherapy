<script setup>
import { RouterLink } from 'vue-router'
import ContactSection from '../components/ContactSection.vue'

defineProps({
  treatment: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <main class="treatment-page">
    <div class="treatment-breadcrumb section-pad">
      <RouterLink to="/">Home</RouterLink>
      <span aria-hidden="true">/</span>
      <span>Treatments</span>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{{ treatment.shortTitle }}</span>
    </div>

    <section class="treatment-page-hero section-pad">
      <div class="treatment-page-copy">
        <p class="eyebrow"><span class="eyebrow-line"></span> Aesthetic treatment guide</p>
        <h1>{{ treatment.title }}</h1>
        <p class="treatment-summary">{{ treatment.summary }}</p>
        <div class="treatment-actions">
          <RouterLink class="contact-button" to="/#contact">
            Arrange a free consultation <span aria-hidden="true">↗</span>
          </RouterLink>
          <RouterLink class="text-link" to="/#prices">
            View prices <span class="link-arrow" aria-hidden="true">↗</span>
          </RouterLink>
        </div>
      </div>
      <aside class="treatment-highlight">
        <span class="treatment-highlight-mark" aria-hidden="true">✳</span>
        <p>{{ treatment.highlight }}</p>
        <span class="treatment-highlight-caption">Agnes Skin Therapy · Limerick</span>
      </aside>
    </section>

    <section class="treatment-details section-pad" :aria-label="`${treatment.title} information`">
      <article
        v-for="section in treatment.sections"
        :key="section.title"
        class="treatment-detail"
      >
        <h2>{{ section.title }}</h2>
        <p v-for="paragraph in section.paragraphs" :key="paragraph">{{ paragraph }}</p>
        <ul v-if="section.items">
          <li v-for="item in section.items" :key="item">{{ item }}</li>
        </ul>
      </article>
    </section>

    <aside class="treatment-disclaimer section-pad">
      <p>
        This page is a general overview of treatments described by Agnes Skin Therapy, not personal
        medical advice. Suitability, risks, results, and aftercare vary. Please discuss your health
        history and questions with a qualified practitioner before treatment.
      </p>
    </aside>

    <ContactSection />
  </main>
</template>
