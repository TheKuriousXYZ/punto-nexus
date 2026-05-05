document.addEventListener('DOMContentLoaded', function() {
    const profileDropdown = document.querySelector('.profile-dropdown');
    const profileTrigger = document.querySelector('.profile-trigger');
    const menuNotAuth = document.querySelector('.menu-not-auth');
    const menuAuth = document.querySelector('.menu-auth');
    const logoutBtn = document.querySelector('.logout');
    const dropdownItems = document.querySelectorAll('.dropdown-item');

    // Verificar si el usuario está autenticado (usar localStorage)
    const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';

    if (isAuthenticated) {
        menuNotAuth.style.display = 'none';
        menuAuth.style.display = 'block';
    } else {
        menuNotAuth.style.display = 'block';
        menuAuth.style.display = 'none';
    }

    // Abrir/cerrar dropdown al hacer click en el trigger
    profileTrigger.addEventListener('click', function(e) {
        e.stopPropagation();
        profileDropdown.classList.toggle('active');
    });

    // Cerrar dropdown al hacer click en un item
    dropdownItems.forEach(item => {
        item.addEventListener('click', function() {
            if (!item.classList.contains('logout')) {
                profileDropdown.classList.remove('active');
            }
        });
    });

    // Manejar el botón de cerrar sesión
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            localStorage.removeItem('isAuthenticated');
            location.reload();
        });
    }

    // Cerrar dropdown al hacer click fuera
    document.addEventListener('click', function(e) {
        if (!profileDropdown.contains(e.target)) {
            profileDropdown.classList.remove('active');
        }
    });
});
