// src/pages/MealPlanner.js
import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { 
  Grid, 
  Card, 
  CardContent, 
  Typography, 
  Button, 
  CircularProgress,
  LinearProgress,
  Alert,
  Divider,
  Box
} from '@mui/material';
import MealItem from '../components/MealItem';
import DailyNutritionSummary from '../components/DailyNutritionSummary';
import { db, dbOperations } from '../db';
import { fetchMealPlan, updateMealPlan } from '../store/slices/mealPlanSlice';

const MealPlanner = () => {
  const dispatch = useDispatch();
  const { currentPlan, todaysPlan, status, error } = useSelector((state) => state.mealPlan);
  const [worker, setWorker] = useState(null);
  const [generating, setGenerating] = useState(false);
  const [progress, setProgress] = useState('');
  const [generationError, setGenerationError] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '' });
  const [nutritionGoals, setNutritionGoals] = useState({
    dailyCalories: 2000,
    protein: 150,
    carbs: 200,
    fat: 67
  });

  useEffect(() => {
    // Initialize worker and load nutrition goals
    const mealPlannerWorker = new Worker(
      new URL('../workers/mealPlannerWorker.js', import.meta.url),
      { type: 'module' }
    );

    mealPlannerWorker.onmessage = (e) => {
      const { type, payload } = e.data;
      
      switch (type) {
        case 'PROGRESS':
          setProgress(payload.status);
          break;
        
        case 'SUCCESS':
          setGenerating(false);
          // Save the generated meal plan
          dbOperations.saveMealPlanWithNutrition(payload)
            .then(() => {
              dispatch(fetchMealPlan());
            });
          break;
        
        case 'ERROR':
          setGenerating(false);
          setGenerationError(payload);
          break;
      }
    };

    setWorker(mealPlannerWorker);

    // Load user's nutrition goals
    dbOperations.getUserNutritionGoals(1)
      .then(goals => {
        if (goals) {
          setNutritionGoals(goals);
        }
      });

    // Load current meal plan
    dispatch(fetchMealPlan());

    // Cleanup
    return () => mealPlannerWorker.terminate();
  }, [dispatch]);

  const handleAddToGrocery = async (meal) => {
    try {
      // Get current shopping list or create new one
      const lists = await dbOperations.getShoppingList();
      const currentList = lists[0] || { items: [] };

      // Add meal ingredients to shopping list
      const newItems = meal.foods.map(food => ({
        id: Date.now() + Math.random(), // simple unique id
        name: food.name,
        quantity: food.servingSize,
        category: food.category,
        checked: false
      }));

      const updatedList = {
        ...currentList,
        items: [...currentList.items, ...newItems],
        updatedAt: new Date().toISOString()
      };

      await dbOperations.updateShoppingList(updatedList);
      setSnackbar({ 
        open: true, 
        message: 'Items added to shopping list' 
      });
    } catch (error) {
      console.error('Error adding to shopping list:', error);
      setSnackbar({ 
        open: true, 
        message: 'Error adding items to shopping list' 
      });
    }
  };

  const handleEdit = (meal) => {
    // For now, just log - we'll implement meal editing later
    console.log('Edit meal:', meal);
    setSnackbar({ 
      open: true, 
      message: 'Meal editing will be implemented soon' 
    });
  };

  const handleRemove = async (meal) => {
    try {
      const updatedPlan = {
        ...todaysPlan,
        meals: {
          ...todaysPlan.meals,
          [meal.type]: null
        }
      };
      await dbOperations.updateMealPlan(updatedPlan);
      dispatch(fetchMealPlanAsync());
      setSnackbar({ 
        open: true, 
        message: 'Meal removed from plan' 
      });
    } catch (error) {
      console.error('Error removing meal:', error);
      setSnackbar({ 
        open: true, 
        message: 'Error removing meal' 
      });
    }
  };

  const handleGenerateMealPlan = async () => {
    try {
      setGenerating(true);
      setGenerationError(null);
      
      const [foods, goals, preferences] = await Promise.all([
        dbOperations.getAllFoodsWithNutrition(),
        dbOperations.getUserNutritionGoals(1),
        dbOperations.getUserDietaryPreferences(1)
      ]);

      // Check if we have the necessary data
      if (!foods || foods.length === 0) {
        throw new Error('No foods available in the database');
      }

      if (!goals) {
        throw new Error('Nutrition goals not set');
      }

      worker.postMessage({
        type: 'GENERATE_MEAL_PLAN',
        payload: { 
          foods, 
          goals: goals || {
            // Default goals if none are set
            dailyCalories: 2000,
            protein: 150,
            carbs: 200,
            fat: 67
          }, 
          preferences: preferences || {
            restrictions: [],
            allergies: []
          }
        }
      });
    } catch (error) {
      setGenerating(false);
      setGenerationError(error.message);
      setSnackbar({
        open: true,
        message: `Error: ${error.message}`
      });
    }
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  return (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Card>
          <CardContent>
            <Typography variant="h5" gutterBottom>Meal Planner</Typography>
            
            <Button 
              variant="contained" 
              color="primary" 
              onClick={handleGenerateMealPlan}
              disabled={generating}
              sx={{ mb: 3 }}
            >
              {generating ? 'Generating...' : 'Generate New Meal Plan'}
            </Button>

            {generating && (
              <Box sx={{ mb: 3 }}>
                <LinearProgress />
                <Typography color="textSecondary" sx={{ mt: 1 }}>
                  {progress}
                </Typography>
              </Box>
            )}

            {generationError && (
              <Alert severity="error" sx={{ mb: 3 }}>
                Error generating meal plan: {generationError}
              </Alert>
            )}

            {todaysPlan?.meals && (
              <>
                {/* Daily Nutrition Summary */}
                <DailyNutritionSummary
                  nutritionTotals={todaysPlan.nutritionTotals}
                  goals={nutritionGoals}
                />

                <Divider sx={{ my: 3 }} />

                {/* Meals */}
                <Grid container spacing={3}>
                  {Object.entries(todaysPlan.meals).map(([mealType, meal]) => (
                    <Grid item xs={12} key={mealType}>
                      <MealItem
                        title={mealType.charAt(0).toUpperCase() + mealType.slice(1)}
                        ingredients={meal.foods}
                        nutritionalInfo={meal.nutritionTotals}
                        onAddToGrocery={() => handleAddToGrocery(meal)}
                        onEdit={() => handleEdit(meal)}
                        onRemove={() => handleRemove(meal)}
                      />
                    </Grid>
                  ))}
                </Grid>
              </>
            )}
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default MealPlanner;
