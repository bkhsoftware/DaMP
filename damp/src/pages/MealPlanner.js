// src/pages/MealPlanner.js
import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Grid, Card, CardContent, Typography, Button, CircularProgress } from '@mui/material';
import { fetchMealPlanAsync } from '../store/slices/mealPlanSlice';
import MealItem from '../components/MealItem';

const MealPlanner = () => {
  const dispatch = useDispatch();
  const { todaysPlan, weeklyPlan, status, error } = useSelector((state) => state.mealPlan);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchMealPlanAsync());
    }
  }, [status, dispatch]);

  if (status === 'loading') {
    return <CircularProgress />;
  }

  if (status === 'failed') {
    return <Typography color="error">Error: {error}</Typography>;
  }

  const handleAddToGrocery = (meal) => {
    // Implement add to grocery functionality
    console.log('Add to grocery:', meal);
  };

  const handleEdit = (meal) => {
    // Implement edit functionality
    console.log('Edit meal:', meal);
  };

  const handleRemove = (meal) => {
    // Implement remove functionality
    console.log('Remove meal:', meal);
  };

  return (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Card>
          <CardContent>
            <Typography variant="h5" gutterBottom>Today's Plan</Typography>
            {todaysPlan && (
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <MealItem
                    title="Breakfast"
                    ingredients={todaysPlan.breakfast.ingredients || []}
                    nutritionalInfo={todaysPlan.breakfast.nutritionalInfo || {}}
                    onAddToGrocery={() => handleAddToGrocery(todaysPlan.breakfast)}
                    onEdit={() => handleEdit(todaysPlan.breakfast)}
                    onRemove={() => handleRemove(todaysPlan.breakfast)}
                  />
                </Grid>
                {/* Repeat for lunch and dinner */}
              </Grid>
            )}
          </CardContent>
        </Card>
      </Grid>
      {/* Weekly plan section */}
    </Grid>
  );
};

export default MealPlanner;
