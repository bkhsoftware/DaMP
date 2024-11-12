import React from 'react';
import { 
  Card, 
  CardContent, 
  Typography, 
  Box, 
  Grid, 
  LinearProgress, 
  Tooltip,
  CircularProgress,
  Divider,
  useTheme
} from '@mui/material';
import {
  TrendingUp,
  TrendingDown,
  Warning,
  CheckCircle
} from '@mui/icons-material';
import { NUTRIENT_GROUPS, MEAL_DISTRIBUTIONS } from '../constants/nutrition.js';

// Sample data structure for testing
const sampleNutritionGoals = {
  calories: 2000,
  protein: 150,
  carbs: 225,
  fat: 67,
  fiber: 28,
  sugar: 25,
  sodium: 2300,
  potassium: 3500,
  calcium: 1000,
  iron: 18,
  vitaminA: 900,
  vitaminC: 90,
  vitaminD: 20,
  vitaminB12: 2.4
};

const sampleMealPlan = {
  meals: {
    breakfast: {
      foods: [
        { name: "Oatmeal", servingSize: "1 cup" },
        { name: "Banana", servingSize: "1 medium" },
        { name: "Almonds", servingSize: "1 oz" }
      ],
      nutritionTotals: {
        calories: 450,
        protein: 15,
        carbs: 65,
        fat: 18,
        fiber: 8,
        sugar: 12,
        sodium: 10,
        potassium: 500,
        calcium: 200,
        iron: 4,
        vitaminA: 100,
        vitaminC: 10,
        vitaminD: 0,
        vitaminB12: 0
      },
      score: 85
    },
    lunch: {
      foods: [
        { name: "Chicken Breast", servingSize: "6 oz" },
        { name: "Brown Rice", servingSize: "1 cup" },
        { name: "Broccoli", servingSize: "1 cup" }
      ],
      nutritionTotals: {
        calories: 550,
        protein: 45,
        carbs: 55,
        fat: 12,
        fiber: 6,
        sugar: 3,
        sodium: 400,
        potassium: 800,
        calcium: 100,
        iron: 3,
        vitaminA: 300,
        vitaminC: 50,
        vitaminD: 0,
        vitaminB12: 0.5
      },
      score: 92
    },
    dinner: {
      foods: [
        { name: "Salmon", servingSize: "6 oz" },
        { name: "Sweet Potato", servingSize: "1 medium" },
        { name: "Spinach Salad", servingSize: "2 cups" }
      ],
      nutritionTotals: {
        calories: 600,
        protein: 42,
        carbs: 45,
        fat: 28,
        fiber: 8,
        sugar: 8,
        sodium: 400,
        potassium: 1200,
        calcium: 200,
        iron: 6,
        vitaminA: 400,
        vitaminC: 20,
        vitaminD: 15,
        vitaminB12: 1.5
      },
      score: 88
    },
    snacks: {
      foods: [
        { name: "Greek Yogurt", servingSize: "1 cup" },
        { name: "Blueberries", servingSize: "1/2 cup" }
      ],
      nutritionTotals: {
        calories: 200,
        protein: 18,
        carbs: 20,
        fat: 5,
        fiber: 2,
        sugar: 10,
        sodium: 60,
        potassium: 300,
        calcium: 200,
        iron: 1,
        vitaminA: 50,
        vitaminC: 10,
        vitaminD: 1,
        vitaminB12: 0.4
      },
      score: 78
    }
  }
};

// Helper to format nutrient values
const formatNutrientValue = (value, nutrient) => {
  switch (nutrient) {
    case 'calories':
      return `${Math.round(value)} kcal`;
    case 'sodium':
    case 'potassium':
      return `${Math.round(value)} mg`;
    case 'vitaminD':
      return `${value.toFixed(1)} mcg`;
    case 'vitaminB12':
      return `${value.toFixed(1)} mcg`;
    default:
      return `${Math.round(value)}g`;
  }
};

// Component for individual nutrient progress
const NutrientProgress = ({ label, current, target, unit, type = "standard" }) => {
  const theme = useTheme();
  const percentage = Math.min((current / target) * 100, 100);
  let color = "primary";
  let icon = null;

  // Determine color and icon based on percentage
  if (type === "limit") { // For nutrients like sugar and sodium
    if (percentage > 100) {
      color = "error";
      icon = <Warning color="error" fontSize="small" />;
    } else if (percentage > 90) {
      color = "warning";
      icon = <TrendingUp color="warning" fontSize="small" />;
    } else {
      icon = <CheckCircle color="success" fontSize="small" />;
    }
  } else {
    if (percentage < 50) {
      color = "warning";
      icon = <TrendingDown color="warning" fontSize="small" />;
    } else if (percentage > 90) {
      icon = <CheckCircle color="success" fontSize="small" />;
    }
  }

  return (
    <Box sx={{ mb: 2 }}>
      <Box display="flex" alignItems="center" justifyContent="space-between" mb={0.5}>
        <Typography variant="body2" color="text.secondary">
          {label}
        </Typography>
        <Box display="flex" alignItems="center" gap={1}>
          <Typography variant="body2" color="text.secondary">
            {formatNutrientValue(current, label)} / {formatNutrientValue(target, label)}
          </Typography>
          {icon}
        </Box>
      </Box>
      <LinearProgress 
        variant="determinate" 
        value={percentage} 
        color={color}
        sx={{ 
          height: 8, 
          borderRadius: 4,
          backgroundColor: theme.palette.grey[200]
        }}
      />
    </Box>
  );
};

// Component for meal score display
const MealScoreDisplay = ({ score }) => {
  const theme = useTheme();
  
  let color = theme.palette.error.main;
  if (score >= 90) color = theme.palette.success.main;
  else if (score >= 70) color = theme.palette.warning.main;

  return (
    <Box display="flex" alignItems="center" gap={2}>
      <Box position="relative" display="inline-flex">
        <CircularProgress
          variant="determinate"
          value={score}
          size={60}
          thickness={4}
          sx={{ color }}
        />
        <Box
          sx={{
            top: 0,
            left: 0,
            bottom: 0,
            right: 0,
            position: 'absolute',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Typography variant="body2" component="div" color="text.secondary">
            {`${Math.round(score)}%`}
          </Typography>
        </Box>
      </Box>
      <Box>
        <Typography variant="subtitle1">Meal Score</Typography>
        <Typography variant="body2" color="text.secondary">
          {score >= 90 ? 'Excellent' : score >= 70 ? 'Good' : 'Needs Improvement'}
        </Typography>
      </Box>
    </Box>
  );
};

// Main nutrition summary component
const NutritionSummary = ({ mealPlan = sampleMealPlan, goals = sampleNutritionGoals }) => {
  const dailyTotals = Object.values(mealPlan.meals).reduce((totals, meal) => {
    Object.entries(meal.nutritionTotals).forEach(([nutrient, value]) => {
      totals[nutrient] = (totals[nutrient] || 0) + value;
    });
    return totals;
  }, {});

  return (
    <Card>
      <CardContent>
        <Typography variant="h6" gutterBottom>Daily Nutrition Summary</Typography>
        
        {Object.entries(NUTRIENT_GROUPS).map(([groupKey, group]) => (
          <Box key={groupKey} sx={{ mb: 3 }}>
            <Typography variant="subtitle1" gutterBottom>
              {group.title}
            </Typography>
            {group.nutrients.map(nutrient => (
              <NutrientProgress
                key={nutrient}
                label={nutrient}
                current={dailyTotals[nutrient]}
                target={goals[nutrient]}
                type={nutrient === 'sugar' || nutrient === 'sodium' ? 'limit' : 'standard'}
              />
            ))}
            {groupKey !== Object.keys(NUTRIENT_GROUPS).slice(-1)[0] && (
              <Divider sx={{ my: 2 }} />
            )}
          </Box>
        ))}
      </CardContent>
    </Card>
  );
};

// Component for individual meal summary
const MealSummary = ({ meal, mealType, goals }) => {
  const theme = useTheme();
  
  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={2}>
          <Typography variant="h6" gutterBottom>
            {mealType.charAt(0).toUpperCase() + mealType.slice(1)}
          </Typography>
          <MealScoreDisplay score={meal.score} />
        </Box>

        <Typography variant="subtitle2" color="text.secondary" gutterBottom>
          Foods:
        </Typography>
        <Box mb={2}>
          {meal.foods.map((food, index) => (
            <Typography key={index} variant="body2">
              • {food.name} ({food.servingSize})
            </Typography>
          ))}
        </Box>

        <Divider sx={{ my: 2 }} />

        <Typography variant="subtitle2" color="text.secondary" gutterBottom>
          Nutrition:
        </Typography>
        {Object.entries(NUTRIENT_GROUPS).map(([groupKey, group]) => (
          <Box key={groupKey} sx={{ mb: 2 }}>
            {group.nutrients.map(nutrient => {
              const targetPercentage = nutrient === 'calories' ? 
                MEAL_DISTRIBUTIONS[mealType][nutrient] :
                MEAL_DISTRIBUTIONS[mealType].calories;
              return (
                <NutrientProgress
                  key={nutrient}
                  label={nutrient}
                  current={meal.nutritionTotals[nutrient]}
                  target={goals[nutrient] * targetPercentage}
                  type={nutrient === 'sugar' || nutrient === 'sodium' ? 'limit' : 'standard'}
                />
              );
            })}
          </Box>
        ))}
      </CardContent>
    </Card>
  );
};

// Export both summary components
export default function NutritionDisplay({ mealPlan = sampleMealPlan, goals = sampleNutritionGoals }) {
  return (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <NutritionSummary mealPlan={mealPlan} goals={goals} />
      </Grid>
      {Object.entries(mealPlan.meals).map(([mealType, meal]) => (
        <Grid item xs={12} md={6} key={mealType}>
          <MealSummary meal={meal} mealType={mealType} goals={goals} />
        </Grid>
      ))}
    </Grid>
  );
}

export { NutritionSummary, MealSummary, sampleMealPlan, sampleNutritionGoals };
