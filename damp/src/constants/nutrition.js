// src/constants/nutrition.js

export const MEAL_DISTRIBUTIONS = {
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

export const NUTRIENT_WEIGHTS = {
  calories: 1.0,
  protein: 1.2,
  carbs: 0.8,
  fat: 1.0,
  fiber: 1.1,
  sugar: 1.3,
  sodium: 1.2,
  potassium: 1.0,
  calcium: 1.1,
  iron: 1.1,
  vitaminA: 1.0,
  vitaminC: 1.0,
  vitaminD: 1.1,
  vitaminB12: 1.1
};

export const NUTRIENT_GROUPS = {
  macros: {
    title: "Macronutrients",
    nutrients: ["calories", "protein", "carbs", "fat"]
  },
  fiber: {
    title: "Fiber & Sugar",
    nutrients: ["fiber", "sugar"]
  },
  minerals: {
    title: "Minerals",
    nutrients: ["sodium", "potassium", "calcium", "iron"]
  },
  vitamins: {
    title: "Vitamins",
    nutrients: ["vitaminA", "vitaminC", "vitaminD", "vitaminB12"]
  }
};

export const DEFAULT_NUTRITION_GOALS = {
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
