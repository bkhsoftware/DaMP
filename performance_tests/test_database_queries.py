import sqlite3
from performance_tests.utils import measure_execution_time
from config import TEST_DB_NAME

@measure_execution_time
def query_database(query, params=()):
    with sqlite3.connect(TEST_DB_NAME) as conn:
        cursor = conn.cursor()
        cursor.execute(query, params)
        return cursor.fetchall()

def test_database_queries():
    results = query_database("SELECT * FROM foods WHERE foodCategory = ?", ('Fruits',))
    print(f"Found {len(results)} fruits in the database.")

if __name__ == "__main__":
    test_database_queries()
