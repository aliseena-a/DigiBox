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
            contribution: 'ID: 100870078',    
            image: 'src/assets/member1.jpg' 
          },
          {
            name: 'Kershan Arulneswaran ',
            role: 'Backend Developer',
            contribution: 'ID: 100867282',
            image: 'src/assets/member2.jpg' 
          },
          {
            name: 'Moez Khan',
            role: 'Frontend Developer',
            contribution: 'Write Whatever.',
            image: 'src/assets/member3.jpg' 
          },
          {
            name: 'Haider Saleem',
            role: 'Backend Developer',
            contribution: 'ID: 100870637',
            image: 'src/assets/member4.jpg' 
          },
          {
            name: 'Simon Berhe',
            role: 'Frontend Developer',
            contribution: 'ID: 100866376',
            image: 'src/assets/member5.jpg' 
          },
          {
            name: 'Smit Kalathia',
            role: 'Frontend Developer',
            contribution: 'Write Whatever.',
            image: 'src/assets/member6.jpg' 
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
  margin-top: -20px;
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
  gap: 15px; /* Reduce gap between cards */
}

.member-card {
  background-color: #f9f9f9;
  padding: 15px; /* Reduced padding for smaller cards */
  border-radius: 10px;
  width: 180px; /* Decrease the width of the card */
  text-align: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease; /* Smooth hover effect */
}

.member-photo {
  width: 80px; /* Reduced size of the photo */
  height: 80px; /* Make the photo smaller */
  border-radius: 50%;
  margin-bottom: 10px; /* Reduced margin for compact layout */
}

.member-card h3 {
  font-size: 18px; /* Smaller font size for names */
  color: #333;
  margin-bottom: 8px; /* Reduced margin */
}

.member-card p {
  font-size: 12px; /* Smaller font size for description */
  color: #777;
}

/* Hover effect for the member card */
.member-card:hover {
  transform: scale(1.05); /* Slightly enlarge the card on hover */
}
</style>