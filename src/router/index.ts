import { createRouter, createWebHistory } from 'vue-router'
import Home from '../view/HomePage.vue'
import Body from '../view/Body.vue'
import Trash from '../view/TrashBody.vue'


// ADD PATHS, ADJUST SIDEBAR.VUE TO MATCH & REDIRECT LINKS
const routes = [
  {
    path: '/home',
    name: 'Home',
    component: Home
  },
  {
    path: '/Files',
    name: 'Body',
    component: Body
  },
  {
    path: '/trash',
    name: 'Trash',
    component: Trash
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router