
from database import get_db_connection

connection = get_db_connection()
cursor = connection.cursor()

shot_data = [
    (120, 90, 30, "DEMO001"),
    (95, 100, 35, "DEMO002"),
    (150, 110, 40, "DEMO003"),
    (105, 95, 30, "DEMO004"),
    (75, 100, 35, "DEMO005")
]

cursor.executemany("""
    UPDATE matches
    SET headshots = ?,
        bodyshots = ?,
        legshots = ?
    WHERE match_id = ?
""", shot_data)

connection.commit()
connection.close()

print("Demo shot statistics updated successfully!")
