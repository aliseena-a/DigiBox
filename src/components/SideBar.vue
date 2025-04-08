<template>
  <div class="bg-primary text-white vh-100 p-3 text-start" style="width: 250px; position: fixed; top: 0; left: 0; height: 100vh;">
    <h4 class="mb-4" style="font-size: 45px;">box</h4>
    <ul class="nav flex-column">
      <li class="nav-item mb-2">
        <router-link class="nav-link text-white" to="/home">
          <i class="bi bi-folder text-white me-2" style="font-size: 20px;"></i> Home
        </router-link>
      </li>
      <li class="nav-item mb-2">
        <router-link class="nav-link text-white" to="/recents">
          <i class="bi bi-clock-fill text-white me-2" style="font-size: 20px;"></i> Recents
        </router-link>
      </li>
      <li class="nav-item mb-2">
        <router-link class="nav-link text-white" to="/synched">
          <i class="bi bi-check-circle-fill text-white me-2" style="font-size: 20px;"></i> Synched
        </router-link>
      </li>
      <li class="nav-item mb-2">
        <router-link class="nav-link text-white" to="/notes">
          <i class="bi bi-journal text-white me-2" style="font-size: 20px;"></i> Notes
        </router-link>
      </li>
      <li class="nav-item mb-2">
        <router-link class="nav-link text-white" to="/trash">
          <i class="bi bi-trash text-white me-2" style="font-size: 20px;"></i> Trash
        </router-link>
      </li>
    </ul>
  </div>
</template>