# DaMP: Diet and Meal Planner

DaMP (Diet and Meal Planner) is a Progressive Web Application designed to provide optimal diet plans based on nutritional data from various food sources. It presents meal schedules while considering factors such as daily calorie intake and recommended daily intake (RDI) of nutrients.

## Project Goals

- Generate personalized meal plans based on nutritional requirements
- Present meal schedules in an easy-to-use interface
- Ensure nutrient intake stays within RDI +/- a specified percentage over a week or month
- Match generated meal plans with cooking recipes
- Provide a freely distributable application

## Current Status

- Database structure and food categorization system implemented
- Core meal planning algorithm implemented with comprehensive nutritional calculations ✨
- Detailed nutrition tracking and visualization ✨
- Shopping list generation from meal plans with manual customization ✨
- Comprehensive test suite with unit tests and performance tests
- Basic UI implemented for key screens (Home, Meal Planner, Recipes, Shopping List, User Profile)
- API endpoints implemented for foods, categories, nutrients, meal plans, and user profiles
- PostgreSQL database set up and connected to the application
- Error handling and input validation implemented
- Frontend built with React and Material-UI (MUI)
- State management implemented with Redux Toolkit
- Basic PWA functionality implemented
- IndexedDB implementation with Dexie.js for offline data storage
- Transaction support for reliable data operations
- Comprehensive error handling for database operations
- Integrated brand identity with custom logotype and consistent color theming ✨
- Section-specific color schemes for improved navigation and user experience ✨
- Advanced user profile management with health goals and profile pictures ✨
- Comprehensive nutrition tracking system with trends and calendar view ✨
- Enhanced performance with memoized Redux selectors ✨
- Optimized recipe list rendering with virtualization ✨
- Improved state management for large datasets ✨

## Features

- Food database with nutritional information
- Food categorization system
- Advanced meal planning functionality with:
  - Detailed nutritional analysis and tracking
  - Meal scores and recommendations
  - Shopping list generation
  - Multiple view options (Meals, Nutrition, Shopping)
- Enhanced user profile management:
  - Profile picture upload and management
  - Health goals tracking with categorized presets
  - Diet type and physical metrics tracking
  - Persistent profile data storage
- Advanced nutrition tracking:
  - Daily nutrition summaries and progress tracking
  - Interactive trend analysis
  - Calendar-based historical view
  - Detailed vitamin and mineral tracking
  - Meal scoring system
- Recipe search and integration
- Shopping list management:
  - Automatic generation from meal plans
  - Manual item management
  - Category organization
  - Multiple sorting and filtering options
- Offline functionality (PWA)
- Cohesive visual design:
  - Custom logotype integration
  - Section-specific color themes
  - Consistent brand identity throughout the application


## Setup

### Backend
1. Clone the repository
2. Navigate to the `/damp-server` directory
3. Install required packages: `npm install`
4. Set up environment variables in a `.env` file
5. Start the server: `npm start`

### Frontend
1. Navigate to the `/damp` directory
2. Install required packages: `npm install`
3. Start the development server: `npm start`

## Running Tests

- To run backend tests: `npm test` in the `/damp-server` directory
- To run frontend tests: `npm test` in the `/damp` directory

## File & folder structure
DaMP
├── ARCHITECTURE.md
├── CHANGELOG.md
├── damp
│   ├── package.json
│   ├── package-lock.json
│   ├── public
│   └── src
│       ├── App.css
│       ├── App.js
│       ├── App.test.js
│       ├── components
│       │   ├── DailyNutritionSummary.js
│       │   ├── Layout
│       │   │   ├── Footer.js
│       │   │   ├── Header.js
│       │   │   ├── LogoSvg.js
│       │   │   └── Sidebar.js
│       │   ├── MealItem.js
│       │   ├── NetworkStatus.js
│       │   ├── NutritionCalendar.js
│       │   ├── NutritionDisplay.js
│       │   ├── NutritionTrends.js
│       │   ├── PasswordStrength.js
│       │   ├── ProtectedRoute.js
│       │   ├── RecipeCard.js
│       │   ├── RecipeForm.js
│       │   ├── RouteTransition.js
│       │   └── VersionHistory.js
│       ├── constants
│       │   └── nutrition.js
│       ├── contexts
│       │   └── DatabaseContext.js
│       ├── data
│       │   └── sampleNutritionData.js
│       ├── db
│       │   └── index.js
│       ├── index.css
│       ├── index.js
│       ├── logo.svg
│       ├── pages
│       │   ├── AboutFeedback.js
│       │   ├── CreateRecipe.js
│       │   ├── EditRecipe.js
│       │   ├── ForgotPassword.js
│       │   ├── Home.js
│       │   ├── Login.js
│       │   ├── MealPlanner.js
│       │   ├── NotFound.js
│       │   ├── Nutrition.js
│       │   ├── PrivacyPolicy.js
│       │   ├── RecipeSearch.js
│       │   ├── Register.js
│       │   ├── Settings.js
│       │   ├── ShoppingList.js
│       │   ├── TermsOfService.js
│       │   ├── UserProfile.js
│       │   └── ViewRecipe.js
│       ├── reportWebVitals.js
│       ├── routes
│       │   └── index.js
│       ├── services
│       │   ├── api.js
│       │   └── authApi.js
│       ├── service-worker.js
│       ├── serviceWorkerRegistration.js
│       ├── setupTests.js
│       ├── store
│       │   ├── index.js
│       │   ├── slices
│       │   │   ├── authSlice.js
│       │   │   ├── mealPlanSlice.js
│       │   │   ├── recipesSlice.js
│       │   │   ├── shoppingListSlice.js
│       │   │   └── userProfileSlice.js
│       │   └── userSlice.js
│       ├── styles
│       │   └── theme.js
│       ├── utils
│       │   ├── apiConfigTest.js
│       │   └── errorHandler.js
│       └── workers
│           └── mealPlannerWorker.js
├── damp-server
│   ├── create_tables.sql
│   ├── package.json
│   ├── package-lock.json
│   ├── scripts
│   │   ├── generateSecret.js
│   │   ├── initDb.js
│   │   ├── init.sql
│   │   ├── test-endpoints.js
│   │   └── test-login.js
│   ├── src
│   │   └── server.js
│   └── tests
│       └── auth.test.js
├── docs
│   ├── ADRs
│   ├── architecture
│   ├── database
│   ├── design
│   ├── mockups
│   └── plan
├── eslintrc.js
├── LICENSE
├── README.md
└── TODO

## Usage

For detailed usage instructions, please refer to the [User Guide](docs/user_guide.md).

## Contributing

Contact bjorn.kenneth.holmstrom@gmail.com with the subject 'DaMP contribution request' if you'd like to contribute to the project.

## License

See the file LICENSE

## Roadmap

- Enhance offline functionality and sync mechanism
- Implement user authentication and authorization
- Improve UI/UX based on user feedback
- Optimize performance for large datasets
- Implement advanced meal planning algorithms
- Add data visualization for nutritional information
- Expand recipe database and matching functionality
- Implement multi-language support
