<template>
  <div class="login-wrapper">
    <div class="login-card">
      <div class="icon-container">
        <img src="../assets/icon.png" alt="Icon" class="icon" />
      </div>
      
      <h1>Welcome!</h1>
      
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
      
      <button @click="login" class="login-button">Log In</button>
      
      <div class="signup-prompt">
        Don't have an account? <router-link to="/signup" class="signup-link">Sign up</router-link>
      </div>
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
  border-radius: 12px;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.1);
  padding: 35px 40px;
  width: 100%;
  max-width: 550px;
  text-align: center;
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
  width: 100%;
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
</style>