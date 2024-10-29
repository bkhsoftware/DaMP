// src/store/slices/mealPlanSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { dbOperations } from '../../db';

export const fetchMealPlan = createAsyncThunk(
  'mealPlan/fetchMealPlan',
  async () => {
    const mealPlan = await dbOperations.getMealPlan();
    return mealPlan[0] || null;
  }
);

export const updateMealPlan = createAsyncThunk(
  'mealPlan/updateMealPlan',
  async (mealPlan) => {
    const updatedPlan = await dbOperations.updateMealPlan(mealPlan);
    return updatedPlan;
  }
);

const mealPlanSlice = createSlice({
  name: 'mealPlan',
  initialState: {
    currentPlan: null,
    status: 'idle',
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMealPlan.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchMealPlan.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.currentPlan = action.payload;
        state.error = null;
      })
      .addCase(fetchMealPlan.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(updateMealPlan.fulfilled, (state, action) => {
        state.currentPlan = action.payload;
        state.error = null;
      });
  }
});

export default mealPlanSlice.reducer;
