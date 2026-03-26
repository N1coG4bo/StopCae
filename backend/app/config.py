import os
from dotenv import load_dotenv

load_dotenv()

class Config:
    INSTAGRAM_ACCESS_TOKEN = os.getenv("INSTAGRAM_ACCESS_TOKEN")
    REDIS_HOST = os.getenv("REDIS_HOST", "localhost")
    REDIS_PORT = int(os.getenv("REDIS_PORT", 6379))
    REDIS_DB = int(os.getenv("REDIS_DB", 0))
    REDIS_KEY = "ig_barber_feed"
    REDIS_TTL = 600  # 10 minutos en segundos
    UPDATE_INTERVAL = 300  # 5 minutos en segundos
