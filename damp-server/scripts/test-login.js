// scripts/test-login.js
const axios = require('axios');
require('dotenv').config();

async function testLogin() {
  try {
    console.log('Testing login with test user...');
    const response = await axios.post('http://localhost:3000/api/login', {
      email: 'test@example.com',
      password: 'test123'
    });
    
    console.log('Login successful!');
    console.log('Response:', response.data);
  } catch (error) {
    console.error('Login failed!');
    if (error.response) {
      console.error('Error response:', error.response.data);
      console.error('Status code:', error.response.status);
    } else {
      console.error('Error:', error.message);
    }
  }
}

testLogin();
