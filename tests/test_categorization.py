import sqlite3
from database.categorization import assign_categories
from database.models import db_connection, create_database
from database.setup_test_database import setup_test_database as main_setup

def insert_test_food(conn):
    """Insert a test food item into the database."""
    cursor = conn.cursor()
    cursor.execute('''
    INSERT OR REPLACE INTO foods (fdcId, description, foodCategory, dataType, publicationDate, lastUpdated)
    VALUES (?, ?, ?, ?, ?, ?)
    ''', (12345, 'Organic Banana', 'Fruits', 'SR Legacy', '2021-10-28', '2023-05-15'))
    
    # Insert some test nutrient data
    nutrients = [
        (12345, 1003, 'Protein', 1.1, 'g'),
        (12345, 1007, 'Sodium', 1, 'mg'),
        (12345, 1008, 'Carbohydrate, by difference', 22.8, 'g'),
    ]
    cursor.executemany('''
    INSERT INTO nutrients (foodId, nutrientId, nutrientName, nutrientValue, unitName)
    VALUES (?, ?, ?, ?, ?)
    ''', nutrients)
    
    conn.commit()

def setup_categorization_test(conn):
    main_setup()

    cursor = conn.cursor()
    
    # Insert test categories specific to categorization tests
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

def test_categorization():
    """Test the categorization system with a test food item."""
    conn = db_connection(test=True)
    try:
        setup_categorization_test(conn)
        insert_test_food(conn)

        test_food = {
            'fdcId': 12345,
            'description': 'Organic Banana',
            'ingredients': 'banana',
        }

        assign_categories(conn, test_food)

        # Check assigned categories
        cursor = conn.cursor()
        cursor.execute('''
        SELECT c.name
        FROM food_categories fc
        JOIN categories c ON fc.category_id = c.id
        WHERE fc.food_id = ?
        ''', (test_food['fdcId'],))
        
        assigned_categories = [row[0] for row in cursor.fetchall()]

        print("Assigned categories:", assigned_categories)
        
        expected_categories = ['Fruits', 'Vegan', 'Organic', 'Low Sodium']
        for category in expected_categories:
            assert category in assigned_categories, f"'{category}' category not assigned as expected."
        
        unexpected_categories = ['Vegetables', 'High Protein', 'Contains Gluten']
        for category in unexpected_categories:
            assert category not in assigned_categories, f"'{category}' category assigned unexpectedly."
    finally:
      conn.close()

if __name__ == "__main__":
    test_categorization()
