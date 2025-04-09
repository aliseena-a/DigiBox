<template>
  <div class="d-flex">
    <!-- Conditionally render the Sidebar based on the route -->
    <Sidebar v-if="!hideSidebar" />
    <div class="flex-grow-1 p-4">
      <router-view />
    </div>
  </div>
</template>

<script>
import Sidebar from './components/SideBar.vue'
import { computed } from 'vue'
import { useRoute } from 'vue-router'


export default {
  name: 'App',
  components: {
    Sidebar
  },
  setup() {
    const route = useRoute()

    // Determine whether to hide the sidebar based on the current route
    const hideSidebar = computed(() => {
      return route.path === '/login' || route.path === '/signup' || route.path === '/forgotpassword'
    })

    return { hideSidebar }
  }
}
</script>
