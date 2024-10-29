// src/workers/mealPlannerWorker.js
/* eslint-disable no-restricted-globals */

// Helper function to calculate meal nutritional totals
function calculateMealNutrition(foods) {
  return foods.reduce((totals, food) => ({
    calories: totals.calories + food.nutrition.calories,
    protein: totals.protein + food.nutrition.protein,
    carbs: totals.carbs + food.nutrition.carbs,
    fat: totals.fat + food.nutrition.fat
  }), { calories: 0, protein: 0, carbs: 0, fat: 0 });
}

// Calculate how well a combination of foods meets nutritional goals
function calculateNutritionalScore(foods, goals, mealType) {
  const mealNutrition = calculateMealNutrition(foods);
  const mealRatios = {
    breakfast: 0.25,
    lunch: 0.35,
    dinner: 0.35,
    snacks: 0.05
  };
  const ratio = mealRatios[mealType];
  
  // Calculate target nutrition for this meal
  const mealGoals = {
    calories: goals.dailyCalories * ratio,
    protein: goals.protein * ratio,
    carbs: goals.carbs * ratio,
    fat: goals.fat * ratio
  };

  // Calculate how close we are to targets (lower is better)
  const caloriesDiff = Math.abs(mealNutrition.calories - mealGoals.calories) / mealGoals.calories;
  const proteinDiff = Math.abs(mealNutrition.protein - mealGoals.protein) / mealGoals.protein;
  const carbsDiff = Math.abs(mealNutrition.carbs - mealGoals.carbs) / mealGoals.carbs;
  const fatDiff = Math.abs(mealNutrition.fat - mealGoals.fat) / mealGoals.fat;

  // Weight the differences (can be adjusted based on importance)
  return -(caloriesDiff * 1 + proteinDiff * 1.2 + carbsDiff * 0.8 + fatDiff * 1);
}

// Generate meal combinations using a genetic algorithm approach
function generateMealCombinations(foods, goals, preferences, mealType, maxCombinations = 1000) {
  const population = [];
  const populationSize = 100;
  const generations = 10;
  const mutationRate = 0.1;

  // Generate initial population
  for (let i = 0; i < populationSize; i++) {
    const combination = [];
    const numItems = 2 + Math.floor(Math.random() * 3); // 2-4 items per meal
    
    for (let j = 0; j < numItems; j++) {
      const randomFood = foods[Math.floor(Math.random() * foods.length)];
      combination.push(randomFood);
    }
    
    population.push(combination);
  }

  // Evolution
  for (let gen = 0; gen < generations; gen++) {
    // Score all combinations
    const scored = population.map(combo => ({
      combo,
      score: calculateNutritionalScore(combo, goals, mealType)
    }));

    // Sort by score
    scored.sort((a, b) => b.score - a.score);

    // Keep top 50%
    const parents = scored.slice(0, populationSize / 2).map(s => s.combo);
    const newPopulation = [...parents];

    // Create children
    while (newPopulation.length < populationSize) {
      const parent1 = parents[Math.floor(Math.random() * parents.length)];
      const parent2 = parents[Math.floor(Math.random() * parents.length)];
      
      // Crossover
      const crossoverPoint = Math.floor(Math.random() * Math.min(parent1.length, parent2.length));
      const child = [
        ...parent1.slice(0, crossoverPoint),
        ...parent2.slice(crossoverPoint)
      ];

      // Mutation
      if (Math.random() < mutationRate) {
        const randomIndex = Math.floor(Math.random() * child.length);
        child[randomIndex] = foods[Math.floor(Math.random() * foods.length)];
      }

      newPopulation.push(child);
    }

    population.splice(0, population.length, ...newPopulation);
  }

  // Return best combination
  const finalScores = population.map(combo => ({
    combo,
    score: calculateNutritionalScore(combo, goals, mealType)
  }));
  
  return finalScores.sort((a, b) => b.score - a.score)[0].combo;
}

// Listen for messages
self.addEventListener('message', async (e) => {
  const { type, payload } = e.data;

  switch (type) {
    case 'GENERATE_MEAL_PLAN': {
      try {
        const { foods, goals, preferences } = payload;
        
        postMessage({ type: 'PROGRESS', payload: { status: 'Generating breakfast...' }});
        const breakfast = generateMealCombinations(foods, goals, preferences, 'breakfast');
        
        postMessage({ type: 'PROGRESS', payload: { status: 'Generating lunch...' }});
        const lunch = generateMealCombinations(foods, goals, preferences, 'lunch');
        
        postMessage({ type: 'PROGRESS', payload: { status: 'Generating dinner...' }});
        const dinner = generateMealCombinations(foods, goals, preferences, 'dinner');
        
        postMessage({ type: 'PROGRESS', payload: { status: 'Generating snacks...' }});
        const snacks = generateMealCombinations(foods, goals, preferences, 'snacks');

        const mealPlan = {
          meals: {
            breakfast: {
              foods: breakfast,
              nutritionTotals: calculateMealNutrition(breakfast)
            },
            lunch: {
              foods: lunch,
              nutritionTotals: calculateMealNutrition(lunch)
            },
            dinner: {
              foods: dinner,
              nutritionTotals: calculateMealNutrition(dinner)
            },
            snacks: {
              foods: snacks,
              nutritionTotals: calculateMealNutrition(snacks)
            }
          },
          date: new Date().toISOString(),
          nutritionTotals: calculateMealNutrition([...breakfast, ...lunch, ...dinner, ...snacks])
        };

        postMessage({ type: 'SUCCESS', payload: mealPlan });
      } catch (error) {
        postMessage({ type: 'ERROR', payload: error.message });
      }
      break;
    }
    default:
      postMessage({ type: 'ERROR', payload: 'Unknown command' });
  }
});
