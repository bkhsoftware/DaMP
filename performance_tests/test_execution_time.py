from performance_tests.utils import measure_execution_time
from database.categorization import assign_categories

@measure_execution_time
def categorize_food(food_item):
    assign_categories(food_item)

def test_categorization_time():
    food_item = {"fdcId": 12345, "description": "Organic Banana", "ingredients": "banana"}
    categorize_food(food_item)

if __name__ == "__main__":
    test_categorization_time()
