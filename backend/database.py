
import sqlite3
import os

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATABASE_PATH = os.path.join(BASE_DIR, "valtrack.db")


def get_db_connection():
    connection = sqlite3.connect(DATABASE_PATH)
    connection.row_factory = sqlite3.Row
    return connection


def initialize_database():
    connection = get_db_connection()
    cursor = connection.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS players (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            game_name TEXT NOT NULL,
            tagline TEXT NOT NULL,
            region TEXT DEFAULT 'Asia',
            is_demo INTEGER DEFAULT 1
        )
    """)

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS matches (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            match_id TEXT UNIQUE NOT NULL,
            player_id INTEGER NOT NULL,
            map_name TEXT NOT NULL,
            agent TEXT NOT NULL,
            result TEXT NOT NULL,
            kills INTEGER NOT NULL,
            deaths INTEGER NOT NULL,
            assists INTEGER NOT NULL,
            acs INTEGER NOT NULL,
            headshots INTEGER NOT NULL,
            bodyshots INTEGER DEFAULT 0,
            legshots INTEGER DEFAULT 0,
            played_at TEXT NOT NULL,
            is_demo INTEGER DEFAULT 1,
            FOREIGN KEY (player_id) REFERENCES players(id)
        )
    """)

    connection.commit()
    connection.close()

    print("VALTRACK database initialized successfully!")


if __name__ == "__main__":
    initialize_database()
