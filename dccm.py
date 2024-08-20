# Database Connection Context Manager

from contextlib import contextmanager
import sqlite3
from .config import DB_NAME

@contextmanager
def db_connection():
    conn = sqlite3.connect(DB_NAME)
    try:
        yield conn
    finally:
        conn.close()

# Usage
def some_database_operation():
    with db_connection() as conn:
        cursor = conn.cursor()
        # Perform operations
        cursor.execute(...)
        conn.commit()
