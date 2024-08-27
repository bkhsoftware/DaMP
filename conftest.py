import pytest
from app.database.models import db_connection
from app.database.setup_test_database import create_tables, insert_sample_data

@pytest.fixture(scope="session")
def conn():
    connection = db_connection(test=True)
    create_tables(connection)
    insert_sample_data(connection)
    yield connection
    connection.close()

@pytest.fixture(scope="function")
def clear_tables(conn):
    cursor = conn.cursor()
    tables = ['foods', 'nutrients', 'categories', 'food_categories']
    for table in tables:
        cursor.execute(f"DELETE FROM {table}")
    conn.commit()
    yield
    # Clean up after test
    for table in tables:
        cursor.execute(f"DELETE FROM {table}")
    conn.commit()
