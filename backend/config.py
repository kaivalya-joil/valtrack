import os
from dotenv import load_dotenv

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

load_dotenv(os.path.join(BASE_DIR, ".env"))


class Config:

    SECRET_KEY = os.getenv(
        "SECRET_KEY",
        "valtrack-dev-secret"
    )

    RIOT_API_KEY = os.getenv("RIOT_API_KEY")

    RIOT_BASE_URL = "https://{region}.api.riotgames.com"