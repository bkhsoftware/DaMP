# DaMP: Diet and Meal Planner

DaMP (Diet and Meal Planner) is an application designed to provide optimal diet plans based on nutritional data from various food sources. It presents meal schedules while considering factors such as daily calorie intake and recommended daily intake (RDI) of nutrients.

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
- Basic UI mockups created for key screens
- Basic API endpoints implemented for foods, categories, and nutrients
- PostgreSQL database set up and connected to the application
- Basic error handling and input validation implemented

## Features

- Food database with nutritional information
- Food categorization system
- Meal planning functionality
- User profile management (planned)
- Recipe search and integration (planned)
- Shopping list generation (planned)
- Notification system (planned)

## Setup

1. Clone the repository
2. Install required packages: `pip install -r requirements.txt`
3. Run the database setup script: `python setup_database.py`

## Running Tests

- To run all tests: `pytest`
- To run unit tests only: `pytest tests/`
- To run performance tests: `pytest performance_tests/`

## Usage

For detailed usage instructions, please refer to the [User Guide](docs/user_guide.md).

## File and folder structure

DaMP
├── app
│   ├── api
│   │   ├── food_data_central.py
│   │   └── __init__.py
│   ├── database
│   │   ├── categorization.py
│   │   ├── __init__.py
│   │   ├── main.py
│   │   ├── models.py
│   │   ├── operations.py
│   │   ├── queries.py
│   │   └── setup_test_database.py
│   ├── __init__.py
│   ├── recipes.py
│   └── utils
│       ├── config.py
│       └── __init__.py
├── app.py
├── CHANGELOG.md
├── conftest.py
├── deprecated
│   ├── database.py
│   ├── lowercase_food_groups.py
│   └── setup_test_database.py
├── food_data.db
├── __init__.py
├── LICENSE
├── performance_tests
│   ├── conftest.py
│   ├── __init__.py
│   ├── run_all_tests.py
│   ├── test_batch_processing.py
│   ├── test_bulk_operations.py
│   ├── test_database_queries.py
│   ├── test_execution_time.py
│   ├── test_memory_usage.py
│   ├── test_profiling.py
│   ├── test_stress.py
│   └── utils.py
├── README.md
├── requirements.txt
├── setup.py
├── test_food_data.db
├── tests
│   ├── conftest.py
│   ├── __init__.py
│   ├── test_categorization.py
│   ├── test_database.py
│   └── test_integration.py
└── TODO
    ├── add_doc_strings.md
    ├── consider_edge_cases.md
    ├── performance-analysis.md
    └── testing.md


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
