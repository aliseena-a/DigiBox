<template>
  <div class="d-flex">
    <Sidebar />
    <div class="flex-grow-1 p-4">
      <router-view />
      <Trash />
    </div>
  </div>
</template>

<script>
import Sidebar from './components/SideBar.vue'
import Trash from './views/Trash.vue';


export default {
  name: 'App',
  components: {
    Sidebar,
    Trash
    
  }
}
</script>