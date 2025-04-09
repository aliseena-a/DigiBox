<template>
  <div class="d-flex">
    <!-- Pass showSidebar as a prop to Sidebar -->
    <Sidebar :showSidebar="showSidebar" />
    <Navbar v-if="showNavbar" />
    <div class="flex-grow-1 p-4">
      <router-view />
    </div>
  </div>
</template>

<script>
import Sidebar from './components/SideBar.vue';
import Navbar from './components/NavBar.vue';
import { computed } from 'vue'
import { useRoute } from 'vue-router'


export default {
  name: 'App',
  components: {
    Sidebar,
    Navbar
  },
  data() {
    return {
      showSidebar: true,
      showNavbar: true
    };
  },
  watch: {
  $route(to) {
    // Hide sidebar on login, signup, and forgot password pages
    this.showSidebar = !(to.path === '/login' || to.path === '/signup' || to.path === '/forgotpassword');
    // Show navbar only on the home page and trash page
    this.showNavbar = (to.path === '/home' || to.path === '/trash');
  }
}

};
</script>
