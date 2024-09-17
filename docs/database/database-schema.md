# Database Schema

## Users
- id: UUID (primary key)
- email: STRING (unique)
- password_hash: STRING
- created_at: TIMESTAMP
- updated_at: TIMESTAMP

## UserProfiles
- id: UUID (primary key)
- user_id: UUID (foreign key referencing Users)
- name: STRING
- age: INTEGER
- gender: STRING
- height: FLOAT
- weight: FLOAT
- activity_level: STRING
- health_goals: TEXT[]
- created_at: TIMESTAMP
- updated_at: TIMESTAMP

## DietaryPreferences
- id: UUID (primary key)
- user_id: UUID (foreign key referencing Users)
- preferences: TEXT[]
- allergies: TEXT[]
- excluded_ingredients: TEXT[]
- created_at: TIMESTAMP
- updated_at: TIMESTAMP

## MealPlans
- id: UUID (primary key)
- user_id: UUID (foreign key referencing Users)
- start_date: DATE
- end_date: DATE
- created_at: TIMESTAMP
- updated_at: TIMESTAMP

## Meals
- id: UUID (primary key)
- meal_plan_id: UUID (foreign key referencing MealPlans)
- date: DATE
- type: STRING (breakfast, lunch, dinner, snack)
- created_at: TIMESTAMP
- updated_at: TIMESTAMP

## Recipes
- id: UUID (primary key)
- name: STRING
- instructions: TEXT
- created_at: TIMESTAMP
- updated_at: TIMESTAMP

## RecipeIngredients
- id: UUID (primary key)
- recipe_id: UUID (foreign key referencing Recipes)
- food_item_id: UUID (foreign key referencing FoodItems)
- quantity: FLOAT
- unit: STRING
- created_at: TIMESTAMP
- updated_at: TIMESTAMP

## FoodItems
- id: UUID (primary key)
- name: STRING
- category: STRING
- created_at: TIMESTAMP
- updated_at: TIMESTAMP

## NutritionalInfo
- id: UUID (primary key)
- food_item_id: UUID (foreign key referencing FoodItems)
- nutrient: STRING
- amount: FLOAT
- unit: STRING
- created_at: TIMESTAMP
- updated_at: TIMESTAMP

## ShoppingLists
- id: UUID (primary key)
- user_id: UUID (foreign key referencing Users)
- meal_plan_id: UUID (foreign key referencing MealPlans)
- created_at: TIMESTAMP
- updated_at: TIMESTAMP

## ShoppingListItems
- id: UUID (primary key)
- shopping_list_id: UUID (foreign key referencing ShoppingLists)
- food_item_id: UUID (foreign key referencing FoodItems)
- quantity: FLOAT
- unit: STRING
- created_at: TIMESTAMP
- updated_at: TIMESTAMP
