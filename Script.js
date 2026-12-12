
document.addEventListener("DOMContentLoaded", () => {

    const portada = document.getElementById("portada");
    const contenido = document.getElementById("contenido");

    const abrirRegalo = document.getElementById("abrirRegalo");
    const anterior = document.getElementById("anterior");
    const siguiente = document.getElementById("siguiente");
    const numeroPagina = document.getElementById("numeroPagina");
    const volverInicio = document.getElementById("volverInicio");

    const musica = document.getElementById("musica");
    const botonMusica = document.getElementById("botonMusica");

    const dialogo = document.getElementById("dialogo");
    const chica = document.querySelector(".chibi-nueva");
    const libro = document.getElementById("libro");

    const spreads = document.querySelectorAll(".spread");

    let paginaActual = 0;

    // COMPROBAR ELEMENTOS
    if (
        !portada || !contenido || !abrirRegalo ||
        !anterior || !siguiente || !numeroPagina ||
        !volverInicio || !musica || !botonMusica ||
        !libro || spreads.length === 0
    ) {
        console.error("Faltan elementos del HTML.");
        return;
    }

    // INICIAR EL LIBRO
    function mostrarPagina() {

        spreads.forEach((spread, indice) => {
            spread.classList.toggle("activo", indice === paginaActual);
        });

        anterior.disabled = paginaActual === 0;
        siguiente.disabled = paginaActual === spreads.length - 1;

        numeroPagina.textContent =
            `${String(paginaActual * 2 + 1).padStart(2, "0")} - ${String(paginaActual * 2 + 2).padStart(2, "0")} / 16`;

    }

    // ABRIR REGALO
    abrirRegalo.addEventListener("click", () => {

        if (!contenido.classList.contains("oculto")) return;

        dialogo.textContent = "¡Espero que te guste! ♡";

        abrirRegalo.disabled = true;
        abrirRegalo.textContent = "Preparando tu sorpresa...";

        if (chica) {
            chica.style.animationDuration = "0.8s";
        }

        setTimeout(() => {

            portada.classList.add("oculto");
            contenido.classList.remove("oculto");

            paginaActual = 0;
            mostrarPagina();

            abrirRegalo.disabled = false;
            abrirRegalo.textContent = "Abrir mi regalo ♡";

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        }, 700);

    });

    // SIGUIENTE DOBLE PÁGINA
    siguiente.addEventListener("click", () => {

        if (paginaActual < spreads.length - 1) {
            paginaActual++;
            mostrarPagina();
        }

    });

    // DOBLE PÁGINA ANTERIOR
    anterior.addEventListener("click", () => {

        if (paginaActual > 0) {
            paginaActual--;
            mostrarPagina();
        }

    });

    // MÚSICA: REPRODUCIR Y PAUSAR
    botonMusica.addEventListener("click", async () => {

        if (musica.paused) {

            try {

                await musica.play();

                botonMusica.textContent = "♫ Pausar música";

            } catch (error) {

                console.error("Error al reproducir música:", error);

                botonMusica.textContent = "No se pudo reproducir ♡";

            }

        } else {

            musica.pause();
            botonMusica.textContent = "♫ Activar música";

        }

    });

    // ACTUALIZAR BOTÓN SI LA CANCIÓN TERMINA O SE PAUSA
    musica.addEventListener("pause", () => {
        botonMusica.textContent = "♫ Activar música";
    });

    musica.addEventListener("play", () => {
        botonMusica.textContent = "♫ Pausar música";
    });

    // VOLVER A LA PORTADA
    volverInicio.addEventListener("click", () => {

        contenido.classList.add("oculto");
        portada.classList.remove("oculto");

        paginaActual = 0;
        mostrarPagina();

        dialogo.textContent = "¡Te preparé un regalito! ♡";

        if (chica) {
            chica.style.animationDuration = "";
        }

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

    // CONTROLES DEL TECLADO
    document.addEventListener("keydown", (evento) => {

        if (contenido.classList.contains("oculto")) return;

        if (evento.key === "ArrowRight") {
            siguiente.click();
        }

        if (evento.key === "ArrowLeft") {
            anterior.click();
        }

    });

    // DESLIZAR CON EL DEDO EN CELULARES
    let inicioX = 0;

    libro.addEventListener("touchstart", (evento) => {

        inicioX = evento.changedTouches[0].screenX;

    }, { passive: true });

    libro.addEventListener("touchend", (evento) => {

        const finalX = evento.changedTouches[0].screenX;
        const diferencia = finalX - inicioX;

        if (Math.abs(diferencia) < 50) return;

        if (diferencia < 0) {
            siguiente.click();
        } else {
            anterior.click();
        }

    }, { passive: true });

    // ESTADO INICIAL
    portada.classList.remove("oculto");
    contenido.classList.add("oculto");

    paginaActual = 0;
    mostrarPagina();

});
