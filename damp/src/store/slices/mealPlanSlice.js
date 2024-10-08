// src/store/slices/mealPlanSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchMealPlan, updateMealPlan } from '../../services/api';

export const fetchMealPlanAsync = createAsyncThunk(
  'mealPlan/fetchMealPlan',
  async () => {
    const response = await fetchMealPlan();
    return response.data;
  }
);

export const updateMealPlanAsync = createAsyncThunk(
  'mealPlan/updateMealPlan',
  async (mealPlan) => {
    const response = await updateMealPlan(mealPlan);
    return response.data;
  }
);

const mealPlanSlice = createSlice({
  name: 'mealPlan',
  initialState: {
    plan: null,
    status: 'idle',
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMealPlanAsync.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchMealPlanAsync.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.plan = action.payload;
      })
      .addCase(fetchMealPlanAsync.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(updateMealPlanAsync.fulfilled, (state, action) => {
        state.plan = action.payload;
      });
  },
});

export default mealPlanSlice.reducer;
