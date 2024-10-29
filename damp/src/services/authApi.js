// src/services/authApi.js
import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000/api';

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
      const response = await authApi.post('/login', credentials);
      if (response.data.token) {
        localStorage.setItem('authToken', response.data.token);
      }
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  },

  async register(userData) {
    try {
      const response = await authApi.post('/register', userData);
      if (response.data.token) {
        localStorage.setItem('authToken', response.data.token);
      }
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  },

  logout() {
    localStorage.removeItem('authToken');
    localStorage.removeItem('authState');
  },

  async requestPasswordReset(email) {
    try {
      const response = await authApi.post('/forgot-password', { email });
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  },

  async validateResetToken(token) {
    try {
      const response = await authApi.get(`/reset-password/${token}/validate`);
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  },

  async resetPassword(token, newPassword) {
    try {
      const response = await authApi.post(`/reset-password/${token}`, {
        password: newPassword
      });
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  },

  handleError(error) {
    if (error.response) {
      // Handle specific error cases
      switch (error.response.status) {
        case 404:
          return new Error('Email not found');
        case 400:
          return new Error(error.response.data.error || 'Invalid request');
        case 401:
          return new Error('Invalid or expired reset token');
        default:
          return new Error(error.response.data.error || 'An error occurred');
      }
    } else if (error.request) {
      return new Error('No response from server. Please try again.');
    }
    return new Error('Request failed. Please try again.');
  }
};
