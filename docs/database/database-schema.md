# Database Schema

## Client-side Database (IndexedDB)

### MealPlans
- id: UUID (primary key)
- userId: UUID
- startDate: DATE
- endDate: DATE
- meals: JSON

### Recipes
- id: UUID (primary key)
- name: STRING
- ingredients: JSON
- instructions: TEXT
- nutritionalInfo: JSON

### FoodItems
- id: UUID (primary key)
- name: STRING
- category: STRING
- nutritionalInfo: JSON

### ShoppingLists
- id: UUID (primary key)
- userId: UUID
- mealPlanId: UUID
- items: JSON

### PeerSync
- id: UUID (primary key)
- peerId: STRING
- lastSyncTimestamp: TIMESTAMP
- syncStatus: STRING

### Foods Object Store
- id: Integer (auto-incrementing)
- fdcId: Integer
- description: String
- foodCategory: String
- dataType: String
- publicationDate: Date
- lastUpdated: Date
- localModified: Date (for tracking local changes)

### Categories Object Store
- id: Integer (auto-incrementing)
- name: String
- description: String

### FoodCategories Object Store
- id: Integer (auto-incrementing)
- foodId: Integer
- categoryId: Integer

### Nutrients Object Store
- id: Integer (auto-incrementing)
- foodId: Integer
- nutrientId: Integer
- nutrientName: String
- nutrientValue: Number
- unitName: String

### Users
- id: UUID (primary key)
- email: STRING
- publicKey: STRING
- privateKey: STRING (encrypted)
- settings: JSON

### UserProfiles
- id: UUID (primary key)
- userId: UUID
- name: STRING
- age: INTEGER
- gender: STRING
- height: FLOAT
- weight: FLOAT
- activityLevel: STRING
- healthGoals: JSON

### UserData Object Store (for user-specific data)
- id: Integer (auto-incrementing)
- userId: String
- dataType: String (e.g., 'meal_plan', 'favorite')
- data: Object (JSON-serializable)
- lastUpdated: Date

### SyncLog Object Store
- id: Integer (auto-incrementing)
- entityType: String (e.g., 'food', 'category', 'nutrient')
- entityId: Integer
- action: String ('create', 'update', 'delete')
- timestamp: Date

## Server-side Database (PostgreSQL)

### Users
- id: UUID (primary key)
- email: STRING (unique)
- passwordHash: STRING
- publicKey: STRING
- createdAt: TIMESTAMP
- updatedAt: TIMESTAMP

### AuthTokens
- id: UUID (primary key)
- userId: UUID (foreign key referencing Users)
- token: STRING
- expiresAt: TIMESTAMP

### AppVersions
- id: INTEGER (primary key, auto-increment)
- version: STRING
- releaseDate: TIMESTAMP
- updateRequired: BOOLEAN


### Foods Table
- id: SERIAL PRIMARY KEY
- fdc_id: INTEGER UNIQUE
- description: TEXT
- food_category: TEXT
- data_type: TEXT
- publication_date: DATE
- last_updated: TIMESTAMP

### Categories Table
- id: SERIAL PRIMARY KEY
- name: TEXT UNIQUE
- description: TEXT

### Food_Categories Table
- food_id: INTEGER REFERENCES Foods(id)
- category_id: INTEGER REFERENCES Categories(id)
- PRIMARY KEY (food_id, category_id)

### Nutrients Table
- id: SERIAL PRIMARY KEY
- food_id: INTEGER REFERENCES Foods(id)
- nutrient_id: INTEGER
- nutrient_name: TEXT
- nutrient_value: REAL
- unit_name: TEXT

