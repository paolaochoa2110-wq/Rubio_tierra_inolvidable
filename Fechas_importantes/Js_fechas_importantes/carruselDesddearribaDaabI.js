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
const xPos = reverseOffset * 350; // <--- Aumenta este valor (antes era 280) para separarlas horizontalmente
const yPos = reverseOffset * 40;  // <--- Reduce la inclinación vertical si deseas que estén más alineadas

        // Profundidad en Z y escala corregidas para evitar saltos bruscos
        const scale = 0.45 + (reverseOffset + Math.floor(totalItems / 2)) * 0.12;
        const zPos = reverseOffset * 100; 

        // Rango de opacidad amplio para que no desaparezcan de golpe ni se traben
        let opacity = 1;
        if (reverseOffset < -4 || reverseOffset > 4) {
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
