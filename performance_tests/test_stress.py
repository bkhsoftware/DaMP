import concurrent.futures
from database.categorization import assign_categories
from database.models import db_connection

def stress_test(conn, num_operations):
    with concurrent.futures.ThreadPoolExecutor(max_workers=10) as executor:
        futures = [executor.submit(assign_categories, conn, {"fdcId": i, "description": f"Food {i}", "ingredients": f"ingredient {i}"}) for i in range(num_operations)]
        concurrent.futures.wait(futures)

if __name__ == "__main__":
    with db_connection(test=True) as conn:
        stress_test(conn, 1000)
