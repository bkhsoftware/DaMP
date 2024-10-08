import pytest
import sqlite3
from unittest.mock import patch
from app.database.operations import bulk_insert_foods
from app.database.categorization import (
    assign_categories, assign_food_group, assign_nutrient_content,
    assign_allergens, assign_life_stage, assign_plant_based,
    assign_diet_types, assign_processing_level, assign_preparation,
    assign_special_categories
)

@pytest.fixture(scope="function")
def db_conn():
    conn = sqlite3.connect(':memory:')
    cursor = conn.cursor()

    
    # Create necessary tables
    cursor.executescript('''
        CREATE TABLE foods (
            fdcId INTEGER PRIMARY KEY,
            description TEXT,
            dataType TEXT,
            publicationDate TEXT
        );
        
        CREATE TABLE nutrients (
            id INTEGER PRIMARY KEY,
            foodId INTEGER,
            nutrientName TEXT,
            nutrientValue REAL,
            unitName TEXT,
            FOREIGN KEY (foodId) REFERENCES foods(fdcId)
        );
        
        CREATE TABLE categories (
            id INTEGER PRIMARY KEY,
            name TEXT UNIQUE
        );
        
        CREATE TABLE food_categories (
            food_id INTEGER,
            category_id INTEGER,
            FOREIGN KEY (food_id) REFERENCES foods(fdcId),
            FOREIGN KEY (category_id) REFERENCES categories(id),
            PRIMARY KEY (food_id, category_id)
        );
    ''')
    
    # Insert some sample categories
    sample_categories = [
        'Fruits', 'Vegetables', 'Meat', 'Dairy', 'Grains',
        'High Protein', 'Low Sodium', 'Vegan', 'Organic', 'Processed'
    ]
    cursor.executemany('INSERT INTO categories (name) VALUES (?)',
                       [(category,) for category in sample_categories])
    
    conn.commit()
    yield conn
    conn.close()

def test_bulk_insert_foods(db_conn):
    foods = [
        {'fdcId': 1, 'description': 'Apple', 'dataType': 'Sample', 'publicationDate': '2023-01-01'},
        {'fdcId': 2, 'description': 'Banana', 'dataType': 'Sample', 'publicationDate': '2023-01-01'}
    ]
    bulk_insert_foods(foods, db_conn)
    cursor = db_conn.cursor()
    cursor.execute('SELECT COUNT(*) FROM foods')
    count = cursor.fetchone()[0]
    assert count == 2

@patch('app.database.categorization.batch_insert_categories')
def test_assign_food_group(mock_batch_insert, db_conn):
    food_item = {'fdcId': 1, 'description': 'Fresh apple'}
    assign_food_group(db_conn, db_conn.cursor, food_item, 'fresh apple', '', [])
    mock_batch_insert.assert_called_with(db_conn, db_conn.cursor, [(1, 'Fruits')])

@patch('app.database.categorization.batch_insert_categories')
def test_assign_nutrient_content(mock_batch_insert, db_conn):
    food_item = {'fdcId': 1, 'description': 'High protein bar', 'servingSize': 100}
    nutrients = [{'nutrientName': 'Protein', 'amount': 25, 'unitName': 'g'}]
    assign_nutrient_content(db_conn, db_conn.cursor, food_item, 'high protein bar', '', nutrients)
    mock_batch_insert.assert_called_with(db_conn, db_conn.cursor, [(1, 'High Protein')])

@patch('app.database.categorization.batch_insert_categories')
def test_assign_allergens(mock_batch_insert, db_conn):
    food_item = {'fdcId': 1, 'description': 'Peanut butter'}
    assign_allergens(db_conn, db_conn.cursor, food_item, 'peanut butter', 'peanuts', [])
    mock_batch_insert.assert_called_with(db_conn, db_conn.cursor, [(1, 'Contains Dairy'), (1, 'Contains Nuts'), (1, 'Contains Peanuts')])

@patch('app.database.categorization.batch_insert_categories')
def test_assign_life_stage(mock_batch_insert, db_conn):
    food_item = {'fdcId': 1, 'description': 'Baby food puree'}
    assign_life_stage(db_conn, db_conn.cursor, food_item, 'baby food puree', '', [])
    mock_batch_insert.assert_called_with(db_conn, db_conn.cursor, [(1, 'Baby Food')])

@patch('app.database.categorization.batch_insert_categories')
def test_assign_plant_based(mock_batch_insert, db_conn):
    food_item = {'fdcId': 1, 'description': 'Tofu'}
    assign_plant_based(db_conn, db_conn.cursor, food_item, 'tofu', 'soybeans', [])
    mock_batch_insert.assert_called_with(db_conn, db_conn.cursor, [(1, 'Whole Food Plant-Based')])

@patch('app.database.categorization.batch_insert_categories')
def test_assign_diet_types(mock_batch_insert, db_conn):
    food_item = {'fdcId': 1, 'description': 'Vegan burger'}
    assign_diet_types(db_conn, db_conn.cursor, food_item, 'vegan burger', 'plant-based ingredients', [])
    mock_batch_insert.assert_called_with(db_conn, db_conn.cursor, [(1, 'Strict vegetarian'), (1, 'Vegan'), (1, 'Lacto-Vegetarian'), (1,'Pescatarian')])

@patch('app.database.categorization.batch_insert_categories')
def test_assign_processing_level(mock_batch_insert, db_conn):
    food_item = {'fdcId': 1, 'description': 'Canned soup'}
    assign_processing_level(db_conn, db_conn.cursor, food_item, 'canned soup', 'water, vegetables, salt', [])
    mock_batch_insert.assert_called_with(db_conn, db_conn.cursor, [(1, 'Processed')])

@patch('app.database.categorization.batch_insert_categories')
def test_assign_preparation(mock_batch_insert, db_conn):
    food_item = {'fdcId': 1, 'description': 'Fried chicken'}
    assign_preparation(db_conn, db_conn.cursor, food_item, 'fried chicken', '', [])
    mock_batch_insert.assert_called_with(db_conn, db_conn.cursor, [(1, 'Fried')])

@patch('app.database.categorization.batch_insert_categories')
def test_assign_special_categories(mock_batch_insert, db_conn):
    food_item = {'fdcId': 1, 'description': 'Organic quinoa'}
    assign_special_categories(db_conn, db_conn.cursor, food_item, 'organic quinoa', '', [])
    mock_batch_insert.assert_called_with(db_conn, db_conn.cursor, [(1, 'Organic')])

@patch('app.database.categorization.assign_food_group')
@patch('app.database.categorization.assign_nutrient_content')
@patch('app.database.categorization.assign_allergens')
@patch('app.database.categorization.assign_life_stage')
@patch('app.database.categorization.assign_plant_based')
@patch('app.database.categorization.assign_diet_types')
@patch('app.database.categorization.assign_processing_level')
@patch('app.database.categorization.assign_preparation')
@patch('app.database.categorization.assign_special_categories')

def test_assign_categories(*mocks):
    db_conn = sqlite3.connect(':memory:')
    cursor = db_conn.cursor()
    
    # Create necessary tables
    cursor.executescript('''
        CREATE TABLE foods (
            fdcId INTEGER PRIMARY KEY,
            description TEXT,
            dataType TEXT,
            publicationDate TEXT
        );

        CREATE TABLE nutrients (
            id INTEGER PRIMARY KEY,
            foodId INTEGER,
            nutrientId INTEGER,
            nutrientName TEXT,
            nutrientValue REAL,
            unitName TEXT,
            FOREIGN KEY (foodId) REFERENCES foods (fdcId)
        );

        CREATE TABLE categories (
            id INTEGER PRIMARY KEY,
            name TEXT UNIQUE
        );

        CREATE TABLE food_categories (
            food_id INTEGER,
            category_id INTEGER,
            FOREIGN KEY (food_id) REFERENCES foods(fdcId),
            FOREIGN KEY (category_id) REFERENCES categories(id),
            PRIMARY KEY (food_id, category_id)
        );
    ''')
    db_conn.commit()

    food_item = {
        'fdcId': 1,
        'description': 'Organic apple',
        'ingredients': 'organic apples',
        'dataType': 'Sample',
        'publicationDate': '2023-01-01'
    }
    assign_categories(db_conn, food_item)
    for mock in mocks:
        mock.assert_called_once()
    
    db_conn.close()

if __name__ == '__main__':
    unittest.main()
