<template>
  <div class="bg-primary text-white vh-100 p-3 text-start" style="width: 250px; position: fixed; top: 0; left: 0; height: 100vh;">
    <h4 class="mb-4" style="font-size: 45px;">box</h4>
    <ul class="nav flex-column">
      <li class="nav-item mb-2">
        <router-link class="nav-link text-white" to="/home">
          <i class="bi bi-box-arrow-in-right text-white me-2" style="font-size: 20px;"></i> Login
        </router-link>
      </li>
      <li class="nav-item mb-2">
        <router-link class="nav-link text-white" to="/Files">
          <i class="bi bi-house text-white me-2" style="font-size: 20px;"></i> Home
        </router-link>
      </li>
      <li class="nav-item mb-2">
        <router-link class="nav-link text-white" to="/trash">
          <i class="bi bi-trash text-white me-2" style="font-size: 20px;"></i> Trash
        </router-link>
      </li>
      <li class="nav-item mb-2">
        <router-link class="nav-link text-white" to="/notes">
          <i class="bi bi-journal text-white me-2" style="font-size: 20px;"></i> About
        </router-link>
      </li>
      
    </ul>
  </div>
</template>