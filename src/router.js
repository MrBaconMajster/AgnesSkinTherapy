import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import HomePage from './pages/HomePage.vue'
import TreatmentPage from './pages/TreatmentPage.vue'
import { treatments } from './data/treatments.js'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomePage,
    meta: {
      title: 'Aesthetic Treatments in Limerick | Agnes Skin Therapy',
      description:
        'Explore PRP, microneedling, mesotherapy, Profhilo and filler treatments in Limerick. View treatment information and contact Agnes Skin Therapy.',
    },
  },
  ...treatments.map((treatment) => ({
    path: `/treatments/${treatment.slug}`,
    name: treatment.slug,
    component: TreatmentPage,
    props: { treatment },
    meta: { title: treatment.metaTitle, description: treatment.metaDescription },
  })),
  {
    path: '/:pathMatch(.*)*',
    redirect: '/',
  },
]

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, top: 100, behavior: 'smooth' }
    return { top: 0 }
  },
})

function updateMeta(attribute, name, content) {
  let element = document.head.querySelector(`meta[${attribute}="${name}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, name)
    document.head.appendChild(element)
  }
  element.setAttribute('content', content)
}

router.afterEach((to) => {
  const title = to.meta.title ?? 'Agnes Skin Therapy'
  const description =
    to.meta.description ??
    'Aesthetic skin treatments in Limerick at Agnes Skin Therapy.'
  const canonicalUrl = new URL(to.path, 'https://www.agnesskintherapy.com').href

  document.title = title
  updateMeta('name', 'description', description)
  updateMeta('property', 'og:title', title)
  updateMeta('property', 'og:description', description)
  updateMeta('property', 'og:url', canonicalUrl)
  updateMeta('name', 'twitter:title', title)
  updateMeta('name', 'twitter:description', description)

  let canonical = document.head.querySelector('link[rel="canonical"]')
  if (!canonical) {
    canonical = document.createElement('link')
    canonical.setAttribute('rel', 'canonical')
    document.head.appendChild(canonical)
  }
  canonical.setAttribute('href', canonicalUrl)
})
