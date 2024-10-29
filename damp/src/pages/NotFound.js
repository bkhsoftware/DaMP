// src/pages/NotFound.js
import React from 'react';
import { Box, Typography, Button, Container, Paper, useTheme } from '@mui/material';
import { SentimentVeryDissatisfied, Home, RestaurantMenu, Search } from '@mui/icons-material';
import { Link, useLocation } from 'react-router-dom';

const NotFound = () => {
  const theme = useTheme();
  const location = useLocation();

  // Suggested pages based on the attempted URL
  const getSuggestedPages = (path) => {
    const suggestions = [
      {
        title: 'Home',
        path: '/',
        icon: <Home />,
        description: 'Return to the dashboard'
      },
      {
        title: 'Meal Planner',
        path: '/meal-planner',
        icon: <RestaurantMenu />,
        description: 'Plan your meals'
      },
      {
        title: 'Recipe Search',
        path: '/recipes',
        icon: <Search />,
        description: 'Browse recipes'
      }
    ];

    // You could add logic here to customize suggestions based on the attempted path
    if (path.includes('recipe')) {
      return suggestions.filter(page => page.path === '/recipes' || page.path === '/');
    }

    return suggestions;
  };

  const suggestedPages = getSuggestedPages(location.pathname);

  return (
    <Container maxWidth="md">
      <Paper 
        elevation={3} 
        sx={{ 
          p: 4,
          textAlign: 'center',
          borderRadius: 2,
          bgcolor: 'background.paper'
        }}
      >
        <SentimentVeryDissatisfied 
          sx={{ 
            fontSize: 100,
            color: 'text.secondary',
            mb: 2
          }}
        />
        
        <Typography variant="h2" component="h1" gutterBottom>
          404
        </Typography>
        
        <Typography variant="h5" gutterBottom>
          Page Not Found
        </Typography>
        
        <Typography 
          variant="body1" 
          color="text.secondary"
          sx={{ mb: 4 }}
        >
          The page you're looking for doesn't exist or has been moved.
        </Typography>

        <Box 
          sx={{ 
            display: 'flex',
            flexDirection: 'column',
            gap: 2,
            maxWidth: 400,
            mx: 'auto',
            mb: 4
          }}
        >
          {suggestedPages.map((page) => (
            <Button
              key={page.path}
              component={Link}
              to={page.path}
              variant="outlined"
              startIcon={page.icon}
              sx={{
                justifyContent: 'flex-start',
                py: 1.5,
                px: 2,
                textAlign: 'left'
              }}
            >
              <Box>
                <Typography variant="subtitle1">
                  {page.title}
                </Typography>
                <Typography 
                  variant="body2" 
                  color="text.secondary"
                  sx={{ display: 'block' }}
                >
                  {page.description}
                </Typography>
              </Box>
            </Button>
          ))}
        </Box>

        <Typography 
          variant="body2" 
          color="text.secondary"
          sx={{ mt: 4 }}
        >
          If you believe this is an error, please{' '}
          <Link 
            to="/about-feedback"
            style={{ 
              color: theme.palette.primary.main,
              textDecoration: 'none'
            }}
          >
            contact support
          </Link>
          .
        </Typography>
      </Paper>
    </Container>
  );
};

export default NotFound;
