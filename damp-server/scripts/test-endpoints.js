// scripts/test-endpoints.js
const axios = require('axios');

async function testEndpoints() {
  const baseURL = 'http://localhost:3000';
  
  try {
    // Test login endpoint
    console.log('Testing /api/login endpoint...');
    const loginResponse = await axios.post(`${baseURL}/api/login`, {
      email: 'test@example.com',
      password: 'test123'
    });
    console.log('Login endpoint response:', loginResponse.data);
  } catch (error) {
    if (error.response) {
      console.error('Endpoint error:', {
        status: error.response.status,
        data: error.response.data,
        headers: error.response.headers
      });
    } else {
      console.error('Error:', error.message);
    }
  }
}

testEndpoints();
