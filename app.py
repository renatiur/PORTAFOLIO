"""Flask application entry point for the personal portfolio.

Content (personal info, skills, experience, education, certifications and
projects) lives in data/portfolio.json and is loaded on every request, so it
can be edited without restarting the server.
"""
import json
import re
from datetime import datetime
from pathlib import Path

from flask import Flask, abort, jsonify, render_template, request

BASE_DIR = Path(__file__).resolve().parent
DATA_FILE = BASE_DIR / "data" / "portfolio.json"

EMAIL_PATTERN = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")

NAV_LINKS = [
    {"label": "Inicio", "target": "home", "type": "anchor"},
    {"label": "Sobre mí", "target": "about", "type": "anchor"},
    {"label": "Tecnologías", "target": "skills", "type": "anchor"},
    {"label": "Experiencia", "target": "experience", "type": "anchor"},
    {"label": "Proyectos", "target": "projects_page", "type": "page"},
    {"label": "Educación", "target": "education", "type": "anchor"},
    {"label": "Certificaciones", "target": "certifications", "type": "anchor"},
    {"label": "Contacto", "target": "contact", "type": "anchor"},
]

app = Flask(__name__)


def load_portfolio_data():
    """Read and parse data/portfolio.json. Missing/invalid data degrades to an
    empty structure instead of crashing the site."""
    try:
        with open(DATA_FILE, "r", encoding="utf-8") as data_file:
            return json.load(data_file)
    except (FileNotFoundError, json.JSONDecodeError):
        return {}


def get_all_technologies(portfolio_data):
    """Flatten every technology name used across all projects, for filters."""
    technologies = set()
    for project in portfolio_data.get("projects", []):
        for tech in project.get("technologies", []):
            technologies.add(tech)
    return sorted(technologies)


@app.context_processor
def inject_globals():
    portfolio_data = load_portfolio_data()
    return {
        "personal": portfolio_data.get("personal", {}),
        "nav_links": NAV_LINKS,
        "current_year": datetime.now().year,
    }


@app.route("/")
def index():
    portfolio_data = load_portfolio_data()
    return render_template(
        "index.html",
        data=portfolio_data,
        active_page="home",
        page_title="Renato Rodriguez Aguila — Estudiante de Ingeniería de Sistemas | Backend Developer",
        page_description=portfolio_data.get("personal", {}).get("tagline", ""),
    )


@app.route("/projects/")
def projects_page():
    portfolio_data = load_portfolio_data()
    projects = portfolio_data.get("projects", [])
    return render_template(
        "projects.html",
        projects=projects,
        technologies=get_all_technologies(portfolio_data),
        active_page="projects_page",
        page_title="Proyectos — Renato",
        page_description="Explora los proyectos de desarrollo backend y software de Renato.",
    )


@app.route("/projects/<project_id>/")
def project_detail(project_id):
    portfolio_data = load_portfolio_data()
    projects = portfolio_data.get("projects", [])
    project = next((p for p in projects if p.get("id") == project_id), None)
    if project is None:
        abort(404)
    return render_template(
        "project_detail.html",
        project=project,
        active_page="projects_page",
        page_title=f"{project.get('name', 'Proyecto')} — Renato",
        page_description=project.get("description", ""),
    )


@app.route("/api/projects")
def api_projects():
    """JSON feed used by the client-side search/filter on the projects page."""
    portfolio_data = load_portfolio_data()
    return jsonify(portfolio_data.get("projects", []))


@app.route("/api/contact", methods=["POST"])
def api_contact():
    """Validates the contact form server-side.

    No email is actually sent yet — this is the integration point for a
    future SMTP server or transactional email API (e.g. SendGrid, Resend).
    """
    payload = request.get_json(silent=True) or {}
    name = (payload.get("name") or "").strip()
    email = (payload.get("email") or "").strip()
    subject = (payload.get("subject") or "").strip()
    message = (payload.get("message") or "").strip()

    errors = {}
    if len(name) < 2:
        errors["name"] = "Ingresa tu nombre completo."
    if not EMAIL_PATTERN.match(email):
        errors["email"] = "Ingresa un correo electrónico válido."
    if len(subject) < 3:
        errors["subject"] = "Ingresa un asunto para tu mensaje."
    if len(message) < 10:
        errors["message"] = "Tu mensaje debe tener al menos 10 caracteres."

    if errors:
        return jsonify({"success": False, "errors": errors}), 400

    # TODO: integrate SMTP / email API (e.g. smtplib, SendGrid, Resend) here.
    return jsonify(
        {
            "success": True,
            "message": "¡Gracias por tu mensaje! Te responderé lo antes posible.",
        }
    )


@app.errorhandler(404)
def not_found(_error):
    return render_template("404.html", page_title="Página no encontrada — Renato"), 404


if __name__ == "__main__":
    app.run(debug=True)
