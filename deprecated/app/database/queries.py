import sqlite3
from typing import List, Dict, Any
from app.database.models import db_connection

def query_foods_excluding_allergens(conn, allergens_to_exclude):
    placeholders = ', '.join(['?' for _ in allergens_to_exclude])
    query = f'''
    SELECT DISTINCT f.*
    FROM foods f
    WHERE f.id NOT IN (
        SELECT fc.food_id
        FROM food_categories fc
        JOIN categories c ON fc.category_id = c.id
        WHERE c.name IN ({placeholders})
    )
    '''
    
    cursor = conn.cursor()
    cursor.execute(query, allergens_to_exclude)
    results = cursor.fetchall()
    
    return results

def query_foods_by_life_stage_and_nutrients(conn, life_stage, nutrient_categories):
    query = '''
    SELECT DISTINCT f.*
    FROM foods f
    JOIN food_categories fc ON f.id = fc.food_id
    JOIN categories c ON fc.category_id = c.id
    WHERE c.name = ?
    AND f.id IN (
        SELECT food_id
        FROM food_categories fc2
        JOIN categories c2 ON fc2.category_id = c2.id
        WHERE c2.name IN ({})
        GROUP BY food_id
        HAVING COUNT(DISTINCT c2.name) = ?
    )
    '''
    placeholders = ', '.join(['?' for _ in nutrient_categories])
    query = query.format(placeholders)
    
    cursor = conn.cursor()
    cursor.execute(query, [life_stage] + nutrient_categories + [len(nutrient_categories)])
    results = cursor.fetchall()
    
    return results

from typing import List, Dict, Any

def query_foods_by_dietary_pattern(conn: sqlite3.Connection, dietary_pattern: str) -> List[Dict[str, Any]]:
    """
    Query foods that match a specific dietary pattern.

    Args:
        conn (sqlite3.Connection): Database connection object
        dietary_pattern (str): The dietary pattern to query for

    Returns:
        List[Dict[str, Any]]: A list of food items matching the dietary pattern
    """
    query = '''
    SELECT f.*
    FROM foods f
    JOIN food_categories fc ON f.id = fc.food_id
    JOIN categories c ON fc.category_id = c.id
    WHERE c.name = ?
    '''
    
    cursor = conn.cursor()
    cursor.execute(query, (dietary_pattern,))
    results = cursor.fetchall()
    
    return [dict(zip([column[0] for column in cursor.description], row)) for row in results]


def query_vegan_foods(conn, limit=None):
    query = '''
    SELECT f.*
    FROM foods f
    JOIN food_categories fc ON f.id = fc.food_id
    JOIN categories c ON fc.category_id = c.id
    WHERE c.name = 'Vegan'
    '''
    
    if limit:
        query += f' LIMIT {limit}'
    
    cursor = conn.cursor()
    cursor.execute(query)
    results = cursor.fetchall()
    
    return results

def query_suitable_foods(conn: sqlite3.Connection, dietary_restrictions: List[str]) -> List[Dict[str, Any]]:
    """
    Query foods that meet the given dietary restrictions.

    Args:
        conn (sqlite3.Connection): Database connection object
        dietary_restrictions (List[str]): List of dietary restrictions to exclude

    Returns:
        List[Dict[str, Any]]: A list of suitable food items
    """
    placeholders = ', '.join(['?' for _ in dietary_restrictions])
    query = f'''
    SELECT DISTINCT f.*, n.nutrientName, n.nutrientValue, n.unitName
    FROM foods f
    LEFT JOIN nutrients n ON f.fdcId = n.foodId
    WHERE f.id NOT IN (
        SELECT fc.food_id
        FROM food_categories fc
        JOIN categories c ON fc.category_id = c.id
        WHERE c.name IN ({placeholders})
    )
    '''
    
    cursor = conn.cursor()
    cursor.execute(query, dietary_restrictions)
    results = cursor.fetchall()
    
    # Group nutrients by food
    foods = {}
    for row in results:
        fdcId = row['fdcId']
        if fdcId not in foods:
            foods[fdcId] = {
                'fdcId': fdcId,
                'description': row['description'],
                'nutrients': []
            }
        foods[fdcId]['nutrients'].append({
            'nutrientName': row['nutrientName'],
            'amount': row['nutrientValue'],
            'unitName': row['unitName']
        })
    
    return list(foods.values())

