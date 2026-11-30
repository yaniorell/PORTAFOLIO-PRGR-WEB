/* THE PHANTOM ARCHIVE - script compartido por todas las páginas */
const paginas=[['index.html','Inicio'],['perfil.html','Perfil'],['experiencia.html','Experiencia'],['formacion.html','Formación'],['proyectos.html','Proyectos'],['referencias.html','Referencias']];
const actual=location.pathname.split('/').pop()||'index.html';
document.getElementById('nav').innerHTML=`<nav class="navbar navbar-expand-lg sticky-top"><div class="container"><a class="navbar-brand" href="index.html"><i class="bi bi-music-note-beamed"></i> THE PHANTOM</a><button class="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#menu" aria-label="Abrir menú"><span class="navbar-toggler-icon"></span></button><div class="collapse navbar-collapse" id="menu"><ul class="navbar-nav ms-auto">${paginas.map(p=>`<li class="nav-item"><a class="nav-link ${p[0]===actual?'active':''}" href="${p[0]}">${p[1]}</a></li>`).join('')}</ul></div></div></nav>`;
document.getElementById('pie').innerHTML=`<footer><div class="container text-center"><p class="doc mb-1"><i class="bi bi-vinyl"></i> THE PHANTOM ARCHIVE</p><small>Portafolio narrativo del personaje ficticio Winslow Leach, inspirado en <em>Phantom of the Paradise</em> (1974), de Brian De Palma. Proyecto sin fines comerciales.</small></div></footer><button id="arriba" class="btn btn-ph" aria-label="Volver arriba"><i class="bi bi-chevron-up"></i></button>`;
// Botón volver arriba
const arriba=document.getElementById('arriba');
window.addEventListener('scroll',()=>{arriba.style.display=scrollY>400?'block':'none'});
arriba.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));
// FUNCIÓN: ENVIAR CORREO ELECTRÓNICO

document.addEventListener("DOMContentLoaded", function () {


const botonCorreo = document.getElementById("enviarCorreo");

if (botonCorreo) {
    botonCorreo.addEventListener("click", function (e) {

        e.preventDefault();

        const destinatario = "winslow.leach@example.com";
        const asunto = encodeURIComponent("Consulta profesional - Winslow Leach");
        const mensaje = encodeURIComponent(
            "Hola Winslow,\n\nMe gustaría ponerme en contacto contigo para conversar sobre tus proyectos musicales.\n\nSaludos."
        );

        window.location.href =
            `mailto:${destinatario}?subject=${asunto}&body=${mensaje}`;

    });
}


});

