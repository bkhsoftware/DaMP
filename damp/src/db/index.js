// src/db/index.js
import Dexie from 'dexie';

// Class definitions for our models
class MealPlan {
  constructor(data) {
    Object.assign(this, data);
    this.createdAt = this.createdAt || new Date();
    this.updatedAt = new Date();
  }

  static calculateNutrition(meals) {
    return {
      calories: 0,
      protein: 0,
      carbs: 0,
      fat: 0
    };
  }
}

class Recipe {
  constructor(data) {
    Object.assign(this, data);
    this.createdAt = this.createdAt || new Date();
    this.updatedAt = new Date();
  }

  calculateNutrition() {
    return {
      calories: 0,
      protein: 0,
      carbs: 0,
      fat: 0
    };
  }
}

class ShoppingList {
  constructor(data) {
    Object.assign(this, data);
    this.createdAt = this.createdAt || new Date();
    this.updatedAt = new Date();
    this.items = this.items || [];
  }

  addItem(item) {
    this.items.push(item);
    this.updatedAt = new Date();
  }

  removeItem(itemId) {
    this.items = this.items.filter(item => item.id !== itemId);
    this.updatedAt = new Date();
  }
}

export class DaMPDatabase extends Dexie {
  // Add tables as properties
  mealPlans;
  recipes;
  shoppingLists;
  userProfiles;
  foods;
  nutritionGoals;
  dietaryPreferences;
  syncQueue;
  offlineActions;

  constructor() {
    super('DaMPDatabase');
    
    // Define tables and indexes
    this.version(1).stores({
      userProfiles: '++id, email',
      mealPlans: '++id, userId, startDate, endDate',
      recipes: '++id, name, category, cuisine, userId, createdAt',
      foods: '++id, name, category, tags, servingSize',
      shoppingLists: '++id, userId, mealPlanId, createdAt',
      nutritionGoals: 'userId',
      dietaryPreferences: 'userId',
      syncQueue: '++id, type, data, timestamp',
      offlineActions: '++id, action, entityType, entityId, data, timestamp'
    });

    // Define class mappings
    this.mealPlans = this.table('mealPlans');
    this.recipes = this.table('recipes');
    this.shoppingLists = this.table('shoppingLists');

    // Map classes after defining the tables
    this.mealPlans.mapToClass(MealPlan);
    this.recipes.mapToClass(Recipe);
    this.shoppingLists.mapToClass(ShoppingList);
  }
}

// Initialize the database
export const initializeDatabase = async () => {
  try {
    // Delete existing database first (during development)
    await Dexie.delete('DaMPDatabase');
    
    // Create and open new database
    const db = new DaMPDatabase();
    await db.open();
    console.log('Database initialized successfully');
    return true;
  } catch (error) {
    console.error('Failed to initialize database:', error);
    throw error;
  }
};

// Create database instance
export const db = new DaMPDatabase();

// Database operations
export const dbOperations = {
  // Recipe operations
  recipes: {
    async add(recipe) {
      try {
        const id = await db.transaction('rw', db.recipes, async () => {
          return await db.recipes.add(new Recipe(recipe));
        });
        const newRecipe = await db.recipes.get(id);
        return { success: true, data: newRecipe };
      } catch (error) {
        console.error('Failed to add recipe:', error);
        return { success: false, error };
      }
    },

    async update(id, recipe) {
      try {
        await db.transaction('rw', db.recipes, async () => {
          await db.recipes.update(id, { ...recipe, updatedAt: new Date() });
        });
        const updatedRecipe = await db.recipes.get(id);
        return { success: true, data: updatedRecipe };
      } catch (error) {
        console.error('Failed to update recipe:', error);
        return { success: false, error };
      }
    },

    async delete(id) {
      try {
        await db.transaction('rw', db.recipes, async () => {
          await db.recipes.delete(id);
        });
        return { success: true };
      } catch (error) {
        console.error('Failed to delete recipe:', error);
        return { success: false, error };
      }
    },

    async getById(id) {
      try {
        const recipe = await db.recipes.get(id);
        return { success: true, data: recipe };
      } catch (error) {
        console.error('Failed to get recipe:', error);
        return { success: false, error };
      }
    },

    async getAll(filters = {}) {
      try {
        let query = db.recipes.orderBy('createdAt');
        
        if (filters.category) {
          query = query.filter(recipe => recipe.category === filters.category);
        }
        if (filters.cuisine) {
          query = query.filter(recipe => recipe.cuisine === filters.cuisine);
        }
        
        const recipes = await query.toArray();
        return { success: true, data: recipes };
      } catch (error) {
        console.error('Failed to get recipes:', error);
        return { success: false, error };
      }
    },

    async search(term) {
      try {
        const recipes = await db.recipes
          .filter(recipe => 
            recipe.name.toLowerCase().includes(term.toLowerCase()) ||
            recipe.tags.some(tag => tag.toLowerCase().includes(term.toLowerCase()))
          )
          .toArray();
        return { success: true, data: recipes };
      } catch (error) {
        console.error('Failed to search recipes:', error);
        return { success: false, error };
      }
    }
  },

  // Meal Plan operations
  mealPlans: {
    async add(mealPlan) {
      try {
        const id = await db.transaction('rw', db.mealPlans, async () => {
          return await db.mealPlans.add(new MealPlan(mealPlan));
        });
        const newMealPlan = await db.mealPlans.get(id);
        return { success: true, data: newMealPlan };
      } catch (error) {
        console.error('Failed to add meal plan:', error);
        return { success: false, error };
      }
    },

    async update(id, mealPlan) {
      try {
        await db.transaction('rw', db.mealPlans, async () => {
          await db.mealPlans.update(id, { ...mealPlan, updatedAt: new Date() });
        });
        const updatedMealPlan = await db.mealPlans.get(id);
        return { success: true, data: updatedMealPlan };
      } catch (error) {
        console.error('Failed to update meal plan:', error);
        return { success: false, error };
      }
    },

    async getByDateRange(startDate, endDate) {
      try {
        const plans = await db.mealPlans
          .where('startDate')
          .between(startDate, endDate)
          .toArray();
        return { success: true, data: plans };
      } catch (error) {
        console.error('Failed to get meal plans by date range:', error);
        return { success: false, error };
      }
    },

    async getCurrentPlan() {
      try {
        const today = new Date();
        const plan = await db.mealPlans
          .where('startDate')
          .belowOrEqual(today)
          .and(plan => plan.endDate >= today)
          .first();
        return { success: true, data: plan };
      } catch (error) {
        console.error('Failed to get current meal plan:', error);
        return { success: false, error };
      }
    }
  },

  // Shopping List operations
  shoppingLists: {
    async add(list) {
      try {
        const id = await db.transaction('rw', db.shoppingLists, async () => {
          return await db.shoppingLists.add(new ShoppingList(list));
        });
        const newList = await db.shoppingLists.get(id);
        return { success: true, data: newList };
      } catch (error) {
        console.error('Failed to add shopping list:', error);
        return { success: false, error };
      }
    },

    async update(id, list) {
      try {
        await db.transaction('rw', db.shoppingLists, async () => {
          await db.shoppingLists.update(id, { ...list, updatedAt: new Date() });
        });
        const updatedList = await db.shoppingLists.get(id);
        return { success: true, data: updatedList };
      } catch (error) {
        console.error('Failed to update shopping list:', error);
        return { success: false, error };
      }
    },

    async getCurrent() {
      try {
        const list = await db.shoppingLists
          .orderBy('createdAt')
          .last();
        return { success: true, data: list };
      } catch (error) {
        console.error('Failed to get current shopping list:', error);
        return { success: false, error };
      }
    }
  },

  // User Profile operations
  userProfiles: {
    async getOrCreate(userId) {
      try {
        let profile = await db.userProfiles.get(userId);
        if (!profile) {
          const id = await db.transaction('rw', db.userProfiles, async () => {
            return await db.userProfiles.add({
              userId,
              createdAt: new Date(),
              updatedAt: new Date()
            });
          });
          profile = await db.userProfiles.get(id);
        }
        return { success: true, data: profile };
      } catch (error) {
        console.error('Failed to get or create user profile:', error);
        return { success: false, error };
      }
    },

    async update(userId, data) {
      try {
        await db.transaction('rw', db.userProfiles, async () => {
          await db.userProfiles.update(userId, { ...data, updatedAt: new Date() });
        });
        const updatedProfile = await db.userProfiles.get(userId);
        return { success: true, data: updatedProfile };
      } catch (error) {
        console.error('Failed to update user profile:', error);
        return { success: false, error };
      }
    }
  },

  // Offline handling
  offline: {
    async queueAction(action, entityType, entityId, data) {
      try {
        const id = await db.offlineActions.add({
          action,
          entityType,
          entityId,
          data,
          timestamp: new Date()
        });
        return { success: true, data: { id } };
      } catch (error) {
        console.error('Failed to queue offline action:', error);
        return { success: false, error };
      }
    },

    async getQueuedActions() {
      try {
        const actions = await db.offlineActions.toArray();
        return { success: true, data: actions };
      } catch (error) {
        console.error('Failed to get queued actions:', error);
        return { success: false, error };
      }
    },

    async clearAction(id) {
      try {
        await db.offlineActions.delete(id);
        return { success: true };
      } catch (error) {
        console.error('Failed to clear offline action:', error);
        return { success: false, error };
      }
    }
  },

  // Sync operations
  sync: {
    async addToQueue(type, data) {
      try {
        const id = await db.syncQueue.add({
          type,
          data,
          timestamp: new Date()
        });
        return { success: true, data: { id } };
      } catch (error) {
        console.error('Failed to add to sync queue:', error);
        return { success: false, error };
      }
    },

    async getSyncQueue() {
      try {
        const queue = await db.syncQueue.toArray();
        return { success: true, data: queue };
      } catch (error) {
        console.error('Failed to get sync queue:', error);
        return { success: false, error };
      }
    },

    async clearSyncItem(id) {
      try {
        await db.syncQueue.delete(id);
        return { success: true };
      } catch (error) {
        console.error('Failed to clear sync item:', error);
        return { success: false, error };
      }
    }
  }
};


