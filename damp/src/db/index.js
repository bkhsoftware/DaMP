// src/db/index.js
import Dexie from 'dexie';

export const db = new Dexie('DaMPDatabase');

// Define database schema
db.version(1).stores({
  recipes: '++id, name, category, cuisine',
  mealPlans: 'date, userId',
  shoppingLists: '++id, userId, mealPlanId',
  userProfiles: '++id, email',
  foods: '++id, name, category',
  nutrients: '++id, foodId, name, amount, unit',
  categories: '++id, name',
  nutritionGoals: 'userId, dailyCalories, protein, carbs, fat',
  userDietaryPreferences: 'userId, restrictions, allergies'
});

// Add some initial data for testing
const sampleData = {
  recipes: [
    {
      id: 1,
      name: 'Vegetarian Pasta',
      category: 'dinner',
      cuisine: 'italian',
      ingredients: ['pasta', 'tomatoes', 'basil'],
      instructions: 'Cook pasta, add sauce',
      preparationTime: 20,
      servings: 4
    },
    {
      id: 2,
      name: 'Breakfast Oatmeal',
      category: 'breakfast',
      cuisine: 'international',
      ingredients: ['oats', 'milk', 'honey'],
      instructions: 'Cook oats with milk, add honey',
      preparationTime: 10,
      servings: 1
    }
  ],
  mealPlans: [
    {
      id: 1,
      date: new Date().toISOString(),
      meals: {
        breakfast: { recipeId: 2, name: 'Breakfast Oatmeal' },
        lunch: { recipeId: 1, name: 'Vegetarian Pasta' },
        dinner: { recipeId: 1, name: 'Vegetarian Pasta' }
      }
    }
  ],
  shoppingLists: [
    {
      id: 1,
      items: [
        { id: 1, name: 'Pasta', quantity: '500g', category: 'Grains', checked: false },
        { id: 2, name: 'Tomatoes', quantity: '4', category: 'Vegetables', checked: false },
        { id: 3, name: 'Basil', quantity: '1 bunch', category: 'Herbs', checked: false },
        { id: 4, name: 'Milk', quantity: '1L', category: 'Dairy', checked: false }
      ],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
  ],
  foods: [
    {
      id: 1,
      name: 'Chicken Breast',
      category: 'protein',
      tags: ['meat', 'lean protein'],
      servingSize: '100g',
      nutrition: {
        calories: 165,
        protein: 31,
        carbs: 0,
        fat: 3.6
      }
    },
    {
      id: 2,
      name: 'Brown Rice',
      category: 'grains',
      tags: ['grain', 'carb', 'fiber'],
      servingSize: '100g',
      nutrition: {
        calories: 111,
        protein: 2.6,
        carbs: 23,
        fat: 0.9
      }
    },
    {
      id: 3,
      name: 'Broccoli',
      category: 'vegetables',
      tags: ['vegetable', 'fiber', 'vitamin-c'],
      servingSize: '100g',
      nutrition: {
        calories: 34,
        protein: 2.8,
        carbs: 7,
        fat: 0.4
      }
    }
  ],
  
  nutritionGoals: [
    {
      userId: 1,
      dailyCalories: 2000,
      protein: 150,
      carbs: 200,
      fat: 67
    }
  ],
  
  userDietaryPreferences: [
    {
      userId: 1,
      restrictions: ['none'],
      allergies: ['none']
    }
  ]
};

// Function to initialize the database with sample data
export async function initializeDatabase() {
  try {
    // Check multiple collections to see if initialization is needed
    const [foodCount, recipeCount, goalsCount] = await Promise.all([
      db.foods.count(),
      db.recipes.count(),
      db.nutritionGoals.count()
    ]);
    
    if (foodCount === 0 && recipeCount === 0 && goalsCount === 0) {
      await db.transaction('rw', 
        [db.recipes, db.mealPlans, db.shoppingLists, db.foods, 
         db.nutritionGoals, db.userDietaryPreferences],
        async () => {
          // Clear any existing data first
          await Promise.all([
            db.recipes.clear(),
            db.mealPlans.clear(),
            db.shoppingLists.clear(),
            db.foods.clear(),
            db.nutritionGoals.clear(),
            db.userDietaryPreferences.clear()
          ]);

          // Insert recipes without IDs to let them auto-increment
          const recipes = sampleData.recipes.map(({ id, ...recipe }) => recipe);
          await db.recipes.bulkAdd(recipes);

          // Insert foods without IDs
          const foods = sampleData.foods.map(({ id, ...food }) => food);
          await db.foods.bulkAdd(foods);

          // Insert shopping lists without IDs
          const shoppingLists = sampleData.shoppingLists.map(({ id, ...list }) => list);
          await db.shoppingLists.bulkAdd(shoppingLists);

          // Add nutrition goals
          await db.nutritionGoals.bulkAdd(sampleData.nutritionGoals);

          // Add dietary preferences
          await db.userDietaryPreferences.bulkAdd(sampleData.userDietaryPreferences);

          console.log('Sample data loaded successfully');
        }
      ).catch(error => {
        console.warn('Transaction failed, but the error was caught:', error);
        // Individual error handling could go here
      });
    } else {
      console.log('Database already contains data');
    }
  } catch (error) {
    console.error('Error initializing database:', error);
    // Log error but don't throw it to prevent app from crashing
  }
}

// Helper functions for database operations
export const dbOperations = {
  // Recipes
  async getAllRecipes() {
    return await db.recipes.toArray();
  },
  
  async getRecipeById(id) {
    return await db.recipes.get(id);
  },
  
  async addRecipe(recipe) {
    return await db.recipes.add(recipe);
  },

  // Meal Plans
  async getMealPlan() {
    try {
      const today = new Date().toISOString().split('T')[0];
      const mealPlan = await db.mealPlans.get(today);
      return mealPlan ? [mealPlan] : [];
    } catch (error) {
      console.error('Error getting meal plan:', error);
      throw error;
    }
  },

  async updateMealPlan(mealPlan) {
    try {
      const today = new Date().toISOString().split('T')[0];
      await db.mealPlans.put({
        ...mealPlan,
        date: today,
        userId: 1,
        updatedAt: new Date().toISOString()
      });
      return mealPlan;
    } catch (error) {
      console.error('Error updating meal plan:', error);
      throw error;
    }
  },

  // User Profile
  async getUserProfile(id) {
    return await db.userProfiles.get(id);
  },
  
  async updateUserProfile(profile) {
    if (profile.id) {
      await db.userProfiles.put(profile);
    } else {
      await db.userProfiles.add(profile);
    }
    return profile;
  },

  // Shopping List operations
  async getShoppingList() {
    const lists = await db.shoppingLists.toArray();
    return lists;
  },
  
  async getShoppingListById(id) {
    return await db.shoppingLists.get(id);
  },
  
  async updateShoppingList(shoppingList) {
    if (shoppingList.id) {
      await db.shoppingLists.put(shoppingList);
    } else {
      await db.shoppingLists.add(shoppingList);
    }
    return shoppingList;
  },
  
  async deleteShoppingList(id) {
    await db.shoppingLists.delete(id);
  },

  // New nutrition-related operations
  async getAllFoodsWithNutrition() {
    return await db.foods.toArray();
  },

  async getFoodsByCategory(category) {
    return await db.foods.where('category').equals(category).toArray();
  },

  async searchFoodsByTags(tags) {
    return await db.foods.filter(food => 
      tags.some(tag => food.tags.includes(tag))
    ).toArray();
  },

  async getUserNutritionGoals(userId) {
    return await db.nutritionGoals.get(userId);
  },

  async updateUserNutritionGoals(userId, goals) {
    return await db.nutritionGoals.put({
      userId,
      ...goals
    });
  },

  async getUserDietaryPreferences(userId) {
    return await db.userDietaryPreferences.get(userId);
  },

  async updateUserDietaryPreferences(userId, preferences) {
    return await db.userDietaryPreferences.put({
      userId,
      ...preferences
    });
  },

  async saveMealPlanWithNutrition(mealPlan) {
    try {
      const today = new Date().toISOString().split('T')[0]; // Get just the date part
      
      // Prepare the meal plan object
      const mealPlanToSave = {
        ...mealPlan,
        date: today,
        userId: 1, // Default user ID
        updatedAt: new Date().toISOString()
      };

      // Try to get existing meal plan for today
      const existingPlan = await db.mealPlans.get(today);

      if (existingPlan) {
        // Update existing plan
        await db.mealPlans.put(mealPlanToSave);
      } else {
        // Add new plan
        await db.mealPlans.add(mealPlanToSave);
      }

      return today;
    } catch (error) {
      console.error('Error saving meal plan:', error);
      throw error;
    }
  },

  async getMealPlanWithNutrition(mealPlanId) {
    const mealPlan = await db.mealPlans.get(mealPlanId);
    if (!mealPlan) return null;

    const nutrition = await db.mealNutrition
      .where('mealPlanId')
      .equals(mealPlanId)
      .toArray();

    return {
      ...mealPlan,
      nutrition: nutrition.reduce((acc, meal) => ({
        ...acc,
        [meal.mealType]: meal
      }), {})
    };
  }
};
