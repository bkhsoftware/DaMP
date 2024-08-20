# performance_tests/setup_test_database.py

import sqlite3
import random
from config import TEST_DB_NAME

def create_tables(conn):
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

    conn.commit()

def generate_test_data(conn, num_foods=200):
    cursor = conn.cursor()
    
    food_categories = ['Fruits', 'Vegetables', 'Grains', 'Proteins', 'Dairy']
    nutrients = ['Protein', 'Fat', 'Carbohydrates', 'Fiber', 'Sugar', 'Sodium']
    
    for i in range(num_foods):
        # Insert food
        fdcId = 100000 + i
        description = f"Test Food {i}"
        category = random.choice(food_categories)
        cursor.execute('''
        INSERT INTO foods (fdcId, description, foodCategory, dataType, publicationDate, lastUpdated)
        VALUES (?, ?, ?, ?, ?, ?)
        ''', (fdcId, description, category, 'Test', '2023-01-01', '2023-01-01'))
        
        # Insert nutrients
        for nutrient in nutrients:
            nutrient_value = random.uniform(0, 100)
            cursor.execute('''
            INSERT INTO nutrients (foodId, nutrientId, nutrientName, nutrientValue, unitName)
            VALUES (?, ?, ?, ?, ?)
            ''', (fdcId, random.randint(1000, 9999), nutrient, nutrient_value, 'g'))
    
    conn.commit()

def setup_test_database():
    conn = sqlite3.connect(TEST_DB_NAME)
    create_tables(conn)
    generate_test_data(conn)
    conn.close()
    print(f"Test database '{TEST_DB_NAME}' has been set up with test data.")

if __name__ == "__main__":
    setup_test_database()
