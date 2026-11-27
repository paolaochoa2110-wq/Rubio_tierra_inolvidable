// Abrir el modal correspondiente
document.querySelectorAll('.btn-leer').forEach(button => {
  button.addEventListener('click', () => {
    const modalId = button.getAttribute('data-modal');
    document.getElementById(modalId).style.display = 'flex';
  });
});

// Cerrar el modal al hacer clic en la "X"
document.querySelectorAll('.close-btn').forEach(button => {
  button.addEventListener('click', () => {
    button.closest('.game-modal').style.display = 'none';
  });
});

// Cerrar también si hacen clic fuera de la cajita (en la pantalla oscura)
window.addEventListener('click', (event) => {
  if (event.target.classList.contains('game-modal')) {
    event.target.style.display = 'none';
  }
});