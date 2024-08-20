import os

API_KEY = os.environ.get('USDA_API_KEY', 'NV9SGoAuTi3ekAFaHZz561SPIT4EbWaExn8dhdcW')  # Fallback to hardcoded key if not in env
BASE_URL = 'https://api.nal.usda.gov/fdc/v1/'
DB_NAME = 'food_data.db'
TEST_DB_NAME = 'test_food_data.db'


