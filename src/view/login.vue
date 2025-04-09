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
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.1);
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


.login-with-google-btn {
  transition: background-color .3s, box-shadow .3s;
    
  padding: 12px 16px 12px 42px;
  border: none;
  border-radius: 3px;
  box-shadow: 0 -1px 0 rgba(0, 0, 0, .04), 0 1px 1px rgba(0, 0, 0, .25);
  
  color: #757575;
  font-size: 14px;
  font-weight: 500;
  font-family: -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Oxygen,Ubuntu,Cantarell,"Fira Sans","Droid Sans","Helvetica Neue",sans-serif;
  
  background-image: url(data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTgiIGhlaWdodD0iMTgiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGcgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIj48cGF0aCBkPSJNMTcuNiA5LjJsLS4xLTEuOEg5djMuNGg0LjhDMTMuNiAxMiAxMyAxMyAxMiAxMy42djIuMmgzYTguOCA4LjggMCAwIDAgMi42LTYuNnoiIGZpbGw9IiM0Mjg1RjQiIGZpbGwtcnVsZT0ibm9uemVybyIvPjxwYXRoIGQ9Ik05IDE4YzIuNCAwIDQuNS0uOCA2LTIuMmwtMy0yLjJhNS40IDUuNCAwIDAgMS04LTIuOUgxVjEzYTkgOSAwIDAgMCA4IDV6IiBmaWxsPSIjMzRBODUzIiBmaWxsLXJ1bGU9Im5vbnplcm8iLz48cGF0aCBkPSJNNCAxMC43YTUuNCA1LjQgMCAwIDEgMC0zLjRWNUgxYTkgOSAwIDAgMCAwIDhsMy0yLjN6IiBmaWxsPSIjRkJCQzA1IiBmaWxsLXJ1bGU9Im5vbnplcm8iLz48cGF0aCBkPSJNOSAzLjZjMS4zIDAgMi41LjQgMy40IDEuM0wxNSAyLjNBOSA5IDAgMCAwIDEgNWwzIDIuNGE1LjQgNS40IDAgMCAxIDUtMy43eiIgZmlsbD0iI0VBNDMzNSIgZmlsbC1ydWxlPSJub256ZXJvIi8+PHBhdGggZD0iTTAgMGgxOHYxOEgweiIvPjwvZz48L3N2Zz4=);
  background-color: white;
  background-repeat: no-repeat;
  background-position: 12px 11px;
  
  &:hover {
    box-shadow: 0 -1px 0 rgba(0, 0, 0, .04), 0 2px 4px rgba(0, 0, 0, .25);
  }
  
  &:active {
    background-color: #eeeeee;
  }
  
  &:focus {
    outline: none;
    box-shadow: 
      0 -1px 0 rgba(0, 0, 0, .04),
      0 2px 4px rgba(0, 0, 0, .25),
      0 0 0 3px #c8dafc;
  }
  
  &:disabled {
    filter: grayscale(100%);
    background-color: #ebebeb;
    box-shadow: 0 -1px 0 rgba(0, 0, 0, .04), 0 1px 1px rgba(0, 0, 0, .25);
    cursor: not-allowed;
  }
}

</style>