// ========== PRODUCTS PAGE FUNCTIONALITY ==========

let currentFilter = 'all';
let currentSort = 'name';
let filteredProducts = [];

function displayProducts() {
    const grid = document.getElementById('productsGrid');
    if (!grid) {
        console.warn('Products grid container not found');
        return;
    }

    // Filter products
    filteredProducts = currentFilter === 'all' 
        ? [...products] 
        : products.filter(p => p.category === currentFilter);

    // Sort products
    filteredProducts.sort((a, b) => {
        switch(currentSort) {
            case 'price-low':
                return a.price - b.price;
            case 'price-high':
                return b.price - a.price;
            case 'name':
            default:
                return a.name.localeCompare(b.name);
        }
    });

    // Generate HTML
    grid.innerHTML = filteredProducts.length > 0 
        ? filteredProducts.map(product => `
            <div class="product-card" data-product-id="${product.id}">
                <div class="product-image">
                    <span>${product.image}</span>
                </div>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-rating">
                    <span class="stars">★★★★★</span>
                    <span class="review-count">(${product.reviews})</span>
                </div>
                <p class="product-price">$${product.price.toFixed(2)}</p>
                <p class="product-desc">${product.description}</p>
                <div class="product-specs">
                    ${product.specs.map(spec => `<span class="spec-tag">${spec}</span>`).join('')}
                </div>
                <button class="btn btn-add-cart" data-product-id="${product.id}">Add to Cart</button>
            </div>
        `).join('')
        : '<p class="no-products">No products found in this category</p>';

    setupProductCardLinks();
    setupAddToCartButtons();
}

function setupProductCardLinks() {
    const cards = document.querySelectorAll('.product-card');
    
    cards.forEach(card => {
        const productId = card.getAttribute('data-product-id');
        const image = card.querySelector('.product-image');
        const name = card.querySelector('.product-name');
        
        if (image && name) {
            // Make product image and name clickable
            image.style.cursor = 'pointer';
            name.style.cursor = 'pointer';
            
            image.addEventListener('click', () => {
                window.location.href = `product-detail.html?id=${productId}`;
            });
            
            name.addEventListener('click', () => {
                window.location.href = `product-detail.html?id=${productId}`;
            });
        }
    });
}

function setupAddToCartButtons() {
    const buttons = document.querySelectorAll('.btn-add-cart');
    
    buttons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const productId = parseInt(btn.getAttribute('data-product-id'));
            
            // Check if product exists
            const product = products.find(p => p.id === productId);
            if (!product) {
                console.warn(`Product with ID ${productId} not found`);
                showToast('✗ Product not found');
                return;
            }
            
            addToCart(productId);
            showToast(`✓ Added ${product.name} to cart!`);
            
            // Button animation
            const originalText = btn.textContent;
            btn.textContent = '✓ Added!';
            btn.style.background = '#4CAF50';
            btn.disabled = true;
            
            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.background = '';
                btn.disabled = false;
            }, 2000);
        });
    });
}

function setupFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    if (filterBtns.length === 0) {
        console.warn('Filter buttons not found');
        return;
    }
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.getAttribute('data-filter');
            displayProducts();
        });
    });
}

function setupSort() {
    const sortSelect = document.getElementById('sort');
    if (!sortSelect) {
        console.warn('Sort select element not found');
        return;
    }
    
    sortSelect.addEventListener('change', (e) => {
        currentSort = e.target.value;
        displayProducts();
    });
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    try {
        // Check if products data exists
        if (!products || products.length === 0) {
            console.warn('Products data not loaded');
        }
        
        setupFilters();
        setupSort();
        displayProducts();
        updateCartCount();
        
        console.log('✓ Products page initialized');
    } catch (error) {
        console.error('Error initializing products page:', error);
        showToast('✗ Error loading products');
    }
});