import time
from database.categorization import assign_categories

def batch_categorize(food_items, batch_size=100):
    start_time = time.time()
    for i in range(0, len(food_items), batch_size):
        batch = food_items[i:i+batch_size]
        for item in batch:
            assign_categories(item)
    end_time = time.time()
    print(f"Processed {len(food_items)} items in {end_time - start_time:.4f} seconds.")

def test_batch_processing():
    test_data = [{"fdcId": i, "description": f"Food {i}", "ingredients": f"ingredient {i}"} for i in range(10000)]
    for size in [10, 100, 1000]:
        print(f"\nTesting with batch size {size}")
        batch_categorize(test_data, size)

if __name__ == "__main__":
    test_batch_processing()
