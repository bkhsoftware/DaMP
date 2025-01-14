import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  Container,
  Grid, 
  Card, 
  CardContent, 
  Typography, 
  Button, 
  LinearProgress,
  Alert,
  Divider,
  Box,
  Paper,
  IconButton,
  Collapse,
  Tabs,
  Tab,
  Tooltip,
} from '@mui/material';
import { 
  RestartAlt, 
  CalendarToday, 
  ExpandMore, 
  ExpandLess,
  Restaurant,
  Assessment,
  ShoppingCart,
  Edit
} from '@mui/icons-material';
import NutritionDisplay from '../components/NutritionDisplay';
import MealPlannerSkeleton from '../components/MealPlannerSkeleton';
import { sampleNutritionGoals } from '../data/sampleNutritionData';
import { DEFAULT_NUTRITION_GOALS } from '../constants/nutrition';
import { fetchMealPlan, updateMealPlan } from '../store/slices/mealPlanSlice';
import { alpha, useTheme } from '@mui/material/styles';
import ShoppingList from './ShoppingList';
import {
  selectCurrentPlan,
  selectMealPlanStatus,
  selectMealPlanError,
  selectDailyNutritionTotals,
  selectNutritionProgress,
  selectMealPlanStats
} from '../store/selectors/mealPlanSelectors';

// Simple meal display component
const MealCard = ({ meal, title }) => {
  const [expanded, setExpanded] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const sectionColors = theme.palette.sections.mealPlanner;

  const handleEditMeal = () => {
    // TODO: Implement meal editing
    console.log('Edit meal:', meal);
  };

  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography variant="h6">{title}</Typography>
          <Box>
            <IconButton 
              size="small"
              onClick={handleEditMeal}
              sx={{
                color: sectionColors.primary,
                '&:hover': {
                  color: sectionColors.secondary,
                }
              }}
            >
              <Edit />
            </IconButton>
            <IconButton 
              size="small" 
              onClick={() => setExpanded(!expanded)}
              sx={{
                color: sectionColors.primary,
                '&:hover': {
                  color: sectionColors.secondary,
                }
              }}
            >
              {expanded ? <ExpandLess /> : <ExpandMore />}
            </IconButton>
          </Box>
        </Box>

        <Box sx={{ mt: 1 }}>
          {meal.foods.map((food, index) => (
            <Typography 
              key={index} 
              variant="body2" 
              color="text.secondary"
              sx={{ mb: 0.5 }}
            >
              • {food.name} ({food.servingSize})
            </Typography>
          ))}
        </Box>

        <Collapse in={expanded}>
          <Box sx={{ mt: 2 }}>
            <Divider sx={{ my: 1 }} />
            <Typography variant="subtitle2" gutterBottom>Quick Nutrition:</Typography>
            <Grid container spacing={2}>
              <Grid item xs={6} sm={3}>
                <Typography variant="caption" color="text.secondary">Calories</Typography>
                <Typography variant="body2">{meal.nutritionTotals.calories} kcal</Typography>
              </Grid>
              <Grid item xs={6} sm={3}>
                <Typography variant="caption" color="text.secondary">Protein</Typography>
                <Typography variant="body2">{meal.nutritionTotals.protein}g</Typography>
              </Grid>
              <Grid item xs={6} sm={3}>
                <Typography variant="caption" color="text.secondary">Carbs</Typography>
                <Typography variant="body2">{meal.nutritionTotals.carbs}g</Typography>
              </Grid>
              <Grid item xs={6} sm={3}>
                <Typography variant="caption" color="text.secondary">Fat</Typography>
                <Typography variant="body2">{meal.nutritionTotals.fat}g</Typography>
              </Grid>
            </Grid>
          </Box>
        </Collapse>
      </CardContent>
    </Card>
  );
};

const MealPlanner = () => {
  const currentPlan = useSelector(selectCurrentPlan);
  const status = useSelector(selectMealPlanStatus);
  const error = useSelector(selectMealPlanError);
  // Temporary: Use sample goals until we implement user preferences
  const [nutritionGoals, setNutritionGoals] = useState(sampleNutritionGoals);
  const nutritionTotals = useSelector(selectDailyNutritionTotals);
  const nutritionProgress = useSelector(state => 
    selectNutritionProgress(state, nutritionGoals)
  );
  const mealPlanStats = useSelector(selectMealPlanStats);

  const theme = useTheme();
  const sectionColors = theme.palette.sections.mealPlanner;

  const styles = {
    buttons: {
      contained: {
        backgroundColor: `${sectionColors.primary} !important`,
        color: '#fff',
        '&:hover': {
          backgroundColor: `${sectionColors.secondary} !important`,
        }
      },
      outlined: {
        color: sectionColors.primary,
        borderColor: sectionColors.primary,
        '&:hover': {
          color: sectionColors.secondary,
          borderColor: sectionColors.secondary,
          backgroundColor: 'transparent'
        }
      },
      text: {
        color: sectionColors.primary,
        '&:hover': {
          color: sectionColors.secondary,
          backgroundColor: 'transparent'
        }
      }
    },
    progress: {
      '& .MuiLinearProgress-bar': {
        backgroundColor: sectionColors.primary
      }
    },
    slider: {
      '& .MuiSlider-thumb': {
        color: sectionColors.primary,
      },
      '& .MuiSlider-track': {
        color: sectionColors.primary,
      },
      '& .MuiSlider-rail': {
        color: alpha(sectionColors.primary, 0.2),
      },
      '&:hover': {
        '& .MuiSlider-track': {
          color: sectionColors.secondary,
        },
        '& .MuiSlider-thumb': {
          color: sectionColors.secondary,
        }
      }
    },
    formControl: {
      '& .MuiOutlinedInput-root': {
        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
          borderColor: sectionColors.primary,
        }
      },
      '& .MuiInputLabel-root.Mui-focused': {
        color: sectionColors.primary,
      }
    },
    tabs: {
      '& .MuiTab-root': {
        color: theme.palette.text.secondary,
        '&.Mui-selected': {
          color: sectionColors.primary,
        },
        '&:hover': {
          color: sectionColors.secondary,
        }
      },
      '& .MuiTabs-indicator': {
        backgroundColor: sectionColors.primary,
      }
    },
  };

  const dispatch = useDispatch();
  const [worker, setWorker] = useState(null);
  const [generating, setGenerating] = useState(false);
  const [progress, setProgress] = useState('');
  const [generationError, setGenerationError] = useState(null);
  const [currentView, setCurrentView] = useState('meals');
  const [showNutrition, setShowNutrition] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const initializeWorker = () => {
    if (process.env.NODE_ENV === 'test') {
      // Return a mock worker
      return new Worker();  // This will use our mocked Worker
    }
    
    // Use a simple path for production/development
    return new Worker('/workers/mealPlannerWorker.js', { type: 'module' });
  };

  worker = initializeWorker();

  useEffect(() => {
    // Set up worker message handler
    worker.onmessage = (e) => {
      const { type, payload } = e.data;
      
      switch (type) {
        case 'PROGRESS':
          setProgress(payload.status);
          break;
        
        case 'SUCCESS':
          setGenerating(false);
          dispatch(updateMealPlan(payload));
          break;
        
        case 'ERROR':
          setGenerating(false);
          setGenerationError(payload);
          break;
      }
    };

    // Load current meal plan
    dispatch(fetchMealPlan());

    // Cleanup
    return () => worker.terminate();
  }, [dispatch]);

  const handleGenerateMealPlan = async () => {
    try {
      setGenerating(true);
      setGenerationError(null);
      
      // TODO: Replace with actual food database
      const sampleFoods = [
        // Breakfast foods
        {
          name: "Oatmeal",
          servingSize: "1 cup",
          standardServingSize: "1 cup",
          categories: ["breakfast", "grains"],
          nutrition: {
            calories: 307,
            protein: 10,
            carbs: 55,
            fat: 5,
            fiber: 8,
            sugar: 1,
            sodium: 5,
            potassium: 300,
            calcium: 54,
            iron: 3,
            vitaminA: 0,
            vitaminC: 0,
            vitaminD: 0,
            vitaminB12: 0
          }
        },
        // Add more sample foods here...
      ];

      // TODO: Get user preferences from profile
      const preferences = {
        restrictions: [],
        minimumScore: 70
      };

      worker.postMessage({
        type: 'GENERATE_MEAL_PLAN',
        payload: { 
          foods: sampleFoods,
          goals: nutritionGoals,
          preferences
        }
      });
    } catch (error) {
      setGenerating(false);
      setGenerationError(error.message);
    }
  };

  if (status === 'loading' && !currentPlan) {
    return <MealPlannerSkeleton />;
  }

  return (
    <Container maxWidth="lg">
      <Box mb={4}>
        <Paper sx={{ p: 3, mb: 3 }}>
          <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
            <Box>
              <Typography variant="h4" gutterBottom>Meal Planner</Typography>
              <Typography variant="body1" color="text.secondary">
                Generate and manage your personalized meal plans
              </Typography>
            </Box>
            <Box>
              <Button
                variant="contained"
                onClick={handleGenerateMealPlan}
                disabled={generating}
                startIcon={<RestartAlt />}
                sx={{ ...styles.buttons.contained, mr: 2 }}
              >
                {generating ? 'Generating...' : 'Generate New Plan'}
              </Button>
              <Button
                variant="outlined"
                startIcon={<CalendarToday />}
                sx={styles.buttons.outlined}
              >
                View Calendar
              </Button>
            </Box>
          </Box>

          {generating && (
            <Box sx={{ mb: 3 }}>
              <LinearProgress sx={styles.progress} />
              <Typography color="text.secondary" sx={{ mt: 1 }}>
                {progress}
              </Typography>
            </Box>
          )}

          {(generationError || error) && (
            <Alert severity="error" sx={{ mb: 3 }}>
              {generationError || error}
            </Alert>
          )}
        </Paper>

        {currentPlan ? (
          <>
            <Paper sx={{ mb: 3 }}>
              <Tabs
                value={currentView}
                onChange={(e, newValue) => setCurrentView(newValue)}
                sx={styles.tabs}
              >
                <Tab 
                  icon={<Restaurant />} 
                  label="Meals" 
                  value="meals"
                />
                <Tab 
                  icon={<Assessment />} 
                  label="Nutrition" 
                  value="nutrition"
                />
                <Tab 
                  icon={<ShoppingCart />} 
                  label="Shopping List" 
                  value="shopping"
                />
              </Tabs>
            </Paper>

            {currentView === 'meals' && (
              <Box>
                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <MealCard 
                      meal={currentPlan.meals.breakfast} 
                      title="Breakfast" 
                    />
                    <MealCard 
                      meal={currentPlan.meals.lunch} 
                      title="Lunch" 
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <MealCard 
                      meal={currentPlan.meals.dinner} 
                      title="Dinner" 
                    />
                    <MealCard 
                      meal={currentPlan.meals.snacks} 
                      title="Snacks" 
                    />
                  </Grid>
                </Grid>
              </Box>
            )}

            {currentView === 'nutrition' && (
              <NutritionDisplay 
                mealPlan={currentPlan} 
                goals={DEFAULT_NUTRITION_GOALS}
              />
            )}

            {currentView === 'shopping' && (
              <Paper sx={{ p: 3 }}>
                <Typography variant="h6">Shopping List</Typography>
                 {currentView === 'shopping' && (
                    <ShoppingList mealPlan={currentPlan} embedded={true} />
                  )}
              </Paper>
            )}
          </>
        ) : (
          <Paper sx={{ p: 3, textAlign: 'center' }}>
            <Typography variant="h6" gutterBottom>
              No Meal Plan Generated
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Click the "Generate New Plan" button to create your personalized meal plan.
            </Typography>
          </Paper>
        )}
      </Box>
    </Container>
  );
};

export default MealPlanner;
