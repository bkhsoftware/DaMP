# Changelog

All notable changes to the DaMP project will be documented in this file.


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
