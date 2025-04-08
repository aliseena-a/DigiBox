<template>
    <div class="bg-primary text-white vh-100 p-3 text-start" style="width: 250px; position: fixed; top: 0; left: 0; height: 100vh;">
      <h4 class="mb-4" style="font-size: 45px;">box</h4>
      <ul class="nav flex-column">
        <li class="nav-item mb-2">
          <a class="nav-link text-white" href="#">
            <i class="bi bi-folder text-white me-2" style="font-size: 20px;"></i> Home
          </a>
        </li>
        <li class="nav-item mb-2">
          <a class="nav-link text-white" href="#">
            <i class="bi bi-clock-fill text-white me-2" style="font-size: 20px;"></i> Recents
          </a>
        </li>
        <li class="nav-item mb-2">
          <a class="nav-link text-white" href="#">
            <i class="bi bi-check-circle-fill text-white me-2" style="font-size: 20px;"></i> Synched
          </a>
        </li>
        <li class="nav-item mb-2">
          <a class="nav-link text-white" href="#">
            <i class="bi bi-journal text-white me-2" style="font-size: 20px;"></i> Notes
          </a>
        </li>
        <li class="nav-item mb-2">
          <a class="nav-link text-white" href="#">
            <i class="bi bi-trash text-white me-2" style="font-size: 20px;"></i> Trash
          </a>
        </li>
      </ul>
    </div>
  </template>
  
  <script>
  export default {
    name: 'Sidebar'
  }
  </script>
  
  <style scoped>
  /* Remove any margin or padding from the body or parent container */
  body, html {
    margin: 0;
    padding: 0;
  }
  
  .sidebar {
    /* Ensure the sidebar stays on the left side and is fixed on screen */
    position: fixed;
    top: 0;
    left: 0;
    height: 100vh;
  }
  </style>
  