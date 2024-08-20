from performance_tests.utils import measure_execution_time
from database.models import db_connection


@measure_execution_time
def query_database(conn, query, params=()):
      cursor = conn.cursor()
      cursor.execute(query, params)
      return cursor.fetchall()

def test_database_queries(conn):
    results = query_database(conn, "SELECT * FROM foods WHERE foodCategory = ?", ('Fruits',))
    print(f"Found {len(results)} fruits in the database.")

if __name__ == "__main__":
    with db_connection(test=True) as conn:
        test_database_queries(conn)
