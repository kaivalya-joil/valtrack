
from database import get_db_connection, initialize_database

def seed_database():
    initialize_database()

    connection = get_db_connection()
    cursor = connection.cursor()

    # Add demo player
    cursor.execute("""
        INSERT OR IGNORE INTO players
        (id, game_name, tagline, region, is_demo)
        VALUES (1, 'VALTRACK Demo', '1234', 'Asia', 1)
    """)

    # Demo match records
    matches = [
        ("DEMO001", 1, "Ascent", "Jett", "Win", 24, 16, 8, 285, 12, "2026-11-29 15:30"),
        ("DEMO002", 1, "Bind", "Reyna", "Loss", 18, 20, 5, 220, 8, "2026-11-28 20:15"),
        ("DEMO003", 1, "Haven", "Jett", "Win", 30, 17, 6, 315, 16, "2026-11-28 18:00"),
        ("DEMO004", 1, "Lotus", "Omen", "Win", 21, 14, 11, 260, 9, "2026-11-27 21:00"),
        ("DEMO005", 1, "Sunset", "Clove", "Loss", 15, 19, 7, 195, 6, "2026-11-27 19:00"),
    ]

    cursor.executemany("""
        INSERT OR IGNORE INTO matches
        (match_id, player_id, map_name, agent, result,
         kills, deaths, assists, acs, headshots, played_at, is_demo)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
    """, matches)

    connection.commit()
    connection.close()

    print("Demo player and match data added successfully!")


if __name__ == "__main__":
    seed_database()
