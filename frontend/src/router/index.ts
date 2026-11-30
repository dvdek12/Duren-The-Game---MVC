import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import AuthView from '@/views/AuthView.vue'
import TableCreateView from '@/views/TableCreateView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/login',
      name: 'auth',
      component: AuthView,
    },
    {
      path: '/table-create',
      name: 'table-create',
      component: TableCreateView,
    },
  ],
})

export default router
