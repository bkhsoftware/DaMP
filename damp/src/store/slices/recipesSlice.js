// src/store/slices/recipesSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchRecipes, fetchRecipeById } from '../../services/api';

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
      });
  },
});

export default recipesSlice.reducer;
