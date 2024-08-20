import os

API_KEY = os.environ.get('USDA_API_KEY', 'NV9SGoAuTi3ekAFaHZz561SPIT4EbWaExn8dhdcW')  # Fallback to hardcoded key if not in env
BASE_URL = 'https://api.nal.usda.gov/fdc/v1/'

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TEST_DB_PATH = os.path.join(BASE_DIR, 'test_food_data.db')
PROD_DB_PATH = os.path.join(BASE_DIR, 'food_data.db')

def get_db_path(test=False):
    db_path = TEST_DB_PATH if test else PROD_DB_PATH
    print(f"Using database: {db_path}")
    return db_path

