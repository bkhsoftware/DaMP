// src/pages/Login.js
import React, { useState, useEffect, useRef } from 'react';
import { 
  Container, 
  Paper, 
  Typography, 
  TextField, 
  Button, 
  Box, 
  Link, 
  Alert, 
  CircularProgress,
  Snackbar,
  FormControl,
  FormLabel,
  FormGroup,
  FormHelperText 
} from '@mui/material';
import { Link as RouterLink, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { loginAsync, clearError } from '../store/slices/authSlice';
import { testApiConfig } from '../utils/apiConfigTest';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [formErrors, setFormErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [showSnackbar, setShowSnackbar] = useState(false);
  
  // Ref for initial focus and error summary
  const emailInputRef = useRef(null);
  const errorSummaryRef = useRef(null);
  
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const { isLoading, error, isAuthenticated } = useSelector((state) => state.auth);

  // Set initial focus when component mounts
  useEffect(() => {
    emailInputRef.current?.focus();
  }, []);

  // Focus error summary when errors occur
  useEffect(() => {
    if (Object.keys(formErrors).length > 0) {
      errorSummaryRef.current?.focus();
    }
  }, [formErrors]);

  // Handle redirect after authentication
  useEffect(() => {
    if (isAuthenticated) {
      const { from } = location.state || { from: { pathname: '/' } };
      navigate(from);
    }
  }, [isAuthenticated, navigate, location]);

  // Validate a single field
  const validateField = (name, value) => {
    switch (name) {
      case 'email':
        if (!value) {
          return 'Email is required';
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          return 'Please enter a valid email address';
        }
        return '';
      case 'password':
        if (!value) {
          return 'Password is required';
        }
        if (value.length < 8) {
          return 'Password must be at least 8 characters long';
        }
        return '';
      default:
        return '';
    }
  };

  // Validate entire form
  const validateForm = () => {
    const errors = {};
    Object.keys(formData).forEach(field => {
      const error = validateField(field, formData[field]);
      if (error) {
        errors[field] = error;
      }
    });
    return errors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Validate field on change if touched
    if (touched[name]) {
      const error = validateField(name, value);
      setFormErrors(prev => ({
        ...prev,
        [name]: error
      }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched(prev => ({
      ...prev,
      [name]: true
    }));
    
    // Validate field on blur
    const error = validateField(name, formData[name]);
    setFormErrors(prev => ({
      ...prev,
      [name]: error
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate all fields
    const errors = validateForm();
    setFormErrors(errors);
    setTouched({
      email: true,
      password: true
    });

    // If no errors, proceed with login
    if (Object.keys(errors).length === 0) {
      try {
        await dispatch(loginAsync(formData)).unwrap();
        setShowSnackbar(true);
      } catch (err) {
        // Focus error summary when server error occurs
        errorSummaryRef.current?.focus();
      }
    } else {
      // Focus error summary when client validation fails
      errorSummaryRef.current?.focus();
    }
  };

  return (
    <Container maxWidth="sm">
      <Box sx={{ mt: 8, mb: 4 }}>
        <Paper sx={{ p: 4 }}>
          {/* Form title */}
          <Typography 
            variant="h1" 
            component="h1"
            sx={{ 
              fontSize: 'h4.fontSize',
              mb: 3,
              textAlign: 'center'
            }}
          >
            Sign in to DaMP
          </Typography>

          {/* Error Summary */}
          {(Object.keys(formErrors).length > 0 || error) && (
            <Alert 
              severity="error" 
              ref={errorSummaryRef}
              tabIndex={-1}
              sx={{ mb: 3 }}
              role="alert"
            >
              <Typography variant="h6">Please correct the following errors:</Typography>
              <ul>
                {Object.entries(formErrors).map(([field, error]) => (
                  <li key={field}>
                    <Link href={`#${field}`}>{error}</Link>
                  </li>
                ))}
                {error && <li>{error}</li>}
              </ul>
            </Alert>
          )}

          <Box 
            component="form" 
            onSubmit={handleSubmit}
            noValidate
            aria-label="Login form"
          >
            <FormControl 
              fullWidth 
              error={touched.email && !!formErrors.email}
              sx={{ mb: 2 }}
            >
              <FormLabel htmlFor="email">Email Address</FormLabel>
              <TextField
                id="email"
                name="email"
                type="email"
                inputRef={emailInputRef}
                value={formData.email}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.email && !!formErrors.email}
                helperText={touched.email && formErrors.email}
                disabled={isLoading}
                aria-required="true"
                aria-invalid={touched.email && !!formErrors.email}
                aria-describedby={formErrors.email ? 'email-error' : undefined}
                fullWidth
              />
              {formErrors.email && (
                <FormHelperText id="email-error" error>
                  {formErrors.email}
                </FormHelperText>
              )}
            </FormControl>

            <FormControl 
              fullWidth 
              error={touched.password && !!formErrors.password}
              sx={{ mb: 3 }}
            >
              <FormLabel htmlFor="password">Password</FormLabel>
              <TextField
                id="password"
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.password && !!formErrors.password}
                helperText={touched.password && formErrors.password}
                disabled={isLoading}
                aria-required="true"
                aria-invalid={touched.password && !!formErrors.password}
                aria-describedby={formErrors.password ? 'password-error' : undefined}
                fullWidth
              />
              {formErrors.password && (
                <FormHelperText id="password-error" error>
                  {formErrors.password}
                </FormHelperText>
              )}
            </FormControl>

            <Button
              type="submit"
              fullWidth
              variant="contained"
              disabled={isLoading || (Object.keys(formErrors).length > 0 && Object.keys(touched).length > 0)}
              aria-label={isLoading ? 'Signing in...' : 'Sign in'}
            >
              {isLoading ? <CircularProgress size={24} /> : 'Sign In'}
            </Button>

            <Box sx={{ mt: 2, textAlign: 'center' }}>
              <Link 
                component={RouterLink} 
                to="/register"
                underline="hover"
              >
                {"Don't have an account? Sign Up"}
              </Link>
            </Box>
          </Box>
        </Paper>
      </Box>

      <Snackbar
        open={showSnackbar}
        autoHideDuration={6000}
        onClose={() => setShowSnackbar(false)}
        message="Login successful"
        role="status"
      />
    </Container>
  );
};

export default Login;
