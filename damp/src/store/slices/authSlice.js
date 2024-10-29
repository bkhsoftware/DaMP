// src/store/slices/authSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { authService } from '../../services/authApi';

// Load initial state from localStorage
const loadAuthState = () => {
  try {
    const authState = localStorage.getItem('authState');
    if (authState) {
      return JSON.parse(authState);
    }
  } catch (err) {
    console.error('Error loading auth state:', err);
  }
  return {
    isAuthenticated: false,
    user: null,
    token: null,
  };
};

const initialState = {
  ...loadAuthState(),
  isLoading: false,
  error: null,
};

// Simulated API calls (replace with real API calls later)
const simulateApiCall = async (data, endpoint) => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  // Simulate API response
  switch (endpoint) {
    case 'login':
      if (data.email === 'test@example.com' && data.password === 'password') {
        return {
          user: {
            id: '1',
            name: 'Test User',
            email: data.email,
          },
          token: 'dummy-jwt-token',
        };
      }
      throw new Error('Invalid credentials');

    case 'register':
      return {
        user: {
          id: '1',
          name: data.name,
          email: data.email,
        },
        token: 'dummy-jwt-token',
      };

    default:
      throw new Error('Invalid endpoint');
  }
};

// Async thunks
export const loginAsync = createAsyncThunk(
  'auth/login',
  async (credentials, { rejectWithValue }) => {
    try {
      const response = await authService.login(credentials);
      return response;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const registerAsync = createAsyncThunk(
  'auth/register',
  async (userData, { rejectWithValue }) => {
    try {
      const response = await authService.register(userData);
      return response;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const logoutAsync = createAsyncThunk(
  'auth/logout',
  async () => {
    authService.logout();
    return null;
  }
);

export const requestPasswordReset = createAsyncThunk(
  'auth/requestPasswordReset',
  async (email, { rejectWithValue }) => {
    try {
      const response = await authService.requestPasswordReset(email);
      return response;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const validateResetToken = createAsyncThunk(
  'auth/validateResetToken',
  async (token, { rejectWithValue }) => {
    try {
      const response = await authService.validateResetToken(token);
      return response;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const resetPassword = createAsyncThunk(
  'auth/resetPassword',
  async ({ token, password }, { rejectWithValue }) => {
    try {
      const response = await authService.resetPassword(token, password);
      return response;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    isAuthenticated: false,
    user: null,
    token: null,
    isLoading: false,
    error: null,
    passwordReset: {
      requested: false,
      tokenValid: false,
      success: false,
      error: null
    }
  },
  reducers: {
    clearError: (state) => {
      state.error = null;
      state.passwordReset.error = null;
    },
    clearPasswordResetState: (state) => {
      state.passwordReset = {
        requested: false,
        tokenValid: false,
        success: false,
        error: null
      };
    }
  },
  extraReducers: (builder) => {
    builder
      // Login cases
      .addCase(loginAsync.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = true;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.error = null;
      })
      .addCase(loginAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Register cases
      .addCase(registerAsync.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(registerAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = true;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.error = null;
      })
      .addCase(registerAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Logout cases
      .addCase(logoutAsync.fulfilled, (state) => {
        state.isAuthenticated = false;
        state.user = null;
        state.token = null;
        state.error = null;
      })
      // Password reset request
      .addCase(requestPasswordReset.pending, (state) => {
        state.isLoading = true;
        state.error = null;
        state.passwordReset.requested = false;
      })
      .addCase(requestPasswordReset.fulfilled, (state) => {
        state.isLoading = false;
        state.passwordReset.requested = true;
        state.passwordReset.error = null;
      })
      .addCase(requestPasswordReset.rejected, (state, action) => {
        state.isLoading = false;
        state.passwordReset.error = action.payload;
      })

      // Validate reset token
      .addCase(validateResetToken.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(validateResetToken.fulfilled, (state) => {
        state.isLoading = false;
        state.passwordReset.tokenValid = true;
      })
      .addCase(validateResetToken.rejected, (state, action) => {
        state.isLoading = false;
        state.passwordReset.tokenValid = false;
        state.passwordReset.error = action.payload;
      })

      // Reset password
      .addCase(resetPassword.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(resetPassword.fulfilled, (state) => {
        state.isLoading = false;
        state.passwordReset.success = true;
        state.passwordReset.error = null;
      })
      .addCase(resetPassword.rejected, (state, action) => {
        state.isLoading = false;
        state.passwordReset.error = action.payload;
      });
  },
});

export const { clearError } = authSlice.actions;
export default authSlice.reducer;
