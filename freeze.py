"""Genera una versión estática del portafolio en docs/ para GitHub Pages.

Uso: python freeze.py
"""
from pathlib import Path

from flask_frozen import Freezer

from app import app, load_portfolio_data

app.config.update(
    FREEZER_DESTINATION="docs",
    FREEZER_RELATIVE_URLS=True,
    FREEZER_REMOVE_EXTRA_FILES=True,
    FREEZER_IGNORE_404_NOT_FOUND=True,
)

freezer = Freezer(app, with_static_files=True, with_no_argument_rules=False)


@freezer.register_generator
def index():
    yield {}


@freezer.register_generator
def projects_page():
    yield {}


@freezer.register_generator
def project_detail():
    for project in load_portfolio_data().get("projects", []):
        yield {"project_id": project["id"]}


if __name__ == "__main__":
    freezer.freeze()
    # Solo se publica el CV sin datos personales (cv_file); cualquier otro PDF se elimina
    public_cv = load_portfolio_data().get("personal", {}).get("cv_file")
    for pdf in Path("docs").rglob("*.pdf"):
        if pdf.name != public_cv:
            pdf.unlink()
    # Evita que GitHub Pages procese el sitio con Jekyll
    open("docs/.nojekyll", "w").close()
    print("Sitio estático generado en docs/")
