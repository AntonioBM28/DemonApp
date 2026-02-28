import requests

BASE_URL = "https://www.demonslayer-api.com/api/v1"
TIMEOUT = 10


class DemonSlayerAPI:
    """Service class to interact with the Demon Slayer API."""

    @staticmethod
    def _get(endpoint, params=None):
        """Make a GET request to the API."""
        try:
            response = requests.get(
                f"{BASE_URL}/{endpoint}",
                params=params,
                timeout=TIMEOUT
            )
            response.raise_for_status()
            return response.json()
        except requests.exceptions.RequestException as e:
            print(f"API Error: {e}")
            return None

    @classmethod
    def get_characters(cls, page=1, limit=12):
        """Get paginated list of characters."""
        data = cls._get("characters", params={"page": page, "limit": limit})
        return data

    @classmethod
    def get_character(cls, character_id):
        """Get a single character by ID."""
        data = cls._get("characters", params={"id": character_id})
        if data and data.get("content"):
            return data["content"][0]
        return None

    @classmethod
    def search_characters(cls, name):
        """Search characters by name."""
        data = cls._get("characters", params={"name": name, "limit": 50})
        return data

    @classmethod
    def get_combat_styles(cls, page=1, limit=12):
        """Get paginated list of combat styles."""
        data = cls._get("combat-styles", params={"page": page, "limit": limit})
        return data

    @classmethod
    def get_combat_style(cls, style_id):
        """Get a single combat style by ID."""
        data = cls._get("combat-styles", params={"id": style_id})
        if data and data.get("content"):
            return data["content"][0]
        return None
