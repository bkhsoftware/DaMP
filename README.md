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
- Core meal planning algorithm implemented
- Comprehensive test suite with unit tests and performance tests
- Basic UI implemented for key screens (Home, Meal Planner, Recipes, Shopping List, User Profile)
- API endpoints implemented for foods, categories, nutrients, meal plans, and user profiles
- PostgreSQL database set up and connected to the application
- Error handling and input validation implemented
- Frontend built with React and Material-UI (MUI)
- State management implemented with Redux Toolkit
- Basic PWA functionality implemented

## Features

- Food database with nutritional information
- Food categorization system
- Meal planning functionality
- User profile management
- Recipe search and integration
- Shopping list generation
- Offline functionality (PWA)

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
