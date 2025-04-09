<template>
  <div class="d-flex">
    <Sidebar />
    <div class="flex-grow-1 p-4">
      <router-view />
    </div>
  </div>
</template>

<script>
import Sidebar from './components/SideBar.vue'


export default {
  name: 'App',
  components: {
    Sidebar
  }
}
</script>