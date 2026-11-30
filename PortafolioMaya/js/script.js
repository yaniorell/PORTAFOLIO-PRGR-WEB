// ==================================
// AÑO AUTOMÁTICO DEL PIE DE PÁGINA
// ==================================

const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}


// ==================================
// CERRAR MENÚ AL SELECCIONAR UNA SECCIÓN
// ==================================

const menuLinks = document.querySelectorAll(".navbar-nav .nav-link");

const menu = document.getElementById("menu");

menuLinks.forEach(link => {

    link.addEventListener("click", () => {

        if (menu && menu.classList.contains("show")) {

            const bootstrapCollapse =
                bootstrap.Collapse.getOrCreateInstance(menu);

            bootstrapCollapse.hide();

        }

    });

});


// ==================================
// RESALTAR SECCIÓN ACTUAL EN EL MENÚ
// ==================================

const sections = document.querySelectorAll("header[id], section[id]");

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute("id");
        }

    });

    menuLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }

    });

});
// ABRIR FOTOGRAFÍA
function abrirFoto() {
    document.getElementById("visorFoto").classList.add("activo");
}

// CERRAR FOTOGRAFÍA
function cerrarFoto() {
    document.getElementById("visorFoto").classList.remove("activo");
}

// CERRAR CON LA TECLA ESC
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        cerrarFoto();
    }
});

// =================================
// BUSCADOR DE PRIMEROS PROYECTOS
// =================================

const buscadorPrimeros = document.getElementById("buscarProyecto");

if (buscadorPrimeros) {

    const tarjetasPrimeros = document.querySelectorAll(".elemento-proyecto");
    const mensajeVacio = document.getElementById("mensajeVacio");

    buscadorPrimeros.addEventListener("input", function () {

        const texto = buscadorPrimeros.value.toLowerCase();

        let encontrados = 0;

        tarjetasPrimeros.forEach(function (tarjeta) {

            const contenido = tarjeta.textContent.toLowerCase();

            if (contenido.includes(texto)) {

                tarjeta.style.display = "";

                encontrados++;

            } else {

                tarjeta.style.display = "none";

            }

        });

        mensajeVacio.hidden = encontrados !== 0;

    });

}