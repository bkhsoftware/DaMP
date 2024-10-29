// src/utils/apiConfigTest.js
import { authService } from '../services/authApi';

export const testApiConfig = () => {
  console.log('API Configuration:');
  console.log('Base URL:', process.env.REACT_APP_API_URL || 'http://localhost:3000/api');
  
  // Test auth endpoints
  const endpoints = {
    login: `${authService.authApi?.defaults?.baseURL}/login`,
    register: `${authService.authApi?.defaults?.baseURL}/register`,
  };
  
  console.log('Endpoints:', endpoints);
  
  // Log current auth state
  console.log('Current auth token:', localStorage.getItem('authToken'));
};
