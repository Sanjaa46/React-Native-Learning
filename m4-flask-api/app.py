from flask import Flask, Blueprint, jsonify, Response

bp = Blueprint("core", __name__, url_prefix="/")

@bp.get("/notes")
def note():
    notes = [
        {"id": 1, "title": "Hello, World!", "body": "This is body of Hello world notes"},
        {"id": 2, "title": "This is note 2", "body": "This is body of note 2 notes"},
        {"id": 3, "title": "This is note 3", "body": "This is body of note 3 notes"},
    ]
    return jsonify(notes, 200, {"Access-Control-Allow-Origin": "http://localhost:8081"})

def create_app() -> Flask:
    app = Flask(__name__)
    @app.after_request
    def add_cors_header(response: Response) -> Response:
        response.headers["Access-Control-Allow-Origin"] = "http://localhost:8081"
        return response
    app.register_blueprint(bp)
    return app