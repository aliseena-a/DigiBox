<template>
    <div class="about-container">
      <h1>About Us</h1>
      <p>Meet the team behind DigiBox:</p>
      
      <div class="members-list">
        <div v-for="(member, index) in members" :key="index" class="member-card">
          <img :src="member.image" alt="Member photo" class="member-photo" />
          <h3>{{ member.name }}</h3>
          <p>{{ member.role }}</p>
          <p>{{ member.contribution }}</p>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    name: 'About',
    data() {
      return {
        members: [
          {
            name: 'Aliseena Ahmar',
            role: 'Frontend Developer',
            contribution: 'Write Whatever.',
            image: 'src/assets/member1.jpg' // Replace with actual image paths
          },
          {
            name: 'Kershan Arulneswaran ',
            role: 'Backend Developer',
            contribution: 'Write Whatever.',
            image: 'src/assets/member2.jpg' // Replace with actual image paths
          },
          {
            name: 'Moez Khan',
            role: 'Frontend Developer',
            contribution: 'Write Whatever.',
            image: 'src/assets/member3.jpg' // Replace with actual image paths
          },
          {
            name: 'Haider Saleem',
            role: 'Backend Developer',
            contribution: 'Write Whatever.',
            image: 'src/assets/member4.jpg' // Replace with actual image paths
          },
          {
            name: 'Simon Berhe',
            role: 'Frontend Developer',
            contribution: 'Write Whatever.',
            image: 'src/assets/member5.jpg' // Replace with actual image paths
          },
          {
            name: 'Smit Kalathia',
            role: 'Frontend Developer / Backend Developer',
            contribution: 'Write Whatever.',
            image: 'src/assets/member6.jpg' // Replace with actual image paths
          }
        ]
      };
    }
  };
  </script>
  
  <style scoped>
  /* Styles for the About Us page */
  .about-container {
    margin-left: 250px; /* This moves the whole content to the right */
  }
  
  h1 {
    font-size: 36px;
    color: #333;
    text-align: center;
    margin-bottom: 20px;
  }
  
  p {
    font-size: 18px;
    color: #555;
    text-align: center;
  }
  
  .members-list {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 20px;
  }
  
  .member-card {
    background-color: #f9f9f9;
    padding: 20px;
    border-radius: 10px;
    width: 200px;
    text-align: center;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  }
  
  .member-photo {
    width: 100%;
    height: auto;
    border-radius: 50%;
    margin-bottom: 15px;
  }
  
  .member-card h3 {
    font-size: 20px;
    color: #333;
    margin-bottom: 10px;
  }
  
  .member-card p {
    font-size: 14px;
    color: #777;
  }
  </style>
  