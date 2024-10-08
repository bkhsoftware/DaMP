import pytest
import logging
from app.meal_planner import generate_meal_plan

logging.basicConfig(level=logging.DEBUG)
logger = logging.getLogger(__name__)

@pytest.fixture(autouse=True)
def setup_logging(caplog):
    caplog.set_level(logging.DEBUG)

def test_generate_meal_plan_basic(test_db, db_cursor, caplog):
    logger.debug("Starting test_generate_meal_plan_basic")
    user_profile = {'age': 30, 'gender': 'F', 'weight': 65, 'height': 170, 'activity_level': 'moderate'}
    dietary_restrictions = []
    target_calories = 2000
    nutritional_goals = {'protein': 0.25, 'carbs': 0.5, 'fat': 0.25}

    # Debug: Check if the foods table exists and has data
    db_cursor.execute("SELECT name FROM sqlite_master WHERE type='table' AND name='foods'")
    if db_cursor.fetchone():
        logger.debug("Foods table exists")
        db_cursor.execute("SELECT COUNT(*) FROM foods")
        count = db_cursor.fetchone()[0]
        logger.debug(f"Number of foods in the table: {count}")
    else:
        logger.error("Foods table does not exist")

    meal_plan = generate_meal_plan(user_profile, dietary_restrictions, target_calories, nutritional_goals)

    print("Debug logs:")
    print(caplog.text)

    assert isinstance(meal_plan, list), "Meal plan should be a list"
    assert len(meal_plan) > 0, "Meal plan should not be empty"
    assert all(isinstance(meal, dict) for meal in meal_plan), "Each meal should be a dictionary"
    assert all('breakfast' in meal or 'lunch' in meal or 'dinner' in meal for meal in meal_plan), "Meal plan should contain breakfast, lunch, and dinner"

def test_generate_meal_plan_with_restrictions(test_db, db_cursor, caplog):
    logger.debug("Starting test_generate_meal_plan_with_restrictions")
    user_profile = {'age': 30, 'gender': 'F', 'weight': 65, 'height': 170, 'activity_level': 'moderate'}
    dietary_restrictions = ['Contains Gluten', 'Contains Dairy']
    target_calories = 2000
    nutritional_goals = {'protein': 0.25, 'carbs': 0.5, 'fat': 0.25}

    meal_plan = generate_meal_plan(user_profile, dietary_restrictions, target_calories, nutritional_goals)

    print("Debug logs:")
    print(caplog.text)

    assert isinstance(meal_plan, list), "Meal plan should be a list"
    assert len(meal_plan) > 0, "Meal plan should not be empty"
    # Add more specific assertions to check that the meal plan adheres to the dietary restrictions

if __name__ == "__main__":
    pytest.main(['-v', __file__])
