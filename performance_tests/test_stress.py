import concurrent.futures
from database.categorization import assign_categories

def stress_test(num_operations):
    with concurrent.futures.ThreadPoolExecutor(max_workers=10) as executor:
        futures = [executor.submit(assign_categories, {"fdcId": i, "description": f"Food {i}", "ingredients": f"ingredient {i}"}) for i in range(num_operations)]
        concurrent.futures.wait(futures)

if __name__ == "__main__":
    stress_test(1000)
