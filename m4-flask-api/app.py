from flask import Flask, Blueprint, jsonify

bp = Blueprint("core", __name__, url_prefix="/")

@bp.get("/notes")
def note():
    notes = [
        {"id": 1, "title": "Hello, World!", "body": "This is body of Hello world notes"},
        {"id": 2, "title": "This is note 2", "body": "This is body of note 2 notes"},
        {"id": 3, "title": "This is note 3", "body": "This is body of note 3 notes"},
    ]
    return jsonify(notes)

def create_app() -> Flask:
    app = Flask(__name__)
    app.register_blueprint(bp)
    return app