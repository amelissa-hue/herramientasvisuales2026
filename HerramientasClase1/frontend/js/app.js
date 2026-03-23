// ===== Variables Globales =====
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLink = document.querySelectorAll('.nav-link');
const contactForm = document.getElementById('contactForm');

// ===== Menú Hamburguesa =====
hamburger.addEventListener('click', mobileMenuToggle);

function mobileMenuToggle() {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
}

// Cerrar menú al hacer click en un link
navLink.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// ===== Cerrar menú al hacer click fuera =====
document.addEventListener('click', (e) => {
    if (!e.target.closest('nav') && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    }
});

// ===== Scroll Reveal (Animación al scroll) =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

// Aplicar observer a elementos con clase reveal
document.querySelectorAll('.about-card, .feature-item, .team-card').forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
});

// ===== Validación de Formulario =====
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Obtener valores
    const name = contactForm.querySelector('input[type="text"]').value.trim();
    const email = contactForm.querySelector('input[type="email"]').value.trim();
    const message = contactForm.querySelector('textarea').value.trim();
    
    // Validación básica
    if (!name || !email || !message) {
        showNotification('Por favor completa todos los campos', 'error');
        return;
    }
    
    // Validar email
    if (!isValidEmail(email)) {
        showNotification('Por favor ingresa un email válido', 'error');
        return;
    }
    
    // Simular envío
    console.log('Formulario válido:', { name, email, message });
    showNotification('¡Mensaje enviado correctamente! Te responderemos pronto.', 'success');
    contactForm.reset();
});

// Función para validar email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// ===== Notificaciones =====
function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 2rem;
        border-radius: 10px;
        color: white;
        font-weight: 500;
        z-index: 10000;
        animation: slideInRight 0.4s ease-out;
        ${type === 'success' ? 'background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);' : 'background: linear-gradient(135deg, #f5576c 0%, #f093fb 100%);'}
    `;
    
    document.body.appendChild(notification);
    
    // Remover notificación después de 3 segundos
    setTimeout(() => {
        notification.style.animation = 'slideInRight 0.4s ease-out reverse';
        setTimeout(() => notification.remove(), 400);
    }, 3000);
}

// ===== Animación de Números (Contadores) =====
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

// ===== Efectos en Scroll =====
let scrollY = 0;
window.addEventListener('scroll', () => {
    scrollY = window.scrollY;
    
    // Efecto parallax en hero
    const hero = document.querySelector('.hero-content');
    if (hero) {
        hero.style.transform = `translateY(${scrollY * 0.5}px)`;
    }
});

// ===== Smooth Scroll para antiguos navegadores =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const element = document.querySelector(href);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});

// ===== Detectar navegador =====
console.log('✨ Página cargada correctamente');
console.log('👋 ¡Bienvenido a StudentsHub!');

// ===== Cargar animaciones al iniciar =====
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
    
    // Animar elementos al cargar
    document.querySelectorAll('.about-card, .feature-item, .team-card').forEach((el, index) => {
        el.style.animation = `slideUp 0.6s ease-out ${index * 0.1}s both`;
    });
});

// ===== Modo oscuro (opcional) =====
const toggleDarkMode = () => {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
};

// Cargar preferencia de modo oscuro
if (localStorage.getItem('darkMode') === 'true') {
    document.body.classList.add('dark-mode');
}

// ===== Lazy Loading de imágenes (tipo de placeholder) =====
const lazyImages = document.querySelectorAll('img[loading="lazy"]');
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('loading');
                observer.unobserve(img);
            }
        });
    });
    
    lazyImages.forEach(img => imageObserver.observe(img));
}
