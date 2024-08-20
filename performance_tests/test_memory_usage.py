from performance_tests.utils import measure_memory_usage
from database.categorization import assign_categories

def memory_intensive_operation():
    initial_memory = measure_memory_usage()
    # Perform your operation here
    large_data = [{"fdcId": i, "description": f"Food {i}", "ingredients": f"ingredient {i}"} for i in range(100000)]
    for item in large_data:
        assign_categories(item)
    final_memory = measure_memory_usage()
    print(f"Memory usage increased by {final_memory - initial_memory:.2f} MB")

if __name__ == "__main__":
    memory_intensive_operation()
