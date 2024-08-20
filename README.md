# Food Database and Categorization System

This project implements a food database and categorization system, capable of categorizing food items based on various criteria including nutritional content, dietary patterns, and special categories.

## Setup

1. Clone the repository
2. Install required packages: `pip install -r requirements.txt`
3. Run the database setup script: `python setup_database.py`

## Running Tests

- To run unit tests: `pytest tests/`
- To run performance tests: `python -m performance_tests.run_all_tests`

## Usage

These usage instructions provide a basic overview of how to:

1. Set up the database
2. Add food items
3. Query food items
4. Categorize food items
5. Retrieve categories for a food item
6. Run performance tests

### Setting Up the Database

1. Ensure you have SQLite installed on your system.
2. Run the database setup script:

This will create the necessary tables in your database.

### Adding Food Items

To add a new food item to the database:

```python
from database.models import db_connection
from database.categorization import assign_categories

food_item = {
 "fdcId": 12345,
 "description": "Organic Banana",
 "ingredients": "Organic Banana",
 "foodCategory": "Fruits",
 "dataType": "Sample",
 "publicationDate": "2023-05-20"
}

with db_connection() as conn:
 cursor = conn.cursor()
 cursor.execute('''
 INSERT INTO foods (fdcId, description, foodCategory, dataType, publicationDate)
 VALUES (?, ?, ?, ?, ?)
 ''', (food_item['fdcId'], food_item['description'], food_item['foodCategory'], 
       food_item['dataType'], food_item['publicationDate']))
 conn.commit()

assign_categories(food_item)

```

To retrieve food items from the database:

from database.models import db_connection

```
def get_food_by_category(category):
    with db_connection() as conn:
        cursor = conn.cursor()
        cursor.execute('''
        SELECT * FROM foods WHERE foodCategory = ?
        ''', (category,))
        return cursor.fetchall()

fruits = get_food_by_category('Fruits')
for fruit in fruits:
    print(fruit)
```

To categorize an existing food item:

```
from database.categorization import assign_categories

food_item = {
    "fdcId": 12345,
    "description": "Organic Banana",
    "ingredients": "Organic Banana"
}

assign_categories(food_item)
```

To get the categories assigned to a food item:

```
from database.models import db_connection

def get_categories_for_food(fdcId):
    with db_connection() as conn:
        cursor = conn.cursor()
        cursor.execute('''
        SELECT c.name
        FROM food_categories fc
        JOIN categories c ON fc.category_id = c.id
        WHERE fc.food_id = ?
        ''', (fdcId,))
        return [row[0] for row in cursor.fetchall()]

categories = get_categories_for_food(12345)
print(f"Categories for food 12345: {categories}")
```

To run performance tests on your system:
python -m performance_tests.run_all_tests

This will run a series of tests to measure the performance of various operations in your system.
For more detailed information on specific functionalities, please refer to the documentation in the respective Python files.

## Contributing

Contact bjorn.kenneth.holmstrom@gmail.com with the subject 'DaMP contribution request' if you'd like to contribute to the project

## License

See the file LICENSE
