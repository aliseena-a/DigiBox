import { createRouter, createWebHistory } from 'vue-router'
import login from '../view/login.vue'
import Body from '../view/Body.vue'
import signup from '../view/signup.vue'
import about from '../view/about.vue'

// ADD PATHS, ADJUST SIDEBAR.VUE TO MATCH & REDIRECT LINKS
const routes = [
  {
    path: '/home',
    name: 'Body',
    component: Body 
  },
  {
    path: '/signup',
    name: 'signup',
    component: signup
  },
  {
    path: '/login',
    name: 'login',
    component: login
  },
  {
    path: '/about',
    name: 'about',
    component: about
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router