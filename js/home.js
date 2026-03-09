// ========== HOME PAGE SPECIFIC FUNCTIONALITY ==========

let currentSlide = 0;
const slides = document.querySelectorAll('.carousel-item');
const dots = document.querySelectorAll('.carousel-dots .dot');

function displayFeaturedProducts() {
    const grid = document.getElementById('featuredProductsGrid');
    if (!grid) return;

    // Display first 4 products as featured
    const featured = products.slice(0, 4);
    
    grid.innerHTML = featured.map(product => `
        <div class="product-card" data-product-id="${product.id}">
            <div class="product-image">
                <span>${product.image}</span>
            </div>
            <h3 class="product-name">${product.name}</h3>
            <div class="product-rating">
                <span class="stars">★★★★★</span>
                <span class="review-count">(${product.reviews})</span>
            </div>
            <p class="product-price">$${product.price}</p>
            <p class="product-desc">${product.description}</p>
            <button class="btn btn-add-cart" data-product-id="${product.id}">Add to Cart</button>
        </div>
    `).join('');

    // Setup add to cart buttons
    setupAddToCartButtons();
}

function setupAddToCartButtons() {
    const buttons = document.querySelectorAll('.btn-add-cart');
    
    buttons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const productId = parseInt(btn.getAttribute('data-product-id'));
            
            // Use the global addToCart function which properly handles product lookup
            addToCart(productId);
            
            // Get product for toast message
            const product = products.find(p => p.id === productId);
            if (product) {
                showToast(`✓ Added ${product.name} to cart!`);
                
                // Button animation
                btn.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    btn.style.transform = '';
                }, 100);
            }
        });
    });
}

function initCarousel() {
    if (slides.length === 0) return;

    // Auto-rotate carousel every 5 seconds
    setInterval(() => {
        currentSlide = (currentSlide + 1) % slides.length;
        updateCarousel();
    }, 5000);

    // Click handlers for dots
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentSlide = index;
            updateCarousel();
        });
    });
}

function updateCarousel() {
    // Update active slide
    slides.forEach((slide, index) => {
        slide.classList.toggle('active', index === currentSlide);
    });

    // Update active dot
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentSlide);
    });
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    displayFeaturedProducts();
    initCarousel();
});

console.log('✓ Home page initialized');