import pytest
from app.database.models import db_connection
from app.database.operations import bulk_insert_foods
from app.database.categorization import assign_categories
from app.database.setup_test_database import create_tables, insert_sample_data

@pytest.fixture(scope="module")
def db_conn():
    conn = db_connection(test=True)
    create_tables(conn)
    insert_sample_data(conn)
    yield conn
    conn.close()

def test_insert_and_categorize(db_conn):
    foods = [
        {'fdcId': 1, 'description': 'Organic apple', 'foodCategory': 'Fruits', 'dataType': 'Sample', 'publicationDate': '2023-01-01', 'lastUpdated': '2023-01-01'},
        {'fdcId': 2, 'description': 'Fried chicken', 'foodCategory': 'Poultry Products', 'dataType': 'Sample', 'publicationDate': '2023-01-01', 'lastUpdated': '2023-01-01'}
    ]
    bulk_insert_foods(foods, db_conn)
    
    for food in foods:
        assign_categories(db_conn, food)

    cursor = db_conn.cursor()
    cursor.execute('SELECT c.name FROM categories c JOIN food_categories fc ON c.id = fc.category_id WHERE fc.food_id = 1')
    categories = [row[0] for row in cursor.fetchall()]
    assert 'Fruits' in categories
    assert 'Organic' in categories

    cursor.execute('SELECT c.name FROM categories c JOIN food_categories fc ON c.id = fc.category_id WHERE fc.food_id = 2')
    categories = [row[0] for row in cursor.fetchall()]
    print(f"Categories assigned to Fried chicken: {categories}")  # Debug print
    assert 'Fried' in categories

def test_nutrient_based_categorization(db_conn):
    # Insert a high protein food
    food = {'fdcId': 3, 'description': 'Protein shake', 'foodCategory': 'Beverages', 'dataType': 'Sample', 'publicationDate': '2023-01-01', 'lastUpdated': '2023-01-01'}
    
    bulk_insert_foods([food], db_conn)
    cursor = db_conn.cursor()

    # Insert nutrient data
    cursor.execute('''
    INSERT INTO nutrients (foodId, nutrientId, nutrientName, nutrientValue, unitName)
    VALUES (3, 1003, 'Protein', 30, 'g')
    ''')
    db_conn.commit()

    assign_categories(db_conn, food)

    cursor.execute('SELECT c.name FROM categories c JOIN food_categories fc ON c.id = fc.category_id WHERE fc.food_id = 3')
    categories = [row[0] for row in cursor.fetchall()]
    assert 'High Protein' in categories

def test_allergen_categorization(db_conn):
    food = {'fdcId': 4, 'description': 'Peanut butter', 'foodCategory': 'Legumes and Legume Products', 'dataType': 'Sample', 'publicationDate': '2023-01-01', 'lastUpdated': '2023-01-01'}
    
    bulk_insert_foods([food], db_conn)

    assign_categories(db_conn, food)

    cursor = db_conn.cursor()
    cursor.execute('SELECT c.name FROM categories c JOIN food_categories fc ON c.id = fc.category_id WHERE fc.food_id = 4')
    categories = [row[0] for row in cursor.fetchall()]
    assert 'Contains Peanuts' in categories

def test_diet_type_categorization(db_conn):
    food = {'fdcId': 5, 'description': 'Tofu', 'foodCategory': 'Soy and Soy Products', 'dataType': 'Sample', 'publicationDate': '2023-01-01', 'lastUpdated': '2023-01-01'}
    
    bulk_insert_foods([food], db_conn)

    assign_categories(db_conn, food)

    cursor = db_conn.cursor()
    cursor.execute('SELECT c.name FROM categories c JOIN food_categories fc ON c.id = fc.category_id WHERE fc.food_id = 5')
    categories = [row[0] for row in cursor.fetchall()]
    assert 'Vegan' in categories
    assert 'Plant-Based' in categories

def test_processing_level_categorization(db_conn):
    food = {'fdcId': 6, 'description': 'Canned tomato soup', 'foodCategory': 'Soups, Sauces, and Gravies', 'dataType': 'Sample', 'publicationDate': '2023-01-01', 'lastUpdated': '2023-01-01'}
    bulk_insert_foods([food], db_conn)

    assign_categories(db_conn, food)

    cursor = db_conn.cursor()
    cursor.execute('SELECT c.name FROM categories c JOIN food_categories fc ON c.id = fc.category_id WHERE fc.food_id = 6')
    categories = [row[0] for row in cursor.fetchall()]
    assert 'Processed' in categories

def test_multiple_category_assignment(db_conn):
    food = {'fdcId': 7, 'description': 'Organic low-sodium vegetable soup', 'foodCategory': 'Soups, Sauces, and Gravies', 'dataType': 'Sample', 'publicationDate': '2023-01-01', 'lastUpdated': '2023-01-01'}
    bulk_insert_foods([food], db_conn)

    cursor = db_conn.cursor()
    # Insert low sodium nutrient data
    cursor.execute('''
    INSERT INTO nutrients (foodId, nutrientId, nutrientName, nutrientValue, unitName)
    VALUES (7, 1007, 'Sodium, Na', 50, 'mg')
    ''')
    db_conn.commit()

    assign_categories(db_conn, food)

    cursor.execute('SELECT c.name FROM categories c JOIN food_categories fc ON c.id = fc.category_id WHERE fc.food_id = 7')
    categories = [row[0] for row in cursor.fetchall()]
    assert 'Organic' in categories
    assert 'Low Sodium' in categories
    assert 'Vegan' in categories
    assert 'Processed' in categories

if __name__ == '__main__':
    unittest.main()
