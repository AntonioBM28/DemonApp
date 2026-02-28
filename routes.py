from flask import Blueprint, render_template, request, jsonify

from api_service import DemonSlayerAPI
from youtube_service import YoutubeService

main = Blueprint("main", __name__)


@main.route("/")
def home():
    """Home page with featured characters and combat styles."""
    characters_data = DemonSlayerAPI.get_characters(page=1, limit=6)
    styles_data = DemonSlayerAPI.get_combat_styles(page=1, limit=6)

    characters = characters_data.get("content", []) if characters_data else []
    styles = styles_data.get("content", []) if styles_data else []

    return render_template("home.html", characters=characters, styles=styles)


@main.route("/characters")
def characters():
    """Paginated characters listing."""
    page = request.args.get("page", 1, type=int)
    data = DemonSlayerAPI.get_characters(page=page, limit=12)

    characters = data.get("content", []) if data else []
    pagination = data.get("pagination", {}) if data else {}

    return render_template(
        "characters.html",
        characters=characters,
        pagination=pagination,
        current_page=page,
    )


@main.route("/characters/<int:character_id>")
def character_detail(character_id):
    """Character detail page."""
    character = DemonSlayerAPI.get_character(character_id)
    if not character:
        return render_template("404.html"), 404
    return render_template("character_detail.html", character=character)


@main.route("/combat-styles")
def combat_styles():
    """Paginated combat styles listing."""
    page = request.args.get("page", 1, type=int)
    data = DemonSlayerAPI.get_combat_styles(page=page, limit=12)

    styles = data.get("content", []) if data else []
    pagination = data.get("pagination", {}) if data else {}

    return render_template(
        "combat_styles.html",
        styles=styles,
        pagination=pagination,
        current_page=page,
    )


@main.route("/combat-styles/<int:style_id>")
def combat_style_detail(style_id):
    """Combat style detail page."""
    style = DemonSlayerAPI.get_combat_style(style_id)
    if not style:
        return render_template("404.html"), 404
    return render_template("combat_style_detail.html", style=style)


@main.route("/search")
def search():
    """Search characters by name."""
    query = request.args.get("q", "").strip()
    characters = []

    if query:
        data = DemonSlayerAPI.search_characters(query)
        characters = data.get("content", []) if data else []

    return render_template("search.html", characters=characters, query=query)


@main.route("/videos")
def videos():
    """Video gallery page with YouTube search."""
    presets = YoutubeService.get_presets()
    # Load the first preset by default
    default_videos = YoutubeService.search(presets[0], max_results=12)
    return render_template(
        "videos.html",
        videos=default_videos,
        presets=presets,
        active_query=presets[0],
    )


@main.route("/api/youtube-search")
def youtube_search():
    """AJAX endpoint for YouTube video search."""
    query = request.args.get("q", "").strip()
    if not query:
        return jsonify([])
    results = YoutubeService.search(query, max_results=12)
    return jsonify(results)
