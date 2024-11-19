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
      userProfiles: '++id, userId, email, username, createdAt, updatedAt',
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
    this.userProfiles = this.table('userProfiles');

    // Map classes after defining the tables
    this.mealPlans.mapToClass(MealPlan);
    this.recipes.mapToClass(Recipe);
    this.shoppingLists.mapToClass(ShoppingList);
  }
}

// Initialize the database
export const initializeDatabase = async () => {
  try {
    const db = new DaMPDatabase();
    await db.open();

    // Remove this for production
    // await Dexie.delete('DaMPDatabase');

    const userCount = await db.userProfiles.where('userId').equals(1).count();
    if (userCount === 0) {
      await dbOperations.userProfile.getProfile(1);
    }

    console.log('Database initialized successfully');
    return true;
  } catch (error) {
    console.error('Failed to initialize database:', error);
    throw error;
  }
};

// Create database instance
export const db = new DaMPDatabase();

const serializeProfile = (profile) => {
  return {
    ...profile,
    createdAt: profile.createdAt instanceof Date ? profile.createdAt.toISOString() : profile.createdAt,
    updatedAt: profile.updatedAt instanceof Date ? profile.updatedAt.toISOString() : profile.updatedAt
  };
};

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
  userProfile: {
    async getProfile(userId = 1) {
      try {
        let profile = await db.userProfiles.where('userId').equals(userId).first();
        
        if (!profile) {
          profile = serializeProfile({
            userId,
            username: "DaMP User",
            fullName: "New User",
            email: "user@example.com",
            dietType: "Balanced",
            weight: 70,
            height: 170,
            healthGoals: ["Set your first goal"],
            allergies: [],
            preferences: {
              theme: "light",
              notifications: true,
              language: "en"
            },
            avatar: null,
            createdAt: new Date(),
            updatedAt: new Date()
          });

          const id = await db.userProfiles.add(profile);
          profile = await db.userProfiles.get(id);
        }

        return { success: true, data: serializeProfile(profile) };
      } catch (error) {
        console.error('Failed to get user profile:', error);
        return { success: false, error };
      }
    },

    async updateProfile(profileData) {
      try {
        const dataToSave = serializeProfile({
          ...profileData,
          updatedAt: new Date()
        });

        if (!dataToSave.id) {
          const id = await db.userProfiles.add(dataToSave);
          const newProfile = await db.userProfiles.get(id);
          return { success: true, data: serializeProfile(newProfile) };
        }

        await db.userProfiles.update(dataToSave.id, dataToSave);
        const updatedProfile = await db.userProfiles.get(dataToSave.id);
        return { success: true, data: serializeProfile(updatedProfile) };
      } catch (error) {
        console.error('Failed to update profile:', error);
        return { success: false, error };
      }
    },

    async deleteProfile(userId) {
      try {
        await db.userProfiles.where('userId').equals(userId).delete();
        return { success: true };
      } catch (error) {
        console.error('Failed to delete profile:', error);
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
  },

  // Meal Plan operations
  async getMealPlan(userId = 1) { // Default user ID for now
    try {
      const plans = await db.mealPlans
        .where('userId')
        .equals(userId)
        .reverse()
        .limit(1)
        .toArray();

      // Return sample data if no plan exists (for development)
      if (plans.length === 0) {
        return [{
          id: 1,
          userId: 1,
          date: new Date().toISOString(),
          meals: {
            breakfast: {
              foods: [
                { name: "Oatmeal", servingSize: "1 cup" },
                { name: "Banana", servingSize: "1 medium" },
                { name: "Almonds", servingSize: "1 oz" }
              ],
              nutritionTotals: {
                calories: 450,
                protein: 15,
                carbs: 65,
                fat: 18,
                fiber: 8,
                sugar: 12,
                sodium: 10,
                potassium: 500,
                calcium: 200,
                iron: 4,
                vitaminA: 100,
                vitaminC: 10,
                vitaminD: 0,
                vitaminB12: 0
              },
              score: 85
            },
            lunch: {
              foods: [
                { name: "Chicken Breast", servingSize: "6 oz" },
                { name: "Brown Rice", servingSize: "1 cup" },
                { name: "Broccoli", servingSize: "1 cup" }
              ],
              nutritionTotals: {
                calories: 550,
                protein: 45,
                carbs: 55,
                fat: 12,
                fiber: 6,
                sugar: 3,
                sodium: 400,
                potassium: 800,
                calcium: 100,
                iron: 3,
                vitaminA: 300,
                vitaminC: 50,
                vitaminD: 0,
                vitaminB12: 0.5
              },
              score: 92
            },
            dinner: {
              foods: [
                { name: "Salmon", servingSize: "6 oz" },
                { name: "Sweet Potato", servingSize: "1 medium" },
                { name: "Spinach Salad", servingSize: "2 cups" }
              ],
              nutritionTotals: {
                calories: 600,
                protein: 42,
                carbs: 45,
                fat: 28,
                fiber: 8,
                sugar: 8,
                sodium: 400,
                potassium: 1200,
                calcium: 200,
                iron: 6,
                vitaminA: 400,
                vitaminC: 20,
                vitaminD: 15,
                vitaminB12: 1.5
              },
              score: 88
            },
            snacks: {
              foods: [
                { name: "Greek Yogurt", servingSize: "1 cup" },
                { name: "Blueberries", servingSize: "1/2 cup" }
              ],
              nutritionTotals: {
                calories: 200,
                protein: 18,
                carbs: 20,
                fat: 5,
                fiber: 2,
                sugar: 10,
                sodium: 60,
                potassium: 300,
                calcium: 200,
                iron: 1,
                vitaminA: 50,
                vitaminC: 10,
                vitaminD: 1,
                vitaminB12: 0.4
              },
              score: 78
            }
          },
          nutritionTotals: {
            calories: 1800,
            protein: 120,
            carbs: 185,
            fat: 63,
            fiber: 24,
            sugar: 33,
            sodium: 870,
            potassium: 2800,
            calcium: 700,
            iron: 14,
            vitaminA: 850,
            vitaminC: 90,
            vitaminD: 16,
            vitaminB12: 2.4
          }
        }];
      }
      
      return plans;
    } catch (error) {
      console.error('Failed to get meal plan:', error);
      throw error;
    }
  },

  async updateMealPlan(mealPlan) {
    try {
      const id = await db.transaction('rw', db.mealPlans, async () => {
        if (mealPlan.id) {
          await db.mealPlans.update(mealPlan.id, {
            ...mealPlan,
            updatedAt: new Date()
          });
          return mealPlan.id;
        } else {
          return await db.mealPlans.add({
            ...mealPlan,
            userId: 1, // Default user ID for now
            createdAt: new Date(),
            updatedAt: new Date()
          });
        }
      });
      
      const updatedPlan = await db.mealPlans.get(id);
      return updatedPlan;
    } catch (error) {
      console.error('Failed to update meal plan:', error);
      throw error;
    }
  },
};


