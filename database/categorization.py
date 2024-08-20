from typing import Dict, Any, List
from database.models import db_connection, get_food_nutrients

def assign_categories(conn, food_item: Dict[str, Any]):
    """
    Assign all relevant categories to a food item.
    
    Args:
        conn: SQLite database connection
        food_item (Dict[str, Any]): The food item data.
    """
    cursor = conn.cursor()
        
    # Basic food group categorization
    description = food_item['description'].lower()
    ingredients = food_item.get('ingredients', '').lower()

    # Fetch nutrient data
    cursor.execute('''
    SELECT nutrientName, nutrientValue, unitName
    FROM nutrients
    WHERE foodId = ?
    ''', (food_item['fdcId'],))
    nutrients = [{'nutrientName': row[0], 'amount': row[1], 'unitName': row[2]} for row in cursor.fetchall()]
# maybe try this line if the above does not work:     nutrients = cursor.fetchall()

    assign_food_group(conn, cursor, food_item, description)
    assign_nutrient_content(conn, cursor, food_item, nutrients)
    assign_allergens(conn, cursor, food_item, description, ingredients)
    assign_life_stage(conn, cursor, food_item, description)
    assign_plant_based(conn, cursor, food_item, description, ingredients)
    assign_diet_types(conn, cursor, food_item, description, ingredients, nutrients)
    assign_processing_level(conn, cursor, food_item, description)
    assign_preparation(conn, cursor, food_item, description)
    assign_special_categories(conn, cursor, food_item, description)
    
    conn.commit()

# Helper function to insert a category
def insert_category(conn, cursor, food_item, category: str):
    cursor.execute('''
    INSERT OR IGNORE INTO food_categories (food_id, category_id)
    SELECT ?, id FROM categories WHERE name = ?
    ''', (food_item['fdcId'], category))

def get_food_groups():
    """
    Returns food groups as a Dict

    """
    food_groups = {
        'Fruits': [
            'apple', 'banana', 'orange', 'grapes', 'pineapple', 'pear', 
            'peach', 'plum', 'kiwi', 'lemon', 'lime', 'mango', 
            'cantaloupe', 'watermelon', 'cherry', 'apricot', 
            'fig', 'pomegranate', 'papaya', 'coconut', 'avocado', 
            'nectarine', 'raspberry', 'strawberry', 'blueberry', 
            'blackberry', 'gooseberry', 'mulberry', 'cranberry', 
            'red currant', 'black currant', 'elderberry', 'starfruit', 
            'dragon fruit', 'guava', 'passion fruit', 'persimmon', 
            'date', 'tangerine', 'mandarin', 'clementine', 
            'rhubarb', 'jackfruit', 'durian', 'longan', 
            'lychee', 'soursop', 'feijoa', 'quince', 
            'plantain', 'kumquat', 'salak', 'jujube', 
            'sapodilla', 'cherimoya', "buddha's hand", 'langsat', 
            'horned melon', 'raisin', 'date plum', 'maracuja', 
            'breadfruit', 'mamey sapote', 'cupuacu', 'hala fruit', 
            'loquat', 'cactus pear', 'bitter melon', 'sugar apple', 
            'guanabana', 'cempedak', 'pawpaw', 'yunnan hackberry', 
            'cranberry', 'cherry plum', 'almond', 'nance', 
            'santol', 'atemoya', 'abiu', 'pandanus', 
            'camarillo', 'prickly pear', 'soursop', 'wild strawberry', 
            'indian fig', 'indian gooseberry', 'miracle fruit', 'tamarind', 
            'berry', 'fruit'
        ],
        'Vegetables': [
            'asparagus', 'avocado', 'beetroot', 'broccoli', 'brussels sprouts', 
            'cabbage', 'carrot', 'cauliflower', 'celery', 'corn', 
            'cucumber', 'eggplant', 'garlic', 'ginger', 'green bean', 
            'kale', 'leek', 'lettuce', 'mushroom', 'onion', 
            'pea', 'pepper', 'potato', 'pumpkin', 'radish', 
            'spinach', 'squash', 'tomato', 'turnip', 'zucchini', 
            'artichoke', 'arugula', 'beet', 'bok choy', 'butternut squash', 
            'celeriac', 'chard', 'chili pepper', 'collard greens', 'dandelion greens', 
            'endive', 'fennel', 'kohlrabi', 'mustard greens', 'okra', 
            'olive', 'parsley', 'rutabaga', 'scallion', 'seaweed', 
            'shallot', 'soybean', 'sweet potato', 'swiss chard', 'yam', 
            'jicama', 'napa cabbage', 'radicchio', 'salsify', 'samphire', 
            'taro', 'daikon', 'gourd', 'kale', 'jalapeño', 
            'cabbage lettuce', 'cress', 'mache', 'mizuna', 'nopales', 
            'purslane', 'kelp', 'sunchoke', 'celery root', 'cucumber', 
            'yardlong bean', 'curry leaf', 'tarragon', 'oregano', 'chervil', 
            'sorrel', 'chicory', 'moringa', 'upland cress', 'coriander', 
            'fennel bulb', 'bean sprouts', 'alfalfa sprouts', 'bamboo shoots', 'kaffir lime leaf', 
            'pumpkin leaves', 'papalo', 'dandelion', 'kangkong', 'tamarillo', 
            'gai lan', 'cabbage sprouts', 'curry pumpkin', 'sweet corn', 'corn sprouts', 
            'kohlrabi greens', 'radish greens', 'fiddlehead ferns', 'kangkong', 'pea shoots', 
            'nettle', 'dulse', "lamb's lettuce", 'radicchio', 'choy sum', 
            'vegetable'
        ],
        'Grains': [
            'rice', 'wheat', 'barley', 'oat', 'oats', 'corn', 'quinoa', 'millet', 'rye', 'sorghum', 
            'buckwheat', 'amaranth', 'teff', 'farro', 'spelt', 'freekeh', 'bulgur', 'couscous', 
            'wild rice', 'triticale', "job's tears", 'kamut', 'einkorn', 'emmer', 'steel-cut oats', 
            'rolled oats', 'instant oats', 'polenta', 'grits', 'rye berries', 'bulgur wheat', 
            'spelt berries', 'buckwheat groats', 'amaranth seeds', 'quinoa flakes', 'kamut berries', 
            'triticale berries', 'millet', 'red rice', 'black rice', 'white rice', 'brown rice', 
            'grain'
        ],
        'Legumes': [
            'bean', 'lentil', 'pea', 'legume', 
            'chickpeas', 'lentils', 'black beans', 'kidney beans', 'pinto beans', 
            'navy beans', 'great northern beans', 'adzuki beans', 'mung beans', 'cannellini beans', 
            'fava beans', 'lima beans', 'split peas', 'green peas', 'black-eyed peas', 
            'soybeans', 'edamame', 'pigeon peas', 'burgundy beans', 'garbanzo beans', 
            'red beans', 'yellow beans', 'green lentils', 'brown lentils', 'french lentils', 
            'red lentils', 'urad dal', 'toor dal', 'masoor dal', 'chana dal', 
            'moong dal', 'mung dal', 'kalonji beans', 'hyacinth beans', 'winged beans', 
            'tamarind beans', 'tepary beans', 'cranberry beans', 'black turtle beans', 'white beans', 
            'string beans', 'runner beans', 'broad beans', 'snow peas', 'sugar snap peas', 
            'sea beans', 'moth beans', 'soya beans', 'tamarind', 'black soybeans',
        ],
        'Nuts and Seeds': [
            'nut', 'seed', 
            'almond', 'cashew', 'walnut', 'pistachio', 'hazelnut', 
            'pecan', 'brazil nut', 'macadamia nut', 'pine nut', 'chestnut', 
            'filbert', 'tiger nut', 'kola nut', 'bitter almond', 'sweet almond', 
            'marcona almond', 'brazil nut', 'pili nut', 'hickory nut', 'ginkgo nut', 
            'coconut', 'dried coconut', 'dried fruit', 'poppy seed', 'sunflower seed', 
            'pumpkin seed', 'sesame seed', 'chia seed', 'flaxseed', 'hemp seed', 
            'black sesame seed', 'white sesame seed', 'red palm kernel', 'cacao nib', 'cacao bean', 
            'peanuts', 'soy nuts', 'green peas', 'watermelon seed', 'rosemary nut', 
            'cedar nut', 'beechnut', 'butternut', 'monkey nut', 'acorn nut'
        ],
        'Meat': [
            'meat', 'goose', 'Beef', 'Pork', 'Chicken', 'Turkey', 'Lamb', 
            'Veal', 'Duck', 'Goat', 'Rabbit', 'Venison', 
            'Bison', 'Pheasant', 'Quail', 'Sausage', 'Ham', 
            'Bacon', 'Chorizo', 'Salami', 'Prosciutto', 'Pastrami', 
            'Corned Beef', 'Pork Belly', 'Pork Chop', 'Pork Ribs', 'Pork Shoulder', 
            'Brisket', 'Short Rib', 'Chuck Roast', 'Round Steak', 'Filet Mignon', 
            'Ribeye Steak', 'New York Strip', 'Sirloin', 'T-Bone', 'Porterhouse', 
            'Ground Beef', 'Beef Stew Meat', 'Beef Liver', 'Beef Heart', 'Beef Tongue', 
            'Chicken Breast', 'Chicken Thigh', 'Chicken Drumstick', 'Chicken Wing', 'Chicken Liver', 
            'Chicken Gizzard', 'Turkey Breast', 'Turkey Thigh', 'Turkey Drumstick', 'Turkey Wing', 
            'Lamb Chop', 'Lamb Shank', 'Lamb Shoulder', 'Lamb Rack', 'Lamb Leg', 
            'Veal Cutlet', 'Veal Chop', 'Veal Shank', 'Veal Liver', 'Veal Stew Meat', 
            'Duck Breast', 'Duck Leg', 'Duck Confit', 'Duck Liver', 'Duck Sausage', 
            'Goat Shoulder', 'Goat Leg', 'Goat Stew Meat', 'Goat Ribs', 'Goat Liver', 
            'Rabbit Leg', 'Rabbit Loin', 'Rabbit Stew Meat', 'Rabbit Liver', 'Rabbit Ribs', 
            'Venison Steaks', 'Venison Ground', 'Venison Roast', 'Venison Ribs', 'Venison Liver', 
            'Bison Burger', 'Bison Steak', 'Bison Roast', 'Bison Brisket', 'Bison Ribs', 
            'Pheasant Breast', 'Pheasant Leg', 'Pheasant Sausage', 'Pheasant Wings', 'Pheasant Whole', 
            'Quail Breast', 'Quail Leg', 'Quail Sausage', 'Quail Whole', 'Quail Eggs',
            'ostrich', 'elk', 'moose', 'reindeer', 'buffalo',
            'partridge', 'grouse', 'squab', 'pigeon',
            'rabbit', 'hare', 'horse', 'donkey', 'boar', 'bear',
            'alligator', 'crocodile', 'snake', 'frog legs',
            'pepperoni', 'pancetta','foie gras', 'pâté', 'sweetbreads', 'tripe', 'offal'
        ],
        'Fish': [
            'fish', 'halibut', 'bass',
            'caviar', 'roe', 'surimi', 'fish sauce', 'worcestershire sauce',
            'whale', 'seal', 'shark', 'eel'
            'Salmon', 'Tuna', 'Cod', 'Haddock', 'Halibut', 
            'Trout', 'Mackerel', 'Sardine', 'Tilapia', 'Snapper', 
            'Bass', 'Swordfish', 'Walleye', 'Catfish', 'Anchovy', 
            'Mahi Mahi', 'Yellowtail', 'Herring', 'Pollock', 'Grouper', 
            'Barramundi',
        ],
        'Seafood': [
            'seafood',
            'squid', 'octopus', 'calamari'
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
            'dungeness crab', 'blue swimmer crab', 'mud crab', 'soft shell crab'
        ],
        'Dairy': [
            'milk', 'cheese', 'yogurt', 'butter', 'cream', 'ice cream', 'whey',
            'casein', 'lactose', 'ghee', 'kefir', 'curds',
            'whole milk', '2% milk', '1% milk', 'skim milk', 'half-and-half', 
            'heavy cream', 'evaporated milk', 'condensed milk', 'powdered milk', 
            'buttermilk', 'goat milk', 'lactose-free milk', 'kefir', 'camel milk', 
            'buffalo milk', 'sheep milk', 'bovine milk', 'horse milk',

            # cheeses
            'cheddar', 'mozzarella', 'swiss', 'provolone', 'american', 
            'gouda', 'brie', 'camembert', 'feta', 'parmesan', 
            'romano', 'gruyère', 'monterey jack', 'havarti', 'gorgonzola', 
            'blue cheese', 'ricotta', 'cream cheese', 'goat cheese', 'cotija', 
            'paneer', 'queso fresco', 'manchego', 'halloumi', 'neufchâtel', 
            'mascarpone', 'ricotta salata', 'fontina', 'asiago', 'edam', 
            'emmental', 'reblochon', 'burrata', 'chevre', 'taleggio', 
            'pecorino', 'grana padano', 'gruyere', 'comté', 'cheddar jack', 
            'jarlsberg', 'saint-andré', 'raclette', 'gorgonzola dolce', 'colby jack', 
            "bleu d'auvergne", 'tête de moine', 'oaxaca cheese', 'burrata', 'wensleydale', 

            # yoghurts
            'plain yogurt', 'greek yogurt', 'skyr', 'non-fat yogurt', 'low-fat yogurt', 
            'flavored yogurt', 'vanilla yogurt', 'strawberry yogurt', 'blueberry yogurt', 'kefir', 
            'goat yogurt', 'lactose-free yogurt', 'probiotic yogurt', 'low-sugar yogurt', 
            'regular yogurt', 'fruit-on-the-bottom yogurt', 'fermented yogurt', 

            # butters
            'unsalted butter', 'salted butter', 'european butter', 'clarified butter', 
            'ghee', 'cultured butter', 'whipped butter', 'margarine',

            # creams
            'heavy cream', 'whipping cream', 'light cream', 'half-and-half', 
            'sour cream', 'crème fraîche', 'clotted cream', 'double cream', 'single cream', 
            'mascarpone cream', 'creme anglaise', 'cream cheese', 'fresno cream', 
            'goat cream', 'flavored cream', 'vanilla cream', 'lemon cream', 'chocolate cream', 

            # ice creams
            'vanilla ice cream', 'chocolate ice cream', 'strawberry ice cream', 'mint chocolate chip ice cream', 
            'cookies and cream ice cream', 'butter pecan ice cream', 'rocky road ice cream', 'neapolitan ice cream', 
            'coffee ice cream', 'caramel ice cream', 'almond ice cream', 'peanut butter cup ice cream', 
            'salted caramel ice cream', 'mango sorbet', 'raspberry sorbet', 'lemon sorbet', 'green tea ice cream', 
            'fruit sorbet', 'gelato', 'frozen yogurt', 'frozen custard', 'sherbet', 'low-fat ice cream', 'no-sugar ice cream', 

            # other dairy products
            'ricotta salata', 'cottage cheese', 'paneer', 'queso blanco', 'queso cotija', 
            'queso anejo', 'queso chihuahua', 'queso panela', 'queso oaxaca', 'queso fresco', 
            'queso de bola', 'queso de cabra', 'queso de mano', 'queso de olla', 'queso de hilo', 
            'queso de manteca', 'queso de rulo', 'queso de tetilla', 'queso de torta', 'queso feta', 
            'cheese curds', 'mascarpone cheese', 'cream cheese', 'feta cheese', 'lactose-free cheese',
        ],
        'Eggs': [
            'egg', 'albumen', 'yolk', 'meringue', 'mayonnaise'
        ],
        'Animal-Derived': [
            'gelatin', 'rennet', 'lard', 'tallow', 'suet', 'animal shortening',
            'cochineal', 'carmine', 'isinglass', 'shellac', 'lanolin', 'keratin',
            'bone char', 'vitamin D3 (from lanolin)'
        ]

        # ... add other food groups
    }
    return food_groups
    

def assign_food_group(conn, cursor, food_item: Dict[str, Any], description: str):

    food_groups = get_food_groups()        

    for group, keywords in food_groups.items():
        if any(keyword in description for keyword in keywords):
            insert_category(conn, cursor, food_item, group)
    
    # Check for multi-ingredient foods or dishes
    if ',' in description or 'and' in description:
        insert_category(conn, cursor, food_item, "Mixed Dishes")
    
    # If no category was assigned, label as 'Other'
    cursor.execute('''
    SELECT COUNT(*) FROM food_categories WHERE food_id = ?
    ''', (food_item['fdcId'],))
    if cursor.fetchone()[0] == 0:
        insert_category(conn, cursor, food_item, "Other")

def assign_nutrient_content(conn, cursor, food_item: Dict[str, Any], nutrients: List[Dict[str, Any]]):
        
    # Define thresholds (adjust these values as needed)
    thresholds = {
        "High Protein": ("Protein", 20, "g", 100),  # > 20g per 100g
        "High Fiber": ("Fiber, total dietary", 6, "g", 100),  # > 6g per 100g
        "Low Sodium": ("Sodium, Na", 120, "mg", 100),  # < 120mg per 100g
        "Low Sugar": ("Sugars, total including NLEA", 5, "g", 100),  # < 5g per 100g
    }
    
    for category, (nutrient, threshold, unit, basis) in thresholds.items():
        nutrient_data = next((n for n in nutrients if n['nutrientName'] == nutrient), None)
        #print(f"Checking {category}: {nutrient_data}")  # Debug print
        if nutrient_data:
            value = nutrient_data['amount']
            #print(f"{category}: {value} {unit} (threshold: {threshold})")  # Debug print
            
            # Adjust value to per 100g basis if necessary
            if 'per 100' not in food_item.get('servingSizeUnit', '').lower():
                serving_size = float(food_item.get('servingSize', 100))
                value = (value / serving_size) * 100
            
            if (category.startswith("High") and value > threshold) or \
               (category.startswith("Low") and value < threshold):
                insert_category(conn, cursor, food_item, category)
    
    # Check for high vitamin and mineral content
    vitamins = ['Vitamin A', 'Vitamin C', 'Vitamin D', 'Vitamin E', 'Vitamin K', 'Thiamin', 'Riboflavin', 'Niacin', 'Vitamin B-6', 'Vitamin B-12', 'Folate']
    minerals = ['Calcium, Ca', 'Iron, Fe', 'Magnesium, Mg', 'Phosphorus, P', 'Potassium, K', 'Sodium, Na', 'Zinc, Zn', 'Copper, Cu', 'Manganese, Mn', 'Selenium, Se']
    
    high_vitamin_count = sum(1 for v in vitamins if v in nutrients and nutrients[v][0] > 15)  # > 15% Daily Value
    high_mineral_count = sum(1 for m in minerals if m in nutrients and nutrients[m][0] > 15)  # > 15% Daily Value
    
    if high_vitamin_count >= 3:
        insert_category(conn, cursor, food_item, "High in Vitamins")
    
    if high_mineral_count >= 3:
        insert_category(conn, cursor, food_item, "High in Minerals")


# Allergen categorization
def assign_allergens(conn, cursor, food_item: Dict[str, Any], description: str, ingredients: str):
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
        "Contains Peanuts": ['peanuts']
        # ... add other allergens
    }
    
    for allergen, keywords in allergens.items():
        if any(keyword in description or keyword in ingredients for keyword in keywords):
            insert_category(conn, cursor, food_item, allergen)

# Life stage categorization
def assign_life_stage(conn, cursor, food_item: Dict[str, Any], description: str):

    if 'baby' in description or 'infant' in description:
        insert_category(conn, cursor, food_item, 'Baby Food')
    elif 'toddler' in description:
        insert_category(conn, cursor, food_item, 'Toddler Food')
    elif 'senior' in description or 'elderly' in description:
        insert_category(conn, cursor, food_item, 'Senior Food')
    else:
        insert_category(conn, cursor, food_item, 'Adult Food')

# Plant-based category assignment
def assign_plant_based(conn, cursor, food_item: Dict[str, Any], description: str, ingredients: str):
    plant_based_foods = ['fruit', 'vegetable', 'nut', 'seed', 'oil', 'whole grain', 'legume', 'bean', 'soy', 'tofu', 'tempeh']
    processed_indicators = ['extract', 'concentrate', 'isolate', 'processed', 'refined']
    
    if any(food in description for food in plant_based_foods):
        if any(indicator in ingredients for indicator in processed_indicators):
            insert_category(conn, cursor, food_item, "Plant-Based (Processed)")
        elif 'whole' in description or all(indicator not in ingredients for indicator in processed_indicators):
            insert_category(conn, cursor, food_item, "Whole Food Plant-Based")
        else:
            insert_category(conn, cursor, food_item, "Plant-Based")

def check_food_group_presence(description, ingredients, food_group):
    return any(item in description or item in ingredients for item in food_group)

# Diet types category assignment
def assign_diet_types(conn, cursor, food_item: Dict[str, Any], description: str, ingredients: str, nutrients: List[Dict[str, Any]]):
    # Check if the food is explicitly labeled as vegan
    explicit_vegan_labels = ['vegan', 'plant-based', 'dairy-free and egg-free']
    is_labeled_vegan = any(label in description for label in explicit_vegan_labels)

    food_groups = get_food_groups()    

    # Check for presence of different food groups
    has_meat = check_food_group_presence(description, ingredients, food_groups['Meat'])
    has_fish = check_food_group_presence(description, ingredients, food_groups['Fish'])
    has_seafood = check_food_group_presence(description, ingredients, food_groups['Seafood'])
    has_dairy = check_food_group_presence(description, ingredients, food_groups['Dairy'])
    has_eggs = check_food_group_presence(description, ingredients, food_groups['Eggs'])
    has_animal_derived = check_food_group_presence(description, ingredients, food_groups['Animal-Derived'])
    
    # Assign categories based on content
    if not has_meat and not has_fish and not has_seafood:
        if is_labeled_vegan or (not has_dairy and not has_eggs and not has_animal_derived):
            insert_category(conn, cursor, food_item, "Strict vegetarian")
            insert_category(conn, cursor, food_item, "Vegan")
        if not has_eggs and not has_animal_derived:
            insert_category(conn, cursor, food_item, "Lacto-Vegetarian")
        elif not has_dairy and not has_animal_derived:
            insert_category(conn, cursor, food_item, "Ovo-Vegetarian")
        elif not has_animal_derived:
            insert_category(conn, cursor, food_item, "Ovo-Lacto-Vegetarian")
        else:
            insert_category(conn, cursor, food_item, "Relaxed vegetarian")  # Contains animal-derived ingredients but no meat, fish, or seafood
    elif not has_meat and (has_fish or has_seafood):
        insert_category(conn, cursor, food_item, "Pescatarian")

    # Assign Paleo & Keto categories

    # Paleo-friendly foods
    paleo_foods = ['meat', 'fish', 'egg', 'fruit', 'vegetable', 'nut', 'seed']
    # Foods not allowed in Paleo diet
    non_paleo_foods = ['grain', 'legume', 'dairy', 'sugar', 'processed']

    # Keto-friendly foods
    keto_foods = ['meat', 'fish', 'egg', 'cheese', 'oil', 'butter', 'avocado', 'nut', 'seed']
    # Foods not typically allowed in Keto diet
    non_keto_foods = ['sugar', 'grain', 'fruit']

    # Check if the food is Paleo-friendly
    if any(food in description for food in paleo_foods) and not any(food in description for food in non_paleo_foods):
        insert_category(conn, cursor, food_item, "Paleo")

    # Check if the food is Keto-friendly
    if any(food in description for food in keto_foods) and not any(food in description for food in non_keto_foods):
        # Additional check for low carb content
        carbs = next((n['amount'] for n in nutrients if n['nutrientName'] == 'Carbohydrate, by difference'), None)
        if carbs is not None and carbs < 10:  # Assuming less than 10g carbs per 100g is keto-friendly
            insert_category(conn, cursor, food_item, "Keto")

    # Assign Mediterranean & DASH categories

    # Mediterranean Diet logic
    mediterranean_foods = ['olive oil', 'fish', 'nuts', 'seeds', 'legumes', 'whole grain']
    if any(food in description for food in mediterranean_foods) or \
       ('fruit' in description and 'juice' not in description) or \
       'vegetable' in description:
        insert_category(conn, cursor, food_item, "Mediterranean")
    
    # DASH Diet logic
    dash_foods = ['fruit', 'vegetable', 'whole grain', 'low-fat dairy', 'lean meat', 'fish', 'poultry', 'nuts']
    sodium_content = next((n['amount'] for n in nutrients if n['nutrientName'] == 'Sodium'), None)
    if any(food in description for food in dash_foods) and \
       (sodium_content is None or sodium_content < 300):  # Arbitrary threshold, adjust as needed
        insert_category(conn, cursor, food_item, "DASH")


def assign_processing_level(conn, cursor, food_item: Dict[str, Any], description: str):
    # Assign processing level

    ingredients = food_item.get('ingredients', '').lower()
    additives = ['artificial', 'flavor', 'color', 'preservative', 'sweetener']
    
    if not ingredients or 'whole' in food_item['description'].lower():
        processing_level = 'Minimally Processed'
    elif any(additive in ingredients for additive in additives):
        processing_level = 'Highly Processed'
    else:
        processing_level = 'Processed'
    insert_category(conn, cursor, food_item, processing_level)

def assign_preparation(conn, cursor, food_item: Dict[str, Any], description: str):
    # Assign preparation category

    if 'raw' in description or 'uncooked' in description:
        category = "Raw"
    elif 'fried' in description:
        category = "Fried"
    elif 'deep-fried' in description:
        category = "Deep-Fried"
    elif any(word in description for word in ['cooked', 'boiled', 'steamed', 'baked', 'roasted', 'grilled']):
        category = "Cooked"
    elif any(word in description for word in ['processed', 'canned', 'preserved']):
        category = "Processed"
    else:
        return  # If no preparation method is clear, don't assign a category
    
    insert_category(conn, cursor, food_item, category)


def assign_special_categories(conn, cursor, food_item: Dict[str, Any], description: str):
    if 'organic' in description:
        insert_category(conn, cursor, food_item, "Organic")
    if 'non-gmo' in description or 'non gmo' in description:
        insert_category(conn, cursor, food_item, "Non-GMO")
    if 'fortified' in description or 'enriched' in description:
        insert_category(conn, cursor, food_item, "Fortified")
    if 'fermented' in description or any(f in description for f in ['yogurt', 'kefir', 'kombucha', 'sauerkraut', 'kimchi']):
        insert_category(conn, cursor, food_item, "Fermented")

        # ... add more categorization logic as needed

        conn.commit()

def assign_multiple_categories(conn, food_item):
    """
    Assign all categories to a food item.
    
    Args:
        food_item (Dict[str, Any]): The food item data.
    """
    assign_categories(conn, food_item)

