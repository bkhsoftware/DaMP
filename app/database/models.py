import os
import sqlite3
from contextlib import contextmanager
from datetime import datetime
from app.utils.config import DB_NAME, TEST_DB_NAME, logger
from app.api.food_data_central import fetch_food_details
from app.database.category_definitions import get_all_categories

def db_connection(test=False):
    if test:
        db_path = ':memory:'
    else:
        db_path = DB_NAME
    conn = sqlite3.connect(db_path)
    conn.row_factory = sqlite3.Row
    return conn

def create_database():
    conn = db_connection()
    try:
        cursor = conn.cursor()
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
        cursor.execute('''
        CREATE TABLE IF NOT EXISTS categories (
            id INTEGER PRIMARY KEY,
            name TEXT UNIQUE,
            description TEXT
        )
        ''')
        cursor.execute('''
        CREATE TABLE IF NOT EXISTS food_categories (
            food_id INTEGER,
            category_id INTEGER,
            FOREIGN KEY (food_id) REFERENCES foods (id),
            FOREIGN KEY (category_id) REFERENCES categories (id),
            PRIMARY KEY (food_id, category_id)
        )
        ''')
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
        
        # Populate categories table
        categories = get_all_categories()
        cursor.executemany('''
        INSERT OR REPLACE INTO categories (name, description)
        VALUES (?, ?)
        ''', [(cat['name'], cat['description']) for cat in categories])
        
        conn.commit()
        logger.info("Database created successfully with all necessary tables and categories.")
    except sqlite3.Error as e:
        logger.error(f"SQLite error occurred during database creation: {e}")
        raise
    finally:
        conn.close()

def update_food_item(food_item):
    with db_connection() as conn:
        cursor = conn.cursor()
        try:
            cursor.execute('''
            INSERT OR REPLACE INTO foods (fdcId, description, foodCategory, dataType, publicationDate, lastUpdated)
            VALUES (?, ?, ?, ?, ?, ?)
            ''', (
                food_item['fdcId'],
                food_item['description'],
                food_item.get('foodCategory', ''),
                food_item.get('dataType', ''),
                food_item.get('publicationDate', ''),
                datetime.now().isoformat()
            ))
            
            food_details = fetch_food_details(food_item['fdcId'])
            # assign_multiple_categories(conn, food_item) # moved to where update_food_item is used
            
            cursor.execute('DELETE FROM nutrients WHERE foodId = ?', (food_item['fdcId'],))
            
            for nutrient in food_details.get('foodNutrients', []):
                cursor.execute('''
                INSERT INTO nutrients (foodId, nutrientId, nutrientName, nutrientValue, unitName)
                VALUES (?, ?, ?, ?, ?)
                ''', (
                    food_item['fdcId'],
                    nutrient['nutrient'].get('id', ''),
                    nutrient['nutrient'].get('name', ''),
                    nutrient.get('amount', 0),
                    nutrient['nutrient'].get('unitName', '')
                ))
            
            conn.commit()
            logging.info(f"Successfully updated food item: {food_item['description']}")
        except sqlite3.Error as e:
            conn.rollback()
            logging.error(f"Database error occurred while updating food item {food_item['fdcId']}: {str(e)}")
        except Exception as e:
            conn.rollback()
            logging.error(f"Unexpected error occurred while updating food item {food_item['fdcId']}: {str(e)}")

def get_food_nutrients(fdc_id):
    with db_connection() as conn:
        cursor = conn.cursor()
        cursor.execute('SELECT nutrientName, nutrientValue FROM nutrients WHERE foodId = ?', (fdc_id,))
        return cursor.fetchall()


