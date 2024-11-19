// src/data/sampleNutritionData.js

export const sampleNutritionGoals = {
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

export const todaysSummary = {
  date: new Date().toISOString(),
  meals: {
    breakfast: {
      foods: [
        { name: "Oatmeal with Berries", servingSize: "1 cup", calories: 150 },
        { name: "Greek Yogurt", servingSize: "1 cup", calories: 130 },
        { name: "Honey", servingSize: "1 tbsp", calories: 60 }
      ],
      nutritionTotals: {
        calories: 340,
        protein: 20,
        carbs: 45,
        fat: 8,
        fiber: 6,
        sugar: 18,
        sodium: 80,
        potassium: 400,
        calcium: 250,
        iron: 2,
        vitaminA: 80,
        vitaminC: 15,
        vitaminD: 2,
        vitaminB12: 0.8
      },
      score: 88,
      time: '07:30'
    },
    lunch: {
      foods: [
        { name: "Quinoa Bowl", servingSize: "1.5 cups", calories: 220 },
        { name: "Grilled Chicken", servingSize: "4 oz", calories: 180 },
        { name: "Mixed Vegetables", servingSize: "1 cup", calories: 80 }
      ],
      nutritionTotals: {
        calories: 480,
        protein: 35,
        carbs: 52,
        fat: 15,
        fiber: 8,
        sugar: 5,
        sodium: 420,
        potassium: 600,
        calcium: 80,
        iron: 4,
        vitaminA: 200,
        vitaminC: 45,
        vitaminD: 0,
        vitaminB12: 0.5
      },
      score: 92,
      time: '12:45'
    },
    snacks: {
      foods: [
        { name: "Apple", servingSize: "1 medium", calories: 95 },
        { name: "Almonds", servingSize: "1 oz", calories: 160 }
      ],
      nutritionTotals: {
        calories: 255,
        protein: 6,
        carbs: 25,
        fat: 14,
        fiber: 7,
        sugar: 19,
        sodium: 0,
        potassium: 200,
        calcium: 75,
        iron: 1,
        vitaminA: 0,
        vitaminC: 8,
        vitaminD: 0,
        vitaminB12: 0
      },
      score: 85,
      time: '15:30'
    },
    dinner: {
      foods: [
        { name: "Salmon Fillet", servingSize: "6 oz", calories: 350 },
        { name: "Brown Rice", servingSize: "1 cup", calories: 220 },
        { name: "Steamed Broccoli", servingSize: "1.5 cups", calories: 55 }
      ],
      nutritionTotals: {
        calories: 625,
        protein: 42,
        carbs: 48,
        fat: 28,
        fiber: 6,
        sugar: 3,
        sodium: 320,
        potassium: 1200,
        calcium: 120,
        iron: 3,
        vitaminA: 300,
        vitaminC: 85,
        vitaminD: 12,
        vitaminB12: 4.5
      },
      score: 95,
      time: '19:15'
    }
  },
  nutritionTotals: {
    calories: 1700,
    protein: 103,
    carbs: 170,
    fat: 65,
    fiber: 27,
    sugar: 45,
    sodium: 820,
    potassium: 2400,
    calcium: 525,
    iron: 10,
    vitaminA: 580,
    vitaminC: 153,
    vitaminD: 14,
    vitaminB12: 5.8
  },
  overallScore: 90,
  waterIntake: {
    target: 8,
    current: 6,
    unit: 'cups'
  },
  activities: [
    { type: 'Walking', duration: 30, caloriesBurned: 150, time: '08:00' },
    { type: 'Yoga', duration: 45, caloriesBurned: 180, time: '17:30' }
  ]
};

export const monthlyData = Array.from({ length: 30 }, (_, index) => {
  const date = new Date();
  date.setDate(date.getDate() - index);
  
  return {
    date: date.toISOString(),
    nutritionTotals: {
      calories: 1500 + Math.random() * 500,
      protein: 90 + Math.random() * 30,
      carbs: 150 + Math.random() * 50,
      fat: 50 + Math.random() * 20,
      fiber: 20 + Math.random() * 15,
      sugar: 30 + Math.random() * 20,
      sodium: 800 + Math.random() * 400,
      potassium: 2000 + Math.random() * 800,
      calcium: 500 + Math.random() * 200,
      iron: 8 + Math.random() * 4,
      vitaminA: 500 + Math.random() * 200,
      vitaminC: 120 + Math.random() * 60,
      vitaminD: 10 + Math.random() * 8,
      vitaminB12: 4 + Math.random() * 3
    },
    overallScore: 70 + Math.random() * 30,
    waterIntake: {
      target: 8,
      current: 5 + Math.random() * 4,
      unit: 'cups'
    }
  };
});
