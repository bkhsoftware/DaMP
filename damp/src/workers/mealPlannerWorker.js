/* eslint-disable no-restricted-globals */

// Nutritional targets by meal type (percentage of daily total)
const MEAL_DISTRIBUTIONS = {
  breakfast: {
    calories: 0.25,
    protein: 0.25,
    carbs: 0.30,
    fat: 0.25,
    fiber: 0.25,
    sugar: 0.20,
    sodium: 0.25,
    potassium: 0.25,
    calcium: 0.30,
    iron: 0.25,
    vitaminA: 0.25,
    vitaminC: 0.25,
    vitaminD: 0.30,
    vitaminB12: 0.25
  },
  lunch: {
    calories: 0.35,
    protein: 0.35,
    carbs: 0.35,
    fat: 0.35,
    fiber: 0.35,
    sugar: 0.30,
    sodium: 0.35,
    potassium: 0.35,
    calcium: 0.35,
    iron: 0.35,
    vitaminA: 0.35,
    vitaminC: 0.35,
    vitaminD: 0.35,
    vitaminB12: 0.35
  },
  dinner: {
    calories: 0.35,
    protein: 0.35,
    carbs: 0.30,
    fat: 0.35,
    fiber: 0.35,
    sugar: 0.30,
    sodium: 0.35,
    potassium: 0.35,
    calcium: 0.30,
    iron: 0.35,
    vitaminA: 0.35,
    vitaminC: 0.25,
    vitaminD: 0.30,
    vitaminB12: 0.35
  },
  snacks: {
    calories: 0.05,
    protein: 0.05,
    carbs: 0.05,
    fat: 0.05,
    fiber: 0.05,
    sugar: 0.20,
    sodium: 0.05,
    potassium: 0.05,
    calcium: 0.05,
    iron: 0.05,
    vitaminA: 0.05,
    vitaminC: 0.05,
    vitaminD: 0.05,
    vitaminB12: 0.05
  }
};

// Importance weights for different nutrients in scoring
const NUTRIENT_WEIGHTS = {
  calories: 1.0,
  protein: 1.2,   // Slightly higher importance for protein
  carbs: 0.8,     // Slightly lower importance for carbs
  fat: 1.0,
  fiber: 1.1,     // Important for digestive health
  sugar: 1.3,     // Higher weight to avoid excessive sugar
  sodium: 1.2,    // Important for blood pressure
  potassium: 1.0,
  calcium: 1.1,
  iron: 1.1,
  vitaminA: 1.0,
  vitaminC: 1.0,
  vitaminD: 1.1,
  vitaminB12: 1.1
};

// Calculate complete nutritional profile for a set of foods
function calculateNutrition(foods) {
  const initialTotals = {
    calories: 0,
    protein: 0,
    carbs: 0,
    fat: 0,
    fiber: 0,
    sugar: 0,
    sodium: 0,
    potassium: 0,
    calcium: 0,
    iron: 0,
    vitaminA: 0,
    vitaminC: 0,
    vitaminD: 0,
    vitaminB12: 0
  };

  return foods.reduce((totals, food) => {
    // Handle serving size adjustments
    const servingRatio = (food.servingSize || 1) / (food.standardServingSize || 1);

    // Calculate nutrition based on serving size
    Object.keys(initialTotals).forEach(nutrient => {
      if (food.nutrition && food.nutrition[nutrient] !== undefined) {
        totals[nutrient] += food.nutrition[nutrient] * servingRatio;
      }
    });

    return totals;
  }, { ...initialTotals });
}

// Calculate how well a meal meets its targets
function calculateMealScore(foods, goals, mealType) {
  const mealNutrition = calculateNutrition(foods);
  const mealTargets = {};
  let totalScore = 0;
  let weightSum = 0;

  // Calculate targets for this meal type
  Object.keys(MEAL_DISTRIBUTIONS[mealType]).forEach(nutrient => {
    mealTargets[nutrient] = goals[nutrient] * MEAL_DISTRIBUTIONS[mealType][nutrient];
  });

  // Calculate weighted score for each nutrient
  Object.keys(mealTargets).forEach(nutrient => {
    if (mealTargets[nutrient] > 0) {
      // Calculate how close we are to target (0 = perfect, higher = worse)
      const target = mealTargets[nutrient];
      const actual = mealNutrition[nutrient];
      let ratio;

      // Special handling for sugar and sodium (penalize going over more than under)
      if (nutrient === 'sugar' || nutrient === 'sodium') {
        ratio = actual > target ? 
          (actual - target) / target * 1.5 : // 50% higher penalty for going over
          (target - actual) / target;
      } else {
        ratio = Math.abs(actual - target) / target;
      }

      // Convert to a score (0-1, where 1 is perfect)
      const nutrientScore = Math.max(0, 1 - ratio);
      
      // Add weighted score to total
      totalScore += nutrientScore * NUTRIENT_WEIGHTS[nutrient];
      weightSum += NUTRIENT_WEIGHTS[nutrient];
    }
  });

  // Return normalized score (0-100)
  return (totalScore / weightSum) * 100;
}

// Check if a meal combination meets dietary restrictions
function meetsRestrictions(foods, restrictions) {
  if (!restrictions || restrictions.length === 0) return true;

  return !foods.some(food => {
    return restrictions.some(restriction => {
      // Check allergens
      if (food.allergens && food.allergens.includes(restriction)) return true;
      // Check ingredients to avoid
      if (food.ingredients && food.ingredients.some(ing => ing.toLowerCase().includes(restriction.toLowerCase()))) return true;
      // Check food categories to avoid
      if (food.categories && food.categories.includes(restriction)) return true;
      return false;
    });
  });
}

// Generate meal combinations using genetic algorithm
function generateMealCombinations(foods, goals, preferences, mealType, maxCombinations = 1000) {
  const { restrictions = [], minimumScore = 70 } = preferences;
  const population = [];
  const populationSize = 100;
  const generations = 10;
  const mutationRate = 0.1;
  
  // Filter foods based on restrictions first
  const validFoods = foods.filter(food => !restrictions.some(r => 
    (food.allergens && food.allergens.includes(r)) ||
    (food.categories && food.categories.includes(r))
  ));

  // Generate initial population
  for (let i = 0; i < populationSize; i++) {
    const combination = [];
    const numItems = 2 + Math.floor(Math.random() * 3); // 2-4 items per meal
    
    for (let j = 0; j < numItems; j++) {
      const randomFood = validFoods[Math.floor(Math.random() * validFoods.length)];
      combination.push(randomFood);
    }
    
    if (meetsRestrictions(combination, restrictions)) {
      population.push(combination);
    }
  }

  // Evolution process
  let bestScore = 0;
  let bestCombination = null;

  for (let gen = 0; gen < generations; gen++) {
    // Score all combinations
    const scored = population.map(combo => ({
      combo,
      score: calculateMealScore(combo, goals, mealType)
    }));

    // Sort by score
    scored.sort((a, b) => b.score - a.score);

    // Update best score
    if (scored[0].score > bestScore) {
      bestScore = scored[0].score;
      bestCombination = scored[0].combo;
      
      // If we've reached an acceptable score, we can stop
      if (bestScore >= minimumScore) {
        break;
      }
    }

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
        child[randomIndex] = validFoods[Math.floor(Math.random() * validFoods.length)];
      }

      // Only add if meets restrictions
      if (meetsRestrictions(child, restrictions)) {
        newPopulation.push(child);
      }
    }

    population.splice(0, population.length, ...newPopulation);
  }

  return bestCombination || population[0]; // Fallback to first combination if no best found
}

// Main message handler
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

        const breakfastNutrition = calculateNutrition(breakfast);
        const lunchNutrition = calculateNutrition(lunch);
        const dinnerNutrition = calculateNutrition(dinner);
        const snacksNutrition = calculateNutrition(snacks);

        const mealPlan = {
          meals: {
            breakfast: {
              foods: breakfast,
              nutritionTotals: breakfastNutrition,
              score: calculateMealScore(breakfast, goals, 'breakfast')
            },
            lunch: {
              foods: lunch,
              nutritionTotals: lunchNutrition,
              score: calculateMealScore(lunch, goals, 'lunch')
            },
            dinner: {
              foods: dinner,
              nutritionTotals: dinnerNutrition,
              score: calculateMealScore(dinner, goals, 'dinner')
            },
            snacks: {
              foods: snacks,
              nutritionTotals: snacksNutrition,
              score: calculateMealScore(snacks, goals, 'snacks')
            }
          },
          date: new Date().toISOString(),
          nutritionTotals: calculateNutrition([...breakfast, ...lunch, ...dinner, ...snacks])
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
