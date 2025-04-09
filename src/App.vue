<template>
  <div class="d-flex">
    <!-- Pass showSidebar as a prop to Sidebar -->
    <Sidebar :showSidebar="showSidebar" />
    <div class="flex-grow-1 p-4">
      <router-view />
    </div>
  </div>
</template>

<script>
import Sidebar from './components/SideBar.vue';

export default {
  name: 'App',
  components: {
    Sidebar
  },
  data() {
    return {
      showSidebar: true
    };
  },
  watch: {
    $route(to) {
      // Hide sidebar on login and signup pages
      this.showSidebar = !(to.path === '/login' || to.path === '/signup');
    }
  }
};
</script>
