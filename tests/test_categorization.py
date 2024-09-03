import pytest
import sqlite3
from app.database.categorization import (
    assign_categories, assign_food_group, assign_nutrient_content,
    assign_allergens, assign_life_stage, assign_plant_based,
    assign_diet_types, assign_processing_level, assign_preparation,
    assign_special_categories 
)
from app.database.models import db_connection, create_database
from app.utils.config import NUTRIENT_THRESHOLDS

@pytest.fixture(scope="function")
def setup_categories(conn):
    cursor = conn.cursor()
    categories = [
        "High Protein", "Low Sodium", "Contains Nuts", "Baby Food",
        "Pescatarian", "Keto", "Minimally Processed", "Processed",
        "Organic", "Fermented", "Fruits", "Vegetables", "Vegan",
        "Whole Food Plant-Based", "Raw"
    ]
    for category in categories:
        cursor.execute("INSERT OR IGNORE INTO categories (name) VALUES (?)", (category,))
    conn.commit()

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

def test_assign_nutrient_content(conn, setup_categories):
    food_item = {'fdcId': 12345, 'description': 'High Protein Snack', 'servingSize': 100}
    nutrients = [
        {'nutrientName': 'Protein', 'amount': 21, 'unitName': 'g'},
        {'nutrientName': 'Sodium', 'amount': 50, 'unitName': 'mg'}
    ]
    
    print(f"NUTRIENT_THRESHOLDS: {NUTRIENT_THRESHOLDS}")
    
    assign_nutrient_content(conn, conn.cursor(), food_item, 'high protein snack', '', nutrients)
    
    cursor = conn.cursor()
    cursor.execute('SELECT c.name FROM food_categories fc JOIN categories c ON fc.category_id = c.id WHERE fc.food_id = 12345')
    assigned_categories = cursor.fetchall()
    print("Assigned categories:")
    for category in assigned_categories:
        print(category[0])
    
    high_protein = next((cat for cat in assigned_categories if cat[0] == "High Protein"), None)
    assert high_protein is not None, "High Protein category not assigned"

def test_assign_allergens(conn, setup_categories):
    food_item = {'fdcId': 12346, 'description': 'Peanut Butter'}
    assign_allergens(conn, conn.cursor(), food_item, 'peanut butter', 'peanuts, salt', [])
    
    cursor = conn.cursor()
    cursor.execute('SELECT c.name FROM food_categories fc JOIN categories c ON fc.category_id = c.id WHERE fc.food_id = 12346 AND c.name = "Contains Nuts"')
    result = cursor.fetchone()
    assert result is not None, "Contains Nuts category not assigned"

def test_assign_life_stage(conn, setup_categories):
    food_item = {'fdcId': 12347, 'description': 'Baby Food: Pureed Carrots'}
    assign_life_stage(conn, conn.cursor(), food_item, 'baby food: pureed carrots', 'carrots', [])
    
    cursor = conn.cursor()
    cursor.execute('SELECT c.name FROM food_categories fc JOIN categories c ON fc.category_id = c.id WHERE fc.food_id = 12347 AND c.name = "Baby Food"')
    result = cursor.fetchone()
    assert result is not None, "Baby Food category not assigned"

def test_assign_plant_based(conn, setup_categories):
    food_item = {'fdcId': 12348, 'description': 'Whole Grain Brown Rice'}
    assign_plant_based(conn, conn.cursor(), food_item, 'whole grain brown rice', 'brown rice', [])
    
    cursor = conn.cursor()
    cursor.execute('SELECT c.name FROM food_categories fc JOIN categories c ON fc.category_id = c.id WHERE fc.food_id = 12348 AND c.name = "Whole Food Plant-Based"')
    result = cursor.fetchone()
    assert result is not None, "Whole Food Plant-Based category not assigned"

def test_assign_diet_types(conn, setup_categories):
    food_item = {'fdcId': 12349, 'description': 'Grilled Salmon'}
    nutrients = [
        {'nutrientName': 'Carbohydrate, by difference', 'amount': 0, 'unitName': 'g'},
        {'nutrientName': 'Protein', 'amount': 20, 'unitName': 'g'}
    ]
    
    assign_diet_types(conn, conn.cursor(), food_item, 'grilled salmon', 'salmon', nutrients)
    
    cursor = conn.cursor()
    cursor.execute('SELECT c.name FROM food_categories fc JOIN categories c ON fc.category_id = c.id WHERE fc.food_id = 12349')
    assigned_categories = cursor.fetchall()
    print("Assigned categories for Grilled Salmon:")
    for category in assigned_categories:
        print(category[0])
    
    pescatarian = next((cat for cat in assigned_categories if cat[0] == "Pescatarian"), None)
    assert pescatarian is not None, "Pescatarian category not assigned"

def test_assign_processing_level(conn, setup_categories):
    food_item = {'fdcId': 12350, 'description': 'Fresh Apple'}
    assign_processing_level(conn, conn.cursor(), food_item, 'fresh apple', 'apple', [])
    
    cursor = conn.cursor()
    cursor.execute('SELECT c.name FROM food_categories fc JOIN categories c ON fc.category_id = c.id WHERE fc.food_id = 12350 AND c.name IN ("Minimally Processed", "Processed")')
    result = cursor.fetchone()
    assert result is not None, "Processing level category not assigned"

    # Print debug information
    print("Assigned processing level for Fresh Apple:")
    if result:
        print(result[0])
    else:
        print("No processing level assigned")

def test_assign_preparation(conn, setup_categories):
    food_item = {'fdcId': 12351, 'description': 'Raw Carrot Sticks'}
    assign_preparation(conn, conn.cursor(), food_item, 'raw carrot sticks', 'carrots', [])
    
    cursor = conn.cursor()
    cursor.execute('SELECT c.name FROM food_categories fc JOIN categories c ON fc.category_id = c.id WHERE fc.food_id = 12351 AND c.name = "Raw"')
    result = cursor.fetchone()
    assert result is not None, "Raw category not assigned"

def test_assign_special_categories(conn, setup_categories):
    food_item = {'fdcId': 12352, 'description': 'Organic Yogurt'}
    assign_special_categories(conn, conn.cursor(), food_item, 'organic yogurt', 'milk, live cultures', [])
    
    cursor = conn.cursor()
    cursor.execute('SELECT c.name FROM food_categories fc JOIN categories c ON fc.category_id = c.id WHERE fc.food_id = 12352 AND c.name = "Organic"')
    result = cursor.fetchone()
    assert result is not None, "Organic category not assigned"

    cursor.execute('SELECT c.name FROM food_categories fc JOIN categories c ON fc.category_id = c.id WHERE fc.food_id = 12352 AND c.name = "Fermented"')
    result = cursor.fetchone()
    assert result is not None, "Fermented category not assigned"

    # Add more test methods for other assignment functions...

if __name__ == '__main__':
    unittest.main()
