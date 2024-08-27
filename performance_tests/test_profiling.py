import pytest
import cProfile
import pstats
import io
from app.database.categorization import assign_categories

def profile_function(func):
    def wrapper(*args, **kwargs):
        pr = cProfile.Profile()
        pr.enable()
        result = func(*args, **kwargs)
        pr.disable()
        s = io.StringIO()
        ps = pstats.Stats(pr, stream=s).sort_stats('cumulative')
        ps.print_stats()
        print(s.getvalue())
        return result
    return wrapper

@profile_function
def categorize_multiple_foods(conn):
    for i in range(1000):
        assign_categories(conn, {"fdcId": i, "description": f"Food {i}", "ingredients": f"ingredient {i}"})

def test_profiling(conn):
    categorize_multiple_foods(conn)

if __name__ == "__main__":
    pytest.main([__file__, '-v'])
