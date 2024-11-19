// src/pages/Home.js
import React from 'react';
import { Grid, Card, CardContent, Typography, Button, Avatar, Box } from '@mui/material';
import { Link } from 'react-router-dom';
import { useTheme } from '@mui/material/styles';
import { useSelector } from 'react-redux';

const Home = () => {
  const theme = useTheme();
  const sections = theme.palette.sections;
  const { profile } = useSelector((state) => state.userProfile);

  return (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Card>
          <CardContent>
            <Box display="flex" alignItems="center" gap={2}>
              <Avatar 
                alt={profile?.fullName} 
                src={profile?.avatar} 
                sx={{ 
                  width: 56, 
                  height: 56,
                  border: `3px solid ${sections.profile.primary}`
                }}
              />
              <Typography variant="h5" gutterBottom>
                Welcome, {profile?.fullName || profile?.username || 'Guest'}!
              </Typography>
            </Box>
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={12}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={4}>
            <Button 
              component={Link} 
              to="/meal-planner" 
              variant="contained"
              fullWidth
              sx={{ 
                bgcolor: sections.mealPlanner.primary,
                '&:hover': { bgcolor: sections.mealPlanner.secondary }
              }}
            >
              Meal Planner
            </Button>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Button 
              component={Link} 
              to="/recipes"
              variant="contained"
              fullWidth
              sx={{ 
                bgcolor: sections.recipes.primary,
                '&:hover': { bgcolor: sections.recipes.secondary }
              }}
            >
              Recipe Search
            </Button>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Button 
              component={Link} 
              to="/shopping" 
              variant="contained"
              fullWidth
              sx={{ 
                bgcolor: sections.shoppingList.primary,
                '&:hover': { bgcolor: sections.shoppingList.secondary }
              }}
            >
              Shopping List
            </Button>
          </Grid>
        </Grid>
      </Grid>
      
      {/* Today's Recommendations Card */}
      <Grid item xs={12}>
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>Today's Recommendations</Typography>
            {/* Here we can use the MealItem component */}
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default Home;
