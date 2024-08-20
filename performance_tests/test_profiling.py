import cProfile
from database.categorization import assign_categories

def profile_function(func):
    def wrapper(*args, **kwargs):
        profiler = cProfile.Profile()
        try:
            return profiler.runcall(func, *args, **kwargs)
        finally:
            profiler.print_stats(sort='cumulative')
    return wrapper

@profile_function
def main():
    for i in range(1000):
        assign_categories({"fdcId": i, "description": f"Food {i}", "ingredients": f"ingredient {i}"})

if __name__ == "__main__":
    main()
