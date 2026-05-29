import { createRouter, createWebHistory } from 'vue-router'

import HomePage from './pages/Home.vue'
import AboutPage from './pages/About.vue'
import ContactPage from './pages/Contact.vue'

const routes = [
  {
    path: '/',
    component: HomePage
  },
  {
    path: '/about',
    component: AboutPage
  },
  {
    path: '/contact',
    component: ContactPage
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router