from performance_tests.utils import measure_execution_time
from database.categorization import assign_categories
from database.models import db_connection

@measure_execution_time
def categorize_food(conn, food_item):
    assign_categories(conn, food_item)

def test_categorization_time(conn):
    food_item = {"fdcId": 12345, "description": "Organic Banana", "ingredients": "banana"}
    categorize_food(conn, food_item)

if __name__ == "__main__":
    with db_connection(test=True) as conn:
        test_categorization_time()
