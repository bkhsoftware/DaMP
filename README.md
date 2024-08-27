# DaMP: Diet and Meal Planner

DaMP (Diet and Meal Planner) is an application designed to provide optimal diet plans based on nutritional data from various food sources. It presents meal schedules while considering factors such as daily calorie intake and recommended daily intake (RDI) of nutrients.

## Project Goals

- Generate personalized meal plans based on nutritional requirements
- Present meal schedules in an easy-to-use interface
- Ensure nutrient intake stays within RDI +/- a specified percentage over a week or month
- Match generated meal plans with cooking recipes
- Provide a freely distributable application

## Current Status

- Database structure assembly is nearly complete
- Basic UI mockups have been created for key screens

## Features

- Food database with nutritional information
- User profile management
- Meal planning functionality
- Recipe search and integration
- Shopping list generation
- Notification system

## Setup

1. Clone the repository
2. Install required packages: `pip install -r requirements.txt`
3. Run the database setup script: `python setup_database.py`

## Running Tests

- To run unit tests: `pytest tests/`
- To run performance tests: `python -m performance_tests.run_all_tests`

## Usage

For detailed usage instructions, please refer to the [User Guide](docs/user_guide.md).

## Contributing

Contact bjorn.kenneth.holmstrom@gmail.com with the subject 'DaMP contribution request' if you'd like to contribute to the project.

## License

See the file LICENSE

## Roadmap

- Complete database structure and population
- Implement core meal planning algorithm
- Develop user interface based on mockups
- Integrate recipe matching functionality
- Implement shopping list generation
- Add notification system
- Conduct user testing and gather feedback
- Prepare for initial release

