import { createRouter, createWebHistory } from 'vue-router'

import Login from '../views/LoginView.vue'
import ForgotPassword from '../views/ForgotView.vue'
import Register from '../views/RegisterView.vue'

const routes = [
  { path: '/', name: 'Login', component: Login },
  { path: '/forgot-password', name: 'ForgotPassword', component: ForgotPassword },
  { path: '/register', name: 'Register', component: Register },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
