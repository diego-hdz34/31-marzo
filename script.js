document.addEventListener("DOMContentLoaded", () => {
    // Referencias a elementos del DOM
    const loginSection = document.getElementById("login-section");
    const loginForm = document.getElementById("login-form");
    const loginInput = document.getElementById("album");
    const mainContentWrapper = document.getElementById("main-content-wrapper");
    const giftBox = document.getElementById("gift-box");

    // Respuestas correctas (en minúsculas para facilitar la validación)
    const validAlbums = [
        "1989", "1989 (taylor's version)", "1989 taylors version",
        "reputation", "folklore", "evermore", "midnights",
        "red", "red (taylor's version)", "red taylors version",
        "speak now", "speak now (taylor's version)", "speak now taylors version",
        "fearless", "fearless (taylor's version)", "fearless taylors version",
        "taylor swift", "debut",
        "the tortured poets department", "ttpd"
    ];

    // Lógica básica del formulario Login
    if (loginForm) {
        loginForm.addEventListener("submit", (e) => {
            e.preventDefault(); // Evita que la página se recargue

            // Pasamos a minúsculas y quitamos espacios en blanco extra al inicio/final
            const albumName = loginInput.value.toLowerCase().trim();

            if (albumName) {
                // Verificar si el álbum es correcto
                if (validAlbums.includes(albumName)) {
                    // Acción correcta: Desaparecer login y mostrar contenido
                    loginSection.classList.add("fade-out");

                    setTimeout(() => {
                        // Ocultamos la sección del DOM después de que termine la animación
                        loginSection.style.display = "none";

                        // Mostramos el contenedor general sin afectar a sus hijos
                        mainContentWrapper.classList.remove("hidden");

                        // Hacemos scroll suave hasta arriba de la página por si acaso
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                    }, 800); // 800ms coincide con la transición CSS

                } else {
                    // Acción incorrecta: Agitamos el input o alertamos
                    loginInput.style.borderColor = "red";
                    loginInput.value = "";
                    loginInput.placeholder = "Álbum incorrecto, intenta de nuevo";

                    // Efecto de vibración simple (agitar)
                    loginInput.style.transform = "translateX(-10px)";
                    setTimeout(() => loginInput.style.transform = "translateX(10px)", 100);
                    setTimeout(() => loginInput.style.transform = "translateX(-10px)", 200);
                    setTimeout(() => loginInput.style.transform = "translateX(10px)", 300);
                    setTimeout(() => loginInput.style.transform = "translateX(0)", 400);

                    setTimeout(() => {
                        loginInput.style.borderColor = "#b3c6e6";
                        loginInput.placeholder = "";
                    }, 2000);
                }
            }
        });
    }

    // Lógica básica para el click en el regalo
    if (giftBox) {
        const closeFlowersBtn = document.getElementById("close-flowers-btn");
        const flowersContainer = document.getElementById("flowers-animation-container");
        const surpriseAudio = document.getElementById("surprise-audio");
        let animationTimeoutId; // Control para poder cancelar la animación retrasada

        giftBox.addEventListener("click", () => {
            console.log("Regalo presionado - Iniciando magia");

            // 1. Difuminar y ocular el contenido de fondo (cumpleaños)
            mainContentWrapper.style.transition = "filter 1.5s ease, opacity 1.5s ease";
            mainContentWrapper.style.filter = "blur(10px) brightness(0.3)";
            mainContentWrapper.style.opacity = "0";

            // Aseguramos que el main content desaparezca del flujo visual a los pocos segundos
            setTimeout(() => {
                mainContentWrapper.style.display = "none";
            }, 1500);

            // 2. Mostrar contenedor de las flores y reiniciar animaciones
            flowersContainer.classList.add("show-flowers");
            flowersContainer.classList.add("not-loaded"); // Fuerza el estado de pausa inicial

            // 3. Iniciar la animación removiendo "not-loaded" tras un pequeño delay
            animationTimeoutId = setTimeout(() => {
                flowersContainer.classList.remove("not-loaded");
            }, 1000);

            // 4. Reproducir música desde el 2:07 (127 segundos)
            if (surpriseAudio) {
                surpriseAudio.currentTime = 128;
                surpriseAudio.play().catch(e => console.log("La reproducción automática falló", e));
            }

            // Escondemos temporalmente la barra de desplazamiento
            document.body.style.overflow = "hidden";
            window.scrollTo({ top: 0, behavior: 'smooth' }); // Volvemos arriba para ver bien las flores
        });

        // 4. Lógica para el botón de cerrar la animación 
        if (closeFlowersBtn) {
            closeFlowersBtn.addEventListener("click", () => {
                // Cancelar cualquier animación pendiente que no haya salido
                clearTimeout(animationTimeoutId);

                // Detener música y retrasarla al origen
                if (surpriseAudio) {
                    surpriseAudio.pause();
                    surpriseAudio.currentTime = 128;
                }

                // Ocultar flores y devolverlas a su estado inicial de "pausa"
                flowersContainer.classList.add("not-loaded");
                flowersContainer.classList.remove("show-flowers");

                // Restablecer estilos forzando un repaint para reiniciar SVG css trick de animacion
                const flowersDiv = flowersContainer.querySelector('.flowers');
                if (flowersDiv) {
                    flowersDiv.style.animation = 'none';
                    flowersDiv.offsetHeight; /* trigger reflow */
                    flowersDiv.style.animation = null;
                }

                // Devolver el contenido principal a la vida restaurando su display original (block)
                mainContentWrapper.style.display = "";

                // Un micro-delay para que el display formatee y la transición funcione
                setTimeout(() => {
                    mainContentWrapper.style.filter = "none";
                    mainContentWrapper.style.opacity = "1";
                    document.body.style.overflow = "auto"; // Restaurar scroll
                }, 50);
            });
        }
    }
});
