// src/components/ProtectedRoute.js
import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Alert, Snackbar, Box, CircularProgress, Paper, Typography, Button } from '@mui/material';
import { Warning } from '@mui/icons-material';

const ProtectedRoute = ({ children }) => {
  const location = useLocation();
  const auth = useSelector((state) => state.auth) || { isAuthenticated: false, isLoading: false, error: null };
  const [showError, setShowError] = React.useState(false);

  React.useEffect(() => {
    if (auth.error) {
      setShowError(true);
    }
  }, [auth.error]);

  // List of routes that don't require authentication
  const publicRoutes = [
    '/about-feedback',
    '/privacy-policy',
    '/terms-of-service',
    '/login',
    '/register'
  ];

  // Check if route is public
  if (publicRoutes.includes(location.pathname)) {
    return children;
  }

  // Handle loading state
  if (auth.isLoading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="50vh"
      >
        <CircularProgress />
      </Box>
    );
  }

  // Handle error state
  if (auth.error) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="50vh"
      >
        <Paper sx={{ p: 3, maxWidth: 400, textAlign: 'center' }}>
          <Warning color="error" sx={{ fontSize: 48, mb: 2 }} />
          <Typography variant="h6" gutterBottom>
            Authentication Error
          </Typography>
          <Typography color="text.secondary" paragraph>
            {auth.error}
          </Typography>
          <Button
            variant="contained"
            onClick={() => window.location.reload()}
          >
            Try Again
          </Button>
        </Paper>
      </Box>
    );
  }

  // Handle authentication
  if (!auth.isAuthenticated) {
    return (
      <>
        <Navigate to="/login" state={{ from: location }} replace />
        <Snackbar
          open={showError}
          autoHideDuration={6000}
          onClose={() => setShowError(false)}
          anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
        >
          <Alert
            onClose={() => setShowError(false)}
            severity="warning"
            sx={{ width: '100%' }}
          >
            Please log in to access this page
          </Alert>
        </Snackbar>
      </>
    );
  }

  return children;
};

export default ProtectedRoute;
