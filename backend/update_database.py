
import sqlite3
from database import DATABASE_PATH

connection = sqlite3.connect(DATABASE_PATH)
cursor = connection.cursor()

for column in ["bodyshots", "legshots"]:
    try:
        cursor.execute(
            f"ALTER TABLE matches ADD COLUMN {column} INTEGER DEFAULT 0"
        )
    except sqlite3.OperationalError:
        print(f"{column} already exists")

connection.commit()
connection.close()

print("Database updated successfully!")
