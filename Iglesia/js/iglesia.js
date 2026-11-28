document.querySelectorAll('.card-container').forEach(card => {
    card.addEventListener('click', () => {
        const inner = card.querySelector('.card-inner');
        if (!inner) return;
        const isFlipped = inner.style.transform === 'rotateY(180deg)';
        inner.style.transform = isFlipped ? 'rotateY(0deg)' : 'rotateY(180deg)';
    });
});