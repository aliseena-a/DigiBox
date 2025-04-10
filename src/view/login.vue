<template>
  <div class="login-wrapper">
    <div class="login-card">
      <div class="icon-container">
        <img src="../assets/icon.png" alt="Icon" class="icon" />
      </div>
      
      <h1>Welcome!</h1>
      <form @submit.prevent="login">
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
          placeholder="Enter your password"
        />
        <div class="forgotpassword">
       <router-link to="/forgotpassword" class="forgot-password">Forgot password?</router-link>
      </div>
      </div>
      
      <button type="submit" @click="login" class="login-button">Log In</button>
    </form>

      <div class="d-flex align-items-center my-3">
        <hr class="flex-grow-1" style="height: 1px; background-color: #ddd;" />
        <span class="mx-2 text-muted">or</span>
        <hr class="flex-grow-1" style="height: 1px; background-color: #ddd;" />
      </div>

      <div class="signup-prompt">
        Don't have an account? <router-link to="/signup" class="signup-link">Sign up</router-link>
      </div>
      

      <!-- line between the 2 -->


    </div>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  name: 'LoginPage',
  data() {
    return {
      email: '',
      password: ''
    }
  },
  methods: {
    async login() {
      try {
        const response = await axios.post('http://localhost:3000/login', {
          email: this.email,
          password: this.password
        });

        console.log('Login successful:', response.data);
        this.$router.push('/home');
      } catch (error) {
        console.error('Login failed:', error.response?.data || error.message);
        alert(error.response?.data?.errorMessage || 'Login failed');
      }
    }
  }
};

//google signin

</script>




<style scoped>
/* General Styles */
.login-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px 0;
  min-height: 100vh;
  box-sizing: border-box;
  background-color: white;
  margin: 0;
  padding: 0;
  position: relative;
  bottom: 50px;
}

.login-card {
  background-color: white;
  border-radius: 12px;
  box-shadow: 0 8px 30px #0000001a;
  padding: 25px 30px;
  width: 90% !important;
  max-width: 450px;
  min-width: 400px;
  text-align: center;
  box-sizing: border-box;
}

@media (max-width: 768px) {
  .login-card {
    padding: 20px;
    width: 95%;
  }
}

@media (max-width: 480px) {
  .login-card {
    padding: 15px;
    width: 100%;
  }
}

.icon-container {
  margin-bottom: 20px;
}

.icon {
  width: 65px;
  height: 65px;
}

h1 {
  font-size: 26px;
  margin-bottom: 25px;
  color: #333;
  font-weight: 600;
}

.form-group {
  margin-bottom: 22px;
  text-align: left;
  position: relative;
}

label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
  color: #333;
  font-size: 15px;
}

.form-control {
  width: 100%;
  padding: 12px 14px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 16px;
  box-sizing: border-box;
  transition: all 0.2s ease;
}

.form-control:focus {
  outline: none;
  border-color: #0d6efd;
  box-shadow: 0 0 0 3px rgba(13, 110, 253, 0.15);
}

.forgotpassword{
  text-align: right;
  margin-top: 8px;
}

.forgot-password {
  text-align: right;
}

.forgot-password a {
  color: #666;
  font-size: 14px;
  text-decoration: none;
}

.forgot-password a:hover {
  color: #0d6efd;
  text-decoration: underline;
}

.login-button {
  background-color: #0d6efd;
  color: white;
  border: none;
  border-radius: 8px;
  padding: 13px;
  width: 75%;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  margin: 12px 0 20px;
  transition: all 0.2s ease;
}

.login-button:hover {
  background-color: #0b5ed7;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(13, 110, 253, 0.2);
}

.login-button:active {
  transform: translateY(1px);
  box-shadow: none;
}

.signup-prompt {
  font-size: 15px;
  color: #333;
}

.signup-link {
  color: #0d6efd;
  text-decoration: none;
  font-weight: 500;
}

.signup-link:hover {
  text-decoration: underline;
}

/* Dark Mode Styles */
body.dark-mode .login-wrapper {
  background-color: #202020; /* Dark background for the page */
}

body.dark-mode .login-card {
  background-color: #1e1e1e; /* Dark background for the card */
  color: #f1f1f1; /* Light text color */
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.3); /* Darker shadow */
}

body.dark-mode h1 {
  color: #ffffff; /* White text for the title */
}

body.dark-mode label {
  color: #bbb; /* Light gray text for labels */
}

body.dark-mode .form-control {
  background-color: #2a2a2a; /* Dark input fields */
  border: 1px solid #444; /* Dark border */
  color: #f1f1f1; /* Light text in inputs */
}

body.dark-mode .form-control:focus {
  border-color: #0d6efd; /* Highlight border in dark mode */
}

body.dark-mode .forgotpassword a {
  color: #bbb; /* Light gray color for links */
}

body.dark-mode .forgotpassword a:hover {
  color: #0d6efd; /* Highlight on hover */
}

body.dark-mode .login-button {
  background-color: #0d6efd;
  color: white;
  border-radius: 8px;
  padding: 13px;
  width: 75%;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  margin: 12px 0 20px;
}

body.dark-mode .login-button:hover {
  background-color: #0b5ed7;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(13, 110, 253, 0.2);
}

body.dark-mode .signup-prompt {
  color: #bbb; /* Light gray color for signup prompt */
}

body.dark-mode .signup-link {
  color: #0d6efd;
}

body.dark-mode .signup-link:hover {
  text-decoration: underline;
}

body.dark-mode .login-with-google-btn {
  background-color: #2a2a2a; /* Dark background for Google button */
  color: #f1f1f1; /* Light text for button */
  border: 1px solid #444;
}

body.dark-mode .login-with-google-btn:focus {
  background-color: #333;
}
</style>
