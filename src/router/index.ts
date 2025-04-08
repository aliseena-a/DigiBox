import { createRouter, createWebHistory } from 'vue-router'
import Home from '../HomePage.vue'
import Body from '../components/Body.vue'


// ADD PATHS, ADJUST SIDEBAR.VUE TO MATCH & REDIRECT LINKS
const routes = [
  {
    path: '/home',
    name: 'Home',
    component: Home
  },
  {
    path: '/recents',
    name: 'Body',
    component: Body
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router