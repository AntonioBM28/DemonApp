from flask import Flask
from dotenv import load_dotenv
from routes import main

load_dotenv()

# Combat style to theme mapping
COMBAT_STYLE_THEMES = {
    'sun breathing': 'sun',
    'water breathing': 'water',
    'flame breathing': 'flame',
    'thunder breathing': 'thunder',
    'wind breathing': 'wind',
    'mist breathing': 'mist',
    'stone breathing': 'stone',
    'insect breathing': 'insect',
    'love breathing': 'love',
    'sound breathing': 'sound',
    'serpent breathing': 'serpent',
    'beast breathing': 'beast',
    'flower breathing': 'flower',
    'moon breathing': 'moon',
    'combustible blood': 'blood',
    'blood bewitchment': 'blood',
    'blood manipulation': 'blood',
    'destructive death': 'blood',
    'biokinesis': 'blood',
    'cryokinesis': 'water',
    'thread manipulation': 'blood',
    'crescent moon blades': 'moon',
    'sleep inducement': 'mist',
    'dream manipulation': 'mist',
    'emotion manifestation': 'blood',
    'obi sash manipulation': 'blood',
    'porcelain vase spells': 'blood',
    'infinity castle manipulation': 'moon',
}


def create_app():
    app = Flask(__name__)
    app.config["SECRET_KEY"] = "demon-slayer-secret-key"
    app.register_blueprint(main)

    @app.template_filter('style_theme')
    def style_theme_filter(style_name):
        """Return the CSS theme class for a combat style."""
        return COMBAT_STYLE_THEMES.get(style_name.lower().strip(), 'blood')

    return app


if __name__ == "__main__":
    app = create_app()
    app.run(debug=True, port=5000)
