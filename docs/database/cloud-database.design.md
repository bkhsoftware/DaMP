Cloud Database Design (SQL or NoSQL, depending on chosen backend technology):

Tables/Collections:

a. Users
   - userId (primary key)
   - email
   - passwordHash
   - lastSyncTimestamp

b. UserProfiles
   (Similar structure to local UserProfile)

c. DietaryPreferences
   (Similar structure to local DietaryPreferences)

d. MealPlans
   (Similar structure to local MealPlans)

e. Meals
   (Similar structure to local Meals)

f. Recipes
   (Similar structure to local Recipes)

g. FoodItems
   (Master database of all food items)

h. SyncLog
   - logId (primary key)
   - userId
   - entityType (e.g., "MealPlan", "Recipe")
   - entityId
   - action ("create", "update", "delete")
   - timestamp
