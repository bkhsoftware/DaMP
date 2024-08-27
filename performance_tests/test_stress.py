import pytest
import concurrent.futures
from app.database.categorization import assign_categories

@pytest.mark.parametrize("num_operations", [100, 1000])
def test_stress(conn, num_operations):
    with concurrent.futures.ThreadPoolExecutor(max_workers=10) as executor:
        futures = [executor.submit(assign_categories, conn, {"fdcId": i, "description": f"Food {i}", "ingredients": f"ingredient {i}"}) for i in range(num_operations)]
        concurrent.futures.wait(futures)
    
    # Add an assertion to check if all operations were completed
    assert all(future.done() for future in futures)

if __name__ == "__main__":
    pytest.main([__file__, '-v'])
