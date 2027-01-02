from flask import Flask, Blueprint, jsonify, Response, request
import time

bp = Blueprint("core", __name__, url_prefix="/")

notes = [
    {"id": 1, "title": "Hello, World!", "body": "This is body of Hello world notes"},
    {"id": 2, "title": "This is note 2", "body": "This is body of note 2 notes"},
    {"id": 3, "title": "This is note 3", "body": "This is body of note 3 notes"},
]


@bp.get("/notes")
def get_notes():
    return jsonify(notes)


@bp.post("/notes")
def create_note():
    data = request.get_json()

    if not data:
        return jsonify({"error": "Request body is required"}), 400

    title = data.get("title")
    body = data.get("body")

    if not title or not body:
        return jsonify({"error": "Title and body are required"}), 400

    new_note = {
        "id": max((note["id"] for note in notes), default=0) + 1,
        "title": title,
        "body": body,
    }
    time.sleep(3)
    notes.append(new_note)

    return jsonify(new_note), 201


@bp.get("/notes/<id>")
def get_note(id):
    if not id:
        return jsonify({"error": "Note ID is required"}), 400
    
    note = None
    
    for n in notes:
        if n["id"] == int(id):
            note = n

    if not note:
        return jsonify({"error": "Note not found"}), 404

    return jsonify(note), 200


@bp.put("/notes/<id>")
def update_note(id):
    data = request.get_json()
    
    if not data:
        return jsonify({"error": "Request body is required"}), 400

    title = data.get("title")
    body = data.get("body")

    if not title or not body:
        return jsonify({"error": "Missing required fields"}), 400
    
    note = None
    
    for n in notes:
        if n["id"] == int(id):
            note = n

    if not note:
        return jsonify({"error": "Note not found"}), 404

    note["title"] = title
    note["body"] = body

    return note

@bp.delete("/notes/<int:id>")
def delete_note(id):
    note = None
    for n in notes:
        if n["id"] == id:
            note = n

    if not note:
        return jsonify({"error": "Note not found"}), 404

    notes.remove(note)


    return "", 204

def create_app() -> Flask:
    app = Flask(__name__)

    @app.after_request
    def add_cors_header(response: Response) -> Response:
        response.headers["Access-Control-Allow-Origin"] = "http://localhost:8081"
        response.headers["Access-Control-Allow-Headers"] = "Content-Type"
        response.headers["Access-Control-Allow-Methods"] = "GET, POST, PUT, OPTIONS, DELETE"
        return response

    app.register_blueprint(bp)

    return app