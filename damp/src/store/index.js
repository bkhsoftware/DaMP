// src/store/index.js
import { configureStore } from '@reduxjs/toolkit';
import recipesReducer from './slices/recipesSlice';
import mealPlanReducer from './slices/mealPlanSlice';
import shoppingListReducer from './slices/shoppingListSlice';
import userProfileReducer from './slices/userProfileSlice';
import authReducer from './slices/authSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    recipes: recipesReducer,
    mealPlan: mealPlanReducer,
    shoppingList: shoppingListReducer,
    userProfile: userProfileReducer,
  },
});
