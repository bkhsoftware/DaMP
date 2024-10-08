// src/store/index.js
import { configureStore } from '@reduxjs/toolkit';
import recipesReducer from './slices/recipesSlice';
import mealPlanReducer from './slices/mealPlanSlice';
import shoppingListReducer from './slices/shoppingListSlice';
import userProfileReducer from './slices/userProfileSlice';

export const store = configureStore({
  reducer: {
    recipes: recipesReducer,
    mealPlan: mealPlanReducer,
    shoppingList: shoppingListReducer,
    userProfile: userProfileReducer,
  },
});
