// src/store/slices/userProfileSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchUserProfile, updateUserProfile } from '../../services/api';

export const fetchUserProfileAsync = createAsyncThunk(
  'userProfile/fetchUserProfile',
  async () => {
    const response = await fetchUserProfile();
    return response.data;
  }
);

export const updateUserProfileAsync = createAsyncThunk(
  'userProfile/updateUserProfile',
  async (profile) => {
    const response = await updateUserProfile(profile);
    return response.data;
  }
);

const userProfileSlice = createSlice({
  name: 'userProfile',
  initialState: {
    profile: null,
    status: 'idle',
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserProfileAsync.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchUserProfileAsync.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.profile = action.payload;
      })
      .addCase(fetchUserProfileAsync.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(updateUserProfileAsync.fulfilled, (state, action) => {
        state.profile = action.payload;
      });
  },
});

export default userProfileSlice.reducer;
