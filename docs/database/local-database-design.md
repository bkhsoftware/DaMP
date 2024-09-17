Local Database Design (IndexedDB for PWA):

Tables/Object Stores:

a. UserProfile
   - userId (key)
   - name
   - age
   - gender
   - height
   - weight
   - activityLevel
   - healthGoals

b. DietaryPreferences
   - userId (key)
   - preferences (Array of strings: e.g., "vegetarian", "low-carb")
   - allergies (Array of strings)
   - excludedIngredients (Array of strings)

c. MealPlans
   - planId (key)
   - userId
   - startDate
   - endDate
   - meals (Array of meal objects)

d. Meals
   - mealId (key)
   - planId
   - date
   - type (breakfast, lunch, dinner, snack)
   - recipes (Array of recipe IDs)

e. Recipes
   - recipeId (key)
   - name
   - ingredients (Array of ingredient objects)
   - instructions
   - nutritionalInfo (Object)

f. FoodItems
   - foodId (key)
   - name
   - category
   - nutritionalInfo (Object)

g. ShoppingLists
   - listId (key)
   - userId
   - planId
   - items (Array of food item objects with quantities)
