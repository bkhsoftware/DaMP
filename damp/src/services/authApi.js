// src/services/authApi.js
import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000';

// Create axios instance with base configuration
const authApi = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests if it exists
authApi.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authService = {
  async login(credentials) {
    try {
      const response = await authApi.post('/api/login', credentials); // Fixed endpoint
      if (response.data.token) {
        localStorage.setItem('authToken', response.data.token);
      }
      return response.data;
    } catch (error) {
      console.log('Login error:', error.response || error);
      throw this.handleError(error);
    }
  },

  async register(userData) {
    try {
      const response = await authApi.post('/api/register', userData); // Fixed endpoint
      if (response.data.token) {
        localStorage.setItem('authToken', response.data.token);
      }
      return response.data;
    } catch (error) {
      console.log('Registration error:', error.response || error);
      throw this.handleError(error);
    }
  },

  logout() {
    localStorage.removeItem('authToken');
    localStorage.removeItem('authState');
  },

  async requestPasswordReset(email) {
    try {
      const response = await authApi.post('/api/forgot-password', { email }); // Fixed endpoint
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  },

  async validateResetToken(token) {
    try {
      const response = await authApi.get(`/api/reset-password/${token}/validate`); // Fixed endpoint
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  },

  async resetPassword(token, newPassword) {
    try {
      const response = await authApi.post(`/api/reset-password/${token}`, { // Fixed endpoint
        password: newPassword
      });
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  },

  handleError(error) {
    if (error.response) {
      console.log('Error response:', error.response);
      
      switch (error.response.status) {
        case 404:
          return new Error('Email not found');
        case 400:
          return new Error(error.response.data.error || 'Invalid credentials');
        case 401:
          return new Error('Invalid or expired token');
        case 500:
          return new Error('Server error. Please try again later.');
        default:
          return new Error(error.response.data.error || 'An error occurred');
      }
    } else if (error.request) {
      console.log('No response received:', error.request);
      return new Error('No response from server. Please try again.');
    }
    console.log('Error:', error.message);
    return new Error('Request failed. Please try again.');
  }
};
