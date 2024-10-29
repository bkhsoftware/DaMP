// src/components/DailyNutritionSummary.js
import React from 'react';
import { Card, CardContent, Typography, Box, LinearProgress, Grid } from '@mui/material';

const NutrientProgress = ({ label, current, target, unit }) => {
  const percentage = Math.min((current / target) * 100, 100);
  
  return (
    <Box sx={{ mb: 2 }}>
      <Typography variant="subtitle2" color="text.secondary">
        {label}
      </Typography>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
        <Box sx={{ flex: 1, mr: 1 }}>
          <LinearProgress 
            variant="determinate" 
            value={percentage} 
            color={percentage > 100 ? "error" : "primary"}
          />
        </Box>
        <Typography variant="body2" color="text.secondary">
          {Math.round(current)}/{target}{unit}
        </Typography>
      </Box>
    </Box>
  );
};

const DailyNutritionSummary = ({ nutritionTotals, goals }) => {
  return (
    <Card sx={{ mb: 3 }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>Daily Nutrition Summary</Typography>
        
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <NutrientProgress
              label="Calories"
              current={nutritionTotals.calories}
              target={goals.dailyCalories}
              unit="kcal"
            />
          </Grid>
          <Grid item xs={12}>
            <NutrientProgress
              label="Protein"
              current={nutritionTotals.protein}
              target={goals.protein}
              unit="g"
            />
          </Grid>
          <Grid item xs={12}>
            <NutrientProgress
              label="Carbs"
              current={nutritionTotals.carbs}
              target={goals.carbs}
              unit="g"
            />
          </Grid>
          <Grid item xs={12}>
            <NutrientProgress
              label="Fat"
              current={nutritionTotals.fat}
              target={goals.fat}
              unit="g"
            />
          </Grid>
        </Grid>

        {/* Recommendations based on current totals */}
        {nutritionTotals.calories < goals.dailyCalories * 0.8 && (
          <Typography variant="body2" color="warning.main" sx={{ mt: 2 }}>
            You're under your calorie goal. Consider adding more foods to meet your nutritional needs.
          </Typography>
        )}
        {nutritionTotals.calories > goals.dailyCalories * 1.1 && (
          <Typography variant="body2" color="error.main" sx={{ mt: 2 }}>
            You're over your calorie goal. Consider adjusting portion sizes or choosing lower-calorie alternatives.
          </Typography>
        )}
      </CardContent>
    </Card>
  );
};

export default DailyNutritionSummary;
