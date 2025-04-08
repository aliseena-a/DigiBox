<template>
    <div class="home-page">
      <div class="icon-container">
        <img src="../assets/icon.png" alt="Icon" class="icon" />
      </div>
      <h1>Welcome to the Home Page!</h1>
      <p>.</p>
    </div>
  </template>
  
  <script>
  export default {
    name: 'HomePage',
  };
  </script>
  
  <style scoped>
  .home-page {
    text-align: center;
    padding: 20px;
  }
  
  .icon-container {
    margin-bottom: 20px;
  }
  
  .icon {
    width: 100px;
    height: 100px;
  }
  </style>
  