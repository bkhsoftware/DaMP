import sqlite3
from database.categorization import assign_categories
from database.models import db_connection, create_database
from database.config import DB_NAME

# Override the DB_NAME for testing
DB_NAME = 'test_food_data.db'

def setup_test_database():
    conn = sqlite3.connect(DB_NAME)
    cursor = conn.cursor()
    
    # Create foods table
    cursor.execute('''
    CREATE TABLE IF NOT EXISTS foods (
        id INTEGER PRIMARY KEY,
        fdcId INTEGER UNIQUE,
        description TEXT,
        foodCategory TEXT,
        dataType TEXT,
        publicationDate TEXT,
        lastUpdated TEXT
    )
    ''')

    # Create categories table
    cursor.execute('''
    CREATE TABLE IF NOT EXISTS categories (
        id INTEGER PRIMARY KEY,
        name TEXT UNIQUE,
        description TEXT
    )
    ''')

    # Create food_categories table
    cursor.execute('''
    CREATE TABLE IF NOT EXISTS food_categories (
        food_id INTEGER,
        category_id INTEGER,
        FOREIGN KEY (food_id) REFERENCES foods (id),
        FOREIGN KEY (category_id) REFERENCES categories (id),
        PRIMARY KEY (food_id, category_id)
    )
    ''')

    # Create nutrients table
    cursor.execute('''
    CREATE TABLE IF NOT EXISTS nutrients (
        id INTEGER PRIMARY KEY,
        foodId INTEGER,
        nutrientId INTEGER,
        nutrientName TEXT,
        nutrientValue REAL,
        unitName TEXT,
        FOREIGN KEY (foodId) REFERENCES foods (id)
    )
    ''')

    # Insert some test categories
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
    conn.close()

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

def test_categorization():
    """Test the categorization system with a test food item."""
    conn = sqlite3.connect(DB_NAME)
    setup_test_database()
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

    conn.close()

if __name__ == "__main__":
    test_categorization()
