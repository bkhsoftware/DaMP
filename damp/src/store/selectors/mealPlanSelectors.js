// src/store/selectors/mealPlanSelectors.js
import { createSelector } from '@reduxjs/toolkit';
import { NUTRIENT_GROUPS } from '../../constants/nutrition';

// Basic selectors
export const selectMealPlanState = (state) => state.mealPlan;
export const selectCurrentPlan = (state) => state.mealPlan.currentPlan;
export const selectMealPlanStatus = (state) => state.mealPlan.status;
export const selectMealPlanError = (state) => state.mealPlan.error;

// Select a specific meal from the current plan
export const selectMeal = createSelector(
  [selectCurrentPlan, (state, mealType) => mealType],
  (plan, mealType) => plan?.meals?.[mealType] || null
);

// Select all meals for the current plan
export const selectAllMeals = createSelector(
  [selectCurrentPlan],
  (plan) => plan?.meals || {}
);

// Select total daily nutrition
export const selectDailyNutritionTotals = createSelector(
  [selectCurrentPlan],
  (plan) => {
    if (!plan?.meals) return null;

    // Initialize totals with all nutrients from constant
    const totals = {};
    Object.values(NUTRIENT_GROUPS).forEach(group => {
      group.nutrients.forEach(nutrient => {
        totals[nutrient] = 0;
      });
    });

    // Sum up nutrients from all meals
    Object.values(plan.meals).forEach(meal => {
      if (meal?.nutritionTotals) {
        Object.entries(meal.nutritionTotals).forEach(([nutrient, value]) => {
          totals[nutrient] = (totals[nutrient] || 0) + value;
        });
      }
    });

    return totals;
  }
);

// Select nutrition progress (compared to goals)
export const selectNutritionProgress = createSelector(
  [selectDailyNutritionTotals, (state, goals) => goals],
  (totals, goals) => {
    if (!totals || !goals) return null;

    const progress = {};
    Object.keys(totals).forEach(nutrient => {
      if (goals[nutrient]) {
        progress[nutrient] = {
          current: totals[nutrient],
          target: goals[nutrient],
          percentage: (totals[nutrient] / goals[nutrient]) * 100
        };
      }
    });

    return progress;
  }
);

// Select meals by time range
export const selectMealsByTimeRange = createSelector(
  [selectCurrentPlan, (state, { startTime, endTime }) => ({ startTime, endTime })],
  (plan, { startTime, endTime }) => {
    if (!plan?.meals) return [];

    return Object.entries(plan.meals)
      .filter(([, meal]) => {
        const mealTime = new Date(meal.time);
        return mealTime >= startTime && mealTime <= endTime;
      })
      .reduce((acc, [type, meal]) => {
        acc[type] = meal;
        return acc;
      }, {});
  }
);

// Select total calories by meal type
export const selectCaloriesByMealType = createSelector(
  [selectAllMeals],
  (meals) => {
    const caloriesByMeal = {};
    Object.entries(meals).forEach(([mealType, meal]) => {
      caloriesByMeal[mealType] = meal?.nutritionTotals?.calories || 0;
    });
    return caloriesByMeal;
  }
);

// Select meal plan statistics
export const selectMealPlanStats = createSelector(
  [selectCurrentPlan],
  (plan) => {
    if (!plan?.meals) return null;

    const stats = {
      totalMeals: Object.keys(plan.meals).length,
      averageScore: 0,
      highestScore: 0,
      lowestScore: 100,
      mealScores: {}
    };

    let scoreSum = 0;
    Object.entries(plan.meals).forEach(([mealType, meal]) => {
      const score = meal.score || 0;
      stats.mealScores[mealType] = score;
      scoreSum += score;
      stats.highestScore = Math.max(stats.highestScore, score);
      stats.lowestScore = Math.min(stats.lowestScore, score);
    });

    stats.averageScore = scoreSum / stats.totalMeals;
    return stats;
  }
);

// Select shopping list items from meal plan
export const selectShoppingListItems = createSelector(
  [selectAllMeals],
  (meals) => {
    const items = new Map();

    Object.values(meals).forEach(meal => {
      meal?.foods?.forEach(food => {
        const key = food.name.toLowerCase();
        if (items.has(key)) {
          const existingItem = items.get(key);
          if (existingItem.unit === food.servingSize.split(' ')[1]) {
            existingItem.quantity += parseFloat(food.servingSize);
          } else {
            existingItem.additionalServings.push(food.servingSize);
          }
        } else {
          const [quantity, unit] = food.servingSize.split(' ');
          items.set(key, {
            name: food.name,
            quantity: parseFloat(quantity),
            unit,
            category: food.category || 'Other',
            additionalServings: []
          });
        }
      });
    });

    return Array.from(items.values());
  }
);
