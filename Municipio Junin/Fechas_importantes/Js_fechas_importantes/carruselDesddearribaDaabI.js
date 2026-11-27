const track = document.getElementById('carouselTrack');
const items = Array.from(track.getElementsByClassName('carousel-item'));

let currentIndex = 0; 

function updateCarousel() {
    const totalItems = items.length;
    

    items.forEach((item, index) => {
        let offset = (index - currentIndex + totalItems) % totalItems;
        
        if (offset > totalItems / 2) {
            offset -= totalItems;
        }

        const reverseOffset = -offset;

        // --- DISTRIBUCIÓN FLUIDA PARA ANCHO DE PC ---
// --- DISTRIBUCIÓN ADAPTABLE PARA PC Y MÓVIL ---
        const isMobile = window.innerWidth <= 768;
        const multiplier = isMobile ? 180 : 350; // Menor separación en celulares
        const xPos = reverseOffset * (isMobile ? 110 : 350); // Menor separación horizontal en cel
        const yPos = reverseOffset * (isMobile ? 10 : 40);  
        const baseScale = isMobile ? 0.6 : 0.45;
        const scaleStep = isMobile ? 0.15 : 0.12;
        const scale = baseScale + (reverseOffset + Math.floor(totalItems / 2)) * scaleStep;
        const zPos = reverseOffset * 100; 

        // Rango de opacidad amplio para que no desaparezcan de golpe ni se traben
        let opacity = 1;
        if (reverseOffset < -3 || reverseOffset > 3) {
            opacity = 0;
        }

        const zIndex = Math.round(scale * 100);

        // Aplicación del movimiento 3D
        item.style.transform = `translate3d(${xPos}px, ${yPos}px, ${zPos}px) scale(${Math.max(scale, 0.1)})`;
        item.style.zIndex = zIndex;
        item.style.opacity = opacity;
        item.style.display = opacity === 0 ? 'none' : 'block';
    });
}

// --- CARRUSEL AUTOMÁTICO ---
let intervalTime = 1000; // Tiempo equilibrado para que se aprecie bien la transición
let autoPlayInterval;

function startAutoPlay() {
    autoPlayInterval = setInterval(() => {
        currentIndex = (currentIndex + 1) % items.length;
        updateCarousel();
    }, intervalTime);
}

function stopAutoPlay() {
    clearInterval(autoPlayInterval);
}

startAutoPlay();

const container = document.querySelector('.carousel-container');

container.addEventListener('mouseenter', () => {
    stopAutoPlay();
});

container.addEventListener('mouseleave', () => {
    startAutoPlay();
});

// Inicializar
updateCarousel();

// --- SCRIPT PARA EL CARRUSEL EXCLUSIVO DE TELÉFONOS ---
document.addEventListener("DOMContentLoaded", function() {
    const trackMovil = document.getElementById('trackMovil');
    if (!trackMovil) return;

    const slidesMovil = trackMovil.querySelectorAll('.carrusel-item-puro');
    const contenedorPuntos = document.getElementById('puntosMovil');
    let indexMovil = 0;

    // Crear dinámicamente los puntitos indicadores según la cantidad de imágenes
    slidesMovil.forEach((_, i) => {
        const span = document.createElement('span');
        span.classList.add('punto');
        if (i === 0) span.classList.add('activo');
        span.addEventListener('click', () => {
            indexMovil = i;
            actualizarMovil();
        });
        contenedorPuntos.appendChild(span);
    });

    const puntosMovil = contenedorPuntos.querySelectorAll('.punto');

    function actualizarMovil() {
        trackMovil.style.transform = `translateX(-${indexMovil * 100}%)`;
        puntosMovil.forEach((p, i) => {
            p.classList.toggle('activo', i === indexMovil);
        });
    }

    function siguienteMovil() {
        indexMovil = (indexMovil + 1) % slidesMovil.length;
        actualizarMovil();
    }

    // Cambia de foto automáticamente cada 3 segundos en el celular
    setInterval(siguienteMovil, 3000);
});
