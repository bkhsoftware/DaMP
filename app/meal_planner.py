import logging
from typing import List, Dict, Any
import random
from app.database.models import db_connection
from app.database.queries import query_suitable_foods

logging.basicConfig(level=logging.DEBUG)
logger = logging.getLogger(__name__)

def generate_meal_plan(user_profile: Dict, dietary_restrictions: List[str], 
                       target_calories: int, nutritional_goals: Dict) -> List[Dict]:
    """
    Generate a meal plan based on user profile and nutritional goals.
    """
    logger.debug("Starting meal plan generation")
    with db_connection() as conn:
        logger.debug("Querying suitable foods")
        suitable_foods = query_suitable_foods(conn, dietary_restrictions)
    
    logger.debug(f"Found {len(suitable_foods)} suitable foods")
    
    meals = divide_calories(target_calories)
    logger.debug(f"Divided calories: {meals}")
    
    meal_plan = []
    for meal_name, meal_calories in meals.items():
        logger.debug(f"Generating {meal_name} with {meal_calories} calories")
        meal = generate_meal(suitable_foods, meal_calories, nutritional_goals)
        meal_plan.append({meal_name: meal})
    
    logger.debug("Adjusting meal plan for nutritional goals")
    adjusted_plan = adjust_for_nutritional_goals(meal_plan, nutritional_goals)
    
    logger.debug("Meal plan generation completed")
    return adjusted_plan

def divide_calories(target_calories: int) -> Dict[str, int]:
    """Divide daily calories into meals."""
    return {
        'breakfast': int(target_calories * 0.3),
        'lunch': int(target_calories * 0.4),
        'dinner': int(target_calories * 0.3)
    }

def generate_meal(foods: List[Dict], target_calories: int, nutritional_goals: Dict) -> List[Dict]:
    """Generate a meal that meets calorie and nutritional goals."""
    logger.debug(f"Generating meal with target calories: {target_calories}")
    meal = []
    current_calories = 0
    attempts = 0
    max_attempts = 100  # Prevent infinite loop
    
    while current_calories < target_calories and attempts < max_attempts:
        food = random.choice(foods)
        energy_nutrient = next((n for n in food['nutrients'] if n['nutrientName'] == 'Energy'), None)
        if energy_nutrient:
            portion = min(1, (target_calories - current_calories) / energy_nutrient['amount'])
            meal.append({'food': food, 'portion': portion})
            current_calories += energy_nutrient['amount'] * portion
        attempts += 1
    
    logger.debug(f"Meal generated with {current_calories} calories after {attempts} attempts")
    return meal

def adjust_for_nutritional_goals(meal_plan: List[Dict], nutritional_goals: Dict) -> List[Dict]:
    """Adjust the meal plan to better meet nutritional goals."""
    logger.debug("Adjusting meal plan for nutritional goals")
    # This function would make small adjustments to better meet the nutritional goals
    # For now, we'll just return the original plan
    return meal_plan

# Example usage
if __name__ == "__main__":
    user_profile = {'age': 30, 'gender': 'F', 'weight': 65, 'height': 170, 'activity_level': 'moderate'}
    dietary_restrictions = ['Contains Gluten', 'Contains Dairy']
    target_calories = 2000
    nutritional_goals = {'protein': 0.25, 'carbs': 0.5, 'fat': 0.25}

    meal_plan = generate_meal_plan(user_profile, dietary_restrictions, target_calories, nutritional_goals)
    print(meal_plan)
