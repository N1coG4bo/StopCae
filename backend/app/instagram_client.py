import requests
from .config import Config

class InstagramClient:
    def __init__(self):
        self.base_url = "https://graph.instagram.com/me/media"
        self.access_token = Config.INSTAGRAM_ACCESS_TOKEN

    def fetch_feed(self):
        """Consulta la Instagram Graph API para obtener el feed."""
        if not self.access_token:
            print("Error: INSTAGRAM_ACCESS_TOKEN no configurado.")
            return None

        params = {
            "fields": "id,caption,media_url,timestamp,permalink",
            "access_token": self.access_token
        }

        try:
            response = requests.get(self.base_url, params=params)
            response.raise_for_status()
            return response.json()
        except requests.exceptions.RequestException as e:
            print(f"Error al consultar Instagram API: {e}")
            return None

instagram_client = InstagramClient()
