// ========== GLOBAL PRODUCTS DATABASE ==========
// Products are now defined in data.js file - imported via script tag
// const products array is available from data.js

// For backward compatibility, create reference to productData
const products = typeof productData !== 'undefined' ? productData : [];

// ========== THEME TOGGLE FUNCTIONALITY ==========
const ThemeManager = {
    init() {
        this.loadTheme();
        this.setupEventListeners();
    },
    
    loadTheme() {
        const savedTheme = localStorage.getItem('theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
        // keep body class in sync for styles.css dark-mode rules
        if (savedTheme === 'dark') {
            document.body.classList.add('dark-mode');
        } else {
            document.body.classList.remove('dark-mode');
        }
        this.updateThemeIcon(savedTheme);
    },
    
    setupEventListeners() {
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => this.toggleTheme());
        }
    },
    
    toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        // sync body class for overall styling
        if (newTheme === 'dark') {
            document.body.classList.add('dark-mode');
        } else {
            document.body.classList.remove('dark-mode');
        }
        localStorage.setItem('theme', newTheme);
        this.updateThemeIcon(newTheme);
    },
    
    updateThemeIcon(theme) {
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            // Toggle dark class on the toggle button (CSS expects `.theme-toggle.dark`)
            if (theme === 'dark') {
                themeToggle.classList.add('dark');
            } else {
                themeToggle.classList.remove('dark');
            }
            // Also toggle the navbar dark-mode class so navbar colors update
            const navbar = document.querySelector('.navbar');
            if (navbar) {
                if (theme === 'dark') {
                    navbar.classList.add('dark-mode');
                } else {
                    navbar.classList.remove('dark-mode');
                }
            }
            // ensure body class follows as well
            if (theme === 'dark') {
                document.body.classList.add('dark-mode');
            } else {
                document.body.classList.remove('dark-mode');
            }
        }
    }
};

// ========== GLOBAL CART OBJECT ==========
const cart = {
    items: [],
    
    addItem(product) {
        const existingItem = this.items.find(item => item.id === product.id);
        
        if (existingItem) {
            existingItem.quantity++;
        } else {
            this.items.push({
                ...product,
                quantity: 1
            });
        }
        
        this.updateCartCount();
        this.saveToLocalStorage();
    },
    
    removeItem(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.updateCartCount();
        this.saveToLocalStorage();
    },
    
    updateQuantity(productId, quantity) {
        if (quantity <= 0) {
            this.removeItem(productId);
            return;
        }
        
        const item = this.items.find(item => item.id === productId);
        if (item) {
            item.quantity = quantity;
            this.updateCartCount();
            this.saveToLocalStorage();
        }
    },
    
    getTotal() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    },
    
    updateCartCount() {
        const cartCount = document.querySelector('.cart-count');
        if (cartCount) {
            const count = this.items.reduce((sum, item) => sum + item.quantity, 0);
            cartCount.textContent = count;
        }
    },
    
    saveToLocalStorage() {
        localStorage.setItem('cart', JSON.stringify(this.items));
    },
    
    loadFromLocalStorage() {
        const saved = localStorage.getItem('cart');
        if (saved) {
            this.items = JSON.parse(saved);
            this.updateCartCount();
        }
    },
    
    clear() {
        this.items = [];
        this.updateCartCount();
        this.saveToLocalStorage();
    }
};

// ========== ADD TO CART FUNCTION ==========
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        cart.addItem(product);
    }
}

// ========== UPDATE CART COUNT FUNCTION ==========
function updateCartCount() {
    cart.updateCartCount();
}

// ========== TOAST NOTIFICATION FUNCTION ==========
function showToast(message, status = 'info') {
    const toast = document.getElementById('toast');
    if (!toast) return;
    
    toast.textContent = message;
    toast.className = 'toast show'; // Reset classes
    toast.classList.add(status); // Add status class (success, error, info)
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// ========== NEWSLETTER FORM HANDLING ==========
document.addEventListener('DOMContentLoaded', () => {
    // Load cart from storage
    cart.loadFromLocalStorage();
    
    // Setup newsletter forms on all pages
    const newsletterForms = document.querySelectorAll('.newsletter-form');
    
    newsletterForms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const emailInput = form.querySelector('input[type="email"]');
            const email = emailInput.value;
            
            if (email) {
                showToast(`✓ Thanks for subscribing! Check your email.`);
                emailInput.value = '';
            }
        });
    });

    // Update active nav link based on current page
    updateActiveNav();

    // Initialize theme manager
    ThemeManager.init();
    // Setup mobile hamburger menu
    setupHamburger();
});

function updateActiveNav() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href').split('/').pop() || 'index.html';
        if (href === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// ========== MOBILE HAMBURGER MENU ==========
function setupHamburger() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (!hamburger || !navMenu) return;

    const toggleMenu = () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        const expanded = hamburger.classList.contains('active');
        hamburger.setAttribute('aria-expanded', expanded);
    };

    hamburger.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleMenu();
    });

    // Close menu when clicking a nav link
    navMenu.addEventListener('click', (e) => {
        const link = e.target.closest('a');
        if (link) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
        }
    });

    // Close menu on outside click
    document.addEventListener('click', (e) => {
        if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
        }
    });

    // Ensure menu resets on resize to desktop
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
        }
    });
}

// ========== PAGE LOAD ANIMATION ==========
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

document.body.style.opacity = '0';

console.log('✓ Global app initialized - Products: ' + products.length);