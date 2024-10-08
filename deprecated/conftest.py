import pytest
import os
import sys

# Add the project root directory to the Python path
sys.path.insert(0, os.path.abspath(os.path.dirname(__file__)))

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
    tables = ['foods', 'nutrients', 'categories', 'food_categories']
    for table in tables:
        cursor.execute(f"DELETE FROM {table}")
    test_db.commit()
    yield
    # Clean up after test
    for table in tables:
        cursor.execute(f"DELETE FROM {table}")
    test_db.commit()
