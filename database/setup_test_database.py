# setup_test_database.py

#import sqlite3
import random
from database.models import db_connection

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

    conn.commit()
    print("Test database has been set up with all necessary tables.")

def insert_sample_data(conn):
    cursor = conn.cursor()
    
    # Insert sample food
    cursor.execute('''
    INSERT OR REPLACE INTO foods (fdcId, description, foodCategory, dataType, publicationDate, lastUpdated)
    VALUES (?, ?, ?, ?, ?, ?)
    ''', (12345, 'Organic Banana', 'Fruits', 'Test', '2023-01-01', '2023-01-01'))

    # Insert sample nutrients
    nutrients = [
        (12345, 1003, 'Protein', 1.1, 'g'),
        (12345, 1004, 'Fat', 0.3, 'g'),
        (12345, 1007, 'Sodium, Na', 1, 'mg'),
        (12345, 1005, 'Carbohydrates', 22.8, 'g'),
    ]
    cursor.executemany('''
    INSERT INTO nutrients (foodId, nutrientId, nutrientName, nutrientValue, unitName)
    VALUES (?, ?, ?, ?, ?)
    ''', nutrients)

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

def setup_test_database():
    conn = db_connection(test=True)
    create_tables(conn)
    insert_sample_data(conn)
    print(f"Test database has been set up with sample data.")

if __name__ == "__main__":
    setup_test_database()
