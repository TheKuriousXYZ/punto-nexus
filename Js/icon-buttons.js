document.addEventListener('DOMContentLoaded', function() {
    const iconButtons = document.querySelectorAll('.button-icon');

    iconButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Verificar si el usuario está autenticado
            const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';

            if (!isAuthenticated) {
                // Si no está autenticado, redirigir a login
                window.location.href = 'login.html';
            }
            // Si está autenticado, aquí irá la lógica futura
        });
    });
});
