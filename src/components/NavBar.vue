<template>
    <div class="navbar-container p-3" style="background-color: transparent;">
      <div class="container-fluid d-flex justify-content-center align-items-center gap-4">
        <!-- Left: Search Bar -->
        <div class="input-group" style="max-width: 500px;">
          <input
            type="search"
            class="form-control border"
            placeholder="Search..."
            aria-label="Search"
            v-model="searchQuery"
            style="background-color: transparent; color: black"
          />
          <!-- Changed button to have bg-primary instead of btn-outline-success -->
          <button class="btn btn-primary" type="button">
            <i class="bi bi-search"></i>
          </button>
        </div>
  
        <!-- Middle: Icons (wrapped in a div) with gap -->
        <div class="d-flex gap-3">
          <!-- Question Icon -->
          <div>
            <i class="bi bi-patch-question" style="font-size: 2.5rem"></i>
          </div>
  
          <!-- Profile Icon -->
          <div>
            <i class="bi bi-person-square" style="font-size: 2.5rem"></i>
          </div>
        </div>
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
    position: fixed; /* Fix the navbar at the top of the screen */
    top: -10px;;
    left: 0;
    width: 100%;
    z-index: 10; /* Ensure it's on top of other content */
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
  