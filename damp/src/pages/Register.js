// src/pages/Register.js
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
  FormHelperText,
  Divider
} from '@mui/material';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { registerAsync, clearError } from '../store/slices/authSlice';
import PasswordStrength from '../components/PasswordStrength';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [formErrors, setFormErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [showSnackbar, setShowSnackbar] = useState(false);
  
  // Refs for focus management
  const nameInputRef = useRef(null);
  const errorSummaryRef = useRef(null);
  
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isLoading, error, isAuthenticated } = useSelector((state) => state.auth);

  // Set initial focus on name field
  useEffect(() => {
    nameInputRef.current?.focus();
  }, []);

  // Handle error summary focus
  useEffect(() => {
    if (Object.keys(formErrors).length > 0) {
      errorSummaryRef.current?.focus();
    }
  }, [formErrors]);

  // Redirect after successful registration
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  // Field-level validation
  const validateField = (name, value, allValues = formData) => {
    switch (name) {
      case 'name':
        if (!value.trim()) {
          return 'Name is required';
        }
        if (value.length < 2) {
          return 'Name must be at least 2 characters long';
        }
        return '';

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
        if (!/(?=.*[a-z])/.test(value)) {
          return 'Password must contain at least one lowercase letter';
        }
        if (!/(?=.*[A-Z])/.test(value)) {
          return 'Password must contain at least one uppercase letter';
        }
        if (!/(?=.*\d)/.test(value)) {
          return 'Password must contain at least one number';
        }
        return '';

      case 'confirmPassword':
        if (!value) {
          return 'Please confirm your password';
        }
        if (value !== allValues.password) {
          return 'Passwords do not match';
        }
        return '';

      default:
        return '';
    }
  };

  // Form-level validation
  const validateForm = () => {
    const errors = {};
    Object.keys(formData).forEach(field => {
      const error = validateField(field, formData[field], formData);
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
    
    // Live validation for touched fields
    if (touched[name]) {
      const error = validateField(name, value, {
        ...formData,
        [name]: value
      });
      setFormErrors(prev => ({
        ...prev,
        [name]: error
      }));
    }

    // Special handling for password confirmation
    if (name === 'password' && touched.confirmPassword) {
      const confirmError = validateField(
        'confirmPassword',
        formData.confirmPassword,
        { ...formData, [name]: value }
      );
      setFormErrors(prev => ({
        ...prev,
        confirmPassword: confirmError
      }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched(prev => ({
      ...prev,
      [name]: true
    }));
    
    // Validate on blur
    const error = validateField(name, formData[name], formData);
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
      name: true,
      email: true,
      password: true,
      confirmPassword: true
    });

    // If no errors, proceed with registration
    if (Object.keys(errors).length === 0) {
      try {
        const { confirmPassword, ...registrationData } = formData;
        await dispatch(registerAsync(registrationData)).unwrap();
        setShowSnackbar(true);
      } catch (err) {
        errorSummaryRef.current?.focus();
      }
    } else {
      errorSummaryRef.current?.focus();
    }
  };

  const hasErrors = Object.keys(formErrors).length > 0;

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
            Create Account
          </Typography>

          {/* Error Summary */}
          {(hasErrors || error) && (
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
            aria-label="Registration form"
          >
            {/* Name field */}
            <FormControl 
              fullWidth 
              error={touched.name && !!formErrors.name}
              sx={{ mb: 2 }}
            >
              <FormLabel htmlFor="name">Full Name</FormLabel>
              <TextField
                id="name"
                name="name"
                inputRef={nameInputRef}
                value={formData.name}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.name && !!formErrors.name}
                helperText={touched.name && formErrors.name}
                disabled={isLoading}
                aria-required="true"
                aria-invalid={touched.name && !!formErrors.name}
                aria-describedby={formErrors.name ? 'name-error' : undefined}
                fullWidth
              />
              {formErrors.name && (
                <FormHelperText id="name-error" error>
                  {formErrors.name}
                </FormHelperText>
              )}
            </FormControl>

            {/* Email field */}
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

            {/* Password field */}
            <FormControl 
              fullWidth 
              error={touched.password && !!formErrors.password}
              sx={{ mb: 2 }}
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
                aria-describedby="password-requirements password-error"
                fullWidth
              />
              <PasswordStrength 
                password={formData.password}
                id="password-requirements"
              />
              {formErrors.password && (
                <FormHelperText id="password-error" error>
                  {formErrors.password}
                </FormHelperText>
              )}
            </FormControl>

            {/* Confirm Password field */}
            <FormControl 
              fullWidth 
              error={touched.confirmPassword && !!formErrors.confirmPassword}
              sx={{ mb: 3 }}
            >
              <FormLabel htmlFor="confirmPassword">Confirm Password</FormLabel>
              <TextField
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                value={formData.confirmPassword}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.confirmPassword && !!formErrors.confirmPassword}
                helperText={touched.confirmPassword && formErrors.confirmPassword}
                disabled={isLoading}
                aria-required="true"
                aria-invalid={touched.confirmPassword && !!formErrors.confirmPassword}
                aria-describedby={formErrors.confirmPassword ? 'confirm-password-error' : undefined}
                fullWidth
              />
              {formErrors.confirmPassword && (
                <FormHelperText id="confirm-password-error" error>
                  {formErrors.confirmPassword}
                </FormHelperText>
              )}
            </FormControl>

            <Button
              type="submit"
              fullWidth
              variant="contained"
              disabled={isLoading || (hasErrors && Object.keys(touched).length > 0)}
              aria-label={isLoading ? 'Creating account...' : 'Create account'}
            >
              {isLoading ? <CircularProgress size={24} /> : 'Create Account'}
            </Button>

            <Box sx={{ mt: 2, textAlign: 'center' }}>
              <Link 
                component={RouterLink} 
                to="/login"
                underline="hover"
              >
                Already have an account? Sign In
              </Link>
            </Box>
          </Box>
        </Paper>
      </Box>

      <Snackbar
        open={showSnackbar}
        autoHideDuration={6000}
        onClose={() => setShowSnackbar(false)}
        message="Account created successfully!"
        role="status"
      />
    </Container>
  );
};

export default Register;
