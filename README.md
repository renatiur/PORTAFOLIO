# Portafolio — Renato

Portafolio profesional para un estudiante de Ingeniería de Sistemas y
desarrollador backend. Aplicación Flask funcional (no una maqueta estática),
con todo el contenido editable desde un único archivo JSON.

## Tecnologías

- **Backend:** Python 3, Flask, Jinja2
- **Frontend:** HTML5, CSS3, JavaScript Vanilla (sin frameworks JS)
- **Complementos:** Font Awesome (iconos), Google Fonts (Inter + JetBrains Mono)
- **Animaciones:** implementación propia con `IntersectionObserver` (sin librerías externas)

No se usa React, Angular, Vue, Bootstrap ni Tailwind: el diseño es CSS puro
con variables (custom properties) para soportar Dark/Light mode.

## Arquitectura

```
portfolio/
│
├── app.py                     # Rutas Flask, carga de datos, validación de contacto
├── requirements.txt
├── README.md
│
├── data/
│   └── portfolio.json         # TODO el contenido editable del sitio
│
├── templates/
│   ├── base.html               # Layout: navbar, footer, meta tags, scripts
│   ├── _macros.html            # Macros Jinja2 reutilizables (cards, timeline, etc.)
│   ├── index.html               # Home: hero, sobre mí, skills, experiencia...
│   ├── projects.html            # Listado de proyectos con búsqueda y filtros
│   ├── project_detail.html      # Detalle de un proyecto (/projects/<id>)
│   └── 404.html
│
└── static/
    ├── css/style.css            # Todo el diseño (tokens, componentes, responsive)
    ├── js/
    │   ├── utils.js              # Helpers compartidos (debounce, toasts)
    │   ├── theme.js               # Dark/Light mode + localStorage
    │   ├── navigation.js           # Navbar, menú móvil, scroll progress, back-to-top
    │   ├── animations.js            # Scroll reveal (alternativa ligera a AOS)
    │   ├── terminal.js               # Animación de escritura en el hero
    │   ├── modal.js                    # Modal de certificaciones
    │   ├── projects.js                  # Búsqueda y filtro de proyectos (sin recargar)
    │   └── contact.js                    # Validación y envío del formulario
    ├── img/
    │   ├── profile/
    │   ├── projects/
    │   └── certificates/
    └── documents/
        └── CV.pdf              # Debes agregar tu CV aquí (ver sección abajo)
```

## Instalación

```bash
python -m venv venv
```

Activar el entorno virtual:

- **Windows:** `venv\Scripts\activate`
- **macOS/Linux:** `source venv/bin/activate`

Instalar dependencias:

```bash
pip install -r requirements.txt
```

## Ejecución

```bash
python app.py
```

Abre `http://127.0.0.1:5000` en tu navegador. El servidor corre en modo
`debug=True`, así que los cambios en templates/CSS/JS se recargan solos; los
cambios en `data/portfolio.json` se leen en cada request, sin reiniciar nada.

## Personalización del contenido

Todo el contenido (excepto textos fijos de UI) vive en `data/portfolio.json`.
No es necesario tocar las plantillas para actualizar tu información.

### Datos personales

Edita el objeto `personal`:

```json
"personal": {
  "first_name": "Renato",
  "role": "Estudiante de Ingeniería de Sistemas | Backend Developer",
  "tagline": "Tu descripción profesional breve...",
  "email": "tu-email@ejemplo.com",
  "github": "https://github.com/tu-usuario",
  "linkedin": "https://linkedin.com/in/tu-usuario",
  "cv_file": "CV.pdf",
  "stats": [{ "value": "10+", "label": "Proyectos" }]
}
```

### Agregar tu CV

Coloca tu PDF en `static/documents/CV.pdf` (o cambia `cv_file` en el JSON si
usas otro nombre). El botón "Descargar CV" del hero apunta automáticamente a
ese archivo.

### Cómo agregar tecnologías

Dentro de `skills.categories`, cada categoría (`backend`, `databases`,
`frontend`, `tools`, `devops`, `others`) tiene un arreglo `technologies`.
Agrega objetos así:

```json
{
  "name": "Python",
  "icon": "fa-brands fa-python",
  "description": "Lenguaje principal para backend y automatización."
}
```

El icono es cualquier clase de [Font Awesome](https://fontawesome.com/icons).
Una categoría sin tecnologías simplemente no se muestra.

### Cómo agregar experiencia

Agrega objetos al arreglo `experience`:

```json
{
  "company": "Nombre de la empresa",
  "position": "Cargo",
  "date": "Ene 2024 - Presente",
  "description": "Breve resumen del rol.",
  "responsibilities": ["Responsabilidad 1", "Responsabilidad 2"],
  "achievements": ["Logro destacado"],
  "technologies": ["Python", "PostgreSQL"]
}
```

### Cómo agregar educación

Agrega objetos al arreglo `education`:

```json
{
  "institution": "Nombre de la universidad",
  "degree": "Ingeniería de Sistemas",
  "date": "2022 - Presente",
  "status": "En curso",
  "description": "Detalle opcional."
}
```

### Cómo agregar certificaciones

Agrega objetos al arreglo `certifications` y coloca la imagen en
`static/img/certificates/`:

```json
{
  "name": "Nombre del certificado",
  "institution": "Institución emisora",
  "date": "2024",
  "image": "nombre-archivo.png",
  "description": "Qué cubre esta certificación.",
  "link": "https://verificacion.ejemplo.com"
}
```

Al hacer clic en la tarjeta se abre un modal con estos datos.

### Cómo agregar proyectos

Agrega objetos al arreglo `projects` (usa una imagen opcional en
`static/img/projects/`; si no la agregas se muestra un placeholder):

```json
{
  "id": "identificador-unico-url",
  "name": "Nombre del proyecto",
  "image": "captura.png",
  "description": "Resumen corto para la tarjeta.",
  "problem": "Qué problema resuelve.",
  "solution": "Cómo lo resuelve.",
  "technologies": ["Python", "Flask", "PostgreSQL"],
  "features": ["Funcionalidad 1", "Funcionalidad 2"],
  "github": "https://github.com/tu-usuario/proyecto",
  "demo": "https://tu-demo.ejemplo.com",
  "screenshots": ["captura-1.png", "captura-2.png"],
  "architecture": "Descripción de la arquitectura utilizada.",
  "results": "Resultados o métricas obtenidas."
}
```

El campo `id` se usa en la URL: `/projects/<id>`. Cada proyecto se agrega
automáticamente a `/projects`, a la vista previa del home y al filtro por
tecnología — no hace falta tocar código.

## Integrar el envío real de correos

El formulario de contacto ya valida en cliente (`static/js/contact.js`) y en
servidor (`POST /api/contact` en `app.py`). Ese endpoint es el punto de
integración: reemplaza el `TODO` en `api_contact()` por tu proveedor
preferido (SMTP con `smtplib`, SendGrid, Resend, etc.).

## Verificación funcional

Antes de dar por cerrada la base, se validó que:

- Flask levanta el servidor y sirve todas las rutas (`/`, `/projects`,
  `/projects/<id>`, `/api/projects`, `/api/contact`) sin errores.
- Jinja2 renderiza `base.html`, los macros y las plantillas hijas
  correctamente, incluyendo los estados vacíos cuando `portfolio.json` no
  tiene contenido en una sección.
- `portfolio.json` se lee en cada request sin necesidad de reiniciar el
  servidor.
- El Dark/Light mode persiste con `localStorage` y no produce parpadeo al
  cargar la página.
- El menú móvil, el indicador de sección activa, la barra de progreso de
  scroll y el botón "volver arriba" funcionan.
- Los filtros de proyectos (búsqueda + tecnología) actualizan la grilla sin
  recargar la página.
- El modal de certificaciones abre, cierra con `Esc`/click fuera y devuelve
  el foco al elemento anterior.
- El formulario de contacto valida los 4 campos y muestra errores inline.
- No hay enlaces internos rotos ni rutas de `url_for` inválidas.
- El diseño responde correctamente en 320px, 375px, 768px, 1024px y 1440px.
