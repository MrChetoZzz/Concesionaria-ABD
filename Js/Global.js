function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return; // Asegurar que el contenedor exista

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    container.appendChild(toast);

    // Mostrar el toast
    setTimeout(() => toast.classList.add('show'), 10);

    // Desaparecer el toast después de 4 segundos
    setTimeout(() => {
        toast.classList.remove('show');
        // Eliminar del DOM después de la transición
        setTimeout(() => toast.remove(), 300); 
    }, 4000);
}

/**
 * Muestra un modal de confirmación bloqueante.
 * @param {string} message Mensaje de la pregunta.
 * @returns {Promise<boolean>} Resuelve a true (Sí) o false (Cancelar).
 */
function customConfirm(message) {
    return new Promise(resolve => {
        const overlay = document.getElementById('custom-confirm-overlay');
        const msgElement = document.getElementById('confirm-message');
        const buttons = document.getElementById('confirm-buttons').querySelectorAll('button');

        if (!overlay) {
             // Fallback si la estructura HTML no está presente
             resolve(window.confirm(message));
             return;
        }

        msgElement.textContent = message;
        document.body.classList.add('modal-open');
        overlay.classList.add('visible');

        const handleClick = (e) => {
            if (e.target.hasAttribute('data-confirm-response')) {
                const response = e.target.getAttribute('data-confirm-response') === 'true';
                
                // Limpiar Listeners
                buttons.forEach(btn => btn.removeEventListener('click', handleClick));
                
                document.body.classList.remove('modal-open');
                // Ocultar y Resolver
                overlay.classList.remove('visible');
                resolve(response);
            }
        };

        buttons.forEach(btn => btn.addEventListener('click', handleClick));
    });
}



