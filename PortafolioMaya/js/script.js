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