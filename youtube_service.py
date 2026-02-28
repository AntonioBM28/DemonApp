import os
import requests

API_KEY = os.getenv("YOUTUBE_API_KEY", "")
SEARCH_URL = "https://www.googleapis.com/youtube/v3/search"

PRESET_QUERIES = [
    "Demon Slayer peleas épicas",
    "Kimetsu no Yaiba momentos épicos",
    "Demon Slayer respiraciones técnicas",
    "Demon Slayer transformaciones",
    "Kimetsu no Yaiba teorías",
    "Demon Slayer AMV",
    "Demon Slayer temporada completa español",
    "Demon Slayer OST banda sonora",
]


class YoutubeService:

    @staticmethod
    def search(query, max_results=12):
        """Search YouTube videos related to Demon Slayer."""
        # Force the query to always be about Demon Slayer
        query_lower = query.lower()
        if "demon slayer" not in query_lower and "kimetsu" not in query_lower:
            safe_query = f"{query} Demon Slayer"
        else:
            safe_query = query

        try:
            r = requests.get(SEARCH_URL, params={
                "part": "snippet",
                "q": safe_query,
                "type": "video",
                "maxResults": max_results,
                "key": API_KEY,
                "relevanceLanguage": "es",
            }, timeout=8)
            r.raise_for_status()
            items = r.json().get("items", [])
            return [
                {
                    "id": v["id"]["videoId"],
                    "title": v["snippet"]["title"],
                    "thumbnail": v["snippet"]["thumbnails"]["medium"]["url"],
                    "channel": v["snippet"]["channelTitle"],
                }
                for v in items if v["id"].get("videoId")
            ]
        except Exception as e:
            print(f"[YoutubeService] {e}")
            return []

    @staticmethod
    def get_presets():
        """Return the list of preset search queries."""
        return PRESET_QUERIES
