import logging
from typing import List
from app.api.food_data_central import fetch_food_data, get_or_fetch_data
from app.database.models import create_database, update_food_item, db_connection
from app.database.categorization import assign_multiple_categories
from app.database.queries import query_vegan_foods

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')

def filter_food_items(food_data: dict, query: str) -> List[dict]:
    """
    Filter food items based on the query.
    
    Args:
        food_data (dict): The food data returned from the API.
        query (str): The search query.
    
    Returns:
        List[dict]: Filtered list of food items.
    """
    return [food for food in food_data['foods'] 
            if query.lower() in food['description'].lower()]

def incremental_update(queries):
    """
    Perform incremental update of the food database.
    
    Args:
        queries (List[str]): List of food queries to process.
    """
    with db_connection() as conn:
        total_queries = len(queries)
        
        for index, query in enumerate(queries, 1):
            print(f"Processing query {index}/{total_queries}: {query}")
            logging.info(f"Processing query {index}/{total_queries}: {query}")
            try:
                food_data = get_or_fetch_data(query)
                filtered_data = filter_food_items(food_data, query)
                
                for food_item in filtered_data:
                    last_updated = get_last_update_date(conn, food_item['fdcId'])
                    if not last_updated or food_item.get('publicationDate', '') > last_updated:
                        update_food_item(conn, food_item)
                        assign_multiple_categories(food_item)
                        print(f"  Updated: {food_item['description']}")
                        logging.info(f"Updated food item: {food_item['description']}")
                    else:
                        print(f"  Skipped: {food_item['description']}")
                        logging.info(f"Skipped up-to-date food item: {food_item['description']}")
                
                print(f"Processed {len(filtered_data)} items for query: {query}")
                logging.info(f"Processed {len(filtered_data)} items for query: {query}")
            except Exception as e:
                print(f"Error processing query {query}: {str(e)}")
                logging.error(f"Error processing query {query}: {str(e)}")
            
            print("") # Add a blank line for better readability between queries
        
        conn.close()

def main():
    create_database()
    fruits_and_berries = [ # 100 items
    "Apple", "Banana", "Orange", "Grapes", "Pineapple", "Pear", 
    "Peach", "Plum", "Kiwi", "Lemon", "Lime", "Mango", 
    "Cantaloupe", "Watermelon", "Cherry", "Apricot", 
    "Fig", "Pomegranate", "Papaya", "Coconut", "Avocado", 
    "Nectarine", "Raspberry", "Strawberry", "Blueberry", 
    "Blackberry", "Gooseberry", "Mulberry", "Cranberry", 
    "Red Currant", "Black Currant", "Elderberry", "Starfruit", 
    "Dragon Fruit", "Guava", "Passion Fruit", "Persimmon", 
    "Date", "Tangerine", "Mandarin", "Clementine", 
    "Rhubarb", "Jackfruit", "Durian", "Longan", 
    "Lychee", "Soursop", "Feijoa", "Quince", 
    "Plantain", "Kumquat", "Salak", "Jujube", 
    "Sapodilla", "Cherimoya", "Buddha's Hand", "Langsat", 
    "Horned Melon", "Raisin", "Date Plum", "Maracuja", 
    "Breadfruit", "Mamey Sapote", "Cupuacu", "Hala Fruit", 
    "Loquat", "Cactus Pear", "Bitter Melon", "Sugar Apple", 
    "Guanabana", "Cempedak", "Pawpaw", "Yunnan Hackberry", 
    "Cranberry", "Cherry Plum", "Almond", "Nance", 
    "Santol", "Atemoya", "Abiu", "Pandanus", 
    "Camarillo", "Prickly Pear", "Soursop", "Wild Strawberry", 
    "Indian Fig", "Indian Gooseberry", "Miracle Fruit", "Tamarind"
    ]

    vegetables = [ # 150 items
    "Asparagus", "Avocado", "Beetroot", "Broccoli", "Brussels Sprouts", 
    "Cabbage", "Carrot", "Cauliflower", "Celery", "Corn", 
    "Cucumber", "Eggplant", "Garlic", "Ginger", "Green Bean", 
    "Kale", "Leek", "Lettuce", "Mushroom", "Onion", 
    "Pea", "Pepper", "Potato", "Pumpkin", "Radish", 
    "Spinach", "Squash", "Tomato", "Turnip", "Zucchini", 
    "Artichoke", "Arugula", "Beet", "Bok Choy", "Butternut Squash", 
    "Celeriac", "Chard", "Chili Pepper", "Collard Greens", "Dandelion Greens", 
    "Endive", "Fennel", "Kohlrabi", "Mustard Greens", "Okra", 
    "Olive", "Parsley", "Rutabaga", "Scallion", "Seaweed", 
    "Shallot", "Soybean", "Sweet Potato", "Swiss Chard", "Yam", 
    "Jicama", "Napa Cabbage", "Radicchio", "Salsify", "Samphire", 
    "Taro", "Daikon", "Gourd", "Kale", "Jalapeño", 
    "Cabbage Lettuce", "Cress", "Mache", "Mizuna", "Nopales", 
    "Purslane", "Kelp", "Sunchoke", "Celery Root", "Cucumber", 
    "Yardlong Bean", "Curry Leaf", "Tarragon", "Oregano", "Chervil", 
    "Sorrel", "Chicory", "Moringa", "Upland Cress", "Coriander", 
    "Fennel Bulb", "Bean Sprouts", "Alfalfa Sprouts", "Bamboo Shoots", "Kaffir Lime Leaf", 
    "Pumpkin Leaves", "Papalo", "Dandelion", "Kangkong", "Tamarillo", 
    "Gai Lan", "Cabbage Sprouts", "Curry Pumpkin", "Sweet Corn", "Corn Sprouts", 
    "Kohlrabi Greens", "Radish Greens", "Fiddlehead Ferns", "Kangkong", "Pea Shoots", 
    "Nettle", "Dulse", "Lamb's Lettuce", "Radicchio", "Choy Sum"
    ]

    meats_and_fish = [ # 100 items
    "Beef", "Pork", "Chicken", "Turkey", "Lamb", 
    "Veal", "Duck", "Goat", "Rabbit", "Venison", 
    "Bison", "Pheasant", "Quail", "Sausage", "Ham", 
    "Bacon", "Chorizo", "Salami", "Prosciutto", "Pastrami", 
    "Corned Beef", "Pork Belly", "Pork Chop", "Pork Ribs", "Pork Shoulder", 
    "Brisket", "Short Rib", "Chuck Roast", "Round Steak", "Filet Mignon", 
    "Ribeye Steak", "New York Strip", "Sirloin", "T-Bone", "Porterhouse", 
    "Ground Beef", "Beef Stew Meat", "Beef Liver", "Beef Heart", "Beef Tongue", 
    "Chicken Breast", "Chicken Thigh", "Chicken Drumstick", "Chicken Wing", "Chicken Liver", 
    "Chicken Gizzard", "Turkey Breast", "Turkey Thigh", "Turkey Drumstick", "Turkey Wing", 
    "Lamb Chop", "Lamb Shank", "Lamb Shoulder", "Lamb Rack", "Lamb Leg", 
    "Veal Cutlet", "Veal Chop", "Veal Shank", "Veal Liver", "Veal Stew Meat", 
    "Duck Breast", "Duck Leg", "Duck Confit", "Duck Liver", "Duck Sausage", 
    "Goat Shoulder", "Goat Leg", "Goat Stew Meat", "Goat Ribs", "Goat Liver", 
    "Rabbit Leg", "Rabbit Loin", "Rabbit Stew Meat", "Rabbit Liver", "Rabbit Ribs", 
    "Venison Steaks", "Venison Ground", "Venison Roast", "Venison Ribs", "Venison Liver", 
    "Bison Burger", "Bison Steak", "Bison Roast", "Bison Brisket", "Bison Ribs", 
    "Pheasant Breast", "Pheasant Leg", "Pheasant Sausage", "Pheasant Wings", "Pheasant Whole", 
    "Quail Breast", "Quail Leg", "Quail Sausage", "Quail Whole", "Quail Eggs", 
    "Salmon", "Tuna", "Cod", "Haddock", "Halibut", 
    "Trout", "Mackerel", "Sardine", "Tilapia", "Snapper", 
    "Bass", "Swordfish", "Walleye", "Catfish", "Anchovy", 
    "Mahi Mahi", "Yellowtail", "Herring", "Pollock", "Grouper", 
    "Barramundi", "Clams", "Mussels", "Oysters", "Scallops", 
    "Shrimp", "Crab", "Lobster", "Octopus", "Squid"
    'prawn', 'crayfish', 'scallop', 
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
    ]

    legumes_grains_nuts = [ # 136 items
    # Legumes
    "Chickpeas", "Lentils", "Black Beans", "Kidney Beans", "Pinto Beans", 
    "Navy Beans", "Great Northern Beans", "Adzuki Beans", "Mung Beans", "Cannellini Beans", 
    "Fava Beans", "Lima Beans", "Split Peas", "Green Peas", "Black-Eyed Peas", 
    "Soybeans", "Edamame", "Pigeon Peas", "Burgundy Beans", "Garbanzo Beans", 
    "Red Beans", "Yellow Beans", "Green Lentils", "Brown Lentils", "French Lentils", 
    "Red Lentils", "Urad Dal", "Toor Dal", "Masoor Dal", "Chana Dal", 
    "Moong Dal", "Mung Dal", "Kalonji Beans", "Hyacinth Beans", "Winged Beans", 
    "Tamarind Beans", "Tepary Beans", "Cranberry Beans", "Black Turtle Beans", "White Beans", 
    "String Beans", "Runner Beans", "Broad Beans", "Snow Peas", "Sugar Snap Peas", 
    "Sea Beans", "Moth Beans", "Soya Beans", "Tamarind", "Black Soybeans", 

    # Grains
    "Rice", "Wheat", "Barley", "Oats", "Corn", "Quinoa", "Millet", "Rye", "Sorghum", 
    "Buckwheat", "Amaranth", "Teff", "Farro", "Spelt", "Freekeh", "Bulgur", "Couscous", 
    "Wild Rice", "Triticale", "Job's Tears", "Kamut", "Einkorn", "Emmer", "Steel-Cut Oats", 
    "Rolled Oats", "Instant Oats", "Polenta", "Grits", "Rye Berries", "Bulgur Wheat", 
    "Spelt Berries", "Buckwheat Groats", "Amaranth Seeds", "Quinoa Flakes", "Kamut Berries", 
    "Triticale Berries", "Millet", "Red Rice", "Black Rice", "White Rice", "Brown Rice", 

    # Nuts
    "Almond", "Cashew", "Walnut", "Pistachio", "Hazelnut", 
    "Pecan", "Brazil Nut", "Macadamia Nut", "Pine Nut", "Chestnut", 
    "Filbert", "Tiger Nut", "Kola Nut", "Bitter Almond", "Sweet Almond", 
    "Marcona Almond", "Brazil Nut", "Pili Nut", "Hickory Nut", "Ginkgo Nut", 
    "Coconut", "Dried Coconut", "Dried Fruit", "Poppy Seed", "Sunflower Seed", 
    "Pumpkin Seed", "Sesame Seed", "Chia Seed", "Flaxseed", "Hemp Seed", 
    "Black Sesame Seed", "White Sesame Seed", "Red Palm Kernel", "Cacao Nib", "Cacao Bean", 
    "Peanuts", "Soy Nuts", "Green Peas", "Watermelon Seed", "Rosemary Nut", 
    "Cedar Nut", "Beechnut", "Butternut", "Monkey Nut", "Acorn Nut"
    ]

    dairy_products = [ # 130 items
    # Milks
    "Whole Milk", "2% Milk", "1% Milk", "Skim Milk", "Half-and-Half", 
    "Heavy Cream", "Evaporated Milk", "Condensed Milk", "Powdered Milk", 
    "Buttermilk", "Goat Milk", "Almond Milk", "Soy Milk", "Oat Milk", 
    "Coconut Milk", "Rice Milk", "Hemp Milk", "Cashew Milk", "Macadamia Milk", 
    "Flax Milk", "Pea Milk", "Lactose-Free Milk", "Kefir", "Camel Milk", 
    "Buffalo Milk", "Sheep Milk", "Bovine Milk", "Horse Milk", "Quinoa Milk",

    # Cheeses
    "Cheddar", "Mozzarella", "Swiss", "Provolone", "American", 
    "Gouda", "Brie", "Camembert", "Feta", "Parmesan", 
    "Romano", "Gruyère", "Monterey Jack", "Havarti", "Gorgonzola", 
    "Blue Cheese", "Ricotta", "Cream Cheese", "Goat Cheese", "Cotija", 
    "Paneer", "Queso Fresco", "Manchego", "Halloumi", "Neufchâtel", 
    "Mascarpone", "Ricotta Salata", "Fontina", "Asiago", "Edam", 
    "Emmental", "Reblochon", "Burrata", "Chevre", "Taleggio", 
    "Pecorino", "Grana Padano", "Gruyere", "Comté", "Cheddar Jack", 
    "Jarlsberg", "Saint-André", "Raclette", "Gorgonzola Dolce", "Colby Jack", 
    "Bleu d'Auvergne", "Tête de Moine", "Oaxaca Cheese", "Burrata", "Wensleydale", 

    # Yoghurts
    "Plain Yogurt", "Greek Yogurt", "Skyr", "Non-Fat Yogurt", "Low-Fat Yogurt", 
    "Flavored Yogurt", "Vanilla Yogurt", "Strawberry Yogurt", "Blueberry Yogurt", 
    "Almond Yogurt", "Soy Yogurt", "Coconut Yogurt", "Oat Yogurt", "Kefir", 
    "Goat Yogurt", "Lactose-Free Yogurt", "Probiotic Yogurt", "Low-Sugar Yogurt", 
    "Regular Yogurt", "Fruit-On-The-Bottom Yogurt", "Plant-Based Yogurt", 
    "Rice Yogurt", "Cashew Yogurt", "Pea Yogurt", "Hemp Yogurt", "Fermented Yogurt", 

    # Butters
    "Unsalted Butter", "Salted Butter", "European Butter", "Clarified Butter", 
    "Ghee", "Cultured Butter", "Whipped Butter", "Margarine", "Plant-Based Butter", 
    "Coconut Butter", "Almond Butter", "Cashew Butter", "Peanut Butter", 
    "Sunflower Seed Butter", "Soy Butter", "Hazelnut Butter", "Macadamia Nut Butter", 
    "Pumpkin Seed Butter", "Tahini", "Shea Butter", "Cacao Butter", "Oat Butter", 

    # Creams
    "Heavy Cream", "Whipping Cream", "Light Cream", "Half-and-Half", 
    "Sour Cream", "Crème Fraîche", "Clotted Cream", "Double Cream", "Single Cream", 
    "Mascarpone Cream", "Creme Anglaise", "Cream Cheese", "Fresno Cream", 
    "Goat Cream", "Coconut Cream", "Soy Cream", "Almond Cream", "Oat Cream", 
    "Rice Cream", "Plant-Based Cream", "Cashew Cream", "Hemp Cream", 
    "Flavored Cream", "Vanilla Cream", "Lemon Cream", "Chocolate Cream", 

    # Ice Creams
    "Vanilla Ice Cream", "Chocolate Ice Cream", "Strawberry Ice Cream", "Mint Chocolate Chip Ice Cream", 
    "Cookies and Cream Ice Cream", "Butter Pecan Ice Cream", "Rocky Road Ice Cream", "Neapolitan Ice Cream", 
    "Coffee Ice Cream", "Caramel Ice Cream", "Almond Ice Cream", "Peanut Butter Cup Ice Cream", 
    "Salted Caramel Ice Cream", "Mango Sorbet", "Raspberry Sorbet", "Lemon Sorbet", "Green Tea Ice Cream", 
    "Dairy-Free Ice Cream", "Coconut Milk Ice Cream", "Almond Milk Ice Cream", "Soy Milk Ice Cream", 
    "Cashew Milk Ice Cream", "Oat Milk Ice Cream", "Dairy-Free Sorbet", "Fruit Sorbet", "Gelato", 
    "Frozen Yogurt", "Frozen Custard", "Sherbet", "Low-Fat Ice Cream", "No-Sugar Ice Cream", 
    "Vegan Ice Cream", "Non-Dairy Frozen Dessert", "Plant-Based Frozen Dessert", 

    # Other Dairy Products
    "Ricotta Salata", "Cottage Cheese", "Paneer", "Queso Blanco", "Queso Cotija", 
    "Queso Anejo", "Queso Chihuahua", "Queso Panela", "Queso Oaxaca", "Queso Fresco", 
    "Queso de Bola", "Queso de Cabra", "Queso de Mano", "Queso de Olla", "Queso de Hilo", 
    "Queso de Manteca", "Queso de Rulo", "Queso de Tetilla", "Queso de Torta", "Queso Feta", 
    "Cheese Curds", "Mascarpone Cheese", "Cream Cheese", "Feta Cheese", "Lactose-Free Cheese", 
    "Plant-Based Cheese", "Vegan Cheese", "Dairy-Free Cheese", "Nutritional Yeast", "Soy Cheese"
    ]

    plant_based_meat_alternatives = [ # 50 items
    "Tofu", "Tempeh", "Seitan", "Textured Vegetable Protein (TVP)", "Jackfruit", 
    "Beyond Burger", "Impossible Burger", "Field Roast Sausages", "MorningStar Farms Burgers", 
    "Gardein Beefless Ground", "Boca Burgers", "Veggie Hot Dogs", "Soyrizo", "Quorn Meatless Nuggets", 
    "Lightlife Smart Dogs", "Amy's Meatless Chili", "Dr. Praeger's Veggie Burgers", "Sweet Earth Awesome Burger", 
    "Miyoko's Creamery Vegan Mozzarella", "Hilary's Eat Well Veggie Burgers", "Good Catch Tuna", 
    "The Jackfruit Company Pulled Jackfruit", "Nate's Meatless Meatballs", "Garden of Life Plant-Based Protein", 
    "Loma Linda Vegan Tuna", "Soul Bowl BBQ Jackfruit", "Alpha Foods Veggie Burgers", "Beanfields Bean Chips", 
    "Impossible Sausage", "Beyond Sausage", "Vegan Chicken Strips", "Vegan Pepperoni", "Vegan Beef Strips", 
    "Vegan Chicken Nuggets", "Plant-Based Chicken Patties", "Plant-Based Meatballs", "Chickpea Patties", 
    "Lentil Burgers", "Vegan Breakfast Sausages", "Plant-Based Hot Dogs", "Mushroom-Based Meat Alternatives", 
    "Vegan Beef Tacos", "Vegetable-Protein-Based Deli Slices", "Plant-Based Riblets", "Vegan Drumsticks", 
    "Vegan Pastrami", "Vegan Gyro Slices", "Vegan BBQ Ribs", "Vegan Crab Cakes"
    ]
    
    spices = [ # 100 items
    "Black Pepper", "Cinnamon", "Cumin", "Turmeric", "Paprika", "Chili Powder", "Ginger", 
    "Garlic Powder", "Onion Powder", "Coriander", "Cardamom", "Cloves", "Nutmeg", "Mustard Seeds", 
    "Fenugreek", "Cayenne Pepper", "Allspice", "Fennel Seeds", "Caraway Seeds", "Thyme", 
    "Rosemary", "Oregano", "Basil", "Sage", "Dill", "Tarragon", "Marjoram", "Bay Leaves", 
    "Turmeric", "Sumac", "Saffron", "Paprika", "Celery Seeds", "Celery Salt", "Curry Powder", 
    "Cajun Spice", "Chinese Five Spice", "Garam Masala", "Za'atar", "Herbes de Provence", 
    "Szechuan Peppercorns", "Wasabi Powder", "Mace", "Chervil", "Savory", "Lemongrass", 
    "Kaffir Lime Leaves", "Star Anise", "Asafoetida", "Curry Leaves", "Hing", "Miso Powder", 
    "Cocoa Powder", "Vanilla Beans", "Sichuan Pepper", "Black Sesame Seeds", "White Sesame Seeds", 
    "Sesame Oil", "Black Salt", "Pink Himalayan Salt", "Sea Salt", "Table Salt", "Pickling Spice", 
    "Dried Chili Flakes", "Chipotle Powder", "Smoked Paprika", "Sweet Paprika", "Dried Tarragon", 
    "Dried Thyme", "Dried Oregano", "Dried Basil", "Dried Rosemary", "Dried Sage", "Dried Dill", 
    "Dried Bay Leaves", "Dried Marjoram", "Dried Chervil", "Dried Savory", "Dried Lemongrass", 
    "Dried Lemongrass Powder", "Miso Paste", "Shichimi Togarashi", "Tandoori Spice", "Adobo Seasoning", 
    "Creole Seasoning", "Montreal Steak Seasoning", "Italian Seasoning", "Poultry Seasoning", 
    "Beef Rub", "Fish Seasoning", "Vegetable Broth Powder"
    ]
    
    queries = fruits_and_berries + vegetables + meats_and_fish + legumes_grains_nuts + dairy_products + plant_based_meat_alternatives + spices

    incremental_update(queries)

    # Example usage of query functions
    # vegan_foods = query_vegan_foods(limit=20)
    # ... (add other example usages as needed)

if __name__ == "__main__":
    main()
