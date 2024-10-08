// src/store/slices/shoppingListSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchShoppingList, updateShoppingList } from '../../services/api';

export const fetchShoppingListAsync = createAsyncThunk(
  'shoppingList/fetchShoppingList',
  async () => {
    const response = await fetchShoppingList();
    return response.data;
  }
);

export const updateShoppingListAsync = createAsyncThunk(
  'shoppingList/updateShoppingList',
  async (shoppingList) => {
    const response = await updateShoppingList(shoppingList);
    return response.data;
  }
);

const shoppingListSlice = createSlice({
  name: 'shoppingList',
  initialState: {
    items: [],
    status: 'idle',
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchShoppingListAsync.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchShoppingListAsync.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchShoppingListAsync.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(updateShoppingListAsync.fulfilled, (state, action) => {
        state.items = action.payload;
      });
  },
});

export default shoppingListSlice.reducer;
