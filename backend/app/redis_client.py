import redis
import json
from .config import Config

class RedisClient:
    def __init__(self):
        self.client = redis.Redis(
            host=Config.REDIS_HOST,
            port=Config.REDIS_PORT,
            db=Config.REDIS_DB,
            decode_responses=True
        )

    def set_feed(self, data: dict):
        """Guarda el feed en Redis con un TTL."""
        self.client.setex(
            Config.REDIS_KEY,
            Config.REDIS_TTL,
            json.dumps(data)
        )

    def get_feed(self):
        """Obtiene el feed desde Redis."""
        data = self.client.get(Config.REDIS_KEY)
        return json.loads(data) if data else None

redis_client = RedisClient()
