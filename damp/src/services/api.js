// src/services/api.js
import { dbOperations } from '../db';

// Replace HTTP requests with IndexedDB operations
export const fetchRecipes = async () => {
  const data = await dbOperations.getAllRecipes();
  return { data };
};

export const fetchRecipeById = async (id) => {
  const data = await dbOperations.getRecipeById(id);
  return { data };
};

export const createRecipe = async (recipeData) => {
  try {
    await dbOperations.addRecipe(recipeData);
    return { data: recipeData };
  } catch (error) {
    console.error('Error creating recipe:', error);
    throw error;
  }
};

export const updateRecipe = async (id, recipeData) => {
  try {
    const updatedRecipe = { ...recipeData, id };
    await dbOperations.updateRecipe(updatedRecipe);
    return { data: updatedRecipe };
  } catch (error) {
    console.error('Error updating recipe:', error);
    throw error;
  }
};

export const fetchMealPlan = async () => {
  const data = await dbOperations.getMealPlan();
  return { data: data[0] }; // Return first meal plan for now
};

export const updateMealPlan = async (mealPlan) => {
  const data = await dbOperations.updateMealPlan(mealPlan);
  return { data };
};

export const fetchUserProfile = async () => {
  const data = await dbOperations.getUserProfile(1); // Default user ID
  return { data };
};

export const updateUserProfile = async (profile) => {
  const data = await dbOperations.updateUserProfile(profile);
  return { data };
};

export const fetchShoppingList = async () => {
  const data = await dbOperations.getShoppingList();
  const shoppingList = data[0] || { items: [] };
  return { data: shoppingList.items };
};

export const updateShoppingList = async (items) => {
  const shoppingList = {
    id: 1,
    items: items,
    updatedAt: new Date().toISOString()
  };
  const data = await dbOperations.updateShoppingList(shoppingList);
  return { data: data.items };
};

