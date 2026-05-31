document.addEventListener('DOMContentLoaded', () => {
    
    // CONTROLADOR DEL NAV HAMBURGUESA
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const navLinks = document.getElementById('nav-links'); // Apunta a navbar-bottom-pills en mobile

    if (hamburgerBtn && navLinks) {
        hamburgerBtn.addEventListener('click', () => {
            navLinks.classList.toggle('mobile-active');
            
            // Animación de barras
            const bars = hamburgerBtn.querySelectorAll('.bar');
            if(navLinks.classList.contains('mobile-active')) {
                bars[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                bars[1].style.opacity = '0';
                bars[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
            } else {
                bars[0].style.transform = 'none';
                bars[1].style.opacity = '1';
                bars[2].style.transform = 'none';
            }
        });

        // Cierra el panel al hacer click en los enlaces del navbar
        const links = navLinks.querySelectorAll('a');
        links.forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('mobile-active');
                const bars = hamburgerBtn.querySelectorAll('.bar');
                bars[0].style.transform = 'none';
                bars[1].style.opacity = '1';
                bars[2].style.transform = 'none';
            });
        });
    }

 // INTERCEPCIÓN DEL FORMULARIO Y POPUP MODAL (Corregido)
const signupForm = document.getElementById('figma-signup-form');
const modalOverlay = document.getElementById('figma-modal-overlay');
const closeModalBtn = document.getElementById('modal-close-trigger');
const modalTargetName = document.getElementById('modal-target-name');

if (signupForm) {
    signupForm.addEventListener('submit', (event) => {
        event.preventDefault(); // Evita que se recargue la página o se mande abajo del footer

        // Extrae el valor exacto del primer campo (Email) o el del nombre según tu orden
        const userName = document.getElementById('input-nombre').value;
        
        // Renderiza el título exacto con el nombre del usuario
        if (modalTargetName) {
            modalTargetName.textContent = `¡Felicidades ${userName}!`;
        }
        
        // Muestra el popup de forma flexible centrada sobre la pantalla
        if (modalOverlay) {
            modalOverlay.style.display = 'flex';
        }
        
        // Limpia las casillas del formulario
        signupForm.reset();
    });
}

// Lógica para cerrar el popup al presionar la X
if (closeModalBtn && modalOverlay) {
    closeModalBtn.addEventListener('click', () => {
        modalOverlay.style.display = 'none';
    });

    // Cerrar también si hacen click en el fondo oscuro
    modalOverlay.addEventListener('click', (event) => {
        if (event.target === modalOverlay) {
            modalOverlay.style.display = 'none';
        }
    });
}

const cronogramaBtn = document.querySelector('.cronograma-cta-box .btn-square');
const cronogramaOverlay = document.getElementById('cronograma-modal-overlay');
const cronogramaClose = document.getElementById('cronograma-modal-close');

if (cronogramaBtn && cronogramaOverlay) {
    cronogramaBtn.addEventListener('click', () => {
        cronogramaOverlay.style.display = 'flex';
    });
}

if (cronogramaClose && cronogramaOverlay) {
    cronogramaClose.addEventListener('click', () => {
        cronogramaOverlay.style.display = 'none';
    });

    cronogramaOverlay.addEventListener('click', (event) => {
        if (event.target === cronogramaOverlay) {
            cronogramaOverlay.style.display = 'none';
        }
    });
}

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && cronogramaOverlay && cronogramaOverlay.style.display === 'flex') {
        cronogramaOverlay.style.display = 'none';
    }
});
});