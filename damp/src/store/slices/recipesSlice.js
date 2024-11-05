// src/store/slices/recipesSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchRecipes, fetchRecipeById, createRecipe, updateRecipe } from '../../services/api';

export const fetchRecipesAsync = createAsyncThunk(
  'recipes/fetchRecipes',
  async () => {
    const response = await fetchRecipes();
    return response.data;
  }
);

export const fetchRecipeByIdAsync = createAsyncThunk(
  'recipes/fetchRecipeById',
  async (id) => {
    const response = await fetchRecipeById(id);
    return response.data;
  }
);

export const createRecipeAsync = createAsyncThunk(
  'recipes/createRecipe',
  async (recipeData) => {
    const response = await createRecipe(recipeData);
    return response.data;
  }
);

export const updateRecipeAsync = createAsyncThunk(
  'recipes/updateRecipe',
  async ({ id, ...recipeData }) => {
    const response = await updateRecipe(id, recipeData);
    return response.data;
  }
);

const recipesSlice = createSlice({
  name: 'recipes',
  initialState: {
    list: [],
    currentRecipe: null,
    status: 'idle',
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchRecipesAsync.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchRecipesAsync.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.list = action.payload;
      })
      .addCase(fetchRecipesAsync.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(fetchRecipeByIdAsync.fulfilled, (state, action) => {
        state.currentRecipe = action.payload;
      })
      .addCase(createRecipeAsync.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(createRecipeAsync.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.list.push(action.payload);
      })
      .addCase(createRecipeAsync.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(updateRecipeAsync.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(updateRecipeAsync.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.list = state.list.map(recipe =>
          recipe.id === action.payload.id ? action.payload : recipe
        );
        state.currentRecipe = action.payload;
      })
      .addCase(updateRecipeAsync.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export default recipesSlice.reducer;
