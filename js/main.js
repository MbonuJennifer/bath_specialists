/**
 * Bath Specialists Landing Page - Main JavaScript
 * Minimal JS for fast loading and optimal performance
 */

(function() {
    'use strict';

    // ============================================
    // NAVBAR SCROLL EFFECT
    // ============================================
    
    const navbar = document.getElementById('mainNav');
    
    function handleNavbarScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
    
    // Throttled scroll handler for performance
    let scrollTimeout;
    window.addEventListener('scroll', function() {
        if (scrollTimeout) {
            window.cancelAnimationFrame(scrollTimeout);
        }
        scrollTimeout = window.requestAnimationFrame(handleNavbarScroll);
    }, { passive: true });

    // ============================================
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // ============================================
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            // Skip if it's just "#"
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                e.preventDefault();
                
                // Close mobile menu if open
                const navbarCollapse = document.getElementById('navbarNav');
                if (navbarCollapse.classList.contains('show')) {
                    const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
                    if (bsCollapse) {
                        bsCollapse.hide();
                    }
                }
                
                // Calculate offset for fixed navbar
                const navbarHeight = navbar.offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navbarHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ============================================
    // SCROLL ANIMATIONS (INTERSECTION OBSERVER)
    // ============================================
    
    const animateElements = document.querySelectorAll(
        '.section-header, .benefit-card, .review-card, .process-step, .problem-item, .trust-item, .offer-benefit'
    );
    
    if ('IntersectionObserver' in window) {
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.1
        };
        
        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    // Add stagger delay based on element index
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, index * 100);
                    
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);
        
        animateElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        });
    } else {
        // Fallback for browsers without IntersectionObserver
        animateElements.forEach(el => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        });
    }

    // ============================================
    // FORM VALIDATION & HANDLING
    // ============================================
    
    const quoteForm = document.getElementById('quoteForm');
    
    if (quoteForm) {
        quoteForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form fields
            const name = document.getElementById('name');
            const phone = document.getElementById('phone');
            const email = document.getElementById('email');
            const zipcode = document.getElementById('zipcode');
            
            let isValid = true;
            
            // Reset previous error states
            [name, phone, email, zipcode].forEach(field => {
                field.classList.remove('is-invalid');
            });
            
            // Validate name
            if (!name.value.trim() || name.value.trim().length < 2) {
                name.classList.add('is-invalid');
                isValid = false;
            }
            
            // Validate phone (US format)
            const phoneRegex = /^[\d\s\-\(\)\+\.]{10,}$/;
            if (!phoneRegex.test(phone.value.replace(/\s/g, ''))) {
                phone.classList.add('is-invalid');
                isValid = false;
            }
            
            // Validate email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email.value)) {
                email.classList.add('is-invalid');
                isValid = false;
            }
            
            // Validate zipcode (US format)
            const zipRegex = /^\d{5}(-\d{4})?$/;
            if (!zipRegex.test(zipcode.value)) {
                zipcode.classList.add('is-invalid');
                isValid = false;
            }
            
            if (isValid) {
                // Show success message
                showFormMessage('Thank you! We will contact you shortly to schedule your free consultation.', 'success');
                
                // Reset form
                quoteForm.reset();
                
                // Here you would typically send the data to your server
                // Example: sendFormData(new FormData(quoteForm));
            } else {
                showFormMessage('Please correct the errors above and try again.', 'error');
            }
        });
        
        // Real-time validation on input
        ['name', 'phone', 'email', 'zipcode'].forEach(fieldId => {
            const field = document.getElementById(fieldId);
            if (field) {
                field.addEventListener('input', function() {
                    this.classList.remove('is-invalid');
                });
            }
        });
    }
    
    // Form message helper
    function showFormMessage(message, type) {
        // Remove existing messages
        const existingMessage = document.querySelector('.form-message');
        if (existingMessage) {
            existingMessage.remove();
        }
        
        // Create message element
        const messageEl = document.createElement('div');
        messageEl.className = `form-message alert alert-${type === 'success' ? 'success' : 'danger'} mt-3`;
        messageEl.textContent = message;
        
        // Insert after form
        quoteForm.appendChild(messageEl);
        
        // Auto-remove after 5 seconds
        setTimeout(() => {
            messageEl.remove();
        }, 5000);
    }

    // ============================================
    // PHONE NUMBER FORMATTING
    // ============================================
    
    const phoneInput = document.getElementById('phone');
    
    if (phoneInput) {
        phoneInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            
            if (value.length >= 6) {
                value = `(${value.slice(0, 3)}) ${value.slice(3, 6)}-${value.slice(6, 10)}`;
            } else if (value.length >= 3) {
                value = `(${value.slice(0, 3)}) ${value.slice(3)}`;
            }
            
            e.target.value = value;
        });
    }

    // ============================================
    // CAROUSEL AUTO-PLAY ENHANCEMENT
    // ============================================
    
    const transformationsCarousel = document.getElementById('transformationsCarousel');
    
    if (transformationsCarousel && typeof bootstrap !== 'undefined') {
        const carousel = new bootstrap.Carousel(transformationsCarousel, {
            interval: 5000,
            wrap: true,
            touch: true
        });
        
        // Pause on hover
        transformationsCarousel.addEventListener('mouseenter', () => {
            carousel.pause();
        });
        
        transformationsCarousel.addEventListener('mouseleave', () => {
            carousel.cycle();
        });
    }

    // ============================================
    // LAZY LOADING IMAGES
    // ============================================
    
    if ('IntersectionObserver' in window) {
        const lazyImages = document.querySelectorAll('img[loading="lazy"]');
        
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.removeAttribute('loading');
                    observer.unobserve(img);
                }
            });
        });
        
        lazyImages.forEach(img => imageObserver.observe(img));
    }

    // ============================================
    // PERFORMANCE: PRELOAD CRITICAL RESOURCES
    // ============================================
    
    function preloadCriticalResources() {
        const criticalImages = [
            'images/hero-shower.jpg'
        ];
        
        criticalImages.forEach(src => {
            const link = document.createElement('link');
            link.rel = 'preload';
            link.as = 'image';
            link.href = src;
            document.head.appendChild(link);
        });
    }
    
    // Preload after initial page load
    if (document.readyState === 'complete') {
        preloadCriticalResources();
    } else {
        window.addEventListener('load', preloadCriticalResources);
    }

    // ============================================
    // ANALYTICS TRACKING (META/GOOGLE ADS)
    // ============================================
    
    // Track form submissions
    if (quoteForm) {
        quoteForm.addEventListener('submit', function() {
            // Google Ads conversion tracking
            if (typeof gtag !== 'undefined') {
                gtag('event', 'conversion', {
                    'send_to': 'AW-XXXXXXXXXX/XXXXXXXXXX',
                    'value': 1.0,
                    'currency': 'USD'
                });
            }
            
            // Meta Pixel tracking
            if (typeof fbq !== 'undefined') {
                fbq('track', 'Lead');
            }
        });
    }
    
    // Track phone number clicks
    document.querySelectorAll('a[href^="tel:"]').forEach(telLink => {
        telLink.addEventListener('click', function() {
            if (typeof gtag !== 'undefined') {
                gtag('event', 'phone_click', {
                    'event_category': 'engagement',
                    'event_label': this.href
                });
            }
            
            if (typeof fbq !== 'undefined') {
                fbq('track', 'Contact');
            }
        });
    });

    // ============================================
    // UTILITY FUNCTIONS
    // ============================================
    
    // Debounce function for performance
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
    
    // Throttle function for performance
    function throttle(func, limit) {
        let inThrottle;
        return function(...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }

    // ============================================
    // CONSOLE WELCOME MESSAGE
    // ============================================
    
    console.log('%c🏠 Bath Specialists', 'font-size: 24px; font-weight: bold; color: #1a3a2f;');
    console.log('%cTransform your bathroom in just 2 days!', 'font-size: 14px; color: #e07a3d;');
    console.log('%cCall us: (850) 222-3333', 'font-size: 12px; color: #6b7280;');

})();
