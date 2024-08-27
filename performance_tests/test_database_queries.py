import pytest
from performance_tests.utils import measure_execution_time

@measure_execution_time
def query_database(conn, query, params=()):
    cursor = conn.cursor()
    cursor.execute(query, params)
    return cursor.fetchall()

def test_database_queries(conn):
    results, execution_time = query_database(conn, "SELECT * FROM foods WHERE foodCategory = ?", ('Fruits',))
    print(f"Found {len(results)} fruits in the database.")
    print(f"Query execution time: {execution_time:.4f} seconds")
    assert len(results) >= 0

if __name__ == "__main__":
    pytest.main([__file__, '-v'])
