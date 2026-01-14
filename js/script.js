// ===== TELEMEDICINE PRO - SCRIPT PRINCIPAL =====

document.addEventListener('DOMContentLoaded', function() {
    // Éléments DOM
    const roleToggle = document.getElementById('roleToggle');
    const doctorLabel = document.getElementById('doctorLabel');
    const patientLabel = document.getElementById('patientLabel');
    const body = document.body;
    
    // Éléments visuels
    const doctorVisual = document.getElementById('doctorVisual');
    const patientVisual = document.getElementById('patientVisual');
    
    // Éléments de contenu
    const heroTitle = document.getElementById('heroTitle');
    const heroDescription = document.getElementById('heroDescription');
    const ctaButton = document.getElementById('ctaButton');
    const ctaButtonBottom = document.getElementById('ctaButtonBottom');
    const ctaButtonText = document.getElementById('ctaButtonText');
    
    // Sections des fonctionnalités
    const doctorFeatures = document.getElementById('doctorFeatures');
    const patientFeatures = document.getElementById('patientFeatures');
    
    // Titres des sections
    const featuresTitle = document.getElementById('featuresTitle');
    const featuresSubtitle = document.getElementById('featuresSubtitle');
    const aboutTitle = document.getElementById('aboutTitle');
    const aboutDescription = document.getElementById('aboutDescription');
    const ctaTitle = document.getElementById('ctaTitle');
    const ctaDescription = document.getElementById('ctaDescription');

    // Contenu pour les médecins
    const doctorContent = {
        heroTitle: 'Plateforme Médicale <span class="highlight">Professionnelle</span>',
        heroDescription: 'Solution complète de télémédecine pour les professionnels de santé. Consultations sécurisées, gestion des dossiers et suivi patients.',
        featuresTitle: 'Outils Professionnels',
        featuresSubtitle: 'Des fonctionnalités avancées pour optimiser votre pratique médicale',
        aboutTitle: 'Excellence Médicale Numérique',
        aboutDescription: 'Notre plateforme offre aux médecins tous les outils nécessaires pour une pratique moderne et efficace. Gestion complète des patients, consultations vidéo HD et sécurité maximale.',
        ctaTitle: 'Rejoignez les Professionnels',
        ctaDescription: 'Intégrez notre réseau de médecins et révolutionnez votre pratique médicale.',
        ctaButtonText: 'Accéder à l\'Espace Médecin'
    };

    // Contenu pour les patients
    const patientContent = {
        heroTitle: 'Soins de Santé <span class="highlight">Accessibles</span>',
        heroDescription: 'Consultez vos médecins depuis chez vous. Prenez rendez-vous, suivez votre santé et accédez à vos dossiers médicaux en toute simplicité.',
        featuresTitle: 'Services Patients',
        featuresSubtitle: 'Une expérience de soin moderne et personnalisée',
        aboutTitle: 'Votre Santé, Notre Priorité',
        aboutDescription: 'Accédez facilement aux soins de qualité grâce à notre plateforme intuitive. Consultations vidéo, suivi médical personnalisé et accompagnement professionnel.',
        ctaTitle: 'Commencez Votre Suivi',
        ctaDescription: 'Rejoignez des milliers de patients qui font confiance à notre plateforme.',
        ctaButtonText: 'Accéder à l\'Espace Patient'
    };

    // Fonction pour basculer le mode
    function toggleMode(isPatientMode) {
        const content = isPatientMode ? patientContent : doctorContent;
        
        // Animation de sortie
        animateOut(() => {
            // Mettre à jour le contenu
            updateContent(content, isPatientMode);
            
            // Basculer les classes CSS
            body.classList.toggle('patient-mode', isPatientMode);
            
            // Mettre à jour les labels du toggle
            doctorLabel.classList.toggle('active', !isPatientMode);
            patientLabel.classList.toggle('active', isPatientMode);
            
            // Basculer les visuels avec animation 3D
            if (isPatientMode) {
                doctorVisual.classList.remove('active');
                setTimeout(() => {
                    patientVisual.classList.add('active');
                }, 400);
                
                doctorFeatures.classList.add('d-none');
                patientFeatures.classList.remove('d-none');
            } else {
                patientVisual.classList.remove('active');
                setTimeout(() => {
                    doctorVisual.classList.add('active');
                }, 400);
                
                patientFeatures.classList.add('d-none');
                doctorFeatures.classList.remove('d-none');
            }
            
            // Animation d'entrée
            animateIn();
        });
    }

    // Fonction pour mettre à jour le contenu
    function updateContent(content, isPatientMode) {
        heroTitle.innerHTML = content.heroTitle;
        heroDescription.textContent = content.heroDescription;
        featuresTitle.textContent = content.featuresTitle;
        featuresSubtitle.textContent = content.featuresSubtitle;
        aboutTitle.textContent = content.aboutTitle;
        aboutDescription.textContent = content.aboutDescription;
        ctaTitle.textContent = content.ctaTitle;
        ctaDescription.textContent = content.ctaDescription;
        ctaButtonText.textContent = content.ctaButtonText;
    }

    // Animation de sortie
    function animateOut(callback) {
        const elements = [heroTitle, heroDescription, featuresTitle, aboutTitle, ctaTitle];
        
        elements.forEach((el, index) => {
            el.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
            el.style.opacity = '0';
            el.style.transform = 'translateY(-20px)';
        });
        
        setTimeout(callback, 300);
    }

    // Animation d'entrée
    function animateIn() {
        const elements = [heroTitle, heroDescription, featuresTitle, aboutTitle, ctaTitle];
        
        setTimeout(() => {
            elements.forEach((el, index) => {
                setTimeout(() => {
                    el.style.opacity = '1';
                    el.style.transform = 'translateY(0)';
                }, index * 100);
            });
        }, 100);
    }

    // Event listener pour le toggle
    roleToggle.addEventListener('change', function() {
        toggleMode(this.checked);
    });

    // Initialisation
    doctorLabel.classList.add('active');
    doctorVisual.classList.add('active');
    
    // Animation d'entrée initiale
    setTimeout(() => {
        animateIn();
        // Animation des éléments flottants
        animateFloatingElements();
    }, 500);

    // ===== ANIMATION DES ÉLÉMENTS FLOTTANTS =====
    function animateFloatingElements() {
        const floatingIcons = document.querySelectorAll('.floating-icon');
        floatingIcons.forEach((icon, index) => {
            icon.style.animationDelay = `${index * 0.5}s`;
        });
    }

    // ===== ANIMATIONS AU SCROLL =====
    function animateOnScroll() {
        const elements = document.querySelectorAll('.feature-card, .about-content, .about-visual');
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                element.classList.add('animate__animated', 'animate__fadeInUp');
            }
        });
    }

    window.addEventListener('scroll', animateOnScroll);

    // ===== NAVBAR SCROLL EFFECT AMÉLIORÉ =====
    let lastScrollTop = 0;
    const navbar = document.getElementById('mainNavbar');
    const navbarToggler = navbar.querySelector('.modern-toggler');
    
    window.addEventListener('scroll', function() {
        let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Auto-hide navbar on scroll down
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }
        
        // Effet de transparence et style moderne
        if (scrollTop > 50) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }
        
        lastScrollTop = scrollTop;
    });

    // Animation d'apparition du navbar
    navbar.style.animation = 'navbar-slide-down 0.8s ease-out';

    // Amélioration du hamburger toggle
    if (navbarToggler) {
        navbarToggler.addEventListener('click', function() {
            this.classList.toggle('collapsed');
        });
    }

    // ===== SMOOTH SCROLLING POUR LES LIENS =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ===== EFFETS DE HOVER POUR LES CARTES =====
    document.querySelectorAll('.feature-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
            this.style.boxShadow = '0 25px 50px rgba(0, 0, 0, 0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 8px 32px rgba(31, 38, 135, 0.37)';
        });
    });

    // ===== EFFET PARALLAX SUBTIL =====
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const heroBackground = document.querySelector('.hero-background');
        
        if (heroBackground) {
            heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });

    // ===== ANIMATION DES STATISTIQUES =====
    function animateStats() {
        const statNumbers = document.querySelectorAll('.stat-number');
        
        statNumbers.forEach(stat => {
            const finalNumber = stat.textContent;
            const number = parseInt(finalNumber.replace(/[^0-9]/g, ''));
            const suffix = finalNumber.replace(/[0-9]/g, '');
            
            if (number && !stat.animated) {
                stat.animated = true;
                let current = 0;
                const increment = number / 50;
                
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= number) {
                        stat.textContent = finalNumber;
                        clearInterval(timer);
                    } else {
                        stat.textContent = Math.floor(current) + suffix;
                    }
                }, 30);
            }
        });
    }

    // Observer pour les statistiques
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateStats();
            }
        });
    });

    const statsSection = document.querySelector('.about-stats');
    if (statsSection) {
        statsObserver.observe(statsSection);
    }

    // ===== GESTION DES ERREURS DE CONNEXION =====
    ctaButton.addEventListener('click', function(e) {
        // Vérifier si l'URL est accessible (simulation)
        const targetUrl = this.getAttribute('href');
        
        // Animation de chargement
        const originalText = this.innerHTML;
        this.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Connexion...';
        this.style.pointerEvents = 'none';
        
        // Simulation de vérification (remplacer par une vraie vérification si nécessaire)
        setTimeout(() => {
            this.innerHTML = originalText;
            this.style.pointerEvents = 'auto';
            // Permettre la navigation
            window.open(targetUrl, '_blank');
        }, 1500);
        
        e.preventDefault();
    });

    // Même logique pour le bouton CTA du bas
    ctaButtonBottom.addEventListener('click', function(e) {
        const targetUrl = this.getAttribute('href');
        
        const originalText = this.innerHTML;
        this.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Connexion...';
        this.style.pointerEvents = 'none';
        
        setTimeout(() => {
            this.innerHTML = originalText;
            this.style.pointerEvents = 'auto';
            window.open(targetUrl, '_blank');
        }, 1500);
        
        e.preventDefault();
    });

    // ===== ANIMATION D'APPARITION PROGRESSIVE =====
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate__animated', 'animate__fadeInUp');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observer tous les éléments animables
    document.querySelectorAll('.feature-card, .about-content, .cta-section').forEach(el => {
        observer.observe(el);
    });

    console.log('🏥 TéléMédecine Pro - Interface initialisée avec succès!');
});

/**
 * scroll to top
 */
function userScroll() {
  const navbar = document.querySelector('.navbar');
  const toTopBtn = document.querySelector('#to-top');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('navbar-sticky');
      toTopBtn.classList.add('show');
    } else {
      navbar.classList.remove('navbar-sticky');
      toTopBtn.classList.remove('show');
    }
  });
}

function scrollToTop() {
  document.body.scrollTop = 0;
  document.documentElement.scrollTop = 0;
}

document.addEventListener('DOMContentLoaded', userScroll);
document.querySelector('#to-top').addEventListener('click', scrollToTop);
