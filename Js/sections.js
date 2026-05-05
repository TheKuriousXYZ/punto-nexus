document.addEventListener('DOMContentLoaded', function() {
    const sections = document.querySelectorAll('.content-section');
    
    sections.forEach(section => {
        const header = section.querySelector('.section-header');
        
        header.addEventListener('click', function() {
            // Cerrar otras secciones en la misma categoría
            const parentContainer = section.closest('.main-content');
            const siblingSections = parentContainer.querySelectorAll('.content-section');
            
            siblingSections.forEach(s => {
                if (s !== section) {
                    s.classList.remove('active');
                }
            });
            
            section.classList.toggle('active');
        });
    });
});
