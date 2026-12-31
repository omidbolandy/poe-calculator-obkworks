import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import CalculatorView from '@/views/CalculatorView.vue'
import PrivacyView from '@/views/PrivacyView.vue'
import ContactView from '@/views/ContactView.vue'
import NotFoundView from '@/views/NotFoundView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: { title: 'PoE Budget Calculator — Switch Power Budget & 802.3af/at/bt' }
  },
  {
    path: '/poe-calculator',
    name: 'calculator',
    component: CalculatorView,
    meta: { title: 'Calculator — PoE Budget Calculator | obkWorks' }
  },
  {
    path: '/privacy',
    name: 'privacy',
    component: PrivacyView,
    meta: { title: 'Privacy Policy — PoE Budget Calculator | obkWorks' }
  },
  {
    path: '/contact',
    name: 'contact',
    component: ContactView,
    meta: { title: 'Contact — PoE Budget Calculator | obkWorks' }
  },
  {
    path: '/404',
    name: 'not-found',
    component: NotFoundView,
    meta: { title: '404 — Page Not Found | PoE Budget Calculator' }
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/404'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

router.afterEach((to) => {
  if (to.meta?.title) {
    document.title = String(to.meta.title)
  }
})

export default router
