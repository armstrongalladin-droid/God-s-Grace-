// God's Grace Store - Main JavaScript

// Store Management
class StoreManager {
    constructor() {
        this.cart = [];
        this.products = [];
        this.categories = [];
        this.init();
    }

    init() {
        this.loadProducts();
        this.loadCart();
        this.setupEventListeners();
        this.updateCartCount();
    }

    // Product Management
    loadProducts() {
        // Sample products data
        this.products = [
            {
                id: 1,
                name: "Fresh Vegetables",
                price: 29.99,
                category: "groceries",
                image: "assets/images/products/WhatsApp Image 2026-03-14 at 13.37.18.jpeg",
                description: "Fresh organic vegetables from local farms",
                badge: "new",
                rating: 4.5
            },
            {
                id: 2,
                name: "Premium Coffee",
                price: 19.99,
                category: "beverages",
                image: "assets/images/products/WhatsApp Image 2026-03-14 at 13.36.41.jpeg",
                description: "Premium arabica coffee beans",
                badge: "popular",
                rating: 5
            },
            {
                id: 3,
                name: "Healthy Snacks",
                price: 15.99,
                category: "snacks",
                image: "assets/images/products/WhatsApp Image 2026-03-14 at 13.37.39.jpeg",
                description: "Nutritious snacks for all ages",
                badge: "sale",
                rating: 4
            },
            {
                id: 4,
                name: "Cleaning Supplies",
                price: 24.99,
                category: "household",
                image: "https://via.placeholder.com/300x200/9b59b6/ffffff?text=Cleaning+Supplies",
                description: "Eco-friendly household cleaning products",
                badge: "new",
                rating: 4.5
            },
            {
                id: 5,
                name: "Organic Fruits",
                price: 24.99,
                category: "groceries",
                image: "assets/images/products/WhatsApp Image 2026-03-14 at 13.38.05.jpeg",
                description: "Fresh seasonal organic fruits",
                badge: "popular",
                rating: 4.8
            },
            {
                id: 6,
                name: "Dairy Products",
                price: 19.99,
                category: "groceries",
                image: "assets/images/products/WhatsApp Image 2026-03-14 at 13.37.03.jpeg",
                description: "Fresh milk, cheese, and yogurt",
                badge: "",
                rating: 4.3
            },
            {
                id: 7,
                name: "Fresh Juice",
                price: 12.99,
                category: "beverages",
                image: "assets/images/products/WhatsApp Image 2026-03-14 at 13.36.18.jpeg",
                description: "100% natural fruit juices",
                badge: "new",
                rating: 4.6
            },
            {
                id: 8,
                name: "Mineral Water",
                price: 8.99,
                category: "beverages",
                image: "https://via.placeholder.com/300x200/00bcd4/ffffff?text=Mineral+Water",
                description: "Pure natural mineral water",
                badge: "",
                rating: 4.2
            },
            {
                id: 9,
                name: "Chips & Crackers",
                price: 9.99,
                category: "snacks",
                image: "assets/images/products/WhatsApp Image 2026-03-14 at 13.40.19.jpeg",
                description: "Crunchy and delicious snacks",
                badge: "",
                rating: 4.4
            },
            {
                id: 10,
                name: "Nuts & Dried Fruits",
                price: 11.99,
                category: "snacks",
                image: "https://via.placeholder.com/300x200/795548/ffffff?text=Nuts+%26+Dried+Fruits",
                description: "Premium quality nuts and dried fruits",
                badge: "popular",
                rating: 4.7
            },
            {
                id: 11,
                name: "Paper Products",
                price: 18.99,
                category: "household",
                image: "https://via.placeholder.com/300x200/607d8b/ffffff?text=Paper+Products",
                description: "Tissues, towels, and napkins",
                badge: "",
                rating: 4.1
            },
            {
                id: 12,
                name: "Kitchen Essentials",
                price: 22.99,
                category: "household",
                image: "https://via.placeholder.com/300x200/ff5722/ffffff?text=Kitchen+Essentials",
                description: "Essential kitchen tools and supplies",
                badge: "sale",
                rating: 4.6
            }
        ];

        this.categories = ["all", "groceries", "beverages", "snacks", "household"];
    }

    // Cart Management
    addToCart(productId, quantity = 1) {
        const product = this.products.find(p => p.id === productId);
        if (!product) return;

        const existingItem = this.cart.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.cart.push({
                ...product,
                quantity: quantity
            });
        }

        this.saveCart();
        this.updateCartCount();
        this.showToast(`${product.name} added to cart!`);
    }

    removeFromCart(productId) {
        this.cart = this.cart.filter(item => item.id !== productId);
        this.saveCart();
        this.updateCartCount();
        this.showToast("Item removed from cart");
    }

    updateQuantity(productId, quantity) {
        const item = this.cart.find(item => item.id === productId);
        if (item) {
            item.quantity = Math.max(1, quantity);
            this.saveCart();
            this.updateCartCount();
        }
    }

    getCartTotal() {
        return this.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    getCartCount() {
        return this.cart.reduce((count, item) => count + item.quantity, 0);
    }

    saveCart() {
        localStorage.setItem('cart', JSON.stringify(this.cart));
    }

    loadCart() {
        const savedCart = localStorage.getItem('cart');
        if (savedCart) {
            this.cart = JSON.parse(savedCart);
        }
    }

    updateCartCount() {
        const cartCountElement = document.querySelector('.cart-count');
        if (cartCountElement) {
            cartCountElement.textContent = this.getCartCount();
        }
    }

    // UI Management
    setupEventListeners() {
        // Mobile menu toggle
        const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
        const mobileMenu = document.querySelector('.mobile-menu');
        
        if (mobileMenuToggle && mobileMenu) {
            mobileMenuToggle.addEventListener('click', () => {
                mobileMenu.classList.toggle('active');
            });
        }

        // Cart button
        const cartButton = document.querySelector('.cart-button');
        if (cartButton) {
            cartButton.addEventListener('click', () => {
                this.showCartModal();
            });
        }

        // Search functionality
        const searchInput = document.querySelector('.search-bar input');
        const searchButton = document.querySelector('.search-bar button');
        
        if (searchInput && searchButton) {
            searchButton.addEventListener('click', () => {
                this.performSearch(searchInput.value);
            });
            
            searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.performSearch(searchInput.value);
                }
            });
        }

        // Category filters
        this.setupCategoryFilters();

        // Close modals on outside click
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal')) {
                this.closeModal(e.target);
            }
        });

        // Escape key to close modals
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                const activeModal = document.querySelector('.modal.active');
                if (activeModal) {
                    this.closeModal(activeModal);
                }
            }
        });
    }

    setupCategoryFilters() {
        const categoryPills = document.querySelectorAll('.category-pill');
        categoryPills.forEach(pill => {
            pill.addEventListener('click', () => {
                // Remove active class from all pills
                categoryPills.forEach(p => p.classList.remove('active'));
                // Add active class to clicked pill
                pill.classList.add('active');
                
                // Filter products
                const category = pill.textContent.toLowerCase();
                this.filterProducts(category);
            });
        });
    }

    filterProducts(category) {
        const productCards = document.querySelectorAll('.product-card');
        
        productCards.forEach(card => {
            const productCategory = card.dataset.category;
            
            if (category === 'all' || productCategory === category) {
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1)';
                }, 10);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'scale(0.9)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    }

    performSearch(query) {
        if (!query.trim()) {
            this.showToast('Please enter a search term');
            return;
        }

        const productCards = document.querySelectorAll('.product-card');
        let foundResults = false;

        productCards.forEach(card => {
            const productName = card.querySelector('.product-title').textContent.toLowerCase();
            const productDescription = card.querySelector('.product-description').textContent.toLowerCase();
            const searchTerm = query.toLowerCase();

            if (productName.includes(searchTerm) || productDescription.includes(searchTerm)) {
                card.style.display = 'block';
                foundResults = true;
            } else {
                card.style.display = 'none';
            }
        });

        if (!foundResults) {
            this.showToast('No products found matching your search');
        } else {
            this.showToast(`Found products matching "${query}"`);
        }
    }

    showCartModal() {
        const modalHtml = `
            <div class="modal active" id="cartModal">
                <div class="modal-content">
                    <button class="modal-close" onclick="storeManager.closeModal(this.closest('.modal'))">&times;</button>
                    <h2>Your Shopping Cart</h2>
                    <div id="cartItems">
                        ${this.renderCartItems()}
                    </div>
                    <div class="cart-summary">
                        <h3>Total: $${this.getCartTotal().toFixed(2)}</h3>
                        <button class="btn" onclick="storeManager.checkout()">Proceed to Checkout</button>
                        <button class="btn btn-secondary" onclick="storeManager.clearCart()">Clear Cart</button>
                    </div>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', modalHtml);
    }

    renderCartItems() {
        if (this.cart.length === 0) {
            return '<p>Your cart is empty</p>';
        }

        return this.cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>$${item.price.toFixed(2)} each</p>
                </div>
                <div class="cart-item-quantity">
                    <button onclick="storeManager.updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="storeManager.updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                </div>
                <div class="cart-item-total">
                    <p>$${(item.price * item.quantity).toFixed(2)}</p>
                    <button class="btn btn-secondary" onclick="storeManager.removeFromCart(${item.id})">Remove</button>
                </div>
            </div>
        `).join('');
    }

    closeModal(modal) {
        if (modal) {
            modal.remove();
        }
    }

    clearCart() {
        this.cart = [];
        this.saveCart();
        this.updateCartCount();
        this.renderCartItems();
        this.showToast('Cart cleared');
        
        // Update modal content
        const cartItems = document.getElementById('cartItems');
        if (cartItems) {
            cartItems.innerHTML = '<p>Your cart is empty</p>';
        }
    }

    checkout() {
        if (this.cart.length === 0) {
            this.showToast('Your cart is empty');
            return;
        }

        // Simulate checkout process
        this.showToast('Processing checkout...');
        
        setTimeout(() => {
            this.cart = [];
            this.saveCart();
            this.updateCartCount();
            this.closeModal(document.querySelector('.modal.active'));
            this.showToast('Order placed successfully! Thank you for your purchase.');
        }, 2000);
    }

    // Toast notifications
    showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = 'toast show';
        toast.textContent = message;
        
        if (type === 'error') {
            toast.style.background = '#e74c3c';
        } else if (type === 'warning') {
            toast.style.background = '#f39c12';
        }
        
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => {
                toast.remove();
            }, 300);
        }, 3000);
    }

    // Form validation
    validateForm(formId) {
        const form = document.getElementById(formId);
        if (!form) return false;

        const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');
        let isValid = true;

        inputs.forEach(input => {
            if (!input.value.trim()) {
                this.showFieldError(input, 'This field is required');
                isValid = false;
            } else {
                this.clearFieldError(input);
            }

            // Email validation
            if (input.type === 'email' && input.value) {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(input.value)) {
                    this.showFieldError(input, 'Please enter a valid email address');
                    isValid = false;
                }
            }

            // Phone validation
            if (input.type === 'tel' && input.value) {
                const phoneRegex = /^[\d\s\-\+\(\)]+$/;
                if (!phoneRegex.test(input.value)) {
                    this.showFieldError(input, 'Please enter a valid phone number');
                    isValid = false;
                }
            }
        });

        return isValid;
    }

    showFieldError(input, message) {
        this.clearFieldError(input);
        
        const errorElement = document.createElement('div');
        errorElement.className = 'field-error';
        errorElement.textContent = message;
        errorElement.style.color = '#e74c3c';
        errorElement.style.fontSize = '0.8rem';
        errorElement.style.marginTop = '0.25rem';
        
        input.style.borderColor = '#e74c3c';
        input.parentNode.appendChild(errorElement);
    }

    clearFieldError(input) {
        input.style.borderColor = '';
        const errorElement = input.parentNode.querySelector('.field-error');
        if (errorElement) {
            errorElement.remove();
        }
    }

    // Smooth scrolling
    scrollToElement(elementId) {
        const element = document.getElementById(elementId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    }

    // Lazy loading for images
    setupLazyLoading() {
        const images = document.querySelectorAll('img[data-src]');
        
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    }
}

// Initialize the store when DOM is loaded
let storeManager;

document.addEventListener('DOMContentLoaded', () => {
    storeManager = new StoreManager();
    
    // Setup lazy loading
    storeManager.setupLazyLoading();
    
    // Add smooth scroll behavior to all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            storeManager.scrollToElement(targetId);
        });
    });

    // Header scroll effect
    let lastScroll = 0;
    const header = document.querySelector('header');
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.background = 'var(--bg-white)';
            header.style.backdropFilter = 'none';
        }
        
        lastScroll = currentScroll;
    });
});

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = StoreManager;
}
