// scripts/script.js

document.addEventListener('DOMContentLoaded', () => {
    // 1. Gestion du Thème Clair/Sombre (UX)
    const themeToggle = document.getElementById('theme-toggle');

    // Vérifie le thème sauvegardé dans localStorage ou utilise le thème système
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const currentTheme = localStorage.getItem('theme') || (prefersDark ? 'dark' : 'light');

    if (currentTheme === 'dark') {
        document.body.classList.add('dark-mode');
        themeToggle.textContent = '☀️'; 
    } else {
        themeToggle.textContent = '🌙'; 
    }

    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');

        // Met à jour localStorage et l'icône
        if (document.body.classList.contains('dark-mode')) {
            localStorage.setItem('theme', 'dark');
            themeToggle.textContent = '☀️';
        } else {
            localStorage.setItem('theme', 'light');
            themeToggle.textContent = '🌙';
        }
    });


    // 2. Défilement Doux (Smooth Scrolling) pour l'UX
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            // Empêche le saut instantané par défaut
            e.preventDefault();

            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // 3. Effet d'Apparition des Éléments (Intersection Observer - Version Sécurisée)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Déclenche quand 15% de l'élément est visible
    };

    // Cibler tous les éléments avec la classe 'fade-in-element'
    const animatedElements = document.querySelectorAll(
        '.fade-in-element'
    );

    // Nous appliquons l'état initial masqué via JavaScript.
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
    });
    

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Ajoute une classe pour déclencher l'animation CSS
                entry.target.classList.add('fade-in-visible'); 
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animatedElements.forEach(element => {
        observer.observe(element);
    });

    // 4. Animation d'effet de frappe progressive (Typewriter Effect)
    function typeWriterEffect(elementId, text, speed) {
        const element = document.getElementById(elementId);
        let i = 0;

        function typing() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(typing, speed);
            }
        }
        typing();
    }
 
    // Lance l'animation de frappe après un court délai pour la cohérence
    setTimeout(() => {
        // Le texte à animer
        const textToType = "TOUKEM ZANZI yvan klaus."; 
        // Vitesse en millisecondes par lettre (e.g., 100ms)
        const typingSpeed = 100; 

        typeWriterEffect('typewriter-text', textToType, typingSpeed);
    }, 500); // Délai de 0.5s avant de commencer à écrire

    // 5. Gestion du Menu Hamburger (Mobile)
    const menuToggle = document.getElementById('menu-toggle');
    const navItems = document.getElementById('nav-items');
    
    // Pour l'icône Font Awesome
    const menuIcon = menuToggle ? menuToggle.querySelector('i') : null;

    if (menuToggle && navItems && menuIcon) {
        menuToggle.addEventListener('click', () => {
            const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';

            // 1. Toggle la classe pour afficher/cacher le menu
            navItems.classList.toggle('nav-open');
            
            // 2. Met à jour l'attribut ARIA
            menuToggle.setAttribute('aria-expanded', String(!isExpanded));
            
            // 3. Change l'icône (fa-bars <-> fa-xmark)
            if (!isExpanded) {
                menuIcon.classList.remove('fa-bars');
                menuIcon.classList.add('fa-xmark'); // Icône de fermeture (X)
            } else {
                menuIcon.classList.remove('fa-xmark');
                menuIcon.classList.add('fa-bars'); // Icône Hamburger
            }
        });
        
        // Bonus UX: Fermer le menu lors du clic sur un lien (pour la navigation)
        navItems.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                // Ferme le menu
                navItems.classList.remove('nav-open');
                menuToggle.setAttribute('aria-expanded', 'false');
                
                // Rétablit l'icône hamburger
                menuIcon.classList.remove('fa-xmark');
                menuIcon.classList.add('fa-bars');
            });
        });
    }

});