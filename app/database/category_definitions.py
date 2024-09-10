from typing import List, Dict

CATEGORIES: List[Dict[str, str]] = [
    # Food Groups
    {"name": "Fruits", "description": "Edible fruits"},
    {"name": "Vegetables", "description": "Edible vegetables"},
    {"name": "Grains", "description": "Cereal grains and grain-based products"},
    {"name": "Legumes", "description": "Beans, lentils, and peas"},
    {"name": "Nuts and Seeds", "description": "Edible nuts and seeds"},
    {"name": "Meat", "description": "Animal flesh used as food"},
    {"name": "Fish", "description": "Aquatic animals used as food"},
    {"name": "Seafood", "description": "Edible aquatic invertebrates and shellfish"},
    {"name": "Dairy", "description": "Milk and milk products"},
    {"name": "Eggs", "description": "Eggs and egg-based products"},
    {"name": "Animal-Derived", "description": "Other animal-derived products"},

    # Dietary Patterns
    {"name": "Vegan", "description": "Contains no animal products"},
    {"name": "Vegetarian", "description": "Contains no meat, may include dairy and eggs"},
    {"name": "Pescatarian", "description": "Contains fish but no other meats"},
    {"name": "Paleo", "description": "Based on foods presumed to be available to paleolithic humans"},
    {"name": "Keto", "description": "High in fat, adequate in protein, and low in carbohydrates"},
    {"name": "Mediterranean", "description": "Based on the traditional eating habits of people from the Mediterranean region"},
    {"name": "DASH", "description": "Dietary Approaches to Stop Hypertension"},

    # Allergens
    {"name": "Contains Gluten", "description": "Contains wheat, barley, rye, or their derivatives"},
    {"name": "Contains Dairy", "description": "Contains milk or milk products"},
    {"name": "Contains Nuts", "description": "Contains tree nuts"},
    {"name": "Contains Peanuts", "description": "Contains peanuts or peanut derivatives"},
    {"name": "Contains Soy", "description": "Contains soybeans or soy derivatives"},
    {"name": "Contains Fish", "description": "Contains fish or fish derivatives"},
    {"name": "Contains Shellfish", "description": "Contains crustacean shellfish"},

    # Nutrient Content
    {"name": "High Protein", "description": "Contains a high amount of protein"},
    {"name": "Low Fat", "description": "Contains a low amount of fat"},
    {"name": "High Fiber", "description": "Contains a high amount of dietary fiber"},
    {"name": "Low Sodium", "description": "Contains a low amount of sodium"},
    {"name": "High in Vitamins", "description": "Rich in various vitamins"},
    {"name": "High in Minerals", "description": "Rich in various minerals"},

    # Processing Level
    {"name": "Minimally Processed", "description": "Foods that are close to their natural state"},
    {"name": "Processed", "description": "Foods that have undergone some processing"},
    {"name": "Highly Processed", "description": "Foods that have undergone significant processing"},

    # Preparation
    {"name": "Raw", "description": "Uncooked foods"},
    {"name": "Cooked", "description": "Foods that have been cooked"},
    {"name": "Fried", "description": "Foods that have been fried"},
    {"name": "Baked", "description": "Foods that have been baked"},

    # Special Categories
    {"name": "Organic", "description": "Produced without synthetic pesticides or chemical fertilizers"},
    {"name": "Non-GMO", "description": "Does not contain genetically modified organisms"},
    {"name": "Fortified", "description": "Foods with added vitamins, minerals, or other nutrients"},
    {"name": "Fermented", "description": "Foods that have undergone fermentation"},

    # Life Stages
    {"name": "Baby Food", "description": "Food suitable for infants"},
    {"name": "Toddler Food", "description": "Food suitable for toddlers"},
    {"name": "Adult Food", "description": "Food suitable for adults"},
    {"name": "Senior Food", "description": "Food particularly suitable for older adults"},

    # Plant-Based Categories
    {"name": "Plant-Based", "description": "Made from plants with no animal products"},
    {"name": "Whole Food Plant-Based", "description": "Made from whole plant foods"},
    {"name": "Plant-Based (Processed)", "description": "Processed foods made from plant sources"},
]

def get_all_categories() -> List[Dict[str, str]]:
    """Return all defined categories."""
    return CATEGORIES

def get_category_names() -> List[str]:
    """Return a list of all category names."""
    return [category["name"] for category in CATEGORIES]

def get_category_by_name(name: str) -> Dict[str, str]:
    """Return a category by its name."""
    return next((category for category in CATEGORIES if category["name"] == name), None)
