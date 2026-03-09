// ========== CART PAGE FUNCTIONALITY ==========

function displayCartItems() {
    const container = document.getElementById('cartItemsContainer');
    if (!container) {
        console.warn('Cart items container not found');
        return;
    }

    if (cart.items.length === 0) {
        container.innerHTML = `
            <div class="empty-cart">
                <div class="empty-icon">🛒</div>
                <h2>Your cart is empty</h2>
                <p>Add some amazing products to get started!</p>
                <a href="products.html" class="btn btn-primary">Continue Shopping</a>
            </div>
        `;
        updateCartSummary();
        return;
    }

    container.innerHTML = `
        <div class="cart-items-list">
            <div class="cart-header">
                <span>Product</span>
                <span>Price</span>
                <span>Quantity</span>
                <span>Total</span>
                <span>Action</span>
            </div>
            ${cart.items.map(item => `
                <div class="cart-item">
                    <div class="item-info" data-label="Product">
                        <div class="item-image">${item.image}</div>
                        <div class="item-details">
                            <h3>${item.name}</h3>
                            <p>${item.description}</p>
                        </div>
                    </div>
                    <div class="item-price" data-label="Price">$${item.price.toFixed(2)}</div>
                    <div class="item-quantity" data-label="Quantity">
                        <button class="qty-btn" data-product-id="${item.id}" data-action="decrease" aria-label="Decrease quantity">−</button>
                        <input type="number" value="${item.quantity}" min="1" max="999" class="qty-input" data-product-id="${item.id}" aria-label="Product quantity">
                        <button class="qty-btn" data-product-id="${item.id}" data-action="increase" aria-label="Increase quantity">+</button>
                    </div>
                    <div class="item-total" data-label="Total">$${(item.price * item.quantity).toFixed(2)}</div>
                    <button class="btn-remove" data-product-id="${item.id}" data-label="Action" title="Remove item" aria-label="Remove ${item.name} from cart">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="3 6 5 6 21 6"></polyline>
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                            <line x1="10" y1="11" x2="10" y2="17"></line>
                            <line x1="14" y1="11" x2="14" y2="17"></line>
                        </svg>
                    </button>
                </div>
            `).join('')}
        </div>
    `;

    setupCartInteractions();
    updateCartSummary();
}

function setupCartInteractions() {
    // Quantity increase/decrease buttons
    document.querySelectorAll('.qty-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const productId = parseInt(btn.getAttribute('data-product-id'));
            const action = btn.getAttribute('data-action');
            const item = cart.items.find(i => i.id === productId);

            if (!item) {
                console.warn(`Item with ID ${productId} not found in cart`);
                return;
            }

            let newQty = action === 'increase' ? item.quantity + 1 : item.quantity - 1;
            
            // Validate quantity limits
            if (newQty > 999) {
                showToast('✗ Maximum quantity is 999');
                return;
            }
            
            cart.updateQuantity(productId, newQty);
            displayCartItems();
        });
    });

    // Quantity input
    document.querySelectorAll('.qty-input').forEach(input => {
        input.addEventListener('change', (e) => {
            const productId = parseInt(input.getAttribute('data-product-id'));
            let quantity = parseInt(e.target.value);

            // Validate input
            if (isNaN(quantity) || quantity < 1) {
                quantity = 1;
                input.value = 1;
            } else if (quantity > 999) {
                quantity = 999;
                input.value = 999;
            }

            cart.updateQuantity(productId, quantity);
            displayCartItems();
        });

        // Prevent invalid input
        input.addEventListener('input', (e) => {
            const value = e.target.value;
            if (value && (isNaN(value) || parseInt(value) < 1)) {
                e.target.value = '1';
            }
        });
    });

    // Remove buttons
    document.querySelectorAll('.btn-remove').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const productId = parseInt(btn.getAttribute('data-product-id'));
            const item = cart.items.find(i => i.id === productId);
            
            if (!item) {
                console.warn(`Item with ID ${productId} not found in cart`);
                return;
            }

            cart.removeItem(productId);
            showToast(`✓ Removed ${item.name} from cart`);
            displayCartItems();
        });
    });
}

function updateCartSummary() {
    const subtotal = cart.getTotal();
    const shipping = subtotal > 500 ? 0 : (subtotal > 0 ? 15 : 0);
    const tax = subtotal > 0 ? subtotal * 0.1 : 0;
    const total = subtotal + shipping + tax;

    // Update summary elements
    const subtotalEl = document.getElementById('subtotal');
    const shippingEl = document.getElementById('shipping');
    const taxEl = document.getElementById('tax');
    const totalEl = document.getElementById('total');

    if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
    if (shippingEl) shippingEl.textContent = shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`;
    if (taxEl) taxEl.textContent = `$${tax.toFixed(2)}`;
    if (totalEl) totalEl.textContent = `$${total.toFixed(2)}`;

    // Update button state
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.disabled = cart.items.length === 0;
        checkoutBtn.setAttribute('aria-disabled', cart.items.length === 0);
    }
}

// Checkout button
document.addEventListener('DOMContentLoaded', () => {
    try {
        displayCartItems();

        const checkoutBtn = document.getElementById('checkoutBtn');
        if (checkoutBtn) {
            checkoutBtn.addEventListener('click', () => {
                if (cart.items.length === 0) {
                    showToast('✗ Your cart is empty');
                    return;
                }
                
                showToast('✓ Proceeding to checkout...');
                setTimeout(() => {
                    showToast('Coming Soon: Checkout page is under development');
                }, 1500);
            });
        }

        console.log('✓ Cart page initialized with ' + cart.items.length + ' items');
    } catch (error) {
        console.error('Error initializing cart page:', error);
        showToast('✗ Error loading cart');
    }
});