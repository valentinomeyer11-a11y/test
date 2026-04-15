// Script básico para el portafolio

// Smooth scrolling para navegación
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Validación simple del formulario de contacto
document.querySelector('form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Mensaje enviado! (Esta es una simulación)');
});