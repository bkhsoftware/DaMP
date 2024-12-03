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
  reducers: {
    addItem: (state, action) => {
      state.items.push(action.payload);
    },
    removeItem: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload);
    },
    toggleItem: (state, action) => {
      const item = state.items.find(item => item.id === action.payload);
      if (item) {
        item.checked = !item.checked;
      }
    },
    updateItem: (state, action) => {
      const index = state.items.findIndex(item => item.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = action.payload;
      }
    },
    removeCheckedItems: (state) => {
      state.items = state.items.filter(item => !item.checked);
    },
    updateFromMealPlan: (state, action) => {
      // Remove existing meal plan items
      const existingItems = state.items.filter(item => !item.fromMealPlan);
      // Add new meal plan items
      state.items = [...existingItems, ...action.payload];
    },
  },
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

export const { 
  addItem, 
  removeItem, 
  toggleItem, 
  updateItem, 
  removeCheckedItems,
  updateFromMealPlan
} = shoppingListSlice.actions;

export default shoppingListSlice.reducer;
