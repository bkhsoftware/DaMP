import pytest
from tests.test_setup import setup_test_database

@pytest.fixture(scope="session")
def test_db():
    conn = setup_test_database()
    yield conn
    conn.close()

@pytest.fixture(scope="function")
def db_cursor(test_db):
    cursor = test_db.cursor()
    yield cursor
    test_db.rollback()

@pytest.fixture(scope="function")
def clear_tables(test_db):
    cursor = test_db.cursor()
    cursor.execute("DELETE FROM food_categories")
    cursor.execute("DELETE FROM nutrients")
    cursor.execute("DELETE FROM foods")
    test_db.commit()

# You can keep the setup_test_data fixture if you need it for specific tests
@pytest.fixture(scope="function")
def setup_test_data(test_db):
    cursor = test_db.cursor()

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

    test_db.commit()
