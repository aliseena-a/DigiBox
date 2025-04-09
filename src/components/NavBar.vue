<template>
  <div class="navbar-container">
    <!-- Search Bar aligned with page content -->
    <div class="search-bar-wrapper ms-auto me-4">
      <div class="input-group">
        <input
          type="search"
          class="form-control"
          placeholder="Search..."
          v-model="searchQuery"
        />
        <button class="btn btn-primary" type="button">
          <i class="bi bi-search"></i>
        </button>
      </div>
    </div>
    <!-- Right-Aligned Icons -->
    <div class="d-flex align-items-center gap-4 ms-auto">
      <i class="bi bi-patch-question fs-4 cursor-pointer"></i>
      <i class="bi bi-person-square fs-4 cursor-pointer"></i>
    </div>

  </div>
</template> 
  <script>
  export default {
    name: "NavBar",
    data() {
      return {
        searchQuery: "",
      };
    },
  };
  </script>
  
  <style scoped>
  .navbar-container {
  position: fixed;
  top: 0;
  left: 250px; /* offset for sidebar */
  right: 0;
  height: 72px;
  z-index: 1050;
  background-color: white;
  border-bottom: 1px solid #eaeaea;
  padding: 0 1.5rem;
  display: flex;
  align-items: center;
}

/* Push search bar right a bit */
.search-bar-wrapper {
  margin-left: auto; 
  margin-right: 2rem;
  width: 400px;

}


.cursor-pointer {
  cursor: pointer;
}

  
  .container-fluid {
    position: relative; /* Ensures positioning within the container */
    width: 100%; /* Make sure it takes the full width */
  }
  
  input {
    background-color: transparent;
    color: black;
  }
  
  button {
    background-color: #007bff;  
  }
  
  </style>
  