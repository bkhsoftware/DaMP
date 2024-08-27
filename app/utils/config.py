import os
from dotenv import load_dotenv
import logging

load_dotenv()  # Load environment variables from .env file

# API Configuration
API_KEY = os.getenv('FOOD_DATA_CENTRAL_API_KEY')
API_BASE_URL = 'https://api.nal.usda.gov/fdc/v1/'
RATE_LIMIT = int(os.getenv('RATE_LIMIT', 3600))  # Requests per hour

# Database Configuration
DB_NAME = os.getenv('DB_NAME', 'food_data.db')
TEST_DB_NAME = os.getenv('TEST_DB_NAME', 'test_food_data.db')

NUTRIENT_THRESHOLDS = {
    "High Protein": ("Protein", 20, "g", 100),
    "High Fiber": ("Fiber, total dietary", 6, "g", 100),
    "Low Sodium": ("Sodium, Na", 120, "mg", 100),
    "Low Sugar": ("Sugars, total including NLEA", 5, "g", 100),
}

# Logging Configuration
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s',
    filename='damp.log'
)

logger = logging.getLogger(__name__)
