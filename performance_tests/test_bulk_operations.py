import pytest
import time
from app.database.operations import bulk_insert_foods
from app.database.categorization import assign_categories

def generate_sample_foods(n):
    return [
        {
            'fdcId': i,
            'description': f'Food item {i}',
            'dataType': 'Sample',
            'publicationDate': '2023-01-01'
        } for i in range(1, n+1)
    ]

@pytest.mark.parametrize("size", [100, 1000, 10000])
def test_bulk_insert_performance(conn, size):
    foods = generate_sample_foods(size)
    start_time = time.time()
    bulk_insert_foods(foods, conn)
    end_time = time.time()
    print(f"Time to insert {size} foods: {end_time - start_time:.2f} seconds")
    assert end_time > start_time

@pytest.mark.parametrize("size", [100, 1000, 10000])
def test_categorization_performance(conn, size):
    foods = generate_sample_foods(size)
    bulk_insert_foods(foods, conn)
    start_time = time.time()
    for food in foods:
        assign_categories(conn, food)
    end_time = time.time()
    print(f"Time to categorize {size} foods: {end_time - start_time:.2f} seconds")
    assert end_time > start_time

if __name__ == '__main__':
    pytest.main([__file__, '-v'])
