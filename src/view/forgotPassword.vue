<template>
    <div class="forgot-wrapper">
      <div class="forgot-card">
        <div class="icon-container">
          <img src="../assets/icon.png" alt="Icon" class="icon" />
        </div>
        
        <h1>Reset Password</h1>
        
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

        
        <button @click="forgotPassword" class="login-button">Send email</button>
        
        <div class="signup-prompt">
          Sign In? <router-link to="/login" class="signup-link">Login</router-link>
        </div>
      </div>
    </div>
  </template>

<script>
import axios from 'axios';

export default {
  name: 'ForgotPasswordPage',
  data() {
    return {
      email: ''
    }
  },
  methods: {
    async forgotPassword() {
  if (!this.email) {
    alert('Please enter your email address');
    return;
  }
  
  try {
    const response = await axios.post('http://localhost:3000/forgotpassword', {
      email: this.email
    });

    alert('An email has been sent to your email address with instructions to reset your password.');
    this.email = ''; 
  } catch (error) {
    console.error('Error details:', error.response || error);
    alert('An error occurred while sending the email. Please try again later.');
  }
}

  }

}
</script>

<style scoped>
/* General Styles */
.forgot-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 0vh;
  background-color: white;
  margin: 0;
  padding: 0;
}

.forgot-card {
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

.forgot-password {
  text-align: right;
  margin-top: 5px;
}

.forgot-password a {
  color: #666;
  font-size: 14px;
  text-decoration: none;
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

/* Dark Mode Styles */
body.dark-mode .forgot-wrapper {
  background-color: #121212; /* Dark background for the page */
}

body.dark-mode .forgot-card {
  background-color: #1e1e1e; /* Dark background for the card */
  color: #f1f1f1; /* Light text color */
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.3); /* Darker shadow */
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

body.dark-mode .forgot-password a {
  color: #bbb; /* Light gray color for links */
}

body.dark-mode .forgot-password a:hover {
  color: #0d6efd; /* Highlight on hover */
}

body.dark-mode .login-button {
  background-color: #0d6efd;
  color: white;
  border-radius: 4px;
  padding: 12px;
  width: 100%;
  font-size: 16px;
  cursor: pointer;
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
</style>
