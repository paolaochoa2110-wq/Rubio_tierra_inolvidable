document.addEventListener("DOMContentLoaded", function() {
    let indexActual = 0;
    const track = document.getElementById('trackAyer');
    if (!track) return;

    const slides = track.querySelectorAll('.item-ayer');
    const contenedorPuntos = track.closest('.carrusel-ayer-container').querySelector('.puntos-ayer');
    const totalSlides = slides.length;

    if (totalSlides === 0) return;

    // Asigna el ancho exacto del track y de cada imagen de forma dinámica
    track.style.width = `${totalSlides * 100}%`;
    slides.forEach(slide => {
        slide.style.width = `${100 / totalSlides}%`;
    });

    // Generar los puntos indicadores automáticamente
    if (contenedorPuntos) {
        contenedorPuntos.innerHTML = '';
        slides.forEach((_, i) => {
            const span = document.createElement('span');
            span.classList.add('punto');
            if (i === 0) span.classList.add('activo');
            span.addEventListener('click', () => {
                indexActual = i;
                actualizarCarrusel();
            });
            contenedorPuntos.appendChild(span);
        });
    }

    const puntos = contenedorPuntos ? contenedorPuntos.querySelectorAll('.punto') : [];

    function actualizarCarrusel() {
        if (indexActual >= totalSlides) {
            indexActual = 0;
        } else if (indexActual < 0) {
            indexActual = totalSlides - 1;
        }

        // Mueve el carrusel de forma proporcional sin espacios negros
        const desplazamiento = indexActual * (100 / totalSlides);
        track.style.transform = `translateX(-${desplazamiento}%)`;
        
        if (puntos.length > 0) {
            puntos.forEach((p, i) => {
                p.classList.toggle('activo', i === indexActual);
            });
        }
    }

    function siguienteSlide() {
        indexActual++;
        if (indexActual >= totalSlides) {
            indexActual = 0; // Vuelve al inicio limpio al llegar al final
        }
        actualizarCarrusel();
    }

    window.irASlideAyer = function(n) {
        if (n >= 0 && n < totalSlides) {
            indexActual = n;
            actualizarCarrusel();
        }
    };

    // Avanza solo cada 3 segundos en bucle infinito
    setInterval(siguienteSlide, 3000);
});