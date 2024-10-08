// src/services/api.js
import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL;

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const fetchRecipes = () => api.get('/recipes');
export const fetchRecipeById = (id) => api.get(`/recipes/${id}`);
export const fetchMealPlan = () => api.get('/meal-plan');
export const fetchShoppingList = () => api.get('/shopping-list');
export const fetchUserProfile = () => api.get('/user-profile');

export const updateMealPlan = (mealPlan) => api.put('/meal-plan', mealPlan);
export const updateShoppingList = (shoppingList) => api.put('/shopping-list', shoppingList);
export const updateUserProfile = (profile) => api.put('/user-profile', profile);

export default api;
