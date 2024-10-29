// src/db/index.js
import Dexie from 'dexie';

export const db = new Dexie('DaMPDatabase');

// Define database schema
db.version(1).stores({
  recipes: '++id, name, category, cuisine', // ++ means auto-incrementing primary key
  mealPlans: '++id, date, userId',
  shoppingLists: '++id, userId, mealPlanId',
  userProfiles: '++id, email',
  foods: '++id, name, category',
  nutrients: '++id, foodId, name, amount, unit',
  categories: '++id, name'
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
  ]
};

// Function to initialize the database with sample data
export async function initializeDatabase() {
  try {
    const recipeCount = await db.recipes.count();
    
    if (recipeCount === 0) {
      await db.transaction('rw', db.recipes, db.mealPlans, db.shoppingLists, async () => {
        await db.recipes.bulkAdd(sampleData.recipes);
        await db.mealPlans.bulkAdd(sampleData.mealPlans);
        await db.shoppingLists.bulkAdd(sampleData.shoppingLists);
      });
      console.log('Sample data loaded successfully');
    }
  } catch (error) {
    console.error('Error initializing database:', error);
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
    return await db.mealPlans.toArray();
  },
  
  async updateMealPlan(mealPlan) {
    if (mealPlan.id) {
      await db.mealPlans.put(mealPlan);
    } else {
      await db.mealPlans.add(mealPlan);
    }
    return mealPlan;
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
  }
};
