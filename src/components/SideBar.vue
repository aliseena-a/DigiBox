<template>
  <div :class="['sidebar', { 'show': showSidebar }]">
    <h4 class="mb-4" style="font-size: 45px;">box</h4>
    <ul class="nav flex-column">
      <li class="nav-item mb-2">
        <router-link 
          class="nav-link text-white" 
          to="/home"
          @click="navigateToPage('home')"
          :class="{ shake: disabled === 'home ' }"
        >
          <i class="bi bi-folder text-white me-2" style="font-size: 20px;"></i> Home
        </router-link>
      </li>
      <li class="nav-item mb-2">
        <router-link 
          class="nav-link text-white" 
          to="/trash"
          @click="navigateToPage('trash')"
          :class="{ shake: disabled === 'trash' }"
        >
          <i class="bi bi-trash text-white me-2" style="font-size: 20px;"></i> Trash
        </router-link>
      </li>
      <li class="nav-item mb-2">
        <router-link 
          class="nav-link text-white" 
          to="/about"
          @click="navigateToPage('about')"
          :class="{ shake: disabled === 'about' }"
        >
          <i class="bi bi-award text-white me-2" style="font-size: 20px;"></i> About Us
        </router-link>
      </li>
      <li class="nav-item mb-2">
        <router-link class="nav-link text-white" to="/login"@click="navigateToPage('login')":class="{ shake: disabled === 'login' }">
          <i class="bi bi-arrow-bar-left text-white me-2" style="font-size: 20px;"></i> Log Out
        </router-link>
      </li>
      
    </ul>
  </div>
</template>

<script>
export default {
  name: 'Sidebar',
  props: ['showSidebar'], // Accept showSidebar as a prop from parent (App.vue)
  data() {
    return {
      disabled: null, // State to store which page triggered the shake animation
    };
  },
  methods: {
    // Function to handle navigation and trigger the shake animation
    navigateToPage(page) {
      if (this.$route.path === `/${page}`) {
        this.disabled = page; // Trigger shake for the current page
        setTimeout(() => {
          this.disabled = null; // Reset shake after the animation completes
        }, 1500);
      }
    },
  },
};
</script>

<style scoped>
.sidebar {
  background-color: #0d6efd;
  color: white;
  position: fixed;
  top: 0;
  left: -250px; /* Initially off-screen */
  height: 100vh;
  width: 250px;
  padding: 20px;
  transition: left 0.3s ease; /* Smooth transition */
}

.sidebar.show {
  left: 0; /* Slide into view */
}

.nav-item {
  margin-bottom: 1.5rem;
}

.nav-link {
  font-size: 18px;
  display: flex;
  align-items: center;
}

/* Shake animation */
.shake {
  animation: shake 0.82s cubic-bezier(0.36, 0.07, 0.19, 0.97) both;
  transform: translate3d(0, 0, 0);
}

@keyframes shake {
  10%, 90% {
    transform: translate3d(-1px, 0, 0);
  }

  20%, 80% {
    transform: translate3d(2px, 0, 0);
  }

  30%, 50%, 70% {
    transform: translate3d(-4px, 0, 0);
  }

  40%, 60% {
    transform: translate3d(4px, 0, 0);
  }
}
</style>
