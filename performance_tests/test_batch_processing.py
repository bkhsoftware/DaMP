import pytest
import time
from app.database.categorization import assign_categories
from app.database.models import db_connection

def batch_categorize(conn, food_items, batch_size=100):
    start_time = time.time()
    for i in range(0, len(food_items), batch_size):
        batch = food_items[i:i+batch_size]
        for item in batch:
            assign_categories(conn, item)
    end_time = time.time()
    return end_time - start_time

@pytest.mark.parametrize("batch_size", [10, 100, 1000])
def test_batch_processing(conn, batch_size):
    test_data = [{"fdcId": i, "description": f"Food {i}", "ingredients": f"ingredient {i}"} for i in range(10000)]
    processing_time = batch_categorize(conn, test_data, batch_size)
    print(f"\nProcessed {len(test_data)} items with batch size {batch_size} in {processing_time:.4f} seconds.")
    assert processing_time > 0  # Basic assertion to ensure some processing occurred

if __name__ == "__main__":
    pytest.main([__file__, '-v'])
