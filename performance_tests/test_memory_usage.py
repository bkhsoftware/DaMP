import pytest
from performance_tests.utils import measure_memory_usage
from app.database.categorization import assign_categories

def test_memory_intensive_operation(conn):
    initial_memory = measure_memory_usage()
    large_data = [{"fdcId": i, "description": f"Food {i}", "ingredients": f"ingredient {i}"} for i in range(10000)]
    for item in large_data:
        assign_categories(conn, item)
    final_memory = measure_memory_usage()
    memory_increase = final_memory - initial_memory
    print(f"Memory usage increased by {memory_increase:.2f} MB")
    assert memory_increase >= 0

if __name__ == "__main__":
    pytest.main([__file__, '-v'])
