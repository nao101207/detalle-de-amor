
document.addEventListener("DOMContentLoaded", () => {
    // ELEMENTOS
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
    const chibi = document.querySelector(".chibi-nueva");
    const spreads = Array.from(document.querySelectorAll(".spread"));

    // COMPROBAR ELEMENTOS
    if (
        !portada ||
        !contenido ||
        !abrirRegalo ||
        !anterior ||
        !siguiente ||
        !numeroPagina ||
        !volverInicio ||
        !musica ||
        !botonMusica ||
        spreads.length === 0
    ) {
        console.error("Faltan elementos HTML necesarios para la página.");
        return;
    }

    let paginaActual = 0;
    let musicaActiva = false;

    // MOSTRAR LA PÁGINA ACTUAL
    function mostrarPagina() {
        spreads.forEach((spread, indice) => {
            spread.classList.toggle("activo", indice === paginaActual);
        });

        anterior.disabled = paginaActual === 0;
        siguiente.disabled = paginaActual === spreads.length - 1;

        const primeraPagina = String(paginaActual * 2 + 1).padStart(2, "0");
        const ultimaPagina = String(paginaActual * 2 + 2).padStart(2, "0");

        numeroPagina.textContent =
            `${primeraPagina} - ${ultimaPagina} / ${spreads.length * 2}`;
    }

    // ABRIR EL REGALO
    abrirRegalo.addEventListener("click", () => {
        if (!contenido.classList.contains("oculto")) return;

        abrirRegalo.disabled = true;

        if (dialogo) {
            dialogo.textContent = "¡Aquí comienza nuestra historia! ♡";
        }

        if (chibi) {
            chibi.style.animationDuration = "0.45s";
        }

        setTimeout(() => {
            portada.classList.add("oculto");
            contenido.classList.remove("oculto");

            paginaActual = 0;
            mostrarPagina();

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        }, 700);
    });

    // PÁGINA SIGUIENTE
    siguiente.addEventListener("click", () => {
        if (paginaActual < spreads.length - 1) {
            paginaActual++;
            mostrarPagina();
        }
    });

    // PÁGINA ANTERIOR
    anterior.addEventListener("click", () => {
        if (paginaActual > 0) {
            paginaActual--;
            mostrarPagina();
        }
    });

    // VOLVER A LA PORTADA
    volverInicio.addEventListener("click", () => {
        contenido.classList.add("oculto");
        portada.classList.remove("oculto");

        paginaActual = 0;
        mostrarPagina();

        abrirRegalo.disabled = false;

        if (dialogo) {
            dialogo.textContent = "¡Te preparé un regalito! ♡";
        }

        if (chibi) {
            chibi.style.animationDuration = "";
        }

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

    // ACTIVAR Y DESACTIVAR MÚSICA
    botonMusica.addEventListener("click", async () => {
        try {
            if (musica.paused) {
                await musica.play();
                musicaActiva = true;
                botonMusica.textContent = "♫ Pausar música";
            } else {
                musica.pause();
                musicaActiva = false;
                botonMusica.textContent = "♫ Activar música";
            }
        } catch (error) {
            console.error("No se pudo reproducir la música:", error);
            botonMusica.textContent = "No se pudo reproducir ♡";
        }
    });

    // SINCRONIZAR EL BOTÓN CON EL AUDIO
    musica.addEventListener("play", () => {
        musicaActiva = true;
        botonMusica.textContent = "♫ Pausar música";
    });

    musica.addEventListener("pause", () => {
        musicaActiva = false;
        botonMusica.textContent = "♫ Activar música";
    });

    musica.addEventListener("error", () => {
        console.error("No se encontró musica/musica.mp3");
        botonMusica.textContent = "Música no disponible ♡";
    });

    // NAVEGACIÓN CON FLECHAS DEL TECLADO
    document.addEventListener("keydown", (evento) => {
        if (contenido.classList.contains("oculto")) return;

        if (evento.key === "ArrowRight") {
            if (paginaActual < spreads.length - 1) {
                paginaActual++;
                mostrarPagina();
            }
        }

        if (evento.key === "ArrowLeft") {
            if (paginaActual > 0) {
                paginaActual--;
                mostrarPagina();
            }
        }
    });

    // DESLIZAR PARA CAMBIAR DE PÁGINA EN CELULARES
    let inicioX = 0;
    let inicioY = 0;

    const libro = document.getElementById("libro");

    if (libro) {
        libro.addEventListener("touchstart", (evento) => {
            inicioX = evento.changedTouches[0].screenX;
            inicioY = evento.changedTouches[0].screenY;
        }, { passive: true });

        libro.addEventListener("touchend", (evento) => {
            const finalX = evento.changedTouches[0].screenX;
            const finalY = evento.changedTouches[0].screenY;

            const diferenciaX = finalX - inicioX;
            const diferenciaY = finalY - inicioY;

            if (Math.abs(diferenciaX) > 50 &&
                Math.abs(diferenciaX) > Math.abs(diferenciaY)) {

                if (diferenciaX < 0 && paginaActual < spreads.length - 1) {
                    paginaActual++;
                    mostrarPagina();
                }

                if (diferenciaX > 0 && paginaActual > 0) {
                    paginaActual--;
                    mostrarPagina();
                }
            }
        }, { passive: true });
    }

    // ESTADO INICIAL
    portada.classList.remove("oculto");
    contenido.classList.add("oculto");

    paginaActual = 0;
    mostrarPagina();

    botonMusica.textContent = "♫ Activar música";

    console.log("Página romántica cargada correctamente ♡");
});
