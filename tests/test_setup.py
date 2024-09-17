import sqlite3
import logging
from app.database.models import db_connection
from app.database.operations import bulk_insert_foods
from app.database.categorization import assign_categories
from app.utils.config import logger

logging.basicConfig(level=logging.DEBUG)

def create_tables(conn):
    cursor = conn.cursor()
    logger.debug("Creating tables...")
    cursor.executescript('''
    CREATE TABLE IF NOT EXISTS foods (
        id INTEGER PRIMARY KEY,
        fdcId INTEGER UNIQUE,
        description TEXT,
        foodCategory TEXT,
        dataType TEXT,
        publicationDate TEXT,
        lastUpdated TEXT
    );

    CREATE TABLE IF NOT EXISTS categories (
        id INTEGER PRIMARY KEY,
        name TEXT UNIQUE,
        description TEXT
    );

    CREATE TABLE IF NOT EXISTS food_categories (
        food_id INTEGER,
        category_id INTEGER,
        FOREIGN KEY (food_id) REFERENCES foods (id),
        FOREIGN KEY (category_id) REFERENCES categories (id),
        PRIMARY KEY (food_id, category_id)
    );

    CREATE TABLE IF NOT EXISTS nutrients (
        id INTEGER PRIMARY KEY,
        foodId INTEGER,
        nutrientId INTEGER,
        nutrientName TEXT,
        nutrientValue REAL,
        unitName TEXT,
        FOREIGN KEY (foodId) REFERENCES foods (id)
    );
    ''')
    conn.commit()
    logger.debug("Tables created successfully")

def setup_test_database():
    logger.debug("Setting up test database...")
    conn = db_connection(test=True)
    
    create_tables(conn)
    
    # Insert sample foods
    foods = [
        {'fdcId': 1, 'description': 'Apple', 'foodCategory': 'Fruits', 'dataType': 'Sample', 'publicationDate': '2023-01-01'},
        {'fdcId': 2, 'description': 'Chicken Breast', 'foodCategory': 'Poultry', 'dataType': 'Sample', 'publicationDate': '2023-01-01'},
        {'fdcId': 3, 'description': 'Brown Rice', 'foodCategory': 'Grains', 'dataType': 'Sample', 'publicationDate': '2023-01-01'},
        {'fdcId': 4, 'description': 'Spinach', 'foodCategory': 'Vegetables', 'dataType': 'Sample', 'publicationDate': '2023-01-01'},
        {'fdcId': 5, 'description': 'Salmon', 'foodCategory': 'Fish', 'dataType': 'Sample', 'publicationDate': '2023-01-01'},
        {'fdcId': 12345, 'description': 'Organic Banana', 'foodCategory': 'Fruits', 'dataType': 'SR Legacy', 'publicationDate': '2021-10-28'},
    ]
    
    try:
        logger.debug("Inserting sample foods...")
        bulk_insert_foods(foods, conn)
    except sqlite3.OperationalError as e:
        logger.error(f"Error inserting foods: {e}")
        raise
    
    # Insert sample nutrients
    cursor = conn.cursor()
    nutrients = [
        (1, 1003, 'Energy', 100.0, 'kcal'),
        (2, 1003, 'Energy', 165.0, 'kcal'),
        (3, 1003, 'Energy', 215.0, 'kcal'),
        (4, 1003, 'Energy', 23.0, 'kcal'),
        (5, 1003, 'Energy', 208.0, 'kcal'),
        (12345, 1003, 'Protein', 1.1, 'g'),
        (12345, 1007, 'Sodium', 1, 'mg'),
        (12345, 1008, 'Carbohydrate, by difference', 22.8, 'g'),
    ]
    logger.debug("Inserting sample nutrients...")
    cursor.executemany('''
    INSERT OR REPLACE INTO nutrients (foodId, nutrientId, nutrientName, nutrientValue, unitName)
    VALUES (?, ?, ?, ?, ?)
    ''', nutrients)
    
    # Insert all necessary categories
    all_categories = [
        "High Protein", "Low Sodium", "Contains Nuts", "Baby Food",
        "Pescatarian", "Keto", "Minimally Processed", "Processed",
        "Organic", "Fermented", "Fruits", "Vegetables", "Vegan",
        "Whole Food Plant-Based", "Raw", "Contains Dairy", "Contains Gluten",
        "Poultry", "Grains", "Fish", "High Fiber", "Low Fat", "Vegetarian",
        "Fried", "Plant-Based", "Contains Peanuts", "Contains Soy",
        "Contains Eggs", "Contains Shellfish", "Contains Tree Nuts"
    ]
    logger.debug("Inserting all categories...")
    cursor.executemany("INSERT OR IGNORE INTO categories (name) VALUES (?)", 
                       [(category,) for category in all_categories])
    
    # Assign categories to sample foods
    logger.debug("Assigning categories...")
    for food in foods:
        assign_categories(conn, food)
    
    conn.commit()
    logger.debug("Test database setup completed")
    return conn
