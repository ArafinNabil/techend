// ========== NAVIGATION & SMOOTH SCROLLING ==========
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section');

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Remove active class from all links
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        
        // Smooth scroll to section
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Update active nav link on scroll
window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// ========== PRODUCT FILTERING ==========
const filterBtns = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.product-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Update active button
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const filterValue = btn.getAttribute('data-filter');
        
        // Animate product cards
        productCards.forEach(card => {
            const category = card.getAttribute('data-category');
            
            if (filterValue === 'all' || category === filterValue) {
                card.classList.remove('hidden');
                // Trigger animation
                card.style.animation = 'none';
                setTimeout(() => {
                    card.style.animation = 'fadeInUp 0.6s ease-out';
                }, 10);
            } else {
                card.classList.add('hidden');
            }
        });
    });
});

// ========== ADD TO CART ==========
const cartCountElement = document.querySelector('.cart-count');
let cartCount = 0;

const addToCartBtns = document.querySelectorAll('.btn-add-cart');

addToCartBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        
        const productCard = btn.closest('.product-card');
        const productName = productCard.querySelector('.product-name').textContent;
        const productPrice = productCard.querySelector('.product-price').textContent;
        
        // Increment cart count
        cartCount++;
        cartCountElement.textContent = cartCount;
        
        // Show toast notification
        showToast(`Added ${productName} to cart!`);
        
        // Button animation
        btn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            btn.style.transform = '';
        }, 100);
        
        // Product card animation
        productCard.style.transform = 'scale(0.98)';
        setTimeout(() => {
            productCard.style.transform = '';
        }, 150);
    });
});

// ========== CART ICON INTERACTION ==========
const cartIcon = document.querySelector('.cart-icon');

cartIcon.addEventListener('click', () => {
    showToast(`You have ${cartCount} item${cartCount !== 1 ? 's' : ''} in your cart`);
    cartIcon.style.animation = 'none';
    setTimeout(() => {
        cartIcon.style.animation = 'bounce 0.6s ease-in-out';
    }, 10);
});

cartIcon.addEventListener('mouseenter', () => {
    cartIcon.style.transform = 'scale(1.15)';
});

cartIcon.addEventListener('mouseleave', () => {
    cartIcon.style.transform = 'scale(1)';
});

// ========== TOAST NOTIFICATION ==========
function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    
    // Auto hide after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// ========== BUTTON INTERACTIONS ==========
const primaryBtns = document.querySelectorAll('.btn-primary');

primaryBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        // Ripple effect
        const ripple = document.createElement('span');
        const rect = btn.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        btn.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// ========== SHOP NOW BUTTON ==========
const shopNowBtn = document.querySelector('.hero .btn-primary');

shopNowBtn.addEventListener('click', () => {
    const productsSection = document.getElementById('products');
    productsSection.scrollIntoView({ behavior: 'smooth' });
});

// ========== NEWSLETTER FORM ==========
const newsletterForm = document.querySelector('.newsletter-form');

newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const emailInput = newsletterForm.querySelector('input[type="email"]');
    const email = emailInput.value;
    
    if (email) {
        showToast(`Thanks for subscribing with ${email}!`);
        emailInput.value = '';
        
        // Button animation
        const submitBtn = newsletterForm.querySelector('button');
        submitBtn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            submitBtn.style.transform = '';
        }, 100);
    }
});

// ========== PARALLAX EFFECT ON SCROLL ==========
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    
    // Hero section parallax
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        const heroTop = heroSection.offsetTop;
        const heroHeight = heroSection.offsetHeight;
        const windowHeight = window.innerHeight;
        
        if (scrolled < heroTop + heroHeight) {
            const parallaxAmount = (scrolled - heroTop) * 0.5;
            heroSection.style.transform = `translateY(${parallaxAmount}px)`;
        }
    }
});

// ========== OBSERVE ELEMENTS ON SCROLL ==========
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all product cards and feature cards
document.querySelectorAll('.product-card, .feature-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(el);
});

// ========== HOVER EFFECT ON PRODUCT CARDS ==========
productCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        // Add subtle glow
        card.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.15)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.boxShadow = '';
    });
});

// ========== KEYBOARD NAVIGATION ==========
document.addEventListener('keydown', (e) => {
    // Press 'H' to go to home
    if (e.key === 'h' || e.key === 'H') {
        document.getElementById('home').scrollIntoView({ behavior: 'smooth' });
    }
    
    // Press 'P' to go to products
    if (e.key === 'p' || e.key === 'P') {
        document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
    }
});

// ========== PRELOAD ANIMATION ==========
window.addEventListener('load', () => {
    // Fade in body content
    document.body.style.opacity = '1';
});

// ========== CURSOR FOLLOW EFFECT ON BUTTONS ==========
primaryBtns.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        // Create a subtle glow effect
        btn.style.boxShadow = `0 0 20px rgba(0, 0, 0, 0.15)`;
    });
});

// ========== SCROLL TO TOP BUTTON ==========
const createScrollToTopBtn = () => {
    const scrollToTopBtn = document.createElement('button');
    scrollToTopBtn.innerHTML = '↑';
    scrollToTopBtn.classList.add('scroll-to-top');
    scrollToTopBtn.style.cssText = `
        position: fixed;
        bottom: 100px;
        right: 30px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: #000;
        color: white;
        border: none;
        cursor: pointer;
        font-size: 24px;
        display: none;
        align-items: center;
        justify-content: center;
        z-index: 999;
        transition: all 0.3s ease-out;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
    `;
    
    document.body.appendChild(scrollToTopBtn);
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.style.display = 'flex';
        } else {
            scrollToTopBtn.style.display = 'none';
        }
    });
    
    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    scrollToTopBtn.addEventListener('mouseenter', () => {
        scrollToTopBtn.style.transform = 'scale(1.1)';
        scrollToTopBtn.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.3)';
    });
    
    scrollToTopBtn.addEventListener('mouseleave', () => {
        scrollToTopBtn.style.transform = 'scale(1)';
        scrollToTopBtn.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.2)';
    });
};

createScrollToTopBtn();

// ========== FEATURE CARD ANIMATIONS ==========
const featureCards = document.querySelectorAll('.feature-card');

featureCards.forEach((card, index) => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-15px) rotateX(5deg)';
        card.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.1)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) rotateX(0)';
        card.style.boxShadow = 'none';
    });
});

// ========== SMOOTH PAGE LOAD ==========
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
    
    // Stagger animate all hero elements
    const heroTitle = document.querySelector('.hero-title');
    const heroSubtitle = document.querySelector('.hero-subtitle');
    const heroBtn = document.querySelector('.hero .btn-primary');
    
    if (heroTitle) {
        heroTitle.style.animation = 'fadeInLeft 0.8s ease-out 0.2s both';
    }
    if (heroSubtitle) {
        heroSubtitle.style.animation = 'fadeInLeft 0.8s ease-out 0.4s both';
    }
    if (heroBtn) {
        heroBtn.style.animation = 'fadeInLeft 0.8s ease-out 0.6s both';
    }
});

console.log('🚀 TechEnd website loaded successfully!');

// ========== HAMBURGER MENU ==========
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// ========== DARK MODE THEME TOGGLE ==========
const themeToggle = document.querySelector('.theme-toggle');
const html = document.documentElement;

// Check for saved theme preference or default to light mode
const currentTheme = localStorage.getItem('theme') || 'light';
if (currentTheme === 'dark') {
    html.setAttribute('data-theme', 'dark');
    document.body.classList.add('dark-mode');
    document.querySelector('.navbar').classList.add('dark-mode');
    if (themeToggle) {
        themeToggle.classList.add('dark');
    }
}

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const isDark = html.getAttribute('data-theme') === 'dark';
        
        if (isDark) {
            // Switch to light mode
            html.removeAttribute('data-theme');
            document.body.classList.remove('dark-mode');
            document.querySelector('.navbar').classList.remove('dark-mode');
            themeToggle.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        } else {
            // Switch to dark mode
            html.setAttribute('data-theme', 'dark');
            document.body.classList.add('dark-mode');
            document.querySelector('.navbar').classList.add('dark-mode');
            themeToggle.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        }
    });
}