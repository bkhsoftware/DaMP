import pytest
from app.database.categorization import (
    assign_categories, assign_food_group, assign_nutrient_content,
    assign_allergens, assign_life_stage, assign_plant_based,
    assign_diet_types, assign_processing_level, assign_preparation,
    assign_special_categories, assign_dairy_and_gluten
)
from app.utils.config import NUTRIENT_THRESHOLDS
from .test_setup import setup_test_database

@pytest.fixture(scope="module")
def db_conn():
    conn = setup_test_database()
    yield conn
    conn.close()

def test_assign_categories(db_conn):
    test_food = {
        'fdcId': 12345,
        'description': 'Organic Banana',
        'ingredients': 'banana',
    }
    assign_categories(db_conn, test_food)

    cursor = db_conn.cursor()
    cursor.execute('''
    SELECT c.name
    FROM food_categories fc
    JOIN categories c ON fc.category_id = c.id
    WHERE fc.food_id = ?
    ''', (test_food['fdcId'],))

    assigned_categories = [row[0] for row in cursor.fetchall()]
    print(f"Assigned categories for Organic Banana: {assigned_categories}")

    expected_categories = ['Fruits', 'Vegan', 'Organic']
    for category in expected_categories:
        assert category in assigned_categories, f"'{category}' category not assigned as expected."

    # Check if 'Low Sodium' is assigned, and if not, print the sodium content
    if 'Low Sodium' not in assigned_categories:
        cursor.execute('''
        SELECT nutrientValue
        FROM nutrients
        WHERE foodId = ? AND nutrientName = 'Sodium'
        ''', (test_food['fdcId'],))
        sodium_content = cursor.fetchone()
        print(f"Sodium content for Organic Banana: {sodium_content[0] if sodium_content else 'Not found'}")

    # Additional categories that might be assigned
    possible_categories = ['Low Sodium', 'Minimally Processed']
    for category in possible_categories:
        if category in assigned_categories:
            print(f"'{category}' category is assigned.")
        else:
            print(f"'{category}' category is not assigned.")

def test_assign_food_group(db_conn):
    food_item = {'fdcId': 12345, 'description': 'Organic Banana'}
    assign_food_group(db_conn, db_conn.cursor(), food_item, 'organic banana', '', [])
    
    cursor = db_conn.cursor()
    cursor.execute('SELECT c.name FROM food_categories fc JOIN categories c ON fc.category_id = c.id WHERE fc.food_id = 12345 AND c.name = "Fruits"')
    result = cursor.fetchone()
    assert result is not None, "Fruits category not assigned to banana"

def test_assign_nutrient_content(db_conn):
    food_item = {'fdcId': 12345, 'description': 'High Protein Snack', 'servingSize': 100}
    nutrients = [
        {'nutrientName': 'Protein', 'amount': 21, 'unitName': 'g'},
        {'nutrientName': 'Sodium', 'amount': 50, 'unitName': 'mg'}
    ]
    
    print(f"NUTRIENT_THRESHOLDS: {NUTRIENT_THRESHOLDS}")
    
    assign_nutrient_content(db_conn, db_conn.cursor(), food_item, 'high protein snack', '', nutrients)
    
    cursor = db_conn.cursor()
    cursor.execute('SELECT c.name FROM food_categories fc JOIN categories c ON fc.category_id = c.id WHERE fc.food_id = 12345')
    assigned_categories = cursor.fetchall()
    print("Assigned categories:")
    for category in assigned_categories:
        print(category[0])
    
    high_protein = next((cat for cat in assigned_categories if cat[0] == "High Protein"), None)
    assert high_protein is not None, "High Protein category not assigned"

def test_assign_allergens(db_conn):
    food_item = {'fdcId': 12346, 'description': 'Peanut Butter'}
    assign_allergens(db_conn, db_conn.cursor(), food_item, 'peanut butter', 'peanuts, salt', [])
    
    cursor = db_conn.cursor()
    cursor.execute('SELECT c.name FROM food_categories fc JOIN categories c ON fc.category_id = c.id WHERE fc.food_id = 12346 AND c.name = "Contains Nuts"')
    result = cursor.fetchone()
    assert result is not None, "Contains Nuts category not assigned"

def test_assign_life_stage(db_conn):
    food_item = {'fdcId': 12347, 'description': 'Baby Food: Pureed Carrots'}
    assign_life_stage(db_conn, db_conn.cursor(), food_item, 'baby food: pureed carrots', 'carrots', [])
    
    cursor = db_conn.cursor()
    cursor.execute('SELECT c.name FROM food_categories fc JOIN categories c ON fc.category_id = c.id WHERE fc.food_id = 12347 AND c.name = "Baby Food"')
    result = cursor.fetchone()
    assert result is not None, "Baby Food category not assigned"

def test_assign_plant_based(db_conn):
    food_item = {'fdcId': 12348, 'description': 'Whole Grain Brown Rice'}
    assign_plant_based(db_conn, db_conn.cursor(), food_item, 'whole grain brown rice', 'brown rice', [])
    
    cursor = db_conn.cursor()
    cursor.execute('SELECT c.name FROM food_categories fc JOIN categories c ON fc.category_id = c.id WHERE fc.food_id = 12348 AND c.name = "Whole Food Plant-Based"')
    result = cursor.fetchone()
    assert result is not None, "Whole Food Plant-Based category not assigned"

def test_assign_diet_types(db_conn):
    food_item = {'fdcId': 12349, 'description': 'Grilled Salmon'}
    nutrients = [
        {'nutrientName': 'Carbohydrate, by difference', 'amount': 0, 'unitName': 'g'},
        {'nutrientName': 'Protein', 'amount': 20, 'unitName': 'g'}
    ]
    
    assign_diet_types(db_conn, db_conn.cursor(), food_item, 'grilled salmon', 'salmon', nutrients)
    
    cursor = db_conn.cursor()
    cursor.execute('SELECT c.name FROM food_categories fc JOIN categories c ON fc.category_id = c.id WHERE fc.food_id = 12349')
    assigned_categories = cursor.fetchall()
    print("Assigned categories for Grilled Salmon:")
    for category in assigned_categories:
        print(category[0])
    
    pescatarian = next((cat for cat in assigned_categories if cat[0] == "Pescatarian"), None)
    assert pescatarian is not None, "Pescatarian category not assigned"

def test_assign_processing_level(db_conn):
    food_item = {'fdcId': 12350, 'description': 'Fresh Apple'}
    assign_processing_level(db_conn, db_conn.cursor(), food_item, 'fresh apple', 'apple', [])
    
    cursor = db_conn.cursor()
    cursor.execute('SELECT c.name FROM food_categories fc JOIN categories c ON fc.category_id = c.id WHERE fc.food_id = 12350 AND c.name IN ("Minimally Processed", "Processed")')
    result = cursor.fetchone()
    assert result is not None, "Processing level category not assigned"

    # Print debug information
    print("Assigned processing level for Fresh Apple:")
    if result:
        print(result[0])
    else:
        print("No processing level assigned")

def test_assign_preparation(db_conn):
    food_item = {'fdcId': 12351, 'description': 'Raw Carrot Sticks'}
    assign_preparation(db_conn, db_conn.cursor(), food_item, 'raw carrot sticks', 'carrots', [])
    
    cursor = db_conn.cursor()
    cursor.execute('SELECT c.name FROM food_categories fc JOIN categories c ON fc.category_id = c.id WHERE fc.food_id = 12351 AND c.name = "Raw"')
    result = cursor.fetchone()
    assert result is not None, "Raw category not assigned"

def test_assign_special_categories(db_conn):
    food_item = {'fdcId': 12352, 'description': 'Organic Yogurt'}
    assign_special_categories(db_conn, db_conn.cursor(), food_item, 'organic yogurt', 'milk, live cultures', [])
    
    cursor = db_conn.cursor()
    cursor.execute('SELECT c.name FROM food_categories fc JOIN categories c ON fc.category_id = c.id WHERE fc.food_id = 12352 AND c.name = "Organic"')
    result = cursor.fetchone()
    assert result is not None, "Organic category not assigned"

    cursor.execute('SELECT c.name FROM food_categories fc JOIN categories c ON fc.category_id = c.id WHERE fc.food_id = 12352 AND c.name = "Fermented"')
    result = cursor.fetchone()
    assert result is not None, "Fermented category not assigned"

def test_assign_dairy_and_gluten(db_conn):
    # First, ensure the categories exist
    cursor = db_conn.cursor()
    cursor.executemany('INSERT OR IGNORE INTO categories (name) VALUES (?)', 
                       [('Contains Dairy',), ('Contains Gluten',)])
    db_conn.commit()

    food_item = {'fdcId': 12353, 'description': 'Whole Wheat Bread with Milk'}
    assign_dairy_and_gluten(db_conn, db_conn.cursor(), food_item, 'whole wheat bread with milk', 'wheat flour, milk, yeast, salt', [])
    
    cursor = db_conn.cursor()
    
    # Check all categories in the database
    cursor.execute('SELECT name FROM categories')
    all_categories = [row[0] for row in cursor.fetchall()]
    print(f"All categories in database: {all_categories}")

    # Check assigned categories
    cursor.execute('SELECT c.name FROM food_categories fc JOIN categories c ON fc.category_id = c.id WHERE fc.food_id = 12353')
    assigned_categories = [row[0] for row in cursor.fetchall()]
    print(f"Assigned categories: {assigned_categories}")

    assert "Contains Dairy" in assigned_categories, "Contains Dairy category not assigned"
    assert "Contains Gluten" in assigned_categories, "Contains Gluten category not assigned"

    # If the assertion fails, print more debug information
    if "Contains Dairy" not in assigned_categories or "Contains Gluten" not in assigned_categories:
        cursor.execute('SELECT * FROM food_categories WHERE food_id = 12353')
        print(f"Raw food_categories entries: {cursor.fetchall()}")

        cursor.execute('SELECT * FROM categories WHERE name IN ("Contains Dairy", "Contains Gluten")')
        print(f"Categories table entries: {cursor.fetchall()}")

    # Add more test methods for other assignment functions...

if __name__ == '__main__':
    unittest.main()
