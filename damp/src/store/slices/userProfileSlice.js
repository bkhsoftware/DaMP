// src/store/slices/userProfileSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { dbOperations } from '../../db';

export const fetchUserProfileAsync = createAsyncThunk(
  'userProfile/fetchUserProfile',
  async (userId = 1) => {
    const response = await dbOperations.userProfile.getProfile(userId);
    if (!response.success) {
      throw new Error(response.error || 'Failed to fetch profile');
    }
    return response.data;  // Data should already be serialized from dbOperations
  }
);

export const updateUserProfileAsync = createAsyncThunk(
  'userProfile/updateUserProfile',
  async (profileData) => {
    const response = await dbOperations.userProfile.updateProfile(profileData);
    if (!response.success) {
      throw new Error(response.error || 'Failed to update profile');
    }
    return response.data;  // Data should already be serialized from dbOperations
  }
);

const userProfileSlice = createSlice({
  name: 'userProfile',
  initialState: {
    profile: null,
    status: 'idle',
    error: null,
    lastUpdated: null
  },
  reducers: {
    clearError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserProfileAsync.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchUserProfileAsync.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.profile = action.payload;
        state.error = null;
        state.lastUpdated = new Date().toISOString();
      })
      .addCase(fetchUserProfileAsync.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(updateUserProfileAsync.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(updateUserProfileAsync.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.profile = action.payload;
        state.error = null;
        state.lastUpdated = new Date().toISOString();
      })
      .addCase(updateUserProfileAsync.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  }
});

export const { clearError } = userProfileSlice.actions;
export default userProfileSlice.reducer;
