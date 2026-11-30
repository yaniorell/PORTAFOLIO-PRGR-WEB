// datos.js - Array de proyectos del portafolio

var PROYECTOS = [
  // PROYECTO 01
  {
    id: "01",
    etapa: "01 INVESTIGACIÓN",
    destacado: false,
    titulo: "Investigación sobre IPs, sistemas web y navegadores",
    tarjeta: "Consulta de direcciones IP con nslookup en consola, clasificación de tipos de páginas y sistemas web, e investigación de navegadores poco conocidos.",
    objetivo: "Comprender cómo se resuelven los nombres de dominio a direcciones IP y conocer la clasificación de los distintos sistemas web, tipos de sitios y navegadores disponibles.",
    queHice: "Utilicé el comando `nslookup` en PowerShell para obtener las direcciones IPv4 e IPv6 de 15 sitios web conocidos (como Google, YouTube, Wikipedia, GitHub, entre otros). También describí ejemplos de sistemas web (Gmail, Google Drive, Moodle, Netflix), investigué 10 navegadores poco conocidos (como Pale Moon, Waterfox, LibreWolf y Lynx) y clasifiqué distintos sitios web en 7 categorías (redes sociales, noticias, educativas, comercio electrónico, blogs, foros y wikis).",
    tecnologias: ["PowerShell (comando nslookup)", "navegadores web", "procesador de textos"],
    dificultades: "Al principio me costó interpretar los resultados de la consola, ya que algunos dominios devolvían múltiples direcciones IPv4 e IPv6 y aparecía el mensaje de «respuesta no autoritativa». También me tomó tiempo encontrar información clara sobre navegadores alternativos que no son tan comerciales.",
    aprendizajes: "Aprendí a usar la terminal para consultar información de red y entendí en la práctica cómo funcionan los servidores DNS para traducir los nombres de dominio que escribimos en el navegador a direcciones IP reales.",
    archivos: ["documento de investigación (sin archivo de código)"],
    captura: null,
    demo: null,
    codigo: null,
    documento: "documentos/TAREA1_PGWEB 2.docx",
    fecha: "2026-10-10"
  },

  // PROYECTO 02
  {
    id: "02",
    etapa: "01 INVESTIGACIÓN",
    destacado: false,
    titulo: "Cuestionario sobre tipos de servidores y protocolos",
    tarjeta: "Investigación sobre el funcionamiento, protocolos y seguridad de servidores DHCP, VPN, Proxy, Web, FTP, Clúster HPC, Correo, Groupware y Bases de Datos.",
    objetivo: "Identificar las funciones, protocolos de comunicación y medidas de seguridad de los principales tipos de servidores utilizados en redes e Internet.",
    queHice: "Respondí un cuestionario dividido en 9 secciones temáticas: DHCP (proceso DORA y puertos UDP), VPN (cifrado, IPsec, OpenVPN, WireGuard), Servidor Proxy (caché, tipos de proxy y Squid), Servidor Web (Apache, Nginx, HTTP/HTTPS y DNS), FTP (modo pasivo, FileZilla y SFTP), Clúster HPC (MPI, Slurm y NFS), Servidor de correo electrónico (SMTP, IMAP, POP3 y Postfix), Servidor Groupware (balanceadores de carga y colas de mensajes) y Servidor de base de datos (MySQL, PostgreSQL y prevención de inyección SQL).",
    tecnologias: ["Investigación documental sobre protocolos de red (HTTP/HTTPS, TCP/UDP, SMTP, IMAP, POP3, FTP/SFTP, DNS, DHCP)", "herramientas de servidor"],
    dificultades: "Se me complicó un poco diferenciar algunos conceptos técnicos de redes, como el funcionamiento interno de un proxy inverso frente a uno directo o la diferencia entre los protocolos de correo IMAP y POP3, así que tuve que revisar varias fuentes para explicarlo con mis propias palabras.",
    aprendizajes: "Comprendí que detrás de cualquier aplicación o página web existen varios servidores trabajando en conjunto y entendí la importancia de usar protocolos seguros (como HTTPS o SFTP) para proteger los datos de los usuarios.",
    archivos: ["documento de cuestionario (sin archivo de código)"],
    captura: "capturas/proyecto-02.jpg",
    demo: null,
    codigo: null,
    documento: "documentos/CUESTIONARIO_SERVIDORES.pdf",
    fecha: "2026-10-15"
  },

  // PROYECTO 03
  {
    id: "03",
    etapa: "01 INVESTIGACIÓN",
    destacado: false,
    titulo: "Análisis y ejemplos de lenguajes para Backend",
    tarjeta: "Investigación sobre qué es el backend y análisis de 10 lenguajes de programación, incluyendo sus características, ventajas, desventajas y código básico.",
    objetivo: "Conocer qué función cumple el desarrollo backend en un sitio web y comparar las opciones de lenguajes disponibles para programarlo.",
    queHice: "Definí el concepto de backend y elaboré una ficha técnica para 10 lenguajes de programación (Ruby, JavaScript con Node.js, C++, C#, Perl, Scala, Kotlin, Java, PHP y Python). Para cada lenguaje detallé sus características principales, ventajas, desventajas y escribí un pequeño ejemplo de código mostrando cómo declarar variables de nombre y edad e imprimirlas en pantalla.",
    tecnologias: ["Ruby", "JavaScript (Node.js)", "C++", "C#", "Perl", "Scala", "Kotlin", "Java", "PHP", "Python", "editor de código"],
    dificultades: "Escribir los ejemplos de código en lenguajes que nunca había utilizado antes, como Perl, Ruby o Scala, fue un reto porque debía cuidar la sintaxis exacta de cada uno para que el ejemplo fuera correcto.",
    aprendizajes: "Pude notar las diferencias de sintaxis entre lenguajes más verbosos (como Java o C++) y otros más directos (como Python o JavaScript), además de entender que la elección de un lenguaje backend depende del tipo de proyecto y rendimiento que se busque.",
    archivos: ["documento de investigación con ejemplos de código en 10 lenguajes"],
    captura: "capturas/proyecto-03.png",
    demo: null,
    codigo: null,
    documento: "documentos/BACKEND.docx",
    fecha: "2026-10-20"
  },

  // PROYECTO 04
  {
    id: "04",
    etapa: "02 HTML",
    destacado: false,
    titulo: "Práctica inicial de estructura y etiquetas HTML",
    tarjeta: "Creación de páginas web básicas utilizando etiquetas HTML para encabezados, párrafos, listas, enlaces internos/externos e inserción de imágenes.",
    objetivo: "Practicar la estructura básica de un documento HTML5 y el uso de sus etiquetas fundamentales para mostrar texto, listas, enlaces e imágenes.",
    queHice: "Desarrollé dos archivos HTML (`index2.html` y `pagina2.html`) como parte de una misma práctica. En el primer archivo estructuré los niveles de títulos del `<h1>` al `<h6>`, párrafos con `<p>` y comentarios en el código. En el segundo archivo implementé listas ordenadas (`<ol>`), listas desordenadas (`<ul>`), una estructura básica de menú de navegación, hipervínculos (`<a>`) hacia páginas locales y externas (incluyendo el uso de `target=\"_blank\"`), e inserción de imágenes (`<img>`) tanto desde URLs externas como desde archivos locales, además de usar una imagen como enlace.",
    tecnologias: ["HTML5"],
    dificultades: "Tuve algunos errores pequeños de escritura al principio, como escribir mal el atributo `width` (`wigth`) en algunas etiquetas de imagen o olvidar cerrar comillas en los enlaces, lo que hacía que no se mostraran como esperaba hasta revisar el código línea por línea.",
    aprendizajes: "Aprendí cómo se organiza la estructura base de una página web con HTML5, la jerarquía de los encabezados y cómo enlazar recursos tanto externos como archivos locales dentro de la carpeta del proyecto.",
    archivos: ["index2.html", "pagina2.html"],
    captura: "capturas/proyecto-04.png",
    demo: "trabajos/proyecto-04/pagina2.html",
    codigo: null,
    documento: null,
    fecha: "[FECHA_POR_COMPLETAR]"
  },

  // PROYECTO 05
  {
    id: "05",
    etapa: "02 HTML",
    destacado: false,
    titulo: "Uso de tablas y maquetación básica en HTML",
    tarjeta: "Práctica de creación de tablas en HTML5 combinando filas y columnas con rowspan y colspan para armar una maqueta web básica con estilos en línea.",
    objetivo: "Aprender a construir tablas en HTML y utilizar la combinación de celdas para estructurar la maqueta visual de una página web sencilla.",
    queHice: "Realicé dos archivos HTML (`ejemplotablas.html` y `maqueta.html`). En el primero creé una tabla básica de 3x3 utilizando las etiquetas `<table>`, `<tr>` y `<td>` para entender cómo se organizan las filas y celdas. En el segundo archivo apliqué esa lógica para armar la estructura de una página (encabezado, menú con lista `<ul>`, sección de contenido con una imagen local y pie de página) combinando celdas mediante `colspan` y `rowspan`, además de aplicar colores de texto y de fondo con estilos en línea (`style`).",
    tecnologias: ["HTML5", "CSS (estilos en línea)"],
    dificultades: "Al principio me costó calcular bien cuántas filas o columnas debía abarcar cada celda al usar `rowspan` y `colspan`, ya que si me equivocaba en un número se desacomodaba toda la estructura de la tabla; también noté algunos detalles al repetir el atributo `style` en la etiqueta principal.",
    aprendizajes: "Entendí cómo funciona la lógica de filas y columnas en HTML, cómo unir celdas para organizar contenido en bloques y cómo aplicar colores básicos en RGB directamente desde las etiquetas.",
    archivos: ["ejemplotablas.html", "maqueta.html"],
    captura: "capturas/proyecto-05.png",
    demo: "trabajos/proyecto-05/maqueta.html",
    codigo: null,
    documento: null,
    fecha: "[FECHA_POR_COMPLETAR]"
  },

  // PROYECTO 06
  {
    id: "06",
    etapa: "02 HTML",
    destacado: false,
    titulo: "Práctica de formularios y tipos de entrada HTML",
    tarjeta: "Creación de un formulario en HTML5 explorando etiquetas como label, textarea, select y distintos tipos de input para capturar datos de usuario.",
    objetivo: "Conocer cómo se estructuran los formularios en HTML5 y probar los diferentes tipos de campos disponibles para ingresar información.",
    queHice: "Desarrollé el archivo `forms.html` utilizando la etiqueta `<form>` (documentando los atributos `action` y `method` en comentarios). Incluí etiquetas `<label>`, áreas de texto (`<textarea>`), listas desplegables (`<select>` con `<option>`) y una gran variedad de tipos de `<input>`: texto, contraseña, correo electrónico, teléfono, números, fechas, horas, selector de color, botones de opción (`radio`), casillas de verificación (`checkbox`), rangos, búsqueda, carga de archivos, campos ocultos, URLs y botones de envío y reinicio (`submit` y `reset`).",
    tecnologias: ["HTML5"],
    dificultades: "Recordar todos los tipos específicos de input que ofrece HTML5 (como `datetime-local`, `week` o `range`) y entender cómo se comportan sus atributos `value` en cada caso, ya que en campos como el de hora si se pone texto en el valor inicial no se muestra correctamente.",
    aprendizajes: "Aprendí a construir formularios web completos y descubrí que HTML5 ya trae controles nativos para fechas, colores, correos y archivos sin necesidad de programarlos desde cero.",
    archivos: ["forms.html"],
    captura: "capturas/proyecto-06.png",
    demo: "trabajos/proyecto-06/forms.html",
    codigo: null,
    documento: null,
    fecha: "[FECHA_POR_COMPLETAR]"
  },

  // PROYECTO 07
  {
    id: "07",
    etapa: "03 CSS",
    destacado: false,
    titulo: "Aplicación de estilos CSS y selectores en HTML",
    tarjeta: "Práctica de CSS aplicando estilos en línea e internos mediant selectores de etiqueta, clase e identificador para dar color a textos y enlaces.",
    objetivo: "Aprender a aplicar estilos visuales a un documento HTML utilizando CSS en línea e interno, diferenciando los tipos de selectores básicos.",
    queHice: "Desarrollé el archivo `practica3.html` donde combiné estilos en línea (`style=\"...\"`) con una hoja de estilos interna dentro de la etiqueta `<style>`. Apliqué colores de texto (`color`) y de fondo (`background-color`) en formato hexadecimal a encabezados (`<h1>`, `<h2>`), párrafos (`<p>`), enlaces (`<a>`) y elementos de lista (`<li>`), utilizando selectores de etiqueta, de clase (`.`) e identificadores únicos (`#`).",
    tecnologias: ["HTML5", "CSS3"],
    dificultades: "Al principio me confundía un poco entre cuándo usar punto (`.`) para las clases y cuándo usar numeral (`#`) para los IDs, además de mantener ordenada una paleta de colores en hexadecimal para que el texto siguiera siendo legible sobre los fondos.",
    aprendizajes: "Comprendí la diferencia entre aplicar estilos directamente en la etiqueta y centralizarlos en la cabecera `<style>`, así como la utilidad de las clases e IDs para dar formato específico a distintos elementos sin afectar a todo el documento.",
    archivos: ["practica3.html"],
    captura: "capturas/proyecto-07.png",
    demo: "trabajos/proyecto-07/practica3.html",
    codigo: null,
    documento: null,
    fecha: "[FECHA_POR_COMPLETAR]"
  },

  // PROYECTO 08
  {
    id: "08",
    etapa: "03 CSS",
    destacado: false,
    titulo: "Integración de archivos CSS externos en HTML5",
    tarjeta: "Práctica de conexión de hojas de estilo CSS externas mediant la etiqueta link en HTML, aplicando clases, IDs y etiquetas span a textos e imágenes.",
    objetivo: "Aprender a separar el diseño visual de la estructura HTML vinculando archivos CSS externos mediant la etiqueta `<link>`.",
    queHice: "Creé el documento `cssexterno.html` e incluí dos enlaces a hojas de estilo externas (`miestilo.css` y `estilo2.css`) dentro de la cabecera `<head>`. Estructuré secciones informativas utilizando encabezados (`<h2>`, `<h3>`), párrafos (`<p>`), etiquetas en línea (`<span>`), enlaces (`<a>`) e imágenes locales (`<img>`), asignándoles clases (`.p2`) e identificadores (`#p`, `#pp2`) para darles formato desde los archivos CSS externos.",
    tecnologias: ["HTML5", "CSS3"],
    dificultades: "Al vincular más de un archivo CSS en el mismo documento tuve que prestar atención a las rutas en el atributo `href` y revisar por qué algunas reglas tenían prioridad sobre otras cuando ambas hojas de estilo afectaban a la misma página.",
    aprendizajes: "Entendí la importancia de mantener el código CSS en archivos independientes para tener proyectos más ordenados y reutilizables, además de cómo utilizar la etiqueta `<span>` para aplicar estilos a partes específicas dentro de un mismo párrafo.",
    archivos: ["cssexterno.html", "miestilo.css", "estilo2.css"],
    captura: "capturas/proyecto-08.png",
    demo: "trabajos/proyecto-08/cssexterno.html",
    codigo: null,
    documento: null,
    fecha: "[FECHA_POR_COMPLETAR]"
  },

  // PROYECTO 09
  {
    id: "09",
    etapa: "03 CSS",
    destacado: false,
    titulo: "Práctica del modelo de cajas y contenedores en CSS",
    tarjeta: "Exploración del modelo de cajas de CSS ajustando padding, margin, border, ancho y alto en encabezados, párrafos, imágenes y contenedores div.",
    objetivo: "Comprender cómo funciona el modelo de cajas en CSS y practicar la distribución y espaciado de elementos HTML mediante márgenes, bordes y rellenos.",
    queHice: "Creé el archivo `cajas.html` con estilos CSS internos aplicados a distintos elementos mediant selectores de ID (`#titulo`, `#loren`, `#imagen`, `#div`, `#header`). Configuré propiedades como `padding`, `margin`, `border` (con estilo sólido y colores en RGB), `width` y `height` sobre un encabezado `<h1>`, un párrafo con texto *Lorem ipsum* e imagen local (`imagen.jpg`), además de incluir contenedores `<div>` (uno con clase `main`) y etiquetas estructurales vacías como `<table>`, `<header>`, `<nav>` y `<main>`.",
    tecnologias: ["HTML5", "CSS3 (estilos internos)"],
    dificultades: "Ajustar los valores de `margin`, `padding` y `width` para que cada caja mantuviera proporciones visuales limpias sin desbordarse, además de notar pequeños detalles por corregir como reutilizar el mismo ID (`#div`) en más de un elemento o la etiqueta `<meta name=\"viewport\">` con `content` incompleto.",
    aprendizajes: "Entendí en la práctica cómo se compone cada elemento visual en CSS (contenido, relleno interno, borde y margen exterior) y cómo los contenedores en bloque como `<div>` ayudan a agrupar y dar estilo a secciones de una página.",
    archivos: ["cajas.html", "imagen.jpg"],
    captura: "capturas/proyecto-09.png",
    demo: "trabajos/proyecto-09/cajas.html",
    codigo: null,
    documento: null,
    fecha: "[FECHA_POR_COMPLETAR]"
  },

  // PROYECTO 10
  {
    id: "10",
    etapa: "03 CSS",
    destacado: false,
    titulo: "Práctica de color, tipografía e iconografía con hoja de estilos externa",
    tarjeta: "Aplicación de estilos de color, fuentes tipográficas y caracteres Unicode/emojis en HTML5 vinculados a una hoja CSS externa (`styles.css`).",
    objetivo: "Practicar el uso de hojas de estilo externas para aplicar color, tipografía y elementos gráficos sencillos (como emojis/Unicode) en una página web, contrastando buenas prácticas actuales frente a etiquetas obsoletas.",
    queHice: "Creé el archivo `index.html` vinculado a `styles.css` mediante `<link>`, organizando el contenido en tres secciones separadas por líneas horizontales (`<hr>`): color (título, párrafo con `<span>`, caja `<div>` y botón `<button>`), tipografía (encabezados `<h1>` y `<h2>`, párrafos con énfasis `<strong>` y `<em>`, escalas de texto y mención a la etiqueta obsoleta `<font>`) e iconografía (lista desordenada `<ul>` con íconos Unicode/emojis como inicio, usuario, búsqueda y configuración).",
    tecnologias: ["HTML5", "CSS3 (styles.css)"],
    dificultades: "Coordinar los nombres de clases semánticas en HTML con las reglas de `styles.css` para que cada sección mantuviera coherencia visual, y tener presente que la etiqueta `<font>` ya no debe usarse en HTML moderno frente al enfoque actual basado en CSS.",
    aprendizajes: "Reforcé cómo estructurar una página en secciones claras con `<hr>` y clases CSS descriptivas, además de ver alternativas rápidas para incluir íconos mediante caracteres Unicode y diferenciar etiquetas vigentes de las obsoletas.",
    archivos: ["index.html", "styles.css"],
    captura: "capturas/proyecto-10.png",
    demo: "trabajos/proyecto-10/index.html",
    codigo: null,
    documento: null,
    fecha: "[FECHA_POR_COMPLETAR]"
  },

  // PROYECTO 11 (DESTACADO)
  {
    id: "11",
    etapa: "04 SITIO MULTIPÁGINA",
    destacado: true,
    titulo: "Maquetación de sitio web multipágina y tablas de catálogo para TechZone",
    tarjeta: "Construcción de un sitio web multipágina (`index_2.html`) con navegación interna, listas, catálogo de productos, formulario de contacto y páginas dedicadas (`celular.html`, `monitor.html`, `playstation.html` y `audifonos.html`) con tablas comparativas.",
    objetivo: "Integrar distintos elementos HTML5 (navegación, listas, imágenes, formularios y tablas) en un proyecto multipágina coherente que simule una tienda de tecnología.",
    queHice: "Desarrollé la página principal `index_2.html` para «TechZone» con barra de navegación en tabla (`#atajos`), lista desordenada de lenguajes, lista ordenada de pasos de compra, catálogo de productos (`#productos` con tarjetas `div.producto` e imágenes locales) y sección de contacto (`#contacto` con campos `text`, `email`, `password`, `number` y casillas `checkbox`). Además, creé cuatro páginas secundarias con tablas (`<table>`, `<th>`, `<tr>`, `<td>`) y precios en bolivianos: `celular.html`, `monitor.html`, `playstation.html` y `audifonos.html`, vinculando hojas de estilo externas (`css/estilo.css` y `css/estilos.css`).",
    tecnologias: ["HTML5", "CSS3 (hojas de estilo externas)"],
    dificultades: "Mantener la consistencia entre las múltiples páginas y archivos CSS (como el nombre de archivo `css/estilos.css` en `audifonos.html` frente a `css/estilo.css` en las demás, o pequeñas diferencias en encabezados de tabla y anclas de navegación) y revisar detalles como la escala inicial en `viewport` (`0.1` en un par de archivos) o IDs repetidos en los checkboxes.",
    aprendizajes: "Aprendí a conectar varias páginas HTML mediante enlaces relativos para organizar información detallada por categoría y a estructurar catálogos, formularios y tablas de especificaciones en un mismo proyecto web.",
    archivos: ["index_2.html", "celular.html", "monitor.html", "playstation.html", "audifonos.html", "css/estilo.css", "css/estilos.css"],
    captura: "capturas/proyecto-11.png",
    demo: "trabajos/proyecto-11/index.html",
    codigo: null,
    documento: null,
    fecha: "[FECHA_POR_COMPLETAR]"
  },

  // PROYECTO 12
  {
    id: "12",
    etapa: "05 BOOTSTRAP",
    destacado: false,
    titulo: "Práctica inicial de componentes y estilos con Bootstrap 5",
    tarjeta: "Implementación de una página HTML5 con Bootstrap 5 (CSS y JS vía CDN) utilizando barra de navegación, botones, grupos de botones, tablas estilizadas, tarjeta y carrusel de imágenes.",
    objetivo: "Aprender a integrar el *framework* CSS/JS Bootstrap 5 en un documento HTML5 para construir interfaces con componentes listos y estilos predefinidos.",
    queHice: "Creé el archivo `index_3.html` cargando Bootstrap 5.3.8 mediante CDN (hoja de estilos CSS y *bundle* de JavaScript con integridad verificada) y probé varios componentes: una barra de navegación (`navbar`) con menú desplegable y barra de búsqueda, botones tipo *toggle* (`btn-check`), grupos de botones (`btn-group`), variantes sólidas y *outline* (`btn-primary`, `btn-outline-*`, `btn-danger`), una tabla con `table-striped` y `table-hover`, una tarjeta (`card`) con imagen externa y un carrusel (`carousel`) con controles de anterior y siguiente.",
    tecnologias: ["HTML5", "CSS", "Bootstrap 5 (vía CDN)"],
    dificultades: "Al principio me confundía la gran cantidad de clases utilitarias y componentes disponibles en Bootstrap 5, y tuve que revisar la documentación oficial varias veces para entender cómo combinar correctamente las clases de la barra de navegación (`navbar-expand-lg`, `navbar-nav`, `dropdown-menu`). También me costó configurar el carrusel para que las imágenes se mostraran correctamente y los controles de anterior/siguiente funcionaran.",
    aprendizajes: "Aprendí a integrar Bootstrap 5 vía CDN sin necesidad de instalar nada localmente, y descubrí lo rápido que se pueden construir interfaces completas usando componentes predefinidos como navbars, cards, carousels y tablas estilizadas. Entendí la importancia de la estructura HTML correcta (contenedores, filas, columnas) para que los componentes respondan bien en móviles.",
    archivos: ["index_3.html"],
    captura: "capturas/proyecto-12.png",
    demo: "trabajos/proyecto-12/index.html",
    codigo: null,
    documento: null,
    fecha: "2026-11-15"
  },

  // PROYECTO 13
  {
    id: "13",
    etapa: "05 BOOTSTRAP",
    destacado: false,
    titulo: "Configuración local de Bootstrap y primeros pasos con JavaScript",
    tarjeta: "Vinculación local de archivos CSS de Bootstrap, prueba de botones estilizados e introducción a etiquetas `<script>` para JavaScript inline y externo.",
    objetivo: "Aprender a enlazar archivos locales de Bootstrap dentro de la estructura del proyecto y dar los primeros pasos incorporando JavaScript mediant la etiqueta `<script>`.",
    queHice: "Creé el archivo `index_4.html` vinculando `css/bootstrap.min.css` de forma local, agregué un botón con la clase `btn btn-primary`, escribí una variable inicial en JavaScript (`let i = 0;`) dentro de una etiqueta `<script>` y documenté con comentarios cómo enlazar scripts externos o locales como `js/bootstrap.bundle.min.js`.",
    tecnologias: ["HTML5", "Bootstrap (archivos locales)", "JavaScript"],
    dificultades: "Cuidar las rutas relativas de las carpetas (`css/` y `js/`) y revisar la sintaxis de la etiqueta `<script>` al cargar archivos externos (notando que `src` debe ir como atributo dentro de la etiqueta de apertura `<script src=\"...\">` y no como texto interno).",
    aprendizajes: "Comprendí la diferencia entre usar Bootstrap desde un CDN o descargado en el proyecto, y cómo se integran bloques de código JavaScript y archivos externos en un documento HTML.",
    archivos: ["index_4.html"],
    captura: "capturas/proyecto-13.png",
    demo: "trabajos/proyecto-13/index.html",
    codigo: null,
    documento: null,
    fecha: "2026-11-05"
  },

  // PROYECTO 14 (DESTACADO)
  {
    id: "14",
    etapa: "06 JAVASCRIPT",
    destacado: true,
    titulo: "Desarrollo de página web responsiva sobre calentamiento global con Bootstrap y validación de formulario",
    tarjeta: "Creación de un sitio informativo (`index_5.html`) usando Bootstrap local, animaciones CSS, carrusel climático, tabla de estadísticas, formulario con validación en JavaScript y pie de página académico.",
    objetivo: "Integrar diseño responsivo con Bootstrap, animaciones CSS personalizadas y lógica básica en JavaScript para construir una página web informativa completa y funcional.",
    queHice: "Desarrollé `index_5.html` sobre el calentamiento global utilizando `css/bootstrap.min.css` y `js/bootstrap.bundle.min.js` locales, junto con estilos personalizados y animaciones (`@keyframes subirTexto` y soporte para `prefers-reduced-motion`). Estructuré la página con un `navbar` responsivo, secciones de presentación (causas, efectos y soluciones), una galería con carrusel (`carousel-fade` e indicadores), una tabla de datos históricos de CO₂ y temperatura acompañada de una barra lateral (`aside`), un formulario de contacto y un `footer` con enlaces, ubicación y datos académicos. Además, añadí un `<script>` con `addEventListener(\"submit\", ...)` para interceptar el envío (`preventDefault()`), validar campos obligatorios con `checkValidity()`, mostrar alertas de éxito o error con clases de Bootstrap y limpiar el formulario.",
    tecnologias: ["HTML5", "CSS3", "Bootstrap (archivos locales)", "JavaScript"],
    dificultes: "Coordinar las clases de cuadrícula y componentes de Bootstrap con estilos CSS propios (como la legibilidad del panel de subtítulos sobre las imágenes del carrusel o la animación de entrada), y revisar pequeños ajustes pendientes en el marcado como la cantidad de botones indicadores frente a los elementos del carrusel o duplicados en atributos `id` y comentarios de imagen.",
    aprendizajes: "Afiancé el uso del sistema de rejilla y componentes de Bootstrap en un proyecto temático más amplio, además de aprender a validar formularios del lado del cliente en JavaScript y mostrar retroalimentación visual dinámica al usuario.",
    archivos: ["index_5.html"],
    captura: "capturas/proyecto-14.png",
    demo: "trabajos/proyecto-14/index.html",
    codigo: null,
    documento: null,
    fecha: "2026-11-10"
  },

  // PROYECTO 15 (DESTACADO)
  {
    id: "15",
    etapa: "05 BOOTSTRAP",
    destacado: true,
    titulo: "Adaptación de plantilla Bootstrap 5 para blog educativo de ciberseguridad",
    tarjeta: "Creación de un blog educativo en modo oscuro (`index_6.html`) con Bootstrap 5.3.8 local y hojas CSS personalizadas (`blog.css` y `custom.css`) sobre Linux, redes, seguridad web, CTF, Wireshark y buenas prácticas.",
    objetivo: "Adaptar y personalizar una plantilla oficial de Bootstrap 5 para construir un blog temático educativo sobre redes, Linux y ciberseguridad con identidad visual propia.",
    queHice: "Desarrollé `index_6.html` en tema oscuro (`data-bs-theme=\"dark\"`) vinculando `../css/bootstrap.min.css`, `../js/bootstrap.bundle.min.js` y las hojas de estilo `blog.css` y `custom.css`, junto con un *sprite* SVG local. Estructuré el sitio con encabezado, barra de navegación desplazable (`nav-scroller`), sección *hero* de presentación, tarjetas destacadas con `stretched-link`, filtro de categorías, cinco artículos extensos (comandos de Linux, direcciones IP y modelos OSI/TCP-IP, fundamentos y OWASP Top 10, inicio legal en CTF y análisis de paquetes con Wireshark), barra lateral *sticky* con artículos populares, herramientas, fuentes y créditos de imágenes de Wikimedia Commons/Pixabay, además de la sección «Acerca del blog» y el *footer* académico.",
    tecnologias: ["HTML5", "CSS3 (blog.css y custom.css)", "Bootstrap 5.3.8 (archivos locales)", "SVG"],
    dificultades: "Organizar rutas relativas hacia carpetas superiores (`../css/`, `../js/`, `../images/`), adaptar la plantilla base a una temática técnica de ciberseguridad manteniendo coherencia visual y cuidar detalles como la atribución de recursos gráficos o pequeñas erratas de escritura en el texto de los artículos.",
    aprendizajes: "Aprendí a personalizar una plantilla de Bootstrap de mayor escala combinando estilos propios, componentes de navegación y rejilla, y a estructurar contenido técnico extenso con referencias y buenas prácticas de uso responsable.",
    archivos: ["index_6.html", "blog.css", "custom.css"],
    captura: "capturas/proyecto-15.png",
    demo: "trabajos/proyecto-15/blog/index.html",
    codigo: null,
    documento: null,
    fecha: "2026-11-12"
  },

  // PROYECTO 16
  {
    id: "16",
    etapa: "05 BOOTSTRAP",
    destacado: false,
    titulo: "Práctica de sistema de columnas responsivas y fragmentos de Bootstrap",
    tarjeta: "Ejercicio con `index_7.html` combinando referencias de Bootstrap (CDN y local), `viewport`, sistema de rejilla (`container`, `row`, `col-*`) para 3 columnas adaptables y botón principal.",
    objetivo: "Comprender cómo funciona el sistema de rejilla (*grid*) responsivo de Bootstrap en distintos tamaños de pantalla y repasar las formas de vincular la librería y configurar el *viewport*.",
    queHice: "Creé `index_7.html` con fragmentos de ejemplo para cargar Bootstrap 5.3.3 desde CDN o archivos locales (`css/bootstrap.min.css` y `js/bootstrap.bundle.min.js`), la etiqueta `meta name=\"viewport\"` para escalado adaptable, una estructura `container` > `row` con tres columnas que ajustan su ancho en pantallas pequeñas, medianas y grandes (`col-12 col-md-6 col-lg-4` en las dos primeras y `col-12 col-md-12 col-lg-4` en la tercera) y un botón `<button type=\"button\" class=\"btn btn-primary\">Enviar</button>`.",
    tecnologias: ["HTML5", "Bootstrap"],
    dificultades: "Calcular cómo se reparten las 12 columnas de Bootstrap entre los distintos *breakpoints* (`col-12`, `col-md-*`, `col-lg-4`) para que las columnas se apilen o compartan fila según el ancho del dispositivo sin desbordarse.",
    aprendizajes: "Reforcé el uso del sistema de rejilla de 12 columnas de Bootstrap para lograr diseños adaptables y comparé las distintas maneras de enlazar los recursos CSS y JS del *framework*.",
    archivos: ["index_7.html"],
    captura: "capturas/proyecto-16.png",
    demo: "trabajos/proyecto-16/index.html",
    codigo: null,
    documento: null,
    fecha: "2026-11-08"
  },

  // PROYECTO 17 (DESTACADO)
  {
    id: "17",
    etapa: "06 JAVASCRIPT",
    destacado: true,
    titulo: "Desarrollo de sitio interactivo sobre el café con pestañas, selector de tueste y línea de tiempo",
    tarjeta: "Creación de una página web (`index_8.html`) con tipografías de Google Fonts, hoja de estilos externa (`styles.css`), interacción con `script.js`, selector de niveles de tueste, pestañas de especies y métodos de preparación.",
    objetivo: "Integrar HTML5, CSS externo y JavaScript para construir un sitio web temático interactivo con roles de accesibilidad (`role`, `aria-*`), pestañas comparativas y contenido editorial.",
    queHice: "Desarrollé `index_8.html` («Café: del grano a la taza») enlazando las fuentes *Bricolage Grotesque* y *Literata* desde Google Fonts, la hoja `styles.css` y el archivo `script.js`. Estructuré la cabecera con un selector interactivo de cinco niveles de tueste (verde, claro, medio, oscuro y muy oscuro) con región dinámica `aria-live=\"polite\"`, una sección con pestañas para comparar cuatro especies de café (Arábica, Robusta, Libérica y Excelsa), una línea de tiempo histórica (`<ol>`) desde el siglo IX hasta la actualidad y una cuadrícula con cuatro métodos de preparación (espresso, filtrado, prensa francesa y moka).",
    tecnologias: ["HTML5", "CSS3 (styles.css)", "Google Fonts", "JavaScript (script.js)"],
    dificultades: "Coordinar la estructura semántica y los atributos de accesibilidad (`role=\"tablist\"`, `role=\"tab\"`, `role=\"tabpanel\"`, `aria-selected`, `aria-live`) con la actualización dinámica de contenido desde `script.js` y el diseño visual en `styles.css`.",
    aprendizajes: "Afiancé la separación modular del proyecto en archivos de estructura, estilo y comportamiento interactivo, además de aplicar atributos ARIA para mejorar la accesibilidad de componentes dinámicos como pestañas y selectores.",
    archivos: ["index_8.html", "styles.css", "script.js"],
    captura: "capturas/proyecto-17.png",
    demo: "trabajos/proyecto-17/index.html",
    codigo: null,
    documento: null,
    fecha: "[FECHA_POR_COMPLETAR]"
  },

  // PROYECTO 18 (DESTACADO)
  {
    id: "18",
    etapa: "06 JAVASCRIPT",
    destacado: true,
    titulo: "Desarrollo de sitio web multipágina interactivo con temática forense y de ciberseguridad",
    tarjeta: "Creación de un portafolio multipágina (`index_9.html`, `perfil.html`, `experiencia.html`, `formacion.html`, `proyectos.html` y `referencias.html`) con Bootstrap, iconos, tipografías externas, scripts modulares por vista y manipulación del DOM.",
    objetivo: "Construir un sitio web multipágina estructurado e interactivo que integre componentes visuales, navegación compartida y manipulación del DOM para simular un perfil profesional en análisis forense digital y ciberseguridad.",
    queHice: "Desarrollé el conjunto de seis páginas (`index_9.html`, `perfil.html`, `experiencia.html`, `formacion.html`, `proyectos.html` y `referencias.html`) enlazando Bootstrap local, Bootstrap Icons, tipografías *Inter*, *JetBrains Mono* y *Syncopate*, estilos en `css/styles.css` y scripts modulares (`js/main.js` junto con scripts específicos como `index.js`, `perfil.js`, `experiencia.js`, `formacion.js`, `proyectos.js` y `referencias.js`). Implementé la portada con indicadores, contador de casos y controles de accesibilidad/apariencia; el perfil con barras de progreso de competencias técnicas, habilidades blandas, lista editable de valores y tabla de idiomas; la experiencia con línea de tiempo interactiva, acordeón de responsabilidades y tabla resumen; la formación en formato *bento*, modales y control de atributos DOM; los proyectos con filtros por categoría, tarjetas de laboratorio y carrusel destacado; y las referencias con testimonios, directorio en tabla, formulario dinámico y contenedor de *toasts*.",
    tecnologias: ["HTML5", "CSS3 (css/styles.css)", "Bootstrap", "Bootstrap Icons", "Google Fonts", "SVG", "JavaScript (js/main.js y scripts por página)"],
    dificultades: "Mantener la coherencia de la barra de navegación, el pie de página, los estilos visuales y los identificadores/clases compartidos entre seis vistas distintas, además de coordinar los controles interactivos del DOM (filtros, modales, formularios dinámicos, cambios de contraste/tamaño de texto y estados de accesibilidad) sin conflictos entre páginas.",
    aprendizajes: "Afiancé la arquitectura de sitios multipágina con componentes reutilizables y scripts organizados por sección, así como el uso práctico de manipulación del DOM, atributos ARIA y patrones de diseño como cuadrículas *bento*, acordiones, carruseles y notificaciones *toast*.",
    archivos: ["index_9.html", "perfil.html", "experiencia.html", "formacion.html", "proyectos.html", "referencias.html", "css/styles.css", "js/main.js", "index.js", "perfil.js", "experiencia.js", "formacion.js", "proyectos.js", "referencias.js"],
    captura: "capturas/proyecto-18.png",
    demo: "trabajos/proyecto-18/index.html",
    codigo: null,
    documento: null,
    fecha: "2026-11-18"
  }
];

// Tecnologías por categoría para el Toolkit
var TOOLKIT = {
  frontend: ["HTML5", "CSS3", "JavaScript", "Bootstrap 5", "Bootstrap Icons", "SVG"],
  tools: ["PowerShell con nslookup", "Google Fonts", "editor de código"],
  other: ["Git", "GitHub"]
};

// Learning Log entries by stage
var LEARNING_LOG = [
  { entra: "01 INVESTIGACIÓN", dificultad: "Interpretar resultados de nslookup y encontrar información sobre navegadores alternativos", aprendizaje: "Aprendí a usar la terminal para consultar información de red y entendí cómo funcionan los servidores DNS" },
  { entra: "02 HTML", dificultad: "Escribir etiquetas correctamente y usar atributos específicos de input", aprendizaje: "Aprendí la estructura base de páginas web y los tipos de formularios nativos en HTML5" },
  { entra: "03 CSS", dificultades: "Distinguir clases vs IDs y calcular márgenes/padding con precisión", aprendizaje: "Entendí el modelo de cajas y la separación de estilos del HTML" },
  { entra: "04 SITIO MULTIPÁGINA", dificultades: "Mantener consistencia entre múltiples páginas y archivos CSS", aprendizaje: "Aprendí a organizar proyectos web con múltiples páginas interconectadas" },
  { entra: "05 BOOTSTRAP", dificultades: "Configurar rutas relativas y adaptar plantillas a temáticas específicas", aprendizaje: "Aprendí a personalizar y extender componentes de Bootstrap" },
  { entra: "06 JAVASCRIPT", dificultades: "Coordinar atributos ARIA y manipulación del DOM entre múltiples vistas", aprendizaje: "Afiancé la arquitectura de sitios interactivos con separación modular de código" }
];