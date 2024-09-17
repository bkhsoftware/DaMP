import pytest
from app.database.models import db_connection
# from tests.test_setup.setup_test_database import create_tables, insert_sample_data

# Import the fixtures from the root conftest.py
from conftest import test_db as conn, clear_tables

@pytest.fixture(scope="function")
def large_dataset(conn):
    # Generate and insert a large dataset here
    # This is just an example, adjust according to your needs
    cursor = conn.cursor()
    for i in range(10000):
        cursor.execute('''
        INSERT INTO foods (fdcId, description, foodCategory, dataType, publicationDate, lastUpdated)
        VALUES (?, ?, ?, ?, ?, ?)
        ''', (i, f'Food {i}', 'Test Category', 'Sample', '2023-01-01', '2023-01-01'))
    conn.commit()
    yield
    # Clean up
    cursor.execute('DELETE FROM foods WHERE dataType = "Sample"')
    conn.commit()
