# performance_tests/run_all_tests.py

from setup_test_database import setup_test_database
import test_execution_time
import test_batch_processing
import test_database_queries
import test_memory_usage
import test_stress
import test_profiling

def run_all_tests():
    print("Setting up test database...")
    setup_test_database()

    print("\nRunning execution time test...")
    test_execution_time.test_categorization_time()

    print("\nRunning batch processing test...")
    test_batch_processing.test_batch_processing()

    print("\nRunning database query test...")
    test_database_queries.test_database_queries()

    print("\nRunning memory usage test...")
    test_memory_usage.memory_intensive_operation()

    print("\nRunning stress test...")
    test_stress.stress_test(1000)

    print("\nRunning profiling test...")
    test_profiling.main()

if __name__ == "__main__":
    run_all_tests()
