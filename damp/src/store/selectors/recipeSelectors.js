// src/store/selectors/recipeSelectors.js
import { createSelector } from '@reduxjs/toolkit';

// Basic selectors
export const selectRecipes = (state) => state.recipes.list;
export const selectRecipeStatus = (state) => state.recipes.status;
export const selectRecipeError = (state) => state.recipes.error;
export const selectCurrentRecipe = (state) => state.recipes.currentRecipe;

// Memoized selectors
export const selectRecipeById = createSelector(
  [selectRecipes, (state, recipeId) => recipeId],
  (recipes, recipeId) => recipes.find(recipe => recipe.id === recipeId)
);

export const selectRecipesByCategory = createSelector(
  [selectRecipes, (state, category) => category],
  (recipes, category) => 
    category ? recipes.filter(recipe => recipe.category === category) : recipes
);

export const selectRecipesByCuisine = createSelector(
  [selectRecipes, (state, cuisine) => cuisine],
  (recipes, cuisine) => 
    cuisine ? recipes.filter(recipe => recipe.cuisine === cuisine) : recipes
);

// For the recipe search functionality
export const selectRecipesBySearchTerm = createSelector(
  [selectRecipes, (state, searchTerm) => searchTerm?.toLowerCase()],
  (recipes, searchTerm) => {
    if (!searchTerm) return recipes;
    
    return recipes.filter(recipe => 
      recipe.title?.toLowerCase().includes(searchTerm) ||
      recipe.description?.toLowerCase().includes(searchTerm) ||
      recipe.tags?.some(tag => tag.toLowerCase().includes(searchTerm))
    );
  }
);

// For sorting recipes
export const selectSortedRecipes = createSelector(
  [selectRecipes, (state, { sortBy, direction = 'asc' }) => ({ sortBy, direction })],
  (recipes, { sortBy, direction }) => {
    if (!sortBy) return recipes;

    return [...recipes].sort((a, b) => {
      let comparison = 0;
      
      switch (sortBy) {
        case 'title':
          comparison = (a.title || '').localeCompare(b.title || '');
          break;
        case 'createdAt':
          comparison = new Date(a.createdAt) - new Date(b.createdAt);
          break;
        case 'prepTime':
          comparison = (a.prepTime || 0) - (b.prepTime || 0);
          break;
        default:
          return 0;
      }

      return direction === 'desc' ? -comparison : comparison;
    });
  }
);

// Combined selector for filtered and sorted recipes
export const selectFilteredAndSortedRecipes = createSelector(
  [
    selectRecipes,
    (state, { category, cuisine, searchTerm, sortBy, direction }) => 
      ({ category, cuisine, searchTerm, sortBy, direction })
  ],
  (recipes, { category, cuisine, searchTerm, sortBy, direction }) => {
    let filteredRecipes = [...recipes];

    // Apply filters
    if (category) {
      filteredRecipes = filteredRecipes.filter(recipe => recipe.category === category);
    }

    if (cuisine) {
      filteredRecipes = filteredRecipes.filter(recipe => recipe.cuisine === cuisine);
    }

    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filteredRecipes = filteredRecipes.filter(recipe =>
        recipe.title?.toLowerCase().includes(term) ||
        recipe.description?.toLowerCase().includes(term) ||
        recipe.tags?.some(tag => tag.toLowerCase().includes(term))
      );
    }

    // Apply sorting
    if (sortBy) {
      filteredRecipes.sort((a, b) => {
        let comparison = 0;
        
        switch (sortBy) {
          case 'title':
            comparison = (a.title || '').localeCompare(b.title || '');
            break;
          case 'createdAt':
            comparison = new Date(a.createdAt) - new Date(b.createdAt);
            break;
          case 'prepTime':
            comparison = (a.prepTime || 0) - (b.prepTime || 0);
            break;
          default:
            return 0;
        }

        return direction === 'desc' ? -comparison : comparison;
      });
    }

    return filteredRecipes;
  }
);
