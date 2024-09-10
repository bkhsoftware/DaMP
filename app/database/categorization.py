import sqlite3
from sqlite3 import Error as SQLiteError
from typing import Dict, Any, List, Tuple
from app.database.models import db_connection
from app.utils.config import NUTRIENT_THRESHOLDS, logger

def assign_categories(conn: sqlite3.Connection, food_item: Dict[str, Any]):
    """
    Assign all relevant categories to a food item.

    This function coordinates the assignment of various categories to a food item
    based on its description, ingredients, and nutritional content. It uses multiple
    specialized functions to assign categories such as food groups, nutrient content,
    allergens, life stage appropriateness, dietary classifications, and more.

    Args:
        conn (sqlite3.Connection): The database connection.
        food_item (Dict[str, Any]): A dictionary containing the food item's data.
            Expected keys include 'fdcId', 'description', and optionally 'ingredients'.

    Returns:
        None. Categories are inserted directly into the database.

    Raises:
        SQLiteError: If there's an issue with database operations.
        Exception: For any unexpected errors during category assignment.
    """
    logger.info(f"Starting category assignment for food item: {food_item['fdcId']}")
    try:
        cursor = conn.cursor()

        description = food_item['description'].lower()
        ingredients = food_item.get('ingredients', '').lower()

        cursor.execute('''
        SELECT nutrientName, nutrientValue, unitName
        FROM nutrients
        WHERE foodId = ?
        ''', (food_item['fdcId'],))
        nutrients = [{'nutrientName': row[0], 'amount': row[1], 'unitName': row[2]} for row in cursor.fetchall()]

        assignment_functions = [
            assign_food_group,
            assign_nutrient_content,
            assign_allergens,
            assign_life_stage,
            assign_plant_based,
            assign_diet_types,
            assign_processing_level,
            assign_preparation,
            assign_special_categories,
            assign_dairy_and_gluten
        ]

        for func in assignment_functions:
            # Use getattr to safely get the function name, or use a default if __name__ is not available
            func_name = getattr(func, '__name__', 'unknown function')
            logger.debug(f"Applying {func_name} to food item {food_item['fdcId']}")
            func(conn, cursor, food_item, description, ingredients, nutrients)

        conn.commit()
        logger.info(f"Completed category assignment for food item: {food_item['fdcId']}")
    except SQLiteError as e:
        logger.error(f"Database error occurred while assigning categories for food item {food_item['fdcId']}: {e}")
        raise
    except Exception as e:
        logger.error(f"Unexpected error occurred while assigning categories for food item {food_item['fdcId']}: {e}")
        raise

# Helper function to insert a category
def insert_category(conn, cursor, food_item, category: str):
    cursor.execute('''
    INSERT OR IGNORE INTO food_categories (food_id, category_id)
    SELECT ?, id FROM categories WHERE name = ?
    ''', (food_item['fdcId'], category))

def batch_insert_categories(conn: sqlite3.Connection, cursor: sqlite3.Cursor, categories: List[tuple]) -> None:
    """
    Insert multiple categories for food items in a single transaction.

    Args:
        conn (sqlite3.Connection): The database connection.
        cursor (sqlite3.Cursor): The database cursor.
        categories (List[tuple]): List of (food_id, category) tuples.

    Raises:
        SQLiteError: If there's an issue with the database operation.
    """
    try:
        cursor.executemany('''
        INSERT OR IGNORE INTO food_categories (food_id, category_id)
        SELECT ?, id FROM categories WHERE name = ?
        ''', categories)
        conn.commit()
        logger.info(f"Batch inserted {len(categories)} categories")
    except SQLiteError as e:
        logger.error(f"Database error occurred during batch category insertion: {e}")
        conn.rollback()
        raise

def get_food_groups():
    """
    Returns food groups as a Dict

    """
    food_groups = {
        'Fruits': [
            'abiu', 'almond', 'apple', 'apricot', 'atemoya', 'avocado', 'banana',
            'berry', 'bitter melon', 'black currant', 'blackberry', 'blueberry',
            'breadfruit', "buddha's hand", 'cactus pear', 'camarillo', 'cantaloupe',
            'cempedak', 'cherimoya', 'cherry', 'cherry plum', 'clementine', 'coconut',
            'cranberry', 'cupuacu', 'date', 'date plum', 'dragon fruit', 'durian',
            'elderberry', 'feijoa', 'fig', 'fruit', 'gooseberry', 'grapes',
            'guanabana', 'guava', 'hala fruit', 'horned melon', 'indian fig',
            'indian gooseberry', 'jackfruit', 'jujube', 'kiwi', 'kumquat', 'langsat',
            'lemon', 'lime', 'longan', 'loquat', 'lychee', 'mamey sapote', 'mandarin',
            'mango', 'maracuja', 'miracle fruit', 'mulberry', 'nance', 'nectarine',
            'orange', 'pandanus', 'papaya', 'passion fruit', 'pawpaw', 'peach', 'pear',
            'persimmon', 'pineapple', 'plantain', 'plum', 'pomegranate',
            'prickly pear', 'quince', 'raisin', 'raspberry', 'red currant', 'rhubarb',
            'salak', 'santol', 'sapodilla', 'soursop', 'starfruit', 'strawberry',
            'sugar apple', 'tamarind', 'tangerine', 'watermelon', 'wild strawberry',
            'yunnan hackberry',
        ],
        'Vegetables': [
            'alfalfa sprouts', 'artichoke', 'arugula', 'asparagus', 'avocado',
            'bamboo shoots', 'bean sprouts', 'beet', 'beetroot', 'bok choy',
            'broccoli', 'brussels sprouts', 'butternut squash', 'cabbage',
            'cabbage lettuce', 'cabbage sprouts', 'carrot', 'cauliflower', 'celeriac',
            'celery', 'celery root', 'chard', 'chervil', 'chicory', 'chili pepper',
            'choy sum', 'collard greens', 'coriander', 'corn', 'corn sprouts', 'cress',
            'cucumber', 'curry leaf', 'curry pumpkin', 'daikon', 'dandelion',
            'dandelion greens', 'dulse', 'eggplant', 'endive', 'fennel', 'fennel bulb',
            'fiddlehead ferns', 'gai lan', 'garlic', 'ginger', 'gourd', 'green bean',
            'jalapeño', 'jicama', 'kaffir lime leaf', 'kale', 'kangkong', 'kelp',
            'kohlrabi', 'kohlrabi greens', "lamb's lettuce", 'leek', 'lettuce',
            'mache', 'mizuna', 'moringa', 'mushroom', 'mustard greens', 'napa cabbage',
            'nettle', 'nopales', 'okra', 'olive', 'onion', 'oregano', 'papalo',
            'parsley', 'pea', 'pea shoots', 'pepper', 'potato', 'pumpkin',
            'pumpkin leaves', 'purslane', 'radicchio', 'radish', 'radish greens',
            'rutabaga', 'salsify', 'samphire', 'scallion', 'seaweed', 'shallot',
            'sorrel', 'soybean', 'spinach', 'squash', 'sunchoke', 'sweet corn',
            'sweet potato', 'swiss chard', 'tamarillo', 'taro', 'tarragon', 'tomato',
            'turnip', 'upland cress', 'vegetable', 'yam', 'yardlong bean', 'zucchini',
        ],
        'Grains': [
            'amaranth', 'amaranth seeds', 'barley', 'black rice', 'brown rice',
            'buckwheat', 'buckwheat groats', 'bulgur', 'bulgur wheat', 'corn',
            'couscous', 'einkorn', 'emmer', 'farro', 'freekeh', 'grain', 'grits',
            'instant oats', "job's tears", 'kamut', 'kamut berries', 'millet', 'oat',
            'oats', 'polenta', 'quinoa', 'quinoa flakes', 'red rice', 'rice',
            'rolled oats', 'rye', 'rye berries', 'sorghum', 'spelt', 'spelt berries',
            'steel-cut oats', 'teff', 'triticale', 'triticale berries', 'wheat',
            'white rice', 'wild rice',
        ],
        'Legumes': [
            'adzuki beans', 'bean', 'black beans', 'black soybeans',
            'black turtle beans', 'black-eyed peas', 'broad beans', 'brown lentils',
            'burgundy beans', 'cannellini beans', 'chana dal', 'chickpeas',
            'cranberry beans', 'edamame', 'fava beans', 'french lentils',
            'garbanzo beans', 'great northern beans', 'green lentils', 'green peas',
            'hyacinth beans', 'kalonji beans', 'kidney beans', 'legume', 'lentil',
            'lentils', 'lima beans', 'masoor dal', 'moong dal', 'moth beans',
            'mung beans', 'mung dal', 'navy beans', 'pea', 'pigeon peas',
            'pinto beans', 'red beans', 'red lentils', 'runner beans', 'sea beans',
            'snow peas', 'soya beans', 'soybeans', 'split peas', 'string beans',
            'sugar snap peas', 'tamarind', 'tamarind beans', 'tepary beans',
            'toor dal', 'urad dal', 'white beans', 'winged beans', 'yellow beans',
        ],
        'Nuts and Seeds': [
            'acorn nut', 'almond', 'beechnut', 'bitter almond', 'black sesame seed',
            'brazil nut', 'butternut', 'cacao bean', 'cacao nib', 'cashew',
            'cedar nut', 'chestnut', 'chia seed', 'coconut', 'dried coconut',
            'dried fruit', 'filbert', 'flaxseed', 'ginkgo nut', 'green peas',
            'hazelnut', 'hemp seed', 'hickory nut', 'kola nut', 'macadamia nut',
            'marcona almond', 'monkey nut', 'nut', 'peanuts', 'pecan', 'pili nut',
            'pine nut', 'pistachio', 'poppy seed', 'pumpkin seed', 'red palm kernel',
            'rosemary nut', 'seed', 'sesame seed', 'soy nuts', 'sunflower seed',
            'sweet almond', 'tiger nut', 'walnut', 'watermelon seed',
            'white sesame seed',
        ],
        'Meat': [
            'alligator', 'bacon', 'bear', 'beef', 'beef heart', 'beef liver',
            'beef stew meat', 'beef tongue', 'bison', 'bison brisket', 'bison burger',
            'bison ribs', 'bison roast', 'bison steak', 'boar', 'brisket', 'buffalo',
            'chicken', 'chicken breast', 'chicken drumstick', 'chicken gizzard',
            'chicken liver', 'chicken thigh', 'chicken wing', 'chorizo', 'chuck roast',
            'corned beef', 'crocodile', 'donkey', 'duck', 'duck breast', 'duck confit',
            'duck leg', 'duck liver', 'duck sausage', 'elk', 'filet mignon',
            'foie gras', 'frog legs', 'goat', 'goat leg', 'goat liver', 'goat ribs',
            'goat shoulder', 'goat stew meat', 'goose', 'ground beef', 'grouse', 'ham',
            'hare', 'horse', 'lamb', 'lamb chop', 'lamb leg', 'lamb rack',
            'lamb shank', 'lamb shoulder', 'meat', 'moose', 'new york strip', 'offal',
            'ostrich', 'pancetta', 'partridge', 'pastrami', 'pepperoni', 'pheasant',
            'pheasant breast', 'pheasant leg', 'pheasant sausage', 'pheasant whole',
            'pheasant wings', 'pigeon', 'pork', 'pork belly', 'pork chop', 'pork ribs',
            'pork shoulder', 'porterhouse', 'prosciutto', 'pâté', 'quail',
            'quail breast', 'quail eggs', 'quail leg', 'quail sausage', 'quail whole',
            'rabbit', 'rabbit leg', 'rabbit liver', 'rabbit loin', 'rabbit ribs',
            'rabbit stew meat', 'reindeer', 'ribeye steak', 'round steak', 'salami',
            'sausage', 'short rib', 'sirloin', 'snake', 'squab', 'sweetbreads',
            't-bone', 'tripe', 'turkey', 'turkey breast', 'turkey drumstick',
            'turkey thigh', 'turkey wing', 'veal', 'veal chop', 'veal cutlet',
            'veal liver', 'veal shank', 'veal stew meat', 'venison', 'venison ground',
            'venison liver', 'venison ribs', 'venison roast', 'venison steaks',
        ],
        'Fish': [
            'anchovy', 'barramundi', 'bass', 'catfish', 'caviar', 'cod', 'eel','salmon',
            'fish', 'fish sauce', 'grouper', 'haddock', 'halibut', 'herring',
            'mackerel', 'mahi mahi', 'pollock', 'roe', 'sardine', 'seal', 'shark',
            'snapper', 'surimi', 'swordfish', 'tilapia', 'trout', 'tuna', 'walleye',
            'whale', 'worcestershire sauce', 'yellowtail',
        ],
        'Seafood': [
            'abalone', 'ark clam', 'banana prawn', 'barnacle', 'bay prawn',
            'bay scallop', 'blood clam', 'blue crab', 'blue mussel',
            'blue swimmer crab', 'box crab', 'brown shrimp', 'butter clam',
            'calamarishrimp', 'chiton', 'clam', 'cockle', 'conch', 'coral prawn',
            'crab', 'crayfish', 'decorator crab', 'dungeness crab', 'eastern oyster',
            'european flat oyster', 'fan shell', 'fiddler crab', 'geoduck',
            'ghost crab', 'green-lipped mussel', 'hairy crab', 'hermit crab',
            'horse mussel', 'king crab', 'king prawn', 'langoustine', 'limpet',
            'littleneck clam', 'lobster', 'manila clam', 'mantis shrimp',
            'marbled crayfish', 'moon snail', 'mud crab', 'mussel', 'norway lobster',
            'octopus', 'oyster', 'pacific oyster', 'pearl oyster', 'periwinkle',
            'pink shrimp', 'porcelain crab', 'prawn', 'quahog', 'razor clam',
            'red king crab', 'red swamp crayfish', 'rock shrimp',
            'sally lightfoot crab', 'scallop', 'sea scallop', 'seafood',
            'signal crayfish', 'slipper lobster', 'snow crab', 'soft shell crab',
            'soft-shell clam', 'spider crab', 'spiny crayfish', 'spiny lobster',
            'spot prawn', 'squat lobster', 'squid', 'stone crab', 'surf clam',
            'tiger prawn', 'turban shell', 'venus clam', 'whelk', 'white shrimp',
            'yabby',
        ],
        'Dairy': [
            '1% milk', '2% milk', 'almond ice cream', 'american', 'asiago',
            "bleu d'auvergne", 'blue cheese', 'blueberry yogurt', 'bovine milk',
            'brie', 'buffalo milk', 'burrata', 'butter', 'butter pecan ice cream',
            'buttermilk', 'camel milk', 'camembert', 'caramel ice cream', 'casein',
            'cheddar', 'cheddar jack', 'cheese', 'cheese curds', 'chevre',
            'chocolate cream', 'chocolate ice cream', 'clarified butter',
            'clotted cream', 'coffee ice cream', 'colby jack', 'comté',
            'condensed milk', 'cookies and cream ice cream', 'cotija',
            'cottage cheese', 'cream', 'cream cheese', 'creme anglaise',
            'crème fraîche', 'cultured butter', 'curds', 'double cream', 'edam',
            'emmental', 'european butter', 'evaporated milk', 'fermented yogurt',
            'feta', 'feta cheese', 'flavored cream', 'flavored yogurt', 'fontina',
            'fresno cream', 'frozen custard', 'frozen yogurt', 'fruit sorbet',
            'fruit-on-the-bottom yogurt', 'gelato', 'ghee', 'goat cheese',
            'goat cream', 'goat milk', 'goat yogurt', 'gorgonzola', 'gorgonzola dolce',
            'gouda', 'grana padano', 'greek yogurt', 'green tea ice cream', 'gruyere',
            'gruyère', 'half-and-half', 'halloumi', 'havarti', 'heavy cream',
            'horse milk', 'ice cream', 'jarlsberg', 'kefir', 'lactose',
            'lactose-free cheese', 'lactose-free milk', 'lactose-free yogurt',
            'lemon cream', 'lemon sorbet', 'light cream', 'low-fat ice cream',
            'low-fat yogurt', 'low-sugar yogurt', 'manchego', 'mango sorbet',
            'margarine', 'mascarpone', 'mascarpone cheese', 'mascarpone cream', 'milk',
            'mint chocolate chip ice cream', 'monterey jack', 'mozzarella',
            'neapolitan ice cream', 'neufchâtel', 'no-sugar ice cream',
            'non-fat yogurt', 'oaxaca cheese', 'paneer', 'parmesan',
            'peanut butter cup ice cream', 'pecorino', 'plain yogurt', 'powdered milk',
            'probiotic yogurt', 'provolone', 'queso anejo', 'queso blanco',
            'queso chihuahua', 'queso cotija', 'queso de bola', 'queso de cabra',
            'queso de hilo', 'queso de mano', 'queso de manteca', 'queso de olla',
            'queso de rulo', 'queso de tetilla', 'queso de torta', 'queso feta',
            'queso fresco', 'queso oaxaca', 'queso panela', 'raclette',
            'raspberry sorbet', 'reblochon', 'regular yogurt', 'ricotta',
            'ricotta salata', 'rocky road ice cream', 'romano', 'saint-andré',
            'salted butter', 'salted caramel ice cream', 'sheep milk', 'sherbet',
            'single cream', 'skim milk', 'skyr', 'sour cream', 'strawberry ice cream',
            'strawberry yogurt', 'swiss', 'taleggio', 'tête de moine',
            'unsalted butter', 'vanilla cream', 'vanilla ice cream', 'vanilla yogurt',
            'wensleydale', 'whey', 'whipped butter', 'whipping cream', 'whole milk',
            'yogurt',
        ],
        'Eggs': [
            'albumen', 'egg', 'mayonnaise', 'meringue', 'yolk',
        ],
        'Animal-Derived': [
            'animal shortening', 'bone char', 'carmine', 'cochineal', 'gelatin',
            'isinglass', 'keratin', 'lanolin', 'lard', 'rennet', 'shellac', 'suet',
            'tallow', 'vitamin d3 (from lanolin)',
        ],
    }
    return food_groups
    

def assign_food_group(conn: sqlite3.Connection, cursor: sqlite3.Cursor, food_item: Dict[str, Any], 
                      description: str, ingredients: str, nutrients: List[Dict[str, Any]]) -> None:
    """
    Assign food group categories to a food item based on its description.

    This function checks the food item's description against a predefined list of
    food groups and their associated keywords. It assigns the appropriate food
    group category if a match is found. If multiple matches are found, all relevant
    categories are assigned. If no match is found, it's labeled as "Other".

    Args:
        conn (sqlite3.Connection): The database connection.
        cursor (sqlite3.Cursor): The database cursor.
        food_item (Dict[str, Any]): The food item data.
        description (str): The lowercased description of the food item.
        ingredients (str): The lowercased ingredients of the food item (not used in this function).
        nutrients (List[Dict[str, Any]]): List of nutrients for the food item (not used in this function).

    Returns:
        None. Categories are inserted directly into the database.

    Raises:
        SQLiteError: If there's an issue with database operations.
    """
    logger.info(f"Assigning food group for food item: {food_item['fdcId']}")
    description = description.lower()
    ingredients = ingredients.lower()
    try:
        food_groups = get_food_groups()
        categories_to_insert: List[Tuple[int, str]] = []

        for group, keywords in food_groups.items():
            if any(keyword in description for keyword in keywords):
                categories_to_insert.append((food_item['fdcId'], group))
                logger.debug(f"Matched food group '{group}' for food item {food_item['fdcId']}")

        # Check for multi-ingredient foods or dishes
        if ',' in description or 'and' in description:
            categories_to_insert.append((food_item['fdcId'], "Mixed Dishes"))
            logger.debug(f"Assigned 'Mixed Dishes' category to food item {food_item['fdcId']}")

        # If no category was assigned, label as 'Other'
        if not categories_to_insert:
            categories_to_insert.append((food_item['fdcId'], "Other"))
            logger.debug(f"No specific food group found, assigning 'Other' to food item {food_item['fdcId']}")

        # Batch insert categories
        batch_insert_categories(conn, cursor, categories_to_insert)

        logger.info(f"Successfully assigned food group(s) for food item: {food_item['fdcId']}")

    except sqlite3.Error as e:
        logger.error(f"SQLite error occurred while assigning food group for item {food_item['fdcId']}: {e}")
        raise
    except Exception as e:
        logger.error(f"Unexpected error occurred while assigning food group for item {food_item['fdcId']}: {e}")
        raise

def assign_nutrient_content(conn: sqlite3.Connection, cursor: sqlite3.Cursor, food_item: Dict[str, Any],
                            description: str, ingredients: str, nutrients: List[Dict[str, Any]]) -> None:
    """
    Assign nutrient content categories to a food item based on its nutritional information.

    This function analyzes the nutrient content of a food item and assigns appropriate
    categories (e.g., "High Protein", "Low Sodium") based on predefined thresholds.
    It also checks for high vitamin and mineral content.

    Args:
        conn (sqlite3.Connection): The database connection.
        cursor (sqlite3.Cursor): The database cursor.
        food_item (Dict[str, Any]): The food item data.
        description (str): The lowercased description of the food item (not used in this function).
        ingredients (str): The lowercased ingredients of the food item (not used in this function).
        nutrients (List[Dict[str, Any]]): List of nutrients for the food item.

    Returns:
        None. Categories are inserted directly into the database.

    Raises:
        SQLiteError: If there's an issue with database operations.
        ValueError: If there's an issue with nutrient data processing.
    """
    logger.info(f"Assigning nutrient content categories for food item: {food_item['fdcId']}")
    description = description.lower()
    ingredients = ingredients.lower()
    try:
        categories_to_insert: List[Tuple[int, str]] = []

        for category, (nutrient, threshold, unit, basis) in NUTRIENT_THRESHOLDS.items():
            nutrient_data = next((n for n in nutrients if n['nutrientName'] == nutrient), None)
            if nutrient_data:
                value = nutrient_data['amount']
                logger.debug(f"Checking {category} for food item {food_item['fdcId']}: {value} {unit} (threshold: {threshold})")

                # Adjust value to per 100g basis if necessary
                if 'per 100' not in food_item.get('servingSizeUnit', '').lower():
                    serving_size = float(food_item.get('servingSize', 100))
                    value = (value / serving_size) * 100

                if (category.startswith("High") and value > threshold) or \
                   (category.startswith("Low") and value < threshold):
                    categories_to_insert.append((food_item['fdcId'], category))
                    logger.debug(f"Assigned '{category}' to food item {food_item['fdcId']}")

        # Check for high vitamin and mineral content
        vitamins = ['Vitamin A', 'Vitamin C', 'Vitamin D', 'Vitamin E', 'Vitamin K', 'Thiamin', 'Riboflavin', 'Niacin', 'Vitamin B-6', 'Vitamin B-12', 'Folate']
        minerals = ['Calcium, Ca', 'Iron, Fe', 'Magnesium, Mg', 'Phosphorus, P', 'Potassium, K', 'Sodium, Na', 'Zinc, Zn', 'Copper, Cu', 'Manganese, Mn', 'Selenium, Se']

        high_vitamin_count = sum(1 for v in vitamins if any(n['nutrientName'] == v and n['amount'] > 15 for n in nutrients))
        high_mineral_count = sum(1 for m in minerals if any(n['nutrientName'] == m and n['amount'] > 15 for n in nutrients))

        if high_vitamin_count >= 3:
            categories_to_insert.append((food_item['fdcId'], "High in Vitamins"))
            logger.debug(f"Assigned 'High in Vitamins' to food item {food_item['fdcId']}")

        if high_mineral_count >= 3:
            categories_to_insert.append((food_item['fdcId'], "High in Minerals"))
            logger.debug(f"Assigned 'High in Minerals' to food item {food_item['fdcId']}")

        # Batch insert categories
        if categories_to_insert:
            batch_insert_categories(conn, cursor, categories_to_insert)

        logger.info(f"Successfully assigned nutrient content categories for food item: {food_item['fdcId']}")

    except sqlite3.Error as e:
        logger.error(f"SQLite error occurred while assigning nutrient content for item {food_item['fdcId']}: {e}")
        raise
    except ValueError as e:
        logger.error(f"Value error occurred while processing nutrient data for item {food_item['fdcId']}: {e}")
        raise
    except Exception as e:
        logger.error(f"Unexpected error occurred while assigning nutrient content for item {food_item['fdcId']}: {e}")
        raise

def assign_allergens(conn: sqlite3.Connection, cursor: sqlite3.Cursor, food_item: Dict[str, Any],
                     description: str, ingredients: str, nutrients: List[Dict[str, Any]]) -> None:

    """
    Assign allergen categories to a food item based on its description and ingredients.

    This function checks the food item's description and ingredients against a predefined
    list of allergens and their associated keywords. It assigns the appropriate allergen
    categories if matches are found.

    Args:
        conn (sqlite3.Connection): The database connection.
        cursor (sqlite3.Cursor): The database cursor.
        food_item (Dict[str, Any]): The food item data.
        description (str): The lowercased description of the food item.
        ingredients (str): The lowercased ingredients of the food item.
        nutrients (List[Dict[str, Any]]): List of nutrients for the food item (not used in this function).

    Returns:
        None. Categories are inserted directly into the database.

    Raises:
        SQLiteError: If there's an issue with database operations.
    """
    logger.info(f"Assigning allergen categories for food item: {food_item['fdcId']}")
    description = description.lower()
    ingredients = ingredients.lower()
    try:
        allergens = {
            "Contains Gluten": ['wheat', 'barley', 'rye', 'oats', 'gluten'],
            "Contains Dairy": ['milk', 'cheese', 'yogurt', 'butter', 'cream', 'lactose'],
            "Contains Nuts": ['almond', 'cashew', 'walnut', 'pistachio', 'hazelnut', 
                'pecan', 'brazil nut', 'macadamia nut', 'pine nut', 'chestnut', 
                'filbert', 'tiger nut', 'kola nut', 'bitter almond', 'sweet almond', 
                'marcona almond', 'brazil nut', 'pili nut', 'hickory nut', 'ginkgo nut', 
                'red palm kernel', 'peanuts', 'soy nuts', 'rosemary nut', 
                'cedar nut', 'beechnut', 'butternut', 'monkey nut', 'acorn nut'],
            "Contains Soy": ['soy'],
            "Contains Fish": ['fish', 'halibut', 'bass',
                'caviar', 'roe', 'surimi', 'fish sauce', 'worcestershire sauce',
                'whale', 'seal', 'shark', 'eel'
                'salmon', 'tuna', 'cod', 'haddock', 'halibut', 
                'trout', 'mackerel', 'sardine', 'tilapia', 'snapper', 
                'bass', 'swordfish', 'walleye', 'catfish', 'anchovy', 
                'mahi mahi', 'yellowtail', 'herring', 'pollock', 'grouper', 
                'barramundi'],
            "Contains Shellfish": ['shellfish',
                'shrimp', 'prawn', 'lobster', 'crayfish', 'crab', 'scallop', 
                'clam', 'oyster', 'mussel', 'cockle', 'abalone', 'whelk', 
                'conch', 'periwinkle', 'razor clam', 'geoduck', 'barnacle', 
                'limpet', 'chiton', 'ark clam', 'surf clam', 'quahog', 
                'soft-shell clam', 'manila clam', 'littleneck clam', 'butter clam', 
                'blood clam', 'venus clam', 'moon snail', 'turban shell', 
                'horse mussel', 'blue mussel', 'green-lipped mussel', 
                'bay scallop', 'sea scallop', 'fan shell', 'pearl oyster', 
                'eastern oyster', 'pacific oyster', 'european flat oyster', 
                'stone crab', 'blue crab', 'dungeness crab', 'snow crab', 
                'king crab', 'spider crab', 'hermit crab', 'mud crab', 
                'mantis shrimp', 'squat lobster', 'spiny lobster', 'slipper lobster', 
                'langoustine', 'norway lobster', 'rock shrimp', 'pink shrimp', 
                'brown shrimp', 'white shrimp', 'tiger prawn', 'banana prawn', 
                'coral prawn', 'king prawn', 'spot prawn', 'bay prawn', 
                'marbled crayfish', 'signal crayfish', 'red swamp crayfish', 
                'yabby', 'spiny crayfish', 'fiddler crab', 'decorator crab', 
                'box crab', 'porcelain crab', 'ghost crab', 'hairy crab', 
                'sally lightfoot crab', 'red king crab', 'snow crab', 
                'dungeness crab', 'blue swimmer crab', 'mud crab', 'soft shell crab'],
            "Contains Peanuts": ['peanut','peanuts']
            # ... add other allergens
        }
        categories_to_insert: List[Tuple[int, str]] = []

        for allergen, keywords in allergens.items():
            if any(keyword in description or keyword in ingredients for keyword in keywords):
                categories_to_insert.append((food_item['fdcId'], allergen))
                logger.debug(f"Assigned '{allergen}' to food item {food_item['fdcId']}")

        # Batch insert categories
        if categories_to_insert:
            batch_insert_categories(conn, cursor, categories_to_insert)

        logger.info(f"Successfully assigned allergen categories for food item: {food_item['fdcId']}")

    except sqlite3.Error as e:
        logger.error(f"SQLite error occurred while assigning allergens for item {food_item['fdcId']}: {e}")
        raise
    except Exception as e:
        logger.error(f"Unexpected error occurred while assigning allergens for item {food_item['fdcId']}: {e}")
        raise

def assign_life_stage(conn: sqlite3.Connection, cursor: sqlite3.Cursor, food_item: Dict[str, Any],
                      description: str, ingredients: str, nutrients: List[Dict[str, Any]]) -> None:
    """
    Assign life stage categories to a food item based on its description.

    This function analyzes the food item's description to determine if it's specifically
    targeted at a particular life stage (e.g., baby food, toddler food, senior food).
    If no specific life stage is identified, it's categorized as adult food.

    Args:
        conn (sqlite3.Connection): The database connection.
        cursor (sqlite3.Cursor): The database cursor.
        food_item (Dict[str, Any]): The food item data.
        description (str): The lowercased description of the food item.
        ingredients (str): The lowercased ingredients of the food item (not used in this function).
        nutrients (List[Dict[str, Any]]): List of nutrients for the food item (not used in this function).

    Returns:
        None. Categories are inserted directly into the database.

    Raises:
        SQLiteError: If there's an issue with database operations.
    """
    logger.info(f"Assigning life stage category for food item: {food_item['fdcId']}")
    description = description.lower()
    ingredients = ingredients.lower()
    try:
        life_stages = {
            'Baby Food': ['baby', 'infant'],
            'Toddler Food': ['toddler'],
            'Senior Food': ['senior', 'elderly']
        }

        category_to_insert: List[Tuple[int, str]] = []

        for stage, keywords in life_stages.items():
            if any(keyword in description for keyword in keywords):
                category_to_insert.append((food_item['fdcId'], stage))
                logger.debug(f"Assigned '{stage}' to food item {food_item['fdcId']}")
                break
        else:
            category_to_insert.append((food_item['fdcId'], 'Adult Food'))
            logger.debug(f"Assigned 'Adult Food' to food item {food_item['fdcId']}")

        # Batch insert category
        if category_to_insert:
            batch_insert_categories(conn, cursor, category_to_insert)

        logger.info(f"Successfully assigned life stage category for food item: {food_item['fdcId']}")

    except sqlite3.Error as e:
        logger.error(f"SQLite error occurred while assigning life stage for item {food_item['fdcId']}: {e}")
        raise
    except Exception as e:
        logger.error(f"Unexpected error occurred while assigning life stage for item {food_item['fdcId']}: {e}")
        raise

def assign_plant_based(conn: sqlite3.Connection, cursor: sqlite3.Cursor, food_item: Dict[str, Any],
                       description: str, ingredients: str, nutrients: List[Dict[str, Any]]) -> None:
    """
    Assign plant-based categories to a food item based on its description and ingredients.

    This function analyzes the food item's description and ingredients to determine
    if it's plant-based, and if so, whether it's a whole food or processed. It assigns
    the appropriate category based on this analysis.

    Args:
        conn (sqlite3.Connection): The database connection.
        cursor (sqlite3.Cursor): The database cursor.
        food_item (Dict[str, Any]): The food item data.
        description (str): The lowercased description of the food item.
        ingredients (str): The lowercased ingredients of the food item.
        nutrients (List[Dict[str, Any]]): List of nutrients for the food item (not used in this function).

    Returns:
        None. Categories are inserted directly into the database.

    Raises:
        SQLiteError: If there's an issue with database operations.
    """
    logger.info(f"Assigning plant-based category for food item: {food_item['fdcId']}")
    description = description.lower()
    ingredients = ingredients.lower()
    try:
        plant_based_foods = ['fruit', 'vegetable', 'nut', 'seed', 'oil', 'whole grain', 'legume', 'bean', 'soy', 'tofu', 'tempeh']
        processed_indicators = ['extract', 'concentrate', 'isolate', 'processed', 'refined']
        categories_to_insert: List[Tuple[int, str]] = []

        if any(food in description for food in plant_based_foods):
            if ingredients:
                if any(indicator in ingredients for indicator in processed_indicators):
                    categories_to_insert.append((food_item['fdcId'], "Plant-Based (Processed)"))
                    logger.debug(f"Assigned 'Plant-Based (Processed)' to food item {food_item['fdcId']}")
                elif 'whole' in description or all(indicator not in ingredients for indicator in processed_indicators):
                    categories_to_insert.append((food_item['fdcId'], "Whole Food Plant-Based"))
                    logger.debug(f"Assigned 'Whole Food Plant-Based' to food item {food_item['fdcId']}")
                else:
                    categories_to_insert.append((food_item['fdcId'], "Plant-Based"))
                    logger.debug(f"Assigned 'Plant-Based' to food item {food_item['fdcId']}")
            else:
                # If no ingredients are specified, default to 'Plant-Based'
                categories_to_insert.append((food_item['fdcId'], "Plant-Based"))
                logger.debug(f"Assigned default 'Plant-Based' to food item {food_item['fdcId']} (no ingredients specified)")

        # Batch insert categories
        if categories_to_insert:
            batch_insert_categories(conn, cursor, categories_to_insert)

        logger.info(f"Successfully assigned plant-based category for food item: {food_item['fdcId']}")
    except sqlite3.Error as e:
        logger.error(f"SQLite error occurred while assigning plant-based category for item {food_item['fdcId']}: {e}")
        raise
    except Exception as e:
        logger.error(f"Unexpected error occurred while assigning plant-based category for item {food_item['fdcId']}: {e}")
        raise

def check_food_group_presence(description, ingredients, food_group):
    description = description.lower()
    ingredients = ingredients.lower()
    return any(item in description or item in ingredients for item in food_group)

def assign_diet_types(conn: sqlite3.Connection, cursor: sqlite3.Cursor, food_item: Dict[str, Any],
                      description: str, ingredients: str, nutrients: List[Dict[str, Any]]) -> None:
    """
    Assign diet type categories to a food item based on its description, ingredients, and nutrients.

    This function analyzes the food item to determine which diet types it fits into,
    such as vegan, vegetarian, pescatarian, paleo, keto, Mediterranean, and DASH diets.

    Args:
        conn (sqlite3.Connection): The database connection.
        cursor (sqlite3.Cursor): The database cursor.
        food_item (Dict[str, Any]): The food item data.
        description (str): The lowercased description of the food item.
        ingredients (str): The lowercased ingredients of the food item.
        nutrients (List[Dict[str, Any]]): List of nutrients for the food item.

    Returns:
        None. Categories are inserted directly into the database.

    Raises:
        SQLiteError: If there's an issue with database operations.
    """
    logger.info(f"Assigning diet type categories for food item: {food_item['fdcId']}")
    description = description.lower()
    ingredients = ingredients.lower()
    try:
        categories_to_insert: List[Tuple[int, str]] = []
        food_groups = get_food_groups()

        # Check for vegan and vegetarian diets
        explicit_vegan_labels = ['vegan', 'plant-based', 'dairy-free and egg-free']
        is_labeled_vegan = any(label in description for label in explicit_vegan_labels)

        has_meat = check_food_group_presence(description, ingredients, food_groups['Meat'])
        has_fish = check_food_group_presence(description, ingredients, food_groups['Fish'])
        has_seafood = check_food_group_presence(description, ingredients, food_groups['Seafood'])
        has_dairy = check_food_group_presence(description, ingredients, food_groups['Dairy'])
        has_eggs = check_food_group_presence(description, ingredients, food_groups['Eggs'])
        has_animal_derived = check_food_group_presence(description, ingredients, food_groups['Animal-Derived'])

        if not has_meat and not has_fish and not has_seafood:
            if is_labeled_vegan or (not has_dairy and not has_eggs and not has_animal_derived):
                categories_to_insert.extend([
                    (food_item['fdcId'], "Strict vegetarian"),
                    (food_item['fdcId'], "Vegan")
                ])
                logger.debug(f"Assigned 'Strict vegetarian' and 'Vegan' to food item {food_item['fdcId']}")
            if not has_eggs and not has_animal_derived:
                categories_to_insert.append((food_item['fdcId'], "Lacto-Vegetarian"))
                logger.debug(f"Assigned 'Lacto-Vegetarian' to food item {food_item['fdcId']}")
            elif not has_dairy and not has_animal_derived:
                categories_to_insert.append((food_item['fdcId'], "Ovo-Vegetarian"))
                logger.debug(f"Assigned 'Ovo-Vegetarian' to food item {food_item['fdcId']}")
            elif not has_animal_derived:
                categories_to_insert.append((food_item['fdcId'], "Ovo-Lacto-Vegetarian"))
                logger.debug(f"Assigned 'Ovo-Lacto-Vegetarian' to food item {food_item['fdcId']}")
            else:
                categories_to_insert.append((food_item['fdcId'], "Relaxed vegetarian"))
                logger.debug(f"Assigned 'Relaxed vegetarian' to food item {food_item['fdcId']}")
        if not has_meat:
            categories_to_insert.append((food_item['fdcId'], "Pescatarian"))
            logger.debug(f"Assigned 'Pescatarian' to food item {food_item['fdcId']}")

        # Assign Paleo & Keto categories
        paleo_foods = ['meat', 'fish', 'egg', 'fruit', 'vegetable', 'nut', 'seed']
        non_paleo_foods = ['grain', 'legume', 'dairy', 'sugar', 'processed']
        keto_foods = ['meat', 'fish', 'egg', 'cheese', 'oil', 'butter', 'avocado', 'nut', 'seed']
        non_keto_foods = ['sugar', 'grain', 'fruit']

        if any(food in description for food in paleo_foods) and not any(food in description for food in non_paleo_foods):
            categories_to_insert.append((food_item['fdcId'], "Paleo"))
            logger.debug(f"Assigned 'Paleo' to food item {food_item['fdcId']}")

        if any(food in description for food in keto_foods) and not any(food in description for food in non_keto_foods):
            carbs = next((n['amount'] for n in nutrients if n['nutrientName'] == 'Carbohydrate, by difference'), None)
            if carbs is not None and carbs < 10:
                categories_to_insert.append((food_item['fdcId'], "Keto"))
                logger.debug(f"Assigned 'Keto' to food item {food_item['fdcId']}")

        # Assign Mediterranean & DASH categories
        mediterranean_foods = ['olive oil', 'fish', 'nuts', 'seeds', 'legumes', 'whole grain']
        if any(food in description for food in mediterranean_foods) or \
           ('fruit' in description and 'juice' not in description) or \
           'vegetable' in description:
            categories_to_insert.append((food_item['fdcId'], "Mediterranean"))
            logger.debug(f"Assigned 'Mediterranean' to food item {food_item['fdcId']}")

        dash_foods = ['fruit', 'vegetable', 'whole grain', 'low-fat dairy', 'lean meat', 'fish', 'poultry', 'nuts']
        sodium_content = next((n['amount'] for n in nutrients if n['nutrientName'] == 'Sodium'), None)
        if any(food in description for food in dash_foods) and \
           (sodium_content is None or sodium_content < 300):
            categories_to_insert.append((food_item['fdcId'], "DASH"))
            logger.debug(f"Assigned 'DASH' to food item {food_item['fdcId']}")

        # Batch insert categories
        if categories_to_insert:
            batch_insert_categories(conn, cursor, categories_to_insert)

        logger.info(f"Successfully assigned diet type categories for food item: {food_item['fdcId']}")

    except sqlite3.Error as e:
        logger.error(f"SQLite error occurred while assigning diet types for item {food_item['fdcId']}: {e}")
        raise
    except Exception as e:
        logger.error(f"Unexpected error occurred while assigning diet types for item {food_item['fdcId']}: {e}")
        raise


def assign_processing_level(conn: sqlite3.Connection, cursor: sqlite3.Cursor, food_item: Dict[str, Any],
                            description: str, ingredients: str, nutrients: List[Dict[str, Any]]) -> None:
    """
    Assign processing level category to a food item based on its description and ingredients.

    This function analyzes the food item's description and ingredients to determine
    its level of processing. It categorizes the food item as either 'Minimally Processed',
    'Processed', or 'Highly Processed'.

    Args:
        conn (sqlite3.Connection): The database connection.
        cursor (sqlite3.Cursor): The database cursor.
        food_item (Dict[str, Any]): The food item data.
        description (str): The lowercased description of the food item.
        ingredients (str): The lowercased ingredients of the food item.
        nutrients (List[Dict[str, Any]]): List of nutrients for the food item (not used in this function).

    Returns:
        None. Category is inserted directly into the database.

    Raises:
        SQLiteError: If there's an issue with database operations.
    """
    logger.info(f"Assigning processing level category for food item: {food_item['fdcId']}")

    try:
        additives = ['artificial', 'flavor', 'color', 'preservative', 'sweetener']

        if 'canned' in description.lower() or 'soup' in description.lower():
            processing_level = 'Processed'
        elif not ingredients or 'whole' in description.lower():
            processing_level = 'Minimally Processed'
        elif any(additive in ingredients for additive in additives):
            processing_level = 'Highly Processed'
        else:
            processing_level = 'Processed'

        category_to_insert: List[Tuple[int, str]] = [(food_item['fdcId'], processing_level)]

        # Batch insert category
        batch_insert_categories(conn, cursor, category_to_insert)

        logger.info(f"Successfully assigned processing level '{processing_level}' for food item: {food_item['fdcId']}")

    except sqlite3.Error as e:
        logger.error(f"SQLite error occurred while assigning processing level for item {food_item['fdcId']}: {e}")
        raise
    except Exception as e:
        logger.error(f"Unexpected error occurred while assigning processing level for item {food_item['fdcId']}: {e}")
        raise

def assign_preparation(conn: sqlite3.Connection, cursor: sqlite3.Cursor, food_item: Dict[str, Any],
                       description: str, ingredients: str, nutrients: List[Dict[str, Any]]) -> None:
    """
    Assign preparation category to a food item based on its description.

    This function analyzes the food item's description to determine its preparation
    method. It categorizes the food item as either 'Raw', 'Fried', 'Deep-Fried',
    'Cooked', 'Processed', or doesn't assign a category if the preparation method
    is unclear.

    Args:
        conn (sqlite3.Connection): The database connection.
        cursor (sqlite3.Cursor): The database cursor.
        food_item (Dict[str, Any]): The food item data.
        description (str): The lowercased description of the food item.
        ingredients (str): The lowercased ingredients of the food item (not used in this function).
        nutrients (List[Dict[str, Any]]): List of nutrients for the food item (not used in this function).

    Returns:
        None. Category is inserted directly into the database.

    Raises:
        SQLiteError: If there's an issue with database operations.
    """
    logger.info(f"Assigning preparation category for food item: {food_item['fdcId']}")
    logger.debug(f"Description: {description}")

    try:
        preparation_categories = {
            'Raw': ['raw', 'uncooked'],
            'Fried': ['fried'],
            'Deep-Fried': ['deep-fried'],
            'Cooked': ['cooked', 'boiled', 'steamed', 'baked', 'roasted', 'grilled'],
            'Processed': ['processed', 'canned', 'preserved']
        }

        category_to_insert: List[Tuple[int, str]] = []

        for category, keywords in preparation_categories.items():
            if any(keyword in description.lower() for keyword in keywords):
                category_to_insert.append((food_item['fdcId'], category))
                logger.debug(f"Matched keyword for category '{category}'")
                break

        if category_to_insert:
            batch_insert_categories(conn, cursor, category_to_insert)
            logger.info(f"Successfully assigned preparation category '{category_to_insert[0][1]}' for food item: {food_item['fdcId']}")
        else:
            logger.info(f"No clear preparation category found for food item: {food_item['fdcId']}")

    except sqlite3.Error as e:
        logger.error(f"SQLite error occurred while assigning preparation category for item {food_item['fdcId']}: {e}")
        raise
    except Exception as e:
        logger.error(f"Unexpected error occurred while assigning preparation category for item {food_item['fdcId']}: {e}")
        raise

def assign_special_categories(conn: sqlite3.Connection, cursor: sqlite3.Cursor, food_item: Dict[str, Any],
                              description: str, ingredients: str, nutrients: List[Dict[str, Any]]) -> None:
    """
    Assign special categories to a food item based on its description.

    This function analyzes the food item's description to determine if it falls
    into special categories such as 'Organic', 'Non-GMO', 'Fortified', or 'Fermented'.

    Args:
        conn (sqlite3.Connection): The database connection.
        cursor (sqlite3.Cursor): The database cursor.
        food_item (Dict[str, Any]): The food item data.
        description (str): The lowercased description of the food item.
        ingredients (str): The lowercased ingredients of the food item (not used in this function).
        nutrients (List[Dict[str, Any]]): List of nutrients for the food item (not used in this function).

    Returns:
        None. Categories are inserted directly into the database.

    Raises:
        SQLiteError: If there's an issue with database operations.
    """
    logger.info(f"Assigning special categories for food item: {food_item['fdcId']}")

    try:
        special_categories = {
            'Organic': ['organic'],
            'Non-GMO': ['non-gmo', 'non gmo'],
            'Fortified': ['fortified', 'enriched'],
            'Fermented': ['fermented', 'yogurt', 'kefir', 'kombucha', 'sauerkraut', 'kimchi']
        }

        categories_to_insert: List[Tuple[int, str]] = []

        for category, keywords in special_categories.items():
            if any(keyword in description.lower() for keyword in keywords):
                categories_to_insert.append((food_item['fdcId'], category))
                logger.debug(f"Assigned special category '{category}' to food item {food_item['fdcId']}")

        if categories_to_insert:
            batch_insert_categories(conn, cursor, categories_to_insert)
            logger.info(f"Successfully assigned special categories for food item: {food_item['fdcId']}")
        else:
            logger.info(f"No special categories found for food item: {food_item['fdcId']}")

    except sqlite3.Error as e:
        logger.error(f"SQLite error occurred while assigning special categories for item {food_item['fdcId']}: {e}")
        raise
    except Exception as e:
        logger.error(f"Unexpected error occurred while assigning special categories for item {food_item['fdcId']}: {e}")
        raise

def assign_dairy_and_gluten(conn: sqlite3.Connection, cursor: sqlite3.Cursor, food_item: Dict[str, Any],
                            description: str, ingredients: str, nutrients: List[Dict[str, Any]]) -> None:
    """
    Assign 'Contains Dairy' and 'Contains Gluten' categories to a food item based on its description and ingredients.

    Args:
        conn (sqlite3.Connection): The database connection.
        cursor (sqlite3.Cursor): The database cursor.
        food_item (Dict[str, Any]): The food item data.
        description (str): The lowercased description of the food item.
        ingredients (str): The lowercased ingredients of the food item.
        nutrients (List[Dict[str, Any]]): List of nutrients for the food item (not used in this function).

    Returns:
        None. Categories are inserted directly into the database.

    Raises:
        SQLiteError: If there's an issue with database operations.
    """
    logger.info(f"Assigning dairy and gluten categories for food item: {food_item['fdcId']}")
    
    try:
        categories_to_insert: List[Tuple[int, str]] = []

        # Dairy keywords
        dairy_keywords = ['milk', 'cheese', 'yogurt', 'butter', 'cream', 'lactose', 'whey', 'casein']
        
        # Gluten keywords
        gluten_keywords = ['wheat', 'barley', 'rye', 'oats', 'gluten', 'malt', 'brewer\'s yeast']

        # Check for dairy
        if any(keyword in description.lower() or keyword in ingredients.lower() for keyword in dairy_keywords):
            categories_to_insert.append((food_item['fdcId'], "Contains Dairy"))
            logger.debug(f"Assigned 'Contains Dairy' to food item {food_item['fdcId']}")

        # Check for gluten
        if any(keyword in description.lower() or keyword in ingredients.lower() for keyword in gluten_keywords):
            categories_to_insert.append((food_item['fdcId'], "Contains Gluten"))
            logger.debug(f"Assigned 'Contains Gluten' to food item {food_item['fdcId']}")

        logger.debug(f"Categories to insert: {categories_to_insert}")

        # Batch insert categories
        if categories_to_insert:
            batch_insert_categories(conn, cursor, categories_to_insert)

        logger.info(f"Successfully assigned dairy and gluten categories for food item: {food_item['fdcId']}")

    except sqlite3.Error as e:
        logger.error(f"SQLite error occurred while assigning dairy and gluten categories for item {food_item['fdcId']}: {e}")
        raise
    except Exception as e:
        logger.error(f"Unexpected error occurred while assigning dairy and gluten categories for item {food_item['fdcId']}: {e}")
        raise

from typing import List, Dict, Any
import sqlite3
from app.utils.config import logger

def assign_multiple_categories(conn: sqlite3.Connection, food_items: List[Dict[str, Any]]) -> None:
    """
    Assign all relevant categories to multiple food items.
    
    This function processes a list of food items, assigning categories to each one.
    It's useful for batch processing of food items.

    Args:
        conn (sqlite3.Connection): The database connection.
        food_items (List[Dict[str, Any]]): A list of food item data dictionaries.

    Raises:
        SQLiteError: If there's an issue with database operations.
    """
    logger.info(f"Starting category assignment for {len(food_items)} food items")
    
    try:
        for food_item in food_items:
            assign_categories(conn, food_item)
        
        logger.info(f"Successfully assigned categories for all {len(food_items)} food items")
    
    except sqlite3.Error as e:
        logger.error(f"SQLite error occurred during batch category assignment: {e}")
        raise
    except Exception as e:
        logger.error(f"Unexpected error occurred during batch category assignment: {e}")
        raise

