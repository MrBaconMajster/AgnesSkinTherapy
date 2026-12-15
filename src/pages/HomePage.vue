<script setup>
import antiAgingImage from '../../anti aging.jpg'
import ContactSection from '../components/ContactSection.vue'

const services = [
  {
    number: '01',
    name: 'PRP therapy',
    detail: 'Platelet-rich plasma treatment options for face, neck, hands, hair loss, and more.',
    to: '/treatments/prp',
    image:
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1100&q=85',
    alt: 'A skin treatment being performed in a softly lit studio',
  },
  {
    number: '02',
    name: 'I-PRF',
    detail: 'Platelet-rich fibrin treatments for skin, lip hydration, and hair loss.',
    to: '/#prices',
    image:
      'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1100&q=85',
    alt: 'Skincare products arranged on a warm neutral surface',
  },
  {
    number: '03',
    name: 'Medical microneedling',
    detail: 'Treatment options for fine lines, pigmentation, age spots, pores, and scars.',
    to: '/treatments/dermapen-microneedling',
    image:
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1100&q=85',
    alt: 'A peaceful treatment room prepared for a skin treatment',
  },
]

const priceSections = [
  {
    name: 'PRP & I-PRF',
    columns: 3,
    groups: [
      {
        name: 'PRP — Platelet Rich Plasma',
        prices: [
          { treatment: 'Face', price: '€210' },
          { treatment: 'Face + Neck', price: '€340' },
          { treatment: 'Face + Neck + Décolleté', price: '€450' },
          { treatment: 'Hand', price: '€210' },
          { treatment: 'Hair loss PRP', price: '€210' },
          { treatment: 'Stretch marks', price: '€210' },
          { treatment: 'Scars / Acne scars', price: '€210' },
        ],
      },
      {
        name: 'I-PRF — Platelet Rich Fibrin',
        note: 'Quick tissue regeneration',
        prices: [
          { treatment: 'Eyes', price: '€160' },
          { treatment: 'Face', price: '€280' },
          { treatment: 'Lips — regeneration & hydration', price: '€160' },
          { treatment: 'Hair loss', price: '€160' },
          { treatment: 'PRP + I-PRF', price: 'From €360' },
        ],
      },
      {
        name: 'Plasma Complex',
        note: 'Natural stimulation with your own stem cells; two injections in one treatment.',
        prices: [
          { treatment: '1 treatment', price: '€420' },
          { treatment: '3 treatments — paid on first visit', price: '€1,100' },
        ],
      },
    ],
  },
  {
    name: 'Skin Regeneration',
    columns: 2,
    groups: [
      {
        name: 'Needle Mesotherapy',
        note: 'Skin biorevitalisation, anti-aging, hydration, and rejuvenation.',
        prices: [
          { treatment: 'Face', price: 'From €160' },
          { treatment: 'Eye', price: 'From €140' },
          { treatment: 'Face, Neck, Décolleté', price: 'From €250' },
          { treatment: 'Hair loss', price: 'From €160' },
        ],
      },
      {
        name: 'Skinboosters / Biostimulation',
        prices: [
          { treatment: 'Karisma', price: 'From €300' },
          { treatment: 'Neuvia', price: 'From €300' },
          { treatment: 'Linerase Collagen — 3 areas', price: 'From €300' },
          { treatment: 'Tropocollagen — 1 ampoule', price: 'From €250' },
          { treatment: 'Hyaluronic Acid', price: 'From €160' },
        ],
      },
      {
        name: 'PDRN / Polynucleotides',
        prices: [
          { treatment: 'Treatment — Salmon DNA', price: 'From €250' },
          { treatment: 'Nucleofill Strong', price: '€250' },
        ],
      },
      {
        name: 'Bioremodelling',
        prices: [
          { treatment: 'Profhilo', price: '€285' },
          { treatment: 'Profhilo Structura', price: '€350' },
        ],
      },
    ],
  },
  {
    name: 'Enhancement & Renewal',
    columns: 3,
    groups: [
      {
        name: 'Dermal Fillers & Lip Fillers',
        prices: [
          { treatment: '1 ml', price: 'From €250' },
          { treatment: '0.5 ml', price: '€200' },
        ],
      },
      {
        name: 'PDO Threads',
        prices: [
          { treatment: '20 threads', price: '€200' },
          { treatment: '40 threads', price: '€350' },
          { treatment: '60 threads', price: '€500' },
        ],
      },
      {
        name: 'Filler Threads',
        prices: [
          { treatment: 'Nasolabial folds', price: 'From €250' },
          { treatment: 'Marionette lines', price: 'From €200' },
          { treatment: 'Frown lines / Glabella', price: 'From €200' },
        ],
      },
      {
        name: 'Medical Microneedling',
        note: 'For fine lines, pigmentation, age spots, pores, and scars.',
        prices: [
          { treatment: '1 treatment', price: '€200' },
          { treatment: '2 treatments', price: '€380' },
          { treatment: '5 treatments', price: '€750' },
        ],
      },
      {
        name: 'Exosomes',
        prices: [
          { treatment: 'Microneedling — Face', price: '€300' },
          { treatment: 'Face, Neck, Décolleté', price: '€400' },
        ],
      },
      {
        name: 'Chemical & Medical Peels',
        prices: [
          { treatment: 'BioRePeel', price: 'From €90' },
          { treatment: 'TCA', price: 'From €140' },
        ],
      },
    ],
  },
]
</script>

<template>
  <main>
      <section id="home" class="hero">
        <div class="hero-copy">
          <p class="eyebrow"><span class="eyebrow-line"></span> Aesthetic Medicine · Limerick</p>
          <h1>Come back<br />to your <em>glow.</em></h1>
          <p class="hero-description">
            Professional aesthetic treatments focused on skin quality, individual care and
            beautifully natural-looking results.
          </p>
          <a class="text-link" href="#treatments">
            Explore treatments <span class="link-arrow" aria-hidden="true">↗</span>
          </a>
          <div class="hero-note">
            <span class="note-mark" aria-hidden="true">✳</span>
            <span>Registered Nurse<br />Fully Insured</span>
          </div>
        </div>
        <div class="hero-image-wrap hero-image-contain">
          <img
            class="hero-image"
            :src="antiAgingImage"
            alt="Anti-aging skincare illustration showing upward facial massage arrows"
            fetchpriority="high"
          />
          <div class="image-caption">
            <span>Skin, meet sanctuary.</span>
            <span class="caption-star" aria-hidden="true">✳</span>
          </div>
        </div>
        <a class="scroll-cue" href="#approach">
          <span>Scroll to discover</span>
          <span aria-hidden="true">↓</span>
        </a>
      </section>

      <section id="approach" class="intro section-pad">
        <p class="eyebrow"><span class="eyebrow-line"></span> Our philosophy</p>
        <div class="intro-content">
          <h2>Personal care,<br />beautifully <em>planned.</em></h2>
          <div class="intro-aside">
            <p>
              Every treatment begins with an individual assessment and a personalised plan.
            </p>
            <a class="text-link" href="#treatments">
              Explore treatments <span class="link-arrow" aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <div class="values-row">
          <span>Individual assessment &amp; plan</span>
          <span class="values-flower" aria-hidden="true">✳</span>
          <span>Carefully selected techniques</span>
          <span class="values-flower" aria-hidden="true">✳</span>
          <span>Clear aftercare guidance</span>
        </div>
      </section>

      <section id="treatments" class="treatments section-pad">
        <div class="section-heading">
          <div>
            <p class="eyebrow"><span class="eyebrow-line"></span> Explore our treatments</p>
            <h2>Aesthetic care,<br />made <em>personal.</em></h2>
          </div>
          <p class="section-heading-note">
            Professional products and carefully selected techniques support healthy,
            refreshed-looking skin.
          </p>
        </div>

        <div class="service-grid">
          <article v-for="service in services" :key="service.number" class="service-card">
            <div class="service-image-wrap">
              <img :src="service.image" :alt="service.alt" loading="lazy" />
              <span class="service-number">{{ service.number }}</span>
            </div>
            <div class="service-info">
              <div>
                <h3>{{ service.name }}</h3>
                <p>{{ service.detail }}</p>
              </div>
              <RouterLink
                class="service-arrow"
                :to="service.to"
                :aria-label="`Ask us about ${service.name}`"
              >
                ↗
              </RouterLink>
            </div>
          </article>
        </div>
        <p class="treatments-note">Not sure where to start? We’ll figure it out together.</p>
      </section>

      <section id="prices" class="prices section-pad">
        <div class="section-heading">
          <div>
            <p class="eyebrow"><span class="eyebrow-line"></span> Clear, upfront pricing</p>
            <h2>Explore the<br /><em>price list.</em></h2>
          </div>
          <p class="section-heading-note">
            Choose a treatment to get started, or get in touch if you’d like help deciding.
          </p>
        </div>

        <div
          v-for="section in priceSections"
          :key="section.name"
          class="price-section"
        >
          <h3 class="price-section-heading">{{ section.name }}</h3>
          <div class="price-grid" :class="{ 'price-grid-three': section.columns === 3 }">
            <article v-for="group in section.groups" :key="group.name" class="price-category">
              <h4>{{ group.name }}</h4>
              <p v-if="group.note" class="price-category-note">{{ group.note }}</p>
              <dl class="price-list">
                <div v-for="item in group.prices" :key="item.treatment" class="price-row">
                  <dt>{{ item.treatment }}</dt>
                  <dd>{{ item.price }}</dd>
                </div>
              </dl>
            </article>
          </div>
        </div>
        <p class="price-disclaimer">
          Prices are transcribed from the latest price sheet provided and may change. Please confirm
          current prices and treatment details when booking.
        </p>
      </section>

      <section id="about" class="about">
        <div class="about-image-wrap">
          <img
            src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1800&q=90"
            alt="A woman enjoying a peaceful, sunlit skincare treatment"
            loading="lazy"
          />
          <span class="about-image-label">Professional aesthetic medicine</span>
        </div>
        <div class="about-copy">
          <p class="eyebrow"><span class="eyebrow-line"></span> Registered Nurse · Fully Insured</p>
          <h2>Healthy skin,<br />natural <em>results.</em></h2>
          <p>
            Clear aftercare guidance is provided following your treatment. Agnes Skin Therapy is
            based in Limerick.
          </p>
          <a class="text-link" href="#contact">
            Contact Agnes <span class="link-arrow" aria-hidden="true">↗</span>
          </a>
          <span class="signature">Agnes</span>
        </div>
      </section>

      <section class="quote section-pad">
        <span class="quote-mark" aria-hidden="true">“</span>
        <blockquote>
          Professional aesthetic treatments focused on skin quality, individual care and beautifully
          natural-looking results.
        </blockquote>
        <span class="quote-caption">Agnes Skin Therapy · Limerick</span>
      </section>

      <ContactSection />

      <section id="location" class="location-section section-pad">
        <div class="location-copy">
          <p class="eyebrow"><span class="eyebrow-line"></span> Visit Agnes Skin Therapy</p>
          <h2>Find <em>us.</em></h2>
          <address>
            Chapel Court,<br />
            5 Cathedral Pl,<br />
            Irishtown, Limerick,<br />
            V94 DY24
          </address>
          <a
            class="text-link"
            href="https://www.google.com/maps/search/?api=1&query=Chapel%20Court%2C%205%20Cathedral%20Pl%2C%20Irishtown%2C%20Limerick%2C%20V94%20DY24"
            target="_blank"
            rel="noopener noreferrer"
          >
            Get directions <span class="link-arrow" aria-hidden="true">↗</span>
          </a>
        </div>
        <div class="location-map">
          <iframe
            title="Map showing Agnes Skin Therapy at Chapel Court, Limerick"
            src="https://maps.google.com/maps?q=Chapel%20Court%2C%205%20Cathedral%20Pl%2C%20Irishtown%2C%20Limerick%2C%20V94%20DY24&z=16&output=embed"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            allowfullscreen
          ></iframe>
        </div>
      </section>
  </main>
</template>
