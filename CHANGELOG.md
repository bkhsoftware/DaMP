# Changelog

All notable changes to the DaMP project will be documented in this file.

## [0.8.0] - 2025-01-14

### Added
- Comprehensive form accessibility improvements:
  - Enhanced login and registration forms with ARIA attributes and error handling
  - Improved password strength component with live announcements
  - Enhanced recipe form with proper form controls and dynamic content handling
- New accessibility features:
  - Error summaries with focusable links to form fields
  - Live regions for dynamic content updates
  - Improved keyboard navigation
  - Better screen reader support
  - Enhanced focus management

### Changed
- Updated form validation to provide better feedback
- Improved form structure with proper ARIA attributes
- Enhanced user feedback mechanisms
- Better error state handling and announcements

### Fixed
- Form accessibility issues:
  - Missing ARIA attributes
  - Improper error associations
  - Focus management problems
  - Unclear validation feedback

## [0.7.1] - 2024-10-20

### Added
- Implemented Redux selector memoization for improved performance
  - Added memoized selectors for recipes
  - Added memoized selectors for meal plans
  - Added memoized selectors for shopping lists
- Implemented virtualized scrolling for recipe list
  - Added windowing for efficient rendering of large lists
  - Implemented infinite scroll functionality
  - Added optimized grid layout for recipe cards

### Changed
- Improved recipe search performance with optimized list rendering
- Enhanced state management with centralized Redux selectors
- Optimized shopping list state management
- Updated pagination logic with custom hooks

### Fixed
- Resolved performance issues with large recipe lists
- Fixed duplicate state management in shopping list
- Improved scroll performance in recipe search

## [0.7.0] - 2024-10-19

### Added
- Comprehensive user profile management:
  - Profile picture upload and management
  - Health goals system with categorized presets and custom goals
  - Persistent profile changes using IndexedDB/Dexie.js
  - Diet type selection and physical metrics tracking
- Advanced nutrition tracking system:
  - Daily nutrition summary with progress visualization
  - Nutritional trends analysis with interactive charts
  - Calendar view for historical nutrition data
  - Meal scores and nutritional breakdowns
  - Comprehensive vitamin and mineral tracking

### Changed
- Enhanced profile UI with Material-UI components and section-specific theming
- Improved data persistence layer for better offline support
- Updated nutrition visualization components for better user experience

### Fixed
- Resolved profile data persistence issues
- Improved profile image handling and validation
- Enhanced error handling in profile management

## [0.6.1] - 2024-10-17

### Added
- Integrated custom logotype into the application header
- Added themed colors to header text matching the logotype design
- Updated header background to match logotype style

### Changed
- Refreshed section-based theming with consistent color usage:
  - Orange theme for Meal Planner section
  - Green theme for Recipe section
  - Blue theme for Shopping List section
- Updated header layout with new logo and text styling
- Enhanced UI consistency across sections with themed color schemes

### Fixed
- Corrected logotype SVG implementation for better visual quality
- Fixed menu alignment in header with new logo integration

## [0.6.0] - 2024-10-16

### Added
- Enhanced meal planning algorithm with comprehensive nutritional calculations
- Detailed nutrition display with progress tracking and meal scores
- Integrated shopping list generation from meal plans
- Tab-based meal plan interface (Meals, Nutrition, Shopping)
- Consolidated shopping list functionality (standalone and meal plan integration)

### Changed
- Moved nutrition constants to shared constants file
- Improved meal plan UI with collapsible meal cards
- Enhanced shopping list UI with better categorization and sorting
- Updated database operations to support enhanced meal plan structure

### Fixed
- Fixed database operations for meal plan storage and retrieval
- Resolved component export/import inconsistencies
- Improved error handling in meal plan generation

## [0.5.0] - 2024-10-15

### Added
- Implemented IndexedDB with Dexie.js for local data storage
- Created database schema for offline-first functionality
- Added comprehensive error handling for database operations
- Implemented transaction support for data operations
- Added data models for MealPlan, Recipe, and ShoppingList

### Changed
- Refactored database operations to use consistent error handling pattern
- Updated database initialization process for better reliability
- Improved sync queue mechanism for offline operations

### Fixed
- Resolved IndexedDB initialization issues
- Fixed transaction handling in database operations

## [0.4.0] - 2024-10-09

### Added
- Implemented frontend using React and Material-UI
- Set up Redux for state management
- Created basic PWA functionality
- Implemented frontend routing
- Added user profile management UI
- Created meal planner interface
- Implemented shopping list functionality
- Added recipe search and viewing capability
- Integrated frontend with backend API
- Implemented basic offline functionality

### Changed
- Refactored backend to work with the new frontend
- Updated API endpoints to match frontend requirements
- Improved error handling and input validation

### Fixed
- Resolved CORS issues between frontend and backend
- Fixed routing issues in the frontend application

## [0.3.0] - 2024-10-01

### Added
- Implemented basic API endpoints for foods, categories, and nutrients
- Set up PostgreSQL database connection
- Added input validation using Joi
- Implemented basic error handling for API endpoints

### Changed
- Updated database schema to match existing food data structure
- Refactored API endpoints to align with database schema

### Fixed
- Resolved issues with nutrient data insertion and retrieval

## [0.2.0] - 2024-09-10

### Added
- Implemented core meal planning algorithm
- Created centralized test setup for consistent database initialization across tests
- Added more comprehensive logging for debugging

### Changed
- Refactored test suite to use centralized test setup
- Improved error handling and debugging in test setup
- Updated database fixtures for more robust testing

### Fixed
- Resolved issues with database table creation in test environment
- Fixed inconsistencies in test database setup across different test files

## [0.1.0] - 2024-08-27

### Added
- Initial project setup
- Basic database structure for food items and categories
- Food categorization system
- Unit tests and performance tests for database operations
- UI mockups for key screens (Home, Meal Planner, Settings, User Profile)
- README.md with project overview and setup instructions

### Changed
- Refined database structure based on performance tests and code review

### Fixed
- Issues with database connections in performance tests
- Bulk insertion and categorization in test functions
