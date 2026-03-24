// God's Grace Store - Animations and Transitions

class AnimationManager {
    constructor() {
        this.init();
    }

    init() {
        this.setupScrollAnimations();
        this.setupHoverEffects();
        this.setupLoadingAnimations();
        this.setupCounterAnimations();
        this.setupParallaxEffects();
        this.setupMorphingAnimations();
    }

    // Scroll-triggered animations
    setupScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateElement(entry.target);
                }
            });
        }, observerOptions);

        // Observe elements with animation classes
        document.querySelectorAll('.fade-in-up, .fade-in-left, .fade-in-right, .scale-in, .rotate-in').forEach(el => {
            observer.observe(el);
        });
    }

    animateElement(element) {
        const animationClass = element.classList.value.match(/fade-in-\w+|scale-in|rotate-in/);
        if (animationClass) {
            element.style.opacity = '0';
            element.style.transform = this.getInitialTransform(animationClass[0]);
            
            setTimeout(() => {
                element.style.transition = 'all 0.6s ease';
                element.style.opacity = '1';
                element.style.transform = 'translate(0, 0) scale(1) rotate(0deg)';
            }, 100);
        }
    }

    getInitialTransform(animationClass) {
        switch (animationClass) {
            case 'fade-in-up':
                return 'translateY(30px)';
            case 'fade-in-left':
                return 'translateX(-30px)';
            case 'fade-in-right':
                return 'translateX(30px)';
            case 'scale-in':
                return 'scale(0.8)';
            case 'rotate-in':
                return 'rotate(-5deg) scale(0.9)';
            default:
                return 'translateY(20px)';
        }
    }

    // Hover effects
    setupHoverEffects() {
        // Product card hover effects
        document.querySelectorAll('.product-card').forEach(card => {
            card.addEventListener('mouseenter', () => {
                this.animateProductCardHover(card, true);
            });

            card.addEventListener('mouseleave', () => {
                this.animateProductCardHover(card, false);
            });
        });

        // Button hover effects
        document.querySelectorAll('.btn').forEach(button => {
            button.addEventListener('mouseenter', () => {
                this.animateButtonHover(button, true);
            });

            button.addEventListener('mouseleave', () => {
                this.animateButtonHover(button, false);
            });
        });

        // Navigation link hover effects
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('mouseenter', () => {
                this.animateNavHover(link, true);
            });

            link.addEventListener('mouseleave', () => {
                this.animateNavHover(link, false);
            });
        });
    }

    animateProductCardHover(card, isHovering) {
        if (isHovering) {
            card.style.transform = 'translateY(-10px) scale(1.02)';
            card.style.boxShadow = '0 15px 40px rgba(0, 0, 0, 0.15)';
            
            const image = card.querySelector('.product-image');
            if (image) {
                image.style.transform = 'scale(1.1)';
            }
        } else {
            card.style.transform = 'translateY(0) scale(1)';
            card.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
            
            const image = card.querySelector('.product-image');
            if (image) {
                image.style.transform = 'scale(1)';
            }
        }
    }

    animateButtonHover(button, isHovering) {
        if (isHovering) {
            button.style.transform = 'translateY(-2px)';
            button.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.2)';
        } else {
            button.style.transform = 'translateY(0)';
            button.style.boxShadow = 'none';
        }
    }

    animateNavHover(link, isHovering) {
        if (isHovering) {
            link.style.transform = 'translateY(-1px)';
        } else {
            link.style.transform = 'translateY(0)';
        }
    }

    // Loading animations
    setupLoadingAnimations() {
        this.showPageLoader();
        
        // Hide loader when page is fully loaded
        window.addEventListener('load', () => {
            setTimeout(() => {
                this.hidePageLoader();
            }, 500);
        });
    }

    showPageLoader() {
        const loader = document.createElement('div');
        loader.className = 'page-loader';
        loader.innerHTML = `
            <div class="loader-content">
                <div class="spinner"></div>
                <p>Loading God's Grace Store...</p>
            </div>
        `;
        
        // Add loader styles
        loader.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, #2c3e50, #e74c3c);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 9999;
            color: white;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        `;
        
        const loaderContent = loader.querySelector('.loader-content');
        loaderContent.style.cssText = `
            text-align: center;
        `;
        
        const spinner = loader.querySelector('.spinner');
        spinner.style.cssText = `
            border: 3px solid rgba(255, 255, 255, 0.3);
            border-top: 3px solid white;
            border-radius: 50%;
            width: 50px;
            height: 50px;
            animation: spin 1s linear infinite;
            margin: 0 auto 20px;
        `;
        
        document.body.appendChild(loader);
    }

    hidePageLoader() {
        const loader = document.querySelector('.page-loader');
        if (loader) {
            loader.style.opacity = '0';
            loader.style.transition = 'opacity 0.5s ease';
            
            setTimeout(() => {
                loader.remove();
            }, 500);
        }
    }

    // Counter animations
    setupCounterAnimations() {
        const counterElements = document.querySelectorAll('.counter');
        
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateCounter(entry.target);
                    counterObserver.unobserve(entry.target);
                }
            });
        });

        counterElements.forEach(counter => {
            counterObserver.observe(counter);
        });
    }

    animateCounter(element) {
        const target = parseInt(element.dataset.target);
        const duration = parseInt(element.dataset.duration) || 2000;
        const start = 0;
        const increment = target / (duration / 16);
        let current = start;

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                element.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target;
            }
        };

        updateCounter();
    }

    // Parallax effects
    setupParallaxEffects() {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            
            // Parallax for hero section
            const hero = document.querySelector('.hero');
            if (hero) {
                hero.style.transform = `translateY(${scrolled * 0.5}px)`;
            }

            // Parallax for background elements
            document.querySelectorAll('.parallax-element').forEach(element => {
                const speed = element.dataset.speed || 0.5;
                element.style.transform = `translateY(${scrolled * speed}px)`;
            });
        });
    }

    // Morphing animations
    setupMorphingAnimations() {
        // Morphing shapes
        document.querySelectorAll('.morph-shape').forEach(shape => {
            this.animateMorphingShape(shape);
        });
    }

    animateMorphingShape(element) {
        const shapes = [
            'border-radius: 50%',
            'border-radius: 20%',
            'border-radius: 10%',
            'border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%',
            'border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%'
        ];
        
        let currentShape = 0;

        setInterval(() => {
            currentShape = (currentShape + 1) % shapes.length;
            element.style.transition = 'border-radius 2s ease-in-out';
            element.style.cssText += shapes[currentShape];
        }, 3000);
    }

    // Stagger animations for lists
    staggerAnimation(elements, delay = 100) {
        elements.forEach((element, index) => {
            setTimeout(() => {
                element.style.opacity = '0';
                element.style.transform = 'translateY(20px)';
                
                setTimeout(() => {
                    element.style.transition = 'all 0.5s ease';
                    element.style.opacity = '1';
                    element.style.transform = 'translateY(0)';
                }, 50);
            }, index * delay);
        });
    }

    // Text typing animation
    typeText(element, text, speed = 50) {
        let index = 0;
        element.textContent = '';
        
        const type = () => {
            if (index < text.length) {
                element.textContent += text.charAt(index);
                index++;
                setTimeout(type, speed);
            }
        };
        
        type();
    }

    // Bounce animation
    bounceElement(element) {
        element.style.animation = 'bounce 0.6s ease';
        
        setTimeout(() => {
            element.style.animation = '';
        }, 600);
    }

    // Shake animation
    shakeElement(element) {
        element.style.animation = 'shake 0.5s ease';
        
        setTimeout(() => {
            element.style.animation = '';
        }, 500);
    }

    // Pulse animation
    pulseElement(element) {
        element.style.animation = 'pulse 1s ease infinite';
    }

    // Fade in/out animations
    fadeIn(element, duration = 300) {
        element.style.opacity = '0';
        element.style.display = 'block';
        
        setTimeout(() => {
            element.style.transition = `opacity ${duration}ms ease`;
            element.style.opacity = '1';
        }, 10);
    }

    fadeOut(element, duration = 300) {
        element.style.transition = `opacity ${duration}ms ease`;
        element.style.opacity = '0';
        
        setTimeout(() => {
            element.style.display = 'none';
        }, duration);
    }

    // Slide animations
    slideIn(element, direction = 'left', duration = 300) {
        const directions = {
            left: 'translateX(-100%)',
            right: 'translateX(100%)',
            up: 'translateY(-100%)',
            down: 'translateY(100%)'
        };
        
        element.style.transform = directions[direction];
        element.style.opacity = '0';
        element.style.display = 'block';
        
        setTimeout(() => {
            element.style.transition = `all ${duration}ms ease`;
            element.style.transform = 'translate(0, 0)';
            element.style.opacity = '1';
        }, 10);
    }

    slideOut(element, direction = 'left', duration = 300) {
        const directions = {
            left: 'translateX(-100%)',
            right: 'translateX(100%)',
            up: 'translateY(-100%)',
            down: 'translateY(100%)'
        };
        
        element.style.transition = `all ${duration}ms ease`;
        element.style.transform = directions[direction];
        element.style.opacity = '0';
        
        setTimeout(() => {
            element.style.display = 'none';
        }, duration);
    }

    // Custom keyframe animations
    createKeyframes(name, keyframes) {
        const style = document.createElement('style');
        style.textContent = `
            @keyframes ${name} {
                ${keyframes}
            }
        `;
        document.head.appendChild(style);
    }
}

// Add custom animation keyframes
const customAnimations = `
    @keyframes bounce {
        0%, 20%, 50%, 80%, 100% {
            transform: translateY(0);
        }
        40% {
            transform: translateY(-20px);
        }
        60% {
            transform: translateY(-10px);
        }
    }
    
    @keyframes shake {
        0%, 100% {
            transform: translateX(0);
        }
        10%, 30%, 50%, 70%, 90% {
            transform: translateX(-5px);
        }
        20%, 40%, 60%, 80% {
            transform: translateX(5px);
        }
    }
    
    @keyframes pulse {
        0% {
            transform: scale(1);
        }
        50% {
            transform: scale(1.05);
        }
        100% {
            transform: scale(1);
        }
    }
    
    @keyframes spin {
        0% {
            transform: rotate(0deg);
        }
        100% {
            transform: rotate(360deg);
        }
    }
    
    @keyframes float {
        0%, 100% {
            transform: translateY(0px);
        }
        50% {
            transform: translateY(-20px);
        }
    }
    
    @keyframes glow {
        0%, 100% {
            box-shadow: 0 0 5px rgba(243, 156, 18, 0.5);
        }
        50% {
            box-shadow: 0 0 20px rgba(243, 156, 18, 0.8);
        }
    }
`;

// Inject custom animations
const animationStyles = document.createElement('style');
animationStyles.textContent = customAnimations;
document.head.appendChild(animationStyles);

// Initialize animation manager
let animationManager;

document.addEventListener('DOMContentLoaded', () => {
    animationManager = new AnimationManager();
    
    // Make animation manager globally accessible
    window.animationManager = animationManager;
});

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AnimationManager;
}
