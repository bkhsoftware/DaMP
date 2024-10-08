// src/pages/MealPlanner.js
import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Grid, Card, CardContent, Typography, Button, CircularProgress } from '@mui/material';
import { fetchMealPlanAsync } from '../store/slices/mealPlanSlice';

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

  return (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Card>
          <CardContent>
            <Typography variant="h5">Today's Plan</Typography>
            {todaysPlan && (
              <>
                <Typography>Breakfast: {todaysPlan.breakfast}</Typography>
                <Typography>Lunch: {todaysPlan.lunch}</Typography>
                <Typography>Dinner: {todaysPlan.dinner}</Typography>
              </>
            )}
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12}>
        <Card>
          <CardContent>
            <Typography variant="h5">Weekly Plan</Typography>
            {weeklyPlan && weeklyPlan.map((day, index) => (
              <Typography key={index}>{day.date}: {day.meals.join(', ')}</Typography>
            ))}
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default MealPlanner;
