import database

def calculate_calories(carbs, protein, fat):
    calories_from_carbs = carbs * 4
    calories_from_protein = protein * 4
    calories_from_fat = fat * 9
    total_calories = calories_from_carbs + calories_from_protein + calories_from_fat
    return total_calories

def calculate_recipe_nutrition(ingredients):
    total_nutrition = {
        'calories': 0,
        'protein': 0,
        'fat': 0,
        'carbohydrates': 0,
        'fiber': 0,
    }
    for ingredient in ingredients:
        ingredient_data = get_nutritional_info(ingredient['id'])
        quantity = ingredient['quantity'] / 100  # Convert grams to hundreds

        total_nutrition['protein'] += ingredient_data[6] * quantity
        total_nutrition['fat'] += ingredient_data[7] * quantity
        total_nutrition['carbohydrates'] += ingredient_data[9] * quantity
        total_nutrition['fiber'] += ingredient_data[12] * quantity

        # if calories are not available, calculate them:
        total_nutrition['calories'] += calculate_calories(ingredient_data[9],ingredient_data[6],ingredient_data[7]) * quantity
        
    return total_nutrition
