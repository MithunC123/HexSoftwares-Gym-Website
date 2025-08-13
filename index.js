// PowerFlex Gym - Complete JavaScript File

// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    initializeWebsite();
    setTimeout(() => {
        initializeEnhancedFeatures();
    }, 500);
});

// Initialize all website functionality
function initializeWebsite() {
    setupSmoothScrolling();
    setupHeaderEffects();
    setupAnimations();
    setupParallaxEffects();
    setupCardInteractions();
    setupPlanSelection();
    setupButtonAnimations();
    setupDynamicGradient();
    addDynamicStyles();
}

// Smooth scrolling for navigation links
function setupSmoothScrolling() {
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
}

// Header background change on scroll
function setupHeaderEffects() {
    window.addEventListener('scroll', throttle(() => {
        const header = document.querySelector('.header');
        if (window.scrollY > 100) {
            header.style.background = 'rgba(0, 0, 0, 0.98)';
            header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.5)';
        } else {
            header.style.background = 'rgba(0, 0, 0, 0.95)';
            header.style.boxShadow = 'none';
        }
    }, 16));
}

// Intersection Observer for fade-in animations
function setupAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });
}

// Parallax effect for hero section
function setupParallaxEffects() {
    window.addEventListener('scroll', throttle(() => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        if (hero && scrolled < hero.offsetHeight) {
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    }, 16));
}

// Add floating animation to facility cards
function setupCardInteractions() {
    document.querySelectorAll('.facility-card').forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
        
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px) rotateX(5deg)';
            card.style.boxShadow = '0 25px 50px rgba(255, 107, 107, 0.3)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) rotateX(0)';
            card.style.boxShadow = '0 20px 40px rgba(255, 107, 107, 0.2)';
        });
    });

    // Service item hover effects
    document.querySelectorAll('.service-item').forEach(item => {
        item.addEventListener('mouseenter', () => {
            item.style.transform = 'scale(1.05) rotateY(5deg)';
            item.style.background = 'rgba(255, 255, 255, 0.12)';
        });
        
        item.addEventListener('mouseleave', () => {
            item.style.transform = 'scale(1) rotateY(0)';
            item.style.background = 'rgba(255, 255, 255, 0.05)';
        });
    });
}

// Plan card selection effect
function setupPlanSelection() {
    document.querySelectorAll('.plan-card').forEach(card => {
        card.addEventListener('click', (event) => {
            // Remove selected class from all cards
            document.querySelectorAll('.plan-card').forEach(c => c.classList.remove('selected'));
            // Add selected class to clicked card
            card.classList.add('selected');
            
            // Add ripple effect
            createRippleEffect(card, event);
            
            // Add success feedback
            showSelectionFeedback(card);
        });
    });
}

// Create ripple effect on click
function createRippleEffect(element, event) {
    const ripple = document.createElement('div');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        background: radial-gradient(circle, rgba(255, 217, 61, 0.3) 0%, transparent 70%);
        border-radius: 50%;
        transform: scale(0);
        animation: ripple 0.6s ease-out;
        pointer-events: none;
        z-index: 1;
    `;
    
    element.style.position = 'relative';
    element.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// Show selection feedback
function showSelectionFeedback(card) {
    const feedback = document.createElement('div');
    feedback.textContent = 'Plan Selected!';
    feedback.style.cssText = `
        position: absolute;
        top: -30px;
        left: 50%;
        transform: translateX(-50%);
        background: linear-gradient(135deg, #ff6b6b, #ffd93d);
        color: #000;
        padding: 0.5rem 1rem;
        border-radius: 20px;
        font-size: 0.8rem;
        font-weight: bold;
        opacity: 0;
        animation: feedbackSlide 2s ease-out forwards;
        z-index: 10;
    `;
    
    card.style.position = 'relative';
    card.appendChild(feedback);
    
    setTimeout(() => {
        feedback.remove();
    }, 2000);
}

// Add pulse animation to CTA buttons
function setupButtonAnimations() {
    document.querySelectorAll('.cta-btn').forEach(btn => {
        btn.addEventListener('mouseenter', () => {
            btn.style.animation = 'pulse 0.6s infinite';
            btn.style.boxShadow = '0 20px 50px rgba(255, 107, 107, 0.4)';
        });
        
        btn.addEventListener('mouseleave', () => {
            btn.style.animation = 'none';
            btn.style.boxShadow = '0 10px 30px rgba(255, 107, 107, 0.3)';
        });
        
        // Add click animation
        btn.addEventListener('click', () => {
            btn.style.transform = 'scale(0.95)';
            setTimeout(() => {
                btn.style.transform = '';
            }, 150);
        });
    });
}

// Dynamic gradient animation for hero section
function setupDynamicGradient() {
    let gradientAngle = 0;
    const hero = document.querySelector('.hero');
    
    if (hero) {
        const gradientInterval = setInterval(() => {
            gradientAngle += 0.5;
            hero.style.background = `
                linear-gradient(${gradientAngle}deg, rgba(255, 107, 107, 0.8), rgba(255, 217, 61, 0.8)),
                url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080"><rect width="1920" height="1080" fill="%23111"/><circle cx="400" cy="300" r="200" fill="%23222" opacity="0.3"/><circle cx="1200" cy="700" r="150" fill="%23333" opacity="0.2"/></svg>')
            `;
            hero.style.backgroundSize = 'cover';
            hero.style.backgroundPosition = 'center';
        }, 100);
        
        // Stop animation when hero is not visible
        const heroObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) {
                    clearInterval(gradientInterval);
                }
            });
        });
        
        heroObserver.observe(hero);
    }
}

// Add CSS animation styles programmatically
function addDynamicStyles() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(2);
                opacity: 0;
            }
        }
        
        @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
        }
        
        @keyframes feedbackSlide {
            0% {
                opacity: 0;
                transform: translateX(-50%) translateY(10px);
            }
            20% {
                opacity: 1;
                transform: translateX(-50%) translateY(0);
            }
            80% {
                opacity: 1;
                transform: translateX(-50%) translateY(0);
            }
            100% {
                opacity: 0;
                transform: translateX(-50%) translateY(-10px);
            }
        }
        
        .facility-card:nth-child(odd) {
            animation: float 6s ease-in-out infinite;
        }
        
        .facility-card:nth-child(even) {
            animation: float 6s ease-in-out infinite reverse;
        }
        
        @media (max-width: 768px) {
            .nav-container .mobile-menu-btn {
                display: block !important;
            }
            
            .nav-links {
                position: absolute;
                top: 100%;
                left: 0;
                width: 100%;
                background: rgba(0, 0, 0, 0.95);
                backdrop-filter: blur(20px);
                flex-direction: column;
                padding: 2rem;
                transform: translateY(-100%);
                opacity: 0;
                transition: all 0.3s ease;
                pointer-events: none;
                border-top: 1px solid rgba(255, 255, 255, 0.1);
            }
            
            .nav-links.mobile-active {
                display: flex !important;
                transform: translateY(0);
                opacity: 1;
                pointer-events: auto;
            }
            
            .nav-links li {
                margin: 0.5rem 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// Performance optimization: Throttle scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Add loading animations
function addLoadingAnimations() {
    // Animate facility cards on load
    const facilityCards = document.querySelectorAll('.facility-card');
    facilityCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px)';
        card.style.transition = 'all 0.6s ease';
        
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100 + 500);
    });
    
    // Animate service items
    const serviceItems = document.querySelectorAll('.service-item');
    serviceItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'scale(0.8)';
        item.style.transition = 'all 0.6s ease';
        
        setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
        }, index * 80 + 800);
    });
}

// Enhanced scroll to top functionality
function addScrollToTop() {
    const scrollBtn = document.createElement('button');
    scrollBtn.innerHTML = '↑';
    scrollBtn.className = 'scroll-to-top';
    scrollBtn.setAttribute('aria-label', 'Scroll to top');
    scrollBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: linear-gradient(135deg, #ff6b6b, #ffd93d);
        border: none;
        color: #000;
        font-size: 1.5rem;
        font-weight: bold;
        cursor: pointer;
        opacity: 0;
        transform: translateY(100px);
        transition: all 0.3s ease;
        z-index: 999;
        box-shadow: 0 10px 30px rgba(255, 107, 107, 0.3);
    `;
    
    document.body.appendChild(scrollBtn);
    
    // Show/hide scroll button
    window.addEventListener('scroll', throttle(() => {
        if (window.pageYOffset > 300) {
            scrollBtn.style.opacity = '1';
            scrollBtn.style.transform = 'translateY(0)';
        } else {
            scrollBtn.style.opacity = '0';
            scrollBtn.style.transform = 'translateY(100px)';
        }
    }, 100));
    
    // Scroll to top functionality
    scrollBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Hover effects
    scrollBtn.addEventListener('mouseenter', () => {
        scrollBtn.style.transform = 'translateY(0) scale(1.1)';
        scrollBtn.style.boxShadow = '0 15px 40px rgba(255, 107, 107, 0.4)';
    });
    
    scrollBtn.addEventListener('mouseleave', () => {
        scrollBtn.style.transform = 'translateY(0) scale(1)';
        scrollBtn.style.boxShadow = '0 10px 30px rgba(255, 107, 107, 0.3)';
    });
}

// Add particle effect to hero section
function addParticleEffect() {
    const hero = document.querySelector('.hero');
    const particleContainer = document.createElement('div');
    particleContainer.className = 'particle-container';
    particleContainer.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        overflow: hidden;
        z-index: 1;
    `;
    
    hero.appendChild(particleContainer);
    
    // Create particles
    for (let i = 0; i < 30; i++) {
        createParticle(particleContainer, i);
    }
}

function createParticle(container, index) {
    const particle = document.createElement('div');
    const size = Math.random() * 4 + 2;
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    const duration = Math.random() * 20 + 15;
    const delay = index * 0.1;
    
    particle.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        background: rgba(255, 255, 255, 0.6);
        border-radius: 50%;
        left: ${x}%;
        top: ${y}%;
        animation: float ${duration}s infinite ease-in-out ${delay}s;
        opacity: 0.8;
        box-shadow: 0 0 ${size * 2}px rgba(255, 255, 255, 0.3);
    `;
    
    container.appendChild(particle);
}

// Enhanced mobile menu functionality
function addMobileMenu() {
    const navContainer = document.querySelector('.nav-container');
    const navLinks = document.querySelector('.nav-links');
    
    // Create mobile menu button
    const menuBtn = document.createElement('button');
    menuBtn.innerHTML = '☰';
    menuBtn.className = 'mobile-menu-btn';
    menuBtn.setAttribute('aria-label', 'Toggle mobile menu');
    menuBtn.style.cssText = `
        display: none;
        background: none;
        border: none;
        color: white;
        font-size: 1.5rem;
        cursor: pointer;
        padding: 0.5rem;
        transition: all 0.3s ease;
    `;
    
    navContainer.appendChild(menuBtn);
    
    // Mobile menu functionality
    menuBtn.addEventListener('click', () => {
        const isActive = navLinks.classList.contains('mobile-active');
        navLinks.classList.toggle('mobile-active');
        menuBtn.innerHTML = isActive ? '☰' : '✕';
        menuBtn.style.color = isActive ? 'white' : '#ffd93d';
    });
    
    // Close menu when clicking on links
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('mobile-active');
            menuBtn.innerHTML = '☰';
            menuBtn.style.color = 'white';
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navContainer.contains(e.target) && navLinks.classList.contains('mobile-active')) {
            navLinks.classList.remove('mobile-active');
            menuBtn.innerHTML = '☰';
            menuBtn.style.color = 'white';
        }
    });
}

// Add typing animation to hero text
function addTypingAnimation() {
    const heroTitle = document.querySelector('.hero h1');
    if (heroTitle) {
        const text = heroTitle.textContent;
        heroTitle.textContent = '';
        heroTitle.style.borderRight = '2px solid #ffd93d';
        
        let i = 0;
        const typeWriter = () => {
            if (i < text.length) {
                heroTitle.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            } else {
                setTimeout(() => {
                    heroTitle.style.borderRight = 'none';
                }, 1000);
            }
        };
        
        setTimeout(typeWriter, 1000);
    }
}

// Initialize enhanced features
function initializeEnhancedFeatures() {
    addLoadingAnimations();
    addScrollToTop();
    addParticleEffect();
    addMobileMenu();
    addTypingAnimation();
}

// Add keyboard navigation support
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        // Close mobile menu if open
        const navLinks = document.querySelector('.nav-links');
        const menuBtn = document.querySelector('.mobile-menu-btn');
        if (navLinks && navLinks.classList.contains('mobile-active')) {
            navLinks.classList.remove('mobile-active');
            if (menuBtn) {
                menuBtn.innerHTML = '☰';
                menuBtn.style.color = 'white';
            }
        }
    }
});

// Add focus management for accessibility
document.querySelectorAll('.cta-btn, .nav-links a, .plan-card').forEach(element => {
    element.addEventListener('focus', (e) => {
        e.target.style.outline = '2px solid #ffd93d';
        e.target.style.outlineOffset = '2px';
    });
    
    element.addEventListener('blur', (e) => {
        e.target.style.outline = 'none';
    });
});

// Performance monitoring
function monitorPerformance() {
    if ('performance' in window) {
        window.addEventListener('load', () => {
            const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
            console.log(`PowerFlex Gym website loaded in ${loadTime}ms`);
            
            // Log performance metrics
            if (performance.getEntriesByType) {
                const navigationTiming = performance.getEntriesByType('navigation')[0];
                console.log('Performance Metrics:', {
                    'DNS Lookup': navigationTiming.domainLookupEnd - navigationTiming.domainLookupStart,
                    'TCP Connection': navigationTiming.connectEnd - navigationTiming.connectStart,
                    'Request Time': navigationTiming.responseEnd - navigationTiming.requestStart,
                    'DOM Processing': navigationTiming.domContentLoadedEventEnd - navigationTiming.domContentLoadedEventStart,
                    'Total Load Time': loadTime
                });
            }
        });
    }
}

// Initialize performance monitoring
monitorPerformance();

// Add smooth reveal animations for sections
function addSectionAnimations() {
    const sections = document.querySelectorAll('.section');
    sections.forEach((section, index) => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'all 0.8s ease';
        
        setTimeout(() => {
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        }, index * 200 + 1000);
    });
}

// Add counter animation for stats (if needed)
function animateCounters() {
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const increment = target / 100;
        let current = 0;
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.textContent = Math.ceil(current);
                setTimeout(updateCounter, 20);
            } else {
                counter.textContent = target;
            }
        };
        
        updateCounter();
    });
}

// Error handling for images
function handleImageErrors() {
    document.querySelectorAll('img').forEach(img => {
        img.addEventListener('error', () => {
            img.style.display = 'none';
            console.warn(`Failed to load image: ${img.src}`);
        });
    });
}

// Initialize additional features on load
window.addEventListener('load', () => {
    addSectionAnimations();
    animateCounters();
    handleImageErrors();
});

// Export functions for testing (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initializeWebsite,
        setupSmoothScrolling,
        setupAnimations,
        throttle,
        createRippleEffect
    };
}

// Service Worker registration (for PWA capabilities)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}