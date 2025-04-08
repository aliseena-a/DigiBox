<template>
    <div class="d-flex">
      <Sidebar />
      <div class="flex-grow-1 p-4">
        <router-view />
        <Body />
      </div>
    </div>
  </template>
  
  <script>
  import TrashBody from '../components/TrashBody.vue';
import Sidebar from './components/SideBar.vue'
  import Body from './components/TrashBody.vue';
  
  export default {
    name: 'App',
    components: {
      Sidebar,
      TrashBody
      
    }
  }
  </script>