import pytest
from app.database.models import db_connection
from app.database.setup_test_database import create_tables, insert_sample_data

# Import the fixtures from the root conftest.py
from conftest import conn, clear_tables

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
        ('Meat',''),
        ('Dairy',''),
        ('Grains',''),
        ('Processed',''),
        ('Fried',''),
        ('Raw',''),
        ('Cooked',''),
        ('Deep-Fried',''),
        ('Contains Peanuts',''),
        ('Plant-Based',''),
        ('Plant-Based (Processed)',''),
        ('Whole Food Plant-Based','')
    ]
    cursor.executemany('INSERT OR IGNORE INTO categories (name, description) VALUES (?, ?)', categories)

    conn.commit()
