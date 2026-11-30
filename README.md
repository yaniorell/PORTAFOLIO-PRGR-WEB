# Portafolio grupal — Programación Web I

Sitio académico de Yanine Orellana y Maya von Vacano para presentar sus portafolios y trabajos del curso **Programación Web I**. La portada del repositorio enlaza a los espacios individuales.

## Contenido

- **Portada grupal:** presentación interactiva con una división diagonal para acceder al portafolio de cada integrante.
- **Portafolio de Yanine:** archivo de prácticas y proyectos web, con páginas, estilos, scripts, imágenes y documentos.
- **Portafolio de Maya:** sitio personal y trabajos organizados por temas de HTML, CSS y JavaScript.

## Estructura del repositorio

```text
.
├── index.html                 # Portada grupal
├── css/
│   └── portada.css            # Estilos de la portada
├── js/
│   └── portada.js             # Interacciones de la portada
├── img/
│   └── yaniYmaya.jpeg         # Imagen de la portada
├── PortafolioYani/
│   ├── index.html
│   ├── css/                   # Estilos del portafolio
│   ├── js/                    # Scripts y datos
│   ├── img/                   # Imágenes y recursos
│   ├── PRACTICA 1/ ... PRACTICA 15/
│   └── trabajos/              # proyecto-04 a proyecto-18
├── PortafolioMaya/
│   ├── index.html
│   ├── css/
│   ├── js/
│   ├── img/
│   └── Trabajos/
│       ├── Trabajo01-html/
│       ├── Trabajo02-css/
│       └── Trabajo03-js/
└── bootstrap/                 # Recursos locales de Bootstrap
    ├── css/
    └── js/
```

## Cómo abrirlo

No requiere instalación de dependencias ni un proceso de compilación.

1. Clona o descarga el repositorio.
2. Abre `index.html` en un navegador, o sirve la carpeta raíz con una extensión como **Live Server** en Visual Studio Code.
3. Selecciona a Yanine o Maya para abrir su portafolio.

La portada usa fuentes de Google Fonts, por lo que estas fuentes requieren conexión a Internet. El resto del sitio es estático y se organiza mediante archivos HTML, CSS, JavaScript e imágenes.

## Interacción de la portada

- El cursor, el foco de teclado y el toque activan la presentación de cada lado.
- El primer toque muestra el lado; un segundo toque puede abrir el enlace.
- La animación respeta la preferencia del sistema para reducir movimiento.
- El estilo de texto inicial se configura en el `<body>` de `index.html` con `data-texto="contorno"`. También está disponible `data-texto="relleno-borde"`.
