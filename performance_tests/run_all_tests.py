import os
os.environ['TESTING'] = 'True'

from database.setup_test_database import setup_test_database
from performance_tests import test_execution_time, test_batch_processing, test_database_queries, test_memory_usage, test_stress, test_profiling
from database.models import db_connection

def run_all_tests():
    print("Setting up test database...")
    setup_test_database()

    conn = db_connection()
    print("\nRunning execution time test...")
    test_execution_time.test_categorization_time(conn)

    print("\nRunning batch processing test...")
    test_batch_processing.test_batch_processing(conn)

    print("\nRunning database query test...")
    test_database_queries.test_database_queries(conn)

    print("\nRunning memory usage test...")
    test_memory_usage.memory_intensive_operation(conn)

    print("\nRunning stress test...")
    test_stress.stress_test(conn, 1000)

    print("\nRunning profiling test...")
    test_profiling.main()

if __name__ == "__main__":
    run_all_tests()
