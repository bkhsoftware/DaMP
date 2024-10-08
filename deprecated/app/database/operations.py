from typing import List, Dict, Any
import sqlite3
from app.utils.config import DB_NAME, logger
from app.database.models import db_connection

def get_db_connection() -> sqlite3.Connection:
    """Create and return a database connection."""
    return sqlite3.connect(DB_NAME)

def insert_food(food: Dict[str, Any]) -> None:
    """Insert a single food item into the database."""
    with get_db_connection() as conn:
        cursor = conn.cursor()
        cursor.execute('''
        INSERT INTO foods (fdcId, description, dataType, publicationDate)
        VALUES (?, ?, ?, ?)
        ''', (food['fdcId'], food['description'], food['dataType'], food['publicationDate']))
        conn.commit()

def bulk_insert_foods(foods: List[Dict[str, Any]], conn: sqlite3.Connection) -> None:
    """
    Insert multiple food items into the database in a single transaction.
    
    Args:
        foods (List[Dict[str, Any]]): A list of food objects to be inserted.
        conn (sqlite3.Connection): The database connection to use.
    """
    logger.info(f"Starting bulk insert of {len(foods)} food items")
    
    try:
        cursor = conn.cursor()
        cursor.executemany('''
        INSERT OR REPLACE INTO foods (fdcId, description, dataType, publicationDate)
        VALUES (?, ?, ?, ?)
        ''', [(food['fdcId'], food['description'], food['dataType'], food['publicationDate']) for food in foods])
        conn.commit()
        logger.info(f"Successfully inserted {len(foods)} food items")
    except sqlite3.Error as e:
        logger.error(f"SQLite error occurred during bulk food insertion: {e}")
        conn.rollback()
        raise
    except Exception as e:
        logger.error(f"Unexpected error occurred during bulk food insertion: {e}")
        conn.rollback()
        raise

# Add more database operations here...

logger.info("Database operations module loaded")
