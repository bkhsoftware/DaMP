# Central Server API

Base URL: `https://api.damp-app.se/v1`

## Authentication
All endpoints except `/auth` require a valid JWT token in the Authorization header.

## Endpoints

### Authentication
- POST /auth/register
  - Request: { email, password }
  - Response: { token, userId }

- POST /auth/login
  - Request: { email, password }
  - Response: { token, userId }

### Data Synchronization
- GET /sync/version
  - Response: { version: string, lastUpdated: timestamp }

- GET /sync/updates
  - Query params: since (timestamp)
  - Response: { foods: [], categories: [], nutrients: [], deletions: [] }

- POST /sync/submit
  - Request: { entityType, data }
  - Response: { status: 'pending_review' }

### Food Data
- GET /foods
  - Query params: page, limit, category
  - Response: [ { food data } ]

- GET /foods/:id
  - Response: { food data }

### Categories
- GET /categories
  - Response: [ { category data } ]

### Nutrients
- GET /nutrients/:foodId
  - Response: [ { nutrient data } ]

### User Data (for future expansion)
- GET /user/data
  - Response: { user-specific data }

- POST /user/data
  - Request: { dataType, data }
  - Response: { status: 'success' }
