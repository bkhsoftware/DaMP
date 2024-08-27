import pytest
from performance_tests.utils import measure_execution_time
from app.database.categorization import assign_categories

@measure_execution_time
def categorize_food(conn, food_item):
    assign_categories(conn, food_item)

def test_categorization_time(conn):
    food_item = {"fdcId": 12345, "description": "Organic Banana", "ingredients": "banana"}
    result, execution_time = categorize_food(conn, food_item)
    print("Categorization time: {:.4f} seconds".format(execution_time))
    assert execution_time > 0

if __name__ == "__main__":
    pytest.main([__file__, '-v'])
