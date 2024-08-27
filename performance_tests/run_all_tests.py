import pytest
import os

os.environ['TESTING'] = 'True'

def run_all_tests():
    pytest.main([
        'performance_tests/test_execution_time.py',
        'performance_tests/test_batch_processing.py',
        'performance_tests/test_database_queries.py',
        'performance_tests/test_memory_usage.py',
        'performance_tests/test_stress.py',
        'performance_tests/test_profiling.py',
        '-v'
    ])

if __name__ == "__main__":
    run_all_tests()
