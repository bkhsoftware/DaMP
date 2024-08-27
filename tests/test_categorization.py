import pytest
import sqlite3
from app.database.categorization import (
    assign_categories, assign_food_group, assign_nutrient_content,
    assign_allergens, assign_life_stage, assign_plant_based,
    assign_diet_types, assign_processing_level, assign_preparation,
    assign_special_categories
)
from app.database.models import db_connection, create_database

@pytest.fixture(scope="module")
def setup_test_data(conn):
    cursor = conn.cursor()
    
    # Insert test food
    cursor.execute('''
    INSERT OR REPLACE INTO foods (fdcId, description, foodCategory, dataType, publicationDate, lastUpdated)
    VALUES (?, ?, ?, ?, ?, ?)
    ''', (12345, 'Organic Banana', 'Fruits', 'SR Legacy', '2021-10-28', '2023-05-15'))

    # Insert test nutrients
    nutrients = [
        (12345, 1003, 'Protein', 1.1, 'g'),
        (12345, 1007, 'Sodium', 1, 'mg'),
        (12345, 1008, 'Carbohydrate, by difference', 22.8, 'g'),
    ]
    cursor.executemany('''
    INSERT INTO nutrients (foodId, nutrientId, nutrientName, nutrientValue, unitName)
    VALUES (?, ?, ?, ?, ?)
    ''', nutrients)

    # Insert test categories
    categories = [
        ('Fruits', 'Edible fruits'),
        ('Vegetables', 'Edible vegetables'),
        ('High Protein', 'High in protein content'),
        ('Low Sodium', 'Low in sodium content'),
        ('Vegan', 'Contains no animal products'),
        ('Organic', 'Organically produced'),
    ]
    cursor.executemany('INSERT OR IGNORE INTO categories (name, description) VALUES (?, ?)', categories)

    conn.commit()

def test_assign_categories(conn):
    test_food = {
        'fdcId': 12345,
        'description': 'Organic Banana',
        'ingredients': 'banana',
    }
    assign_categories(conn, test_food)

    cursor = conn.cursor()
    cursor.execute('''
    SELECT c.name
    FROM food_categories fc
    JOIN categories c ON fc.category_id = c.id
    WHERE fc.food_id = ?
    ''', (test_food['fdcId'],))

    assigned_categories = [row[0] for row in cursor.fetchall()]

    expected_categories = ['Fruits', 'Vegan', 'Organic', 'Low Sodium']
    for category in expected_categories:
        assert category in assigned_categories, f"'{category}' category not assigned as expected."

    unexpected_categories = ['Vegetables', 'High Protein', 'Contains Gluten']
    for category in unexpected_categories:
        assert category not in assigned_categories, f"'{category}' category assigned unexpectedly."

def test_assign_food_group(conn):
    food_item = {'fdcId': 12345, 'description': 'Organic Banana'}
    assign_food_group(conn, conn.cursor(), food_item, 'organic banana', '', [])
    
    cursor = conn.cursor()
    cursor.execute('SELECT c.name FROM food_categories fc JOIN categories c ON fc.category_id = c.id WHERE fc.food_id = 12345 AND c.name = "Fruits"')
    result = cursor.fetchone()
    assert result is not None, "Fruits category not assigned to banana"

def test_assign_nutrient_content(conn):
    food_item = {'fdcId': 12345, 'description': 'Organic Banana', 'servingSize': 100}
    nutrients = [{'nutrientName': 'Sodium', 'amount': 1, 'unitName': 'mg'}]
    assign_nutrient_content(conn, conn.cursor(), food_item, 'organic banana', '', nutrients)
    
    cursor = conn.cursor()
    cursor.execute('SELECT c.name FROM food_categories fc JOIN categories c ON fc.category_id = c.id WHERE fc.food_id = 12345 AND c.name = "Low Sodium"')
    result = cursor.fetchone()
    assert result is not None, "Low Sodium category not assigned to banana"

    # Add more test methods for other assignment functions...

if __name__ == '__main__':
    unittest.main()
