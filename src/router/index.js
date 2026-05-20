import { createRouter, createWebHistory } from 'vue-router'

import HomePage from '../views/HomePage.vue'
import DashboardPage from '../views/DashboardPage.vue'
import ServiceDetails from '../views/ServiceDetails.vue'

const routes = [

  {
    path: '/',
    name: 'Home',
    component: HomePage
  },

  {
    path: '/dashboard',
    name: 'Dashboard',
    component: DashboardPage
  },

  {
    path: '/service/:id',
    name: 'ServiceDetails',
    component: ServiceDetails
  }

]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router