<template>
    <div class="login-wrapper">
      <div class="login-card">
        <div class="icon-container">
          <img src="../assets/icon.png" alt="Icon" class="icon" />
        </div>
        
        <h1>Create Account</h1>
        
        <div class="form-group">
          <label for="email">Email</label>
          <input 
            type="email" 
            id="email" 
            v-model="email" 
            class="form-control" 
            placeholder="Enter your email"
          />
        </div>
  
        <div class="form-group">
          <label for="password">Password</label>
          <input 
            type="password" 
            id="password" 
            v-model="password" 
            class="form-control" 
            placeholder="Create a password"
          />
        </div>
  
        <div class="form-group">
          <label for="confirmPassword">Confirm Password</label>
          <input 
            type="password" 
            id="confirmPassword" 
            v-model="confirmPassword" 
            class="form-control" 
            placeholder="Confirm your password"
          />
        </div>
        
        <button @click="signup" class="login-button">Sign Up</button>
        
        <div class="signup-prompt">
          Already have an account? <router-link to="/login" class="signup-link">Login</router-link>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    name: 'SignupPage',
    data() {
      return {
        email: '',
        password: '',
        confirmPassword: ''
      }
    },
    methods: {
      signup() {
        if (this.password !== this.confirmPassword) {
          alert("Passwords do not match!");
          return;
        }
  
        // Sign up logic here
        console.log('Signing up with:', this.email);
        const email = this.email;
        const password = this.password;

        //Sending it to server
        fetch('http://localhost:3000/register', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({email, password })
        })
        .then(response => {
          if (!response.ok) {
            return response.json().then(err => { throw err; });
          }
          return response.text();
        })
        .then(data => {
          console.log('Success:', data);
        })
        .catch(error => {
          console.error('Error:', error);
          alert("An error occurred during signup. Please try again.");
        });
  
        // After successful signup:
        this.$router.push('/login'); // Redirect to login page
      }
    }
  };
  </script>
  
  <style scoped>
.login-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 0vh;
  background-color: white;
  margin: 0;
  padding: 0;
}

.login-card {
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  padding: 30px;
  width: 100%;
  max-width: 380px;
  text-align: center;
}

.icon-container {
  margin-bottom: 20px;
}

.icon {
  width: 60px;
  height: 60px;
}

h1 {
  font-size: 24px;
  margin-bottom: 25px;
  color: #333;
}

.form-group {
  margin-bottom: 20px;
  text-align: left;
}

label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
  color: #333;
}

.form-control {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 16px;
  box-sizing: border-box;
}

.login-button {
  background-color: #0d6efd;
  color: white;
  border: none;
  border-radius: 4px;
  padding: 12px;
  width: 100%;
  font-size: 16px;
  cursor: pointer;
  margin: 10px 0 20px;
}

.signup-prompt {
  font-size: 14px;
  color: #333;
}

.signup-link {
  color: #0d6efd;
  text-decoration: none;
  font-weight: 500;
}
</style>
