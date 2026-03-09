// ========== PRODUCT DETAIL PAGE LOGIC ==========

// Get product ID from URL parameters
function getProductIdFromURL() {
    const params = new URLSearchParams(window.location.search);
    return params.get('id');
}

// Load and display product details
function loadProductDetails() {
    const productId = getProductIdFromURL();
    
    if (!productId) {
        window.location.href = 'products.html';
        return;
    }

    const product = getProductById(productId);
    
    if (!product) {
        document.body.innerHTML = '<div class="container" style="text-align: center; padding: 60px 20px;"><h1>Product Not Found</h1><p><a href="products.html">Back to Products</a></p></div>';
        return;
    }

    displayProductInfo(product);
    displaySpecifications(product);
    displayRelatedProducts(product);
    setupEventListeners(product);
}

// Display main product information
function displayProductInfo(product) {
    // Update breadcrumb
    document.getElementById('breadcrumbName').textContent = product.name;

    // Update product header
    document.getElementById('productName').textContent = product.name;
    document.getElementById('productImage').textContent = product.image;
    document.getElementById('productPrice').textContent = '$' + product.price.toFixed(2);
    document.getElementById('productDescription').textContent = product.description;

    // Update rating
    const fullStars = Math.floor(product.rating);
    const stars = '★'.repeat(fullStars) + '☆'.repeat(5 - fullStars);
    document.querySelector('.stars').textContent = stars;
    document.getElementById('ratingText').textContent = `(${product.reviews} reviews)`;

    // Update stock status
    const stockStatus = document.getElementById('stockStatus');
    if (product.details.inStock) {
        stockStatus.textContent = 'In Stock';
        stockStatus.classList.remove('out-of-stock');
        stockStatus.classList.add('in-stock');
    } else {
        stockStatus.textContent = 'Out of Stock';
        stockStatus.classList.remove('in-stock');
        stockStatus.classList.add('out-of-stock');
    }

    // Display storage options if available
    if (product.details.storage && product.details.storage.length > 0) {
        document.getElementById('storageSection').style.display = 'block';
        const storageOptions = document.getElementById('storageOptions');
        storageOptions.innerHTML = '';
        product.details.storage.forEach((storage, index) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'option-btn' + (index === 0 ? ' active' : '');
            btn.textContent = storage;
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('#storageOptions .option-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            });
            storageOptions.appendChild(btn);
        });
    }

    // Display color options if available
    if (product.details.colors && product.details.colors.length > 0) {
        document.getElementById('colorSection').style.display = 'block';
        const colorOptions = document.getElementById('colorOptions');
        colorOptions.innerHTML = '';
        product.details.colors.forEach((color, index) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'option-btn' + (index === 0 ? ' active' : '');
            btn.textContent = color;
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('#colorOptions .option-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            });
            colorOptions.appendChild(btn);
        });
    }

    // Display key features
    const keyFeatures = document.getElementById('keyFeatures');
    keyFeatures.innerHTML = '';
    if (product.details.features && product.details.features.length > 0) {
        product.details.features.forEach(feature => {
            const li = document.createElement('li');
            li.textContent = '✓ ' + feature;
            keyFeatures.appendChild(li);
        });
    }

    // Display warranty
    document.getElementById('warrantyText').textContent = product.details.warranty;

    // Update page title
    document.title = product.name + ' - TechEnd';
}

// Display detailed specifications
function displaySpecifications(product) {
    const specsContainer = document.getElementById('specsContainer');
    specsContainer.innerHTML = '';

    const details = product.details;
    const specs = [];

    // Add relevant specifications based on product type
    if (details.displaySize) specs.push({ label: 'Display', value: details.displaySize });
    if (details.processor) specs.push({ label: 'Processor', value: details.processor });
    if (details.camera) specs.push({ label: 'Camera', value: details.camera });
    if (details.type) specs.push({ label: 'Type', value: details.type });
    if (details.audioFeatures) specs.push({ label: 'Audio Features', value: details.audioFeatures });
    if (details.battery) specs.push({ label: 'Battery', value: details.battery });
    if (details.charging) specs.push({ label: 'Charging', value: details.charging });

    specs.forEach(spec => {
        const specItem = document.createElement('div');
        specItem.className = 'spec-item';
        specItem.innerHTML = `
            <h4>${spec.label}</h4>
            <p>${spec.value}</p>
        `;
        specsContainer.appendChild(specItem);
    });
}

// Display related products
function displayRelatedProducts(currentProduct) {
    const relatedGrid = document.getElementById('relatedProductsGrid');
    relatedGrid.innerHTML = '';

    // Get products from same category (excluding current product)
    const relatedProducts = products
        .filter(p => p.category === currentProduct.category && p.id !== currentProduct.id)
        .slice(0, 4);

    if (relatedProducts.length === 0) {
        relatedGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center;">No related products available</p>';
        return;
    }

    relatedProducts.forEach(product => {
        const productCard = createProductCard(product);
        relatedGrid.appendChild(productCard);
    });
}

// Helper function to create product card
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    
    const fullStars = Math.floor(product.rating);
    const stars = '★'.repeat(fullStars) + '☆'.repeat(5 - fullStars);

    card.innerHTML = `
        <div class="product-image">
            <span class="emoji">${product.image}</span>
        </div>
        <div class="product-body">
            <h3>${product.name}</h3>
            <p class="product-desc">${product.shortDesc}</p>
            <div class="product-rating">
                <span class="stars">${stars}</span>
                <span class="reviews">(${product.reviews})</span>
            </div>
            <div class="product-specs">
                ${product.specs.map(spec => `<span class="spec-tag">${spec}</span>`).join('')}
            </div>
            <div class="product-footer">
                <span class="price">$${product.price}</span>
                <button class="btn-add" data-id="${product.id}">Add to Cart</button>
            </div>
        </div>
    `;

    // Product card click to navigate to detail page
    card.querySelector('.product-image').addEventListener('click', () => {
        window.location.href = `product-detail.html?id=${product.id}`;
    });

    // Add to cart button
    card.querySelector('.btn-add').addEventListener('click', (e) => {
        e.stopPropagation();
        addToCart(product.id);
        showToast(`${product.name} added to cart!`, 'success');
    });

    return card;
}

// Setup event listeners for quantity and actions
function setupEventListeners(product) {
    const quantityInput = document.getElementById('quantity');
    
    // Quantity controls
    document.getElementById('decreaseQty').addEventListener('click', () => {
        let value = parseInt(quantityInput.value);
        if (value > 1) quantityInput.value = value - 1;
    });

    document.getElementById('increaseQty').addEventListener('click', () => {
        let value = parseInt(quantityInput.value);
        if (value < 10) quantityInput.value = value + 1;
    });

    // Add to cart
    document.getElementById('addToCartBtn').addEventListener('click', () => {
        const quantity = parseInt(quantityInput.value);
        const selectedStorage = document.querySelector('#storageOptions .option-btn.active')?.textContent;
        const selectedColor = document.querySelector('#colorOptions .option-btn.active')?.textContent;
        
        for (let i = 0; i < quantity; i++) {
            addToCart(product.id);
        }
        
        showToast(`${quantity} x ${product.name} added to cart!`, 'success');
        quantityInput.value = 1;
    });

    // Wishlist button
    document.getElementById('wishlistBtn').addEventListener('click', () => {
        const btn = document.getElementById('wishlistBtn');
        btn.classList.toggle('active');
        const isActive = btn.classList.contains('active');
        showToast(isActive ? 'Added to wishlist!' : 'Removed from wishlist!', 'info');
    });
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', () => {
    loadProductDetails();
    updateCartCount();
});
