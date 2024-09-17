# API Design

## Base URL
`https://api.damp-app.com/v1`

## Authentication
All endpoints except `/auth/register` and `/auth/login` require a valid JWT token in the Authorization header.

## Endpoints

### Authentication
- POST /auth/register
  - Request: { email, password, name }
  - Response: { token, user }

- POST /auth/login
  - Request: { email, password }
  - Response: { token, user }

### User Profile
- GET /user/profile
  - Response: { user profile data }

- PUT /user/profile
  - Request: { updated profile data }
  - Response: { updated user profile }

### Meal Plans
- GET /mealplans
  - Query params: startDate, endDate
  - Response: [ { meal plan data } ]

- POST /mealplans
  - Request: { start_date, end_date, meals: [] }
  - Response: { created meal plan }

- GET /mealplans/:id
  - Response: { meal plan data }

- PUT /mealplans/:id
  - Request: { updated meal plan data }
  - Response: { updated meal plan }

- DELETE /mealplans/:id
  - Response: 204 No Content

### Recipes
- GET /recipes
  - Query params: page, limit, category
  - Response: [ { recipe data } ]

- POST /recipes
  - Request: { recipe data }
  - Response: { created recipe }

- GET /recipes/:id
  - Response: { recipe data }

- PUT /recipes/:id
  - Request: { updated recipe data }
  - Response: { updated recipe }

- DELETE /recipes/:id
  - Response: 204 No Content

### Food Items
- GET /fooditems
  - Query params: page, limit, category
  - Response: [ { food item data } ]

- GET /fooditems/:id
  - Response: { food item data }

### Shopping Lists
- GET /shoppinglists
  - Response: [ { shopping list data } ]

- POST /shoppinglists
  - Request: { meal_plan_id, items: [] }
  - Response: { created shopping list }

- GET /shoppinglists/:id
  - Response: { shopping list data }

- PUT /shoppinglists/:id
  - Request: { updated shopping list data }
  - Response: { updated shopping list }

- DELETE /shoppinglists/:id
  - Response: 204 No Content

### Nutrition Tracking
- POST /nutrition/log
  - Request: { date, meals: [] }
  - Response: { logged nutrition data }

- GET /nutrition/summary
  - Query params: startDate, endDate
  - Response: { nutrition summary data }

### Sync (for offline-first functionality)
- POST /sync
  - Request: { updated_data: [], deleted_data: [] }
  - Response: { sync_token, server_updates: [] }
