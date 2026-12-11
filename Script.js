const portada = document.getElementById("portada");
const contenido = document.getElementById("contenido");

const abrirRegalo = document.getElementById("abrirRegalo");
const anterior = document.getElementById("anterior");
const siguiente = document.getElementById("siguiente");
const numeroPagina = document.getElementById("numeroPagina");
const volverInicio = document.getElementById("volverInicio");

const musica = document.getElementById("musica");
const botonMusica = document.getElementById("botonMusica");

const spreads = document.querySelectorAll(".spread");

let paginaActual = 0;


/* MOSTRAR PÁGINA */

function mostrarPagina() {

    spreads.forEach((spread, indice) => {
        spread.classList.toggle("activo", indice === paginaActual);
    });

    anterior.disabled = paginaActual === 0;
    siguiente.disabled = paginaActual === spreads.length - 1;

    numeroPagina.textContent =
        `${String(paginaActual + 1).padStart(2, "0")} / ${String(spreads.length).padStart(2, "0")}`;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


/* ABRIR REGALO */

abrirRegalo.addEventListener("click", () => {

    const dialogo = document.getElementById("dialogo");

    dialogo.textContent = "¡Espero que te guste! ♡";

    abrirRegalo.disabled = true;
    abrirRegalo.textContent = "Preparando tu sorpresa...";

    const chica = document.querySelector(".chibi-nueva");
    chica.style.animationDuration = "0.8s";

    setTimeout(() => {

        portada.classList.add("oculto");
        contenido.classList.remove("oculto");

        paginaActual = 0;
        mostrarPagina();

    }, 1100);

});


/* SIGUIENTE PÁGINA */

siguiente.addEventListener("click", () => {

    if (paginaActual < spreads.length - 1) {
        paginaActual++;
        mostrarPagina();
    }

});


/* PÁGINA ANTERIOR */

anterior.addEventListener("click", () => {

    if (paginaActual > 0) {
        paginaActual--;
        mostrarPagina();
    }

});


/* MÚSICA */

botonMusica.addEventListener("click", async () => {

    if (musica.paused) {

        try {

            await musica.play();
            botonMusica.textContent = "♫ Pausar música";

        } catch (error) {

            botonMusica.textContent = "No se pudo reproducir";

        }

    } else {

        musica.pause();
        botonMusica.textContent = "♫ Activar música";

    }

});


/* VOLVER A LA PORTADA */

volverInicio.addEventListener("click", () => {

    contenido.classList.add("oculto");
    portada.classList.remove("oculto");

    paginaActual = 0;

    abrirRegalo.disabled = false;
    abrirRegalo.textContent = "Abrir mi regalo ♡";

    document.getElementById("dialogo").textContent =
        "¡Te preparé un regalito! ♡";

    document.querySelector(".chibi-nueva").style.animationDuration = "";

    mostrarPagina();

});


/* TECLADO */

document.addEventListener("keydown", (evento) => {

    if (contenido.classList.contains("oculto")) return;

    if (evento.key === "ArrowRight") {
        siguiente.click();
    }

    if (evento.key === "ArrowLeft") {
        anterior.click();
    }

});


/* DESLIZAR EN CELULAR */

let inicioX = 0;
let finalX = 0;

const libro = document.getElementById("libro");

libro.addEventListener("touchstart", (evento) => {

    inicioX = evento.changedTouches[0].screenX;

}, { passive: true });


libro.addEventListener("touchend", (evento) => {

    finalX = evento.changedTouches[0].screenX;

    const diferencia = finalX - inicioX;

    if (Math.abs(diferencia) < 50) return;

    if (diferencia < 0) {
        siguiente.click();
    } else {
        anterior.click();
    }

}, { passive: true });


/* INICIAR */

mostrarPagina();