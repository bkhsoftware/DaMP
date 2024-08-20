import time
from database.categorization import assign_categories
from database.models import db_connection

def batch_categorize(conn, food_items, batch_size=100):
    start_time = time.time()
    for i in range(0, len(food_items), batch_size):
        batch = food_items[i:i+batch_size]
        for item in batch:
            assign_categories(conn,item)
    end_time = time.time()
    print(f"Processed {len(food_items)} items in {end_time - start_time:.4f} seconds.")

def test_batch_processing(conn):
      test_data = [{"fdcId": i, "description": f"Food {i}", "ingredients": f"ingredient {i}"} for i in range(10000)]
      for size in [10, 100, 1000]:
          print(f"\nTesting with batch size {size}")
          batch_categorize(conn, test_data, size)

if __name__ == "__main__":
    with db_connection(test=True) as conn:
        test_batch_processing(conn)
